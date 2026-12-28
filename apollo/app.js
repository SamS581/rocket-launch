(()=>{function ru(){let i=5952,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=[];for(let r=0;r<218;r++){let o=e()*6.283,a=2+e()**1.3*26,c=a*Math.cos(o),l=a*Math.sin(o);if(Math.hypot(c+7.72,l+2.65)<4.4||Math.hypot(c+3.3,l-6.6)<1.1||Math.hypot(c+6,l-5.7)<1.7||Math.hypot(c-1.27,l-.54)<1)continue;let h=.29+e()**2*(.7+a*.045);t.push({x:c,z:l,r:h,aspect:.71+.64*e(),tilt:e()-.5,depth:.07+.104*e()})}function n(r,o,a){let c=0;for(let l of t){let h=r-l.x,u=o-l.z;if(Math.abs(h)>l.r*1.85||Math.abs(u)>l.r*1.85)continue;let d=h/l.r,f=u/l.r,g=Math.hypot(d+l.tilt*f,f*l.aspect)*(1+.22*a);if(g>1.6)continue;let _=.044*Math.exp(-((g-.91)**2)*16)*(1+l.tilt*d+.58*a);c+=l.r*(_-l.depth*Math.max(0,1-g*g)**2)}return c}function s(r){for(let o of t){let a=e()*6.283;for(let c=0;c<13;c++){let l=a+(e()-.5)*2.8,h=o.r*(.69+e()**2*1.25),u=o.x+h*Math.cos(l),d=o.z+h*Math.sin(l),f=Math.min(.19,o.r*(c===0?.077+e()*.066:.008+.045*e()**3));f>.013&&r(u,d,f,e()*.41,e()*6.283)}}}return{relief:n,scatter:s}}function ou(i,e){let t=e+1;function n(s,r){let o=0,a=e;for(;a-o>1;){let c=o+a>>1;(r===1?i.getX(c):i.getZ(c*r))<=s?o=c:a=c}return o}return(s,r)=>{let o=n(s,1)+t*n(r,t),a=(s-i.getX(o))/(i.getX(o+1)-i.getX(o)),c=(r-i.getZ(o))/(i.getZ(o+t)-i.getZ(o)),l=i.getY(o+1),h=i.getY(o+t);return a+c<=1?i.getY(o)*(1-a-c)+l*a+h*c:i.getY(o+t+1)*(a+c-1)+l*(1-c)+h*(1-a)}}var kl="169";var _p=0,au=1,vp=2;var Ef=0,Rf=1,Vl=2,si=3,qn=0,Yt=1,ct=2,Ii=0,Es=1,cu=2,lu=3,hu=4,yp=5,Ki=100,Mp=101,Sp=102,bp=103,wp=104,Tp=200,Ap=201,Ep=202,Rp=203,Ac=204,Ec=205,Cp=206,Pp=207,Ip=208,Lp=209,Dp=210,Up=211,Np=212,Fp=213,Op=214,Rc=0,Cc=1,Pc=2,Is=3,Ic=4,Lc=5,Dc=6,Uc=7,Hl=0,Gl=1,Bp=2,Li=0,zp=1,kp=2,Vp=3,Hp=4,Gp=5,Wp=6,Xp=7,uu="attached",qp="detached",Cf=300,Ls=301,Ds=302,Nc=303,Fc=304,_a=306,Nt=1e3,oi=1001,ji=1002,sn=1003,Wl=1004;var ws=1005;var yt=1006,xr=1007;var Vt=1008;var ci=1009,Pf=1010,If=1011,wr=1012,Xl=1013,Qi=1014,Bn=1015,Hr=1016,ql=1017,Yl=1018,Us=1020,Lf=35902,Df=1021,Uf=1022,An=1023,Nf=1024,Ff=1025,Rs=1026,Ns=1027,mi=1028,Zl=1029,va=1030,Kl=1031;var Jl=1033,Uo=33776,No=33777,Fo=33778,Oo=33779,Oc=35840,Bc=35841,zc=35842,kc=35843,Vc=36196,Hc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,Jc=37814,$c=37815,jc=37816,Qc=37817,el=37818,tl=37819,nl=37820,il=37821,Bo=36492,sl=36494,rl=36495,Of=36283,ol=36284,al=36285,cl=36286;var Fs=2300,Os=2301,Wa=2302,fu=2400,du=2401,pu=2402,Yp=2500;var Bf=0,ya=1,Gr=2,Zp=3200,Kp=3201;var $l=0,Jp=1,Ci="",je="srgb",Kt="srgb-linear",jl="display-p3",Ma="display-p3-linear",ko="linear",wt="srgb",Vo="rec709",Ho="p3";var ls=7680;var mu=519,$p=512,jp=513,Qp=514,zf=515,em=516,tm=517,nm=518,im=519,ll=35044;var gu="300 es",ai=2e3,Go=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,_r=Math.PI/180,Bs=180/Math.PI;function En(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function rm(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function om(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function am(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function um(i,e){return i+Math.random()*(e-i)}function fm(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(xu=i);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(i){return i*_r}function mm(i){return i*Bs}function gm(i){return(i&i-1)===0&&i!==0}function xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _m(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pe={DEG2RAD:_r,RAD2DEG:Bs,generateUUID:En,clamp:qt,euclideanModulo:Ql,mapLinear:sm,inverseLerp:rm,lerp:vr,damp:om,pingpong:am,smoothstep:cm,smootherstep:lm,randInt:hm,randFloat:um,randFloatSpread:fm,seededRandom:dm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:xm,floorPowerOfTwo:_m,setQuaternionFromProperEuler:vm,normalize:ht,denormalize:On},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],x=s[3],p=s[6],y=s[1],v=s[4],m=s[7],M=s[2],S=s[5],w=s[8];return r[0]=o*_+a*y+c*M,r[3]=o*x+a*v+c*S,r[6]=o*p+a*m+c*w,r[1]=l*_+h*y+u*M,r[4]=l*x+h*v+u*S,r[7]=l*p+h*m+u*w,r[2]=d*_+f*y+g*M,r[5]=d*x+f*v+g*S,r[8]=d*p+f*m+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xa.makeScale(e,t)),this}rotate(e){return this.premultiply(Xa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xa=new qe;function kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ym(){let i=Tr("canvas");return i.style.display="block",i}var _u={};function zo(i){i in _u||(_u[i]=!0,console.warn(i))}function Mm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Sm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vu=new qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),yu=new qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ar={[Kt]:{transfer:ko,primaries:Vo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[je]:{transfer:wt,primaries:Vo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ma]:{transfer:ko,primaries:Ho,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(yu),fromReference:i=>i.applyMatrix3(vu)},[jl]:{transfer:wt,primaries:Ho,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(yu),fromReference:i=>i.applyMatrix3(vu).convertLinearToSRGB()}},wm=new Set([Kt,Ma]),$e={enabled:!0,_workingColorSpace:Kt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!wm.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ar[e].toReference,s=ar[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ar[i].primaries},getTransfer:function(i){return i===Ci?ko:ar[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ar[e].luminanceCoefficients)}};function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,hl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=Tr("canvas")),hs.width=e.width,hs.height=e.height;let n=hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,Wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=En(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,Zt=class i extends Di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=yt,o=Vt,a=An,c=ci,l=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=En(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nt:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ji:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nt:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ji:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Cf;Zt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,m=(f+1)/2,M=(p+1)/2,S=(h+d)/4,w=(u+_)/4,T=(g+x)/4;return v>m&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=w/n):m>M?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=S/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=w/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xo=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let x=1-a,p=c*d+l*f+h*g+u*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,p*y);x=Math.sin(x*S)/M,a=Math.sin(a*S)/M}let m=a*y;if(c=c*x+d*m,l=l*x+f*m,h=h*x+g*m,u=u*x+_*m,x===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new P,Mu=new cn,ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),so.subVectors(this.max,cr),us.subVectors(e.a,cr),fs.subVectors(e.b,cr),ds.subVectors(e.c,cr),bi.subVectors(fs,us),wi.subVectors(ds,fs),Hi.subVectors(us,ds);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!Ka(t,us,fs,ds,so)||(t=[1,0,0,0,1,0,0,0,1],!Ka(t,us,fs,ds,so))?!1:(ro.crossVectors(bi,wi),t=[ro.x,ro.y,ro.z],Ka(t,us,fs,ds,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jn=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,io=new ln,us=new P,fs=new P,ds=new P,bi=new P,wi=new P,Hi=new P,cr=new P,so=new P,ro=new P,Gi=new P;function Ka(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=e.dot(Gi),l=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Em=new ln,lr=new P,Ja=new P,hn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Ja)),this.expandByPoint(lr.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new P,$a=new P,oo=new P,Ti=new P,ja=new P,ao=new P,Qa=new P,zs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qn.copy(this.origin).addScaledVector(this.direction,t),Qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$a.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub($a);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oo),a=Ti.dot(this.direction),c=-Ti.dot(oo),l=Ti.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(oo,d),f}intersectSphere(e,t){Qn.subVectors(e.center,this.origin);let n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qn)!==null}intersectTriangle(e,t,n,s,r){ja.subVectors(t,e),ao.subVectors(n,e),Qa.crossVectors(ja,ao);let o=this.direction.dot(Qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(ao.crossVectors(Ti,ao));if(c<0)return null;let l=a*this.direction.dot(ja.cross(Ti));if(l<0||c+l>o)return null;let h=-a*Ti.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,x)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rm,e,Cm)}lookAt(e,t,n){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ai.crossVectors(n,yn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ai.crossVectors(n,yn)),Ai.normalize(),co.crossVectors(yn,Ai),s[0]=Ai.x,s[4]=co.x,s[8]=yn.x,s[1]=Ai.y,s[5]=co.y,s[9]=yn.y,s[2]=Ai.z,s[6]=co.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],x=n[10],p=n[14],y=n[3],v=n[7],m=n[11],M=n[15],S=s[0],w=s[4],T=s[8],E=s[12],b=s[1],A=s[5],D=s[9],U=s[13],N=s[2],G=s[6],F=s[10],Y=s[14],k=s[3],te=s[7],re=s[11],ee=s[15];return r[0]=o*S+a*b+c*N+l*k,r[4]=o*w+a*A+c*G+l*te,r[8]=o*T+a*D+c*F+l*re,r[12]=o*E+a*U+c*Y+l*ee,r[1]=h*S+u*b+d*N+f*k,r[5]=h*w+u*A+d*G+f*te,r[9]=h*T+u*D+d*F+f*re,r[13]=h*E+u*U+d*Y+f*ee,r[2]=g*S+_*b+x*N+p*k,r[6]=g*w+_*A+x*G+p*te,r[10]=g*T+_*D+x*F+p*re,r[14]=g*E+_*U+x*Y+p*ee,r[3]=y*S+v*b+m*N+M*k,r[7]=y*w+v*A+m*G+M*te,r[11]=y*T+v*D+m*F+M*re,r[15]=y*E+v*U+m*Y+M*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],x=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+x*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],x=e[14],p=e[15],y=u*x*l-_*d*l+_*c*f-a*x*f-u*c*p+a*d*p,v=g*d*l-h*x*l-g*c*f+o*x*f+h*c*p-o*d*p,m=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,M=g*u*c-h*_*c-g*a*d+o*_*d+h*a*x-o*u*x,S=t*y+n*v+s*m+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=y*w,e[1]=(_*d*r-u*x*r-_*s*f+n*x*f+u*s*p-n*d*p)*w,e[2]=(a*x*r-_*c*r+_*s*l-n*x*l-a*s*p+n*c*p)*w,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*w,e[4]=v*w,e[5]=(h*x*r-g*d*r+g*s*f-t*x*f-h*s*p+t*d*p)*w,e[6]=(g*c*r-o*x*r-g*s*l+t*x*l+o*s*p-t*c*p)*w,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*w,e[8]=m*w,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*w,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*w,e[12]=M*w,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*x+t*u*x)*w,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*x-t*a*x)*w,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,x=o*u,p=a*u,y=c*l,v=c*h,m=c*u,M=n.x,S=n.y,w=n.z;return s[0]=(1-(_+p))*M,s[1]=(f+m)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(f-m)*S,s[5]=(1-(d+p))*S,s[6]=(x+y)*S,s[7]=0,s[8]=(g+v)*w,s[9]=(x-y)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),a=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,h=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ai){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(a===ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Go)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ai){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*l,f=(n+s)*h,g,_;if(a===ai)g=(o+r)*u,_=-2*u;else if(a===Go)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new P,Nn=new Ge,Rm=new P(0,0,0),Cm=new P(1,1,1),Ai=new P,co=new P,yn=new P,Su=new Ge,bu=new cn,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,wu=new P,ms=new cn,ei=new Ge,lo=new P,hr=new P,Im=new P,Lm=new cn,Tu=new P(1,0,0),Au=new P(0,1,0),Eu=new P(0,0,1),Ru={type:"added"},Dm={type:"removed"},gs={type:"childadded",child:null},ec={type:"childremoved",child:null},Rt=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new kn,n=new cn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new qe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(hr,lo,this.up):ei.lookAt(lo,hr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ei),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Rt.DEFAULT_UP=new P(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new P,ti=new P,tc=new P,ni=new P,xs=new P,_s=new P,Cu=new P,nc=new P,ic=new P,sc=new P,rc=new st,oc=new st,ac=new st,Ji=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ti.subVectors(n,t),tc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ti),c=Fn.dot(tc),l=ti.dot(ti),h=ti.dot(tc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(e,t),oc.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ti.subVectors(e,t),Fn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Fn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),_s.subVectors(r,n),nc.subVectors(e,n);let c=xs.dot(nc),l=_s.dot(nc);if(c<=0&&l<=0)return t.copy(n);ic.subVectors(e,s);let h=xs.dot(ic),u=_s.dot(ic);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(xs,o);sc.subVectors(e,r);let f=xs.dot(sc),g=_s.dot(sc);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(_s,a);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return Cu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Cu,a);let p=1/(x+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(xs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},ho={h:0,s:0,l:0};function cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=Ql(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cc(o,r,e+1/3),this.g=cc(o,r,e),this.b=cc(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=je){let n=Vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=qa(e.r),this.g=qa(e.g),this.b=qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=je){return $e.fromWorkingColorSpace(nn.copy(this),e),Math.round(qt(nn.r*255,0,255))*65536+Math.round(qt(nn.g*255,0,255))*256+Math.round(qt(nn.b*255,0,255))}getHexString(e=je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=je){$e.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==je?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ho);let n=vr(Ei.h,ho.h,t),s=vr(Ei.s,ho.s,t),r=vr(Ei.l,ho.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Te;Te.NAMES=Vf;var Um=0,dn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=En(),this.name="",this.type="Material",this.blending=Es,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Ec,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ac&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ye=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new P,uo=new ie,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ll&&(e.usage=this.usage),e}};var Yo=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zo=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=0,Tn=new Ge,lc=new Rt,vs=new P,Mn=new ln,ur=new ln,Xt=new P,rt=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Zo:Yo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Pe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Mn.min,ur.min),Mn.expandByPoint(Xt),Xt.addVectors(Mn.max,ur.max),Mn.expandByPoint(Xt)):(Mn.expandByPoint(ur.min),Mn.expandByPoint(ur.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(e,l),Xt.add(vs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new P,c[T]=new P;let l=new P,h=new P,u=new P,d=new ie,f=new ie,g=new ie,_=new P,x=new P;function p(T,E,b){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[T].add(_),a[E].add(_),a[b].add(_),c[T].add(x),c[E].add(x),c[b].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let T=0,E=y.length;T<E;++T){let b=y[T],A=b.start,D=b.count;for(let U=A,N=A+D;U<N;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new P,m=new P,M=new P,S=new P;function w(T){M.fromBufferAttribute(s,T),S.copy(M);let E=a[T];v.copy(E),v.sub(M.multiplyScalar(M.dot(E))).normalize(),m.crossVectors(S,E);let A=m.dot(c[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,A)}for(let T=0,E=y.length;T<E;++T){let b=y[T],A=b.start,D=b.count;for(let U=A,N=A+D;U<N;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new Ge,Wi=new zs,fo=new hn,Iu=new P,po=new P,mo=new P,go=new P,hc=new P,xo=new P,Lu=new P,_o=new P,be=class extends Rt{constructor(e=new rt,t=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hc.fromBufferAttribute(u,e),o?xo.addScaledVector(hc,h):xo.addScaledVector(hc.sub(t),h))}t.add(xo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(fo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(fo,Iu)===null||Wi.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Pu.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let x=d[g],p=o[x.materialIndex],y=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let m=y,M=v;m<M;m+=3){let S=a.getX(m),w=a.getX(m+1),T=a.getX(m+2);s=vo(this,p,e,n,l,h,u,S,w,T),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let x=g,p=_;x<p;x+=3){let y=a.getX(x),v=a.getX(x+1),m=a.getX(x+2);s=vo(this,o,e,n,l,h,u,y,v,m),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let x=d[g],p=o[x.materialIndex],y=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let m=y,M=v;m<M;m+=3){let S=m,w=m+1,T=m+2;s=vo(this,p,e,n,l,h,u,S,w,T),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let x=g,p=_;x<p;x+=3){let y=x,v=x+1,m=x+2;s=vo(this,o,e,n,l,h,u,y,v,m),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Fm(i,e,t,n,s,r,o,a){let c;if(e.side===Yt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===qn,a),c===null)return null;_o.copy(a),_o.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_o);return l<t.near||l>t.far?null:{distance:l,point:_o.clone(),object:i}}function vo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,po),i.getVertexPosition(c,mo),i.getVertexPosition(l,go);let h=Fm(i,e,t,n,po,mo,go,Lu);if(h){let u=new P;Ji.getBarycoord(Lu,po,mo,go,u),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,c,l,u,new ie)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,c,l,u,new ie)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new P,materialIndex:0};Ji.getNormal(po,mo,go,d.normal),h.face=d,h.barycoord=u}return h}var Ke=class i extends rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(_,x,p,y,v,m,M,S,w,T,E){let b=m/w,A=M/T,D=m/2,U=M/2,N=S/2,G=w+1,F=T+1,Y=0,k=0,te=new P;for(let re=0;re<F;re++){let ee=re*A-U;for(let Ce=0;Ce<G;Ce++){let Be=Ce*b-D;te[_]=Be*y,te[x]=ee*v,te[p]=N,l.push(te.x,te.y,te.z),te[_]=0,te[x]=0,te[p]=S>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ce/w),u.push(1-re/T),Y+=1}}for(let re=0;re<T;re++)for(let ee=0;ee<w;ee++){let Ce=d+ee+G*re,Be=d+ee+G*(re+1),X=d+(ee+1)+G*(re+1),Q=d+(ee+1)+G*re;c.push(Ce,Be,Q),c.push(Be,X,Q),k+=6}a.addGroup(f,k,E),f+=k,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let s in n)e[s]=n[s]}return e}function Om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Bm={clone:ks,merge:an},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ko=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ri=new P,Du=new ie,Uu=new ie,kt=class extends Ko{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Uu),t.subVectors(Uu,Du)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ys=-90,Ms=1,es=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(ys,Ms,e,t);s.layers=this.layers,this.add(s);let r=new kt(ys,Ms,e,t);r.layers=this.layers,this.add(r);let o=new kt(ys,Ms,e,t);o.layers=this.layers,this.add(o);let a=new kt(ys,Ms,e,t);a.layers=this.layers,this.add(a);let c=new kt(ys,Ms,e,t);c.layers=this.layers,this.add(c);let l=new kt(ys,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Jo=class extends Zt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ls,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ts=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Ii});r.uniforms.tEquirect.value=t;let o=new be(s,r),a=t.minFilter;return t.minFilter===Vt&&(t.minFilter=yt),new es(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},uc=new P,Vm=new P,Hm=new qe,ri=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uc.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new hn,yo=new P,Er=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,o=new ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],x=s[11],p=s[12],y=s[13],v=s[14],m=s[15];if(n[0].setComponents(c-r,d-l,x-f,m-p).normalize(),n[1].setComponents(c+r,d+l,x+f,m+p).normalize(),n[2].setComponents(c+o,d+h,x+g,m+y).normalize(),n[3].setComponents(c-o,d-h,x-g,m-y).normalize(),n[4].setComponents(c-a,d-u,x-_,m-v).normalize(),t===ai)n[5].setComponents(c+a,d+u,x+_,m+v).normalize();else if(t===Go)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(yo.x=s.normal.x>0?e.max.x:e.min.x,yo.y=s.normal.y>0?e.max.y:e.min.y,yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Je=class i extends rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],x=[];for(let p=0;p<h;p++){let y=p*d-o;for(let v=0;v<l;v++){let m=v*u-r;g.push(m,-y,0),_.push(0,0,1),x.push(v/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,m=y+l*(p+1),M=y+1+l*(p+1),S=y+1+l*p;f.push(v,m,S),f.push(m,M,S)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xm=`#ifdef USE_ALPHAHASH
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
#endif`,qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jm=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i0=`#ifdef USE_IRIDESCENCE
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
#endif`,s0=`#ifdef USE_BUMPMAP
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,p0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m0=`vec3 transformedNormal = objectNormal;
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
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,L0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V0=`PhysicalMaterial material;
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
#endif`,H0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q0=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rg=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$g=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,l1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,p1=`#define STANDARD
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
}`,m1=`#define TOON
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
}`,g1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Wm,alphahash_pars_fragment:Xm,alphamap_fragment:qm,alphamap_pars_fragment:Ym,alphatest_fragment:Zm,alphatest_pars_fragment:Km,aomap_fragment:Jm,aomap_pars_fragment:$m,batching_pars_vertex:jm,batching_vertex:Qm,begin_vertex:e0,beginnormal_vertex:t0,bsdfs:n0,iridescence_fragment:i0,bumpmap_pars_fragment:s0,clipping_planes_fragment:r0,clipping_planes_pars_fragment:o0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:c0,color_fragment:l0,color_pars_fragment:h0,color_pars_vertex:u0,color_vertex:f0,common:d0,cube_uv_reflection_fragment:p0,defaultnormal_vertex:m0,displacementmap_pars_vertex:g0,displacementmap_vertex:x0,emissivemap_fragment:_0,emissivemap_pars_fragment:v0,colorspace_fragment:y0,colorspace_pars_fragment:M0,envmap_fragment:S0,envmap_common_pars_fragment:b0,envmap_pars_fragment:w0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:R0,fog_fragment:C0,fog_pars_fragment:P0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:L0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:U0,lights_pars_begin:N0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:V0,lights_physical_pars_fragment:H0,lights_fragment_begin:G0,lights_fragment_maps:W0,lights_fragment_end:X0,logdepthbuf_fragment:q0,logdepthbuf_pars_fragment:Y0,logdepthbuf_pars_vertex:Z0,logdepthbuf_vertex:K0,map_fragment:J0,map_pars_fragment:$0,map_particle_fragment:j0,map_particle_pars_fragment:Q0,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:og,normal_fragment_begin:ag,normal_fragment_maps:cg,normal_pars_fragment:lg,normal_pars_vertex:hg,normal_vertex:ug,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:dg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:xg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:yg,dithering_fragment:Mg,dithering_pars_fragment:Sg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Ag,shadowmap_vertex:Eg,shadowmask_pars_fragment:Rg,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Dg,specularmap_pars_fragment:Ug,tonemapping_fragment:Ng,tonemapping_pars_fragment:Fg,transmission_fragment:Og,transmission_pars_fragment:Bg,uv_pars_fragment:zg,uv_pars_vertex:kg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:Zg,depth_vert:Kg,depth_frag:Jg,distanceRGBA_vert:$g,distanceRGBA_frag:jg,equirect_vert:Qg,equirect_frag:e1,linedashed_vert:t1,linedashed_frag:n1,meshbasic_vert:i1,meshbasic_frag:s1,meshlambert_vert:r1,meshlambert_frag:o1,meshmatcap_vert:a1,meshmatcap_frag:c1,meshnormal_vert:l1,meshnormal_frag:h1,meshphong_vert:u1,meshphong_frag:f1,meshphysical_vert:d1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:x1,points_frag:_1,shadow_vert:v1,shadow_frag:y1,sprite_vert:M1,sprite_frag:S1},de={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Xn={basic:{uniforms:an([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:an([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:an([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:an([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:an([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Te(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:an([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:an([de.points,de.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:an([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:an([de.common,de.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:an([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:an([de.sprite,de.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:an([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:an([de.lights,de.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Xn.physical={uniforms:an([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Mo={r:0,b:0,g:0},qi=new kn,b1=new Ge;function w1(i,e,t,n,s,r,o){let a=new Te(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1,m=g(y);m===null?p(a,c):m&&m.isColor&&(p(m,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let m=g(v);m&&(m.isCubeTexture||m.mapping===_a)?(h===void 0&&(h=new be(new Ke(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ks(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(v.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,m.isCubeTexture&&m.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(qi)),h.material.toneMapped=$e.getTransfer(m.colorSpace)!==wt,(u!==m||d!==m.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new be(new Je(2,2),new Ht({name:"BackgroundMaterial",uniforms:ks(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$e.getTransfer(m.colorSpace)!==wt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Mo,Hf(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:x}}function T1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,A,D,U,N){let G=!1,F=u(U,D,A);r!==F&&(r=F,l(r.object)),G=f(b,U,D,N),G&&g(b,U,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,m(b,A,D,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,A,D){let U=D.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let G=N[A.id];G===void 0&&(G={},N[A.id]=G);let F=G[U];return F===void 0&&(F=d(c()),G[U]=F),F}function d(b){let A=[],D=[],U=[];for(let N=0;N<t;N++)A[N]=0,D[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:U,object:b,attributes:{},index:null}}function f(b,A,D,U){let N=r.attributes,G=A.attributes,F=0,Y=D.getAttributes();for(let k in Y)if(Y[k].location>=0){let re=N[k],ee=G[k];if(ee===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),re===void 0||re.attribute!==ee||ee&&re.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(b,A,D,U){let N={},G=A.attributes,F=0,Y=D.getAttributes();for(let k in Y)if(Y[k].location>=0){let re=G[k];re===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let ee={};ee.attribute=re,re&&re.data&&(ee.data=re.data),N[k]=ee,F++}r.attributes=N,r.attributesNum=F,r.index=U}function _(){let b=r.newAttributes;for(let A=0,D=b.length;A<D;A++)b[A]=0}function x(b){p(b,0)}function p(b,A){let D=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;D[b]=1,U[b]===0&&(i.enableVertexAttribArray(b),U[b]=1),N[b]!==A&&(i.vertexAttribDivisor(b,A),N[b]=A)}function y(){let b=r.newAttributes,A=r.enabledAttributes;for(let D=0,U=A.length;D<U;D++)A[D]!==b[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function v(b,A,D,U,N,G,F){F===!0?i.vertexAttribIPointer(b,A,D,N,G):i.vertexAttribPointer(b,A,D,U,N,G)}function m(b,A,D,U){_();let N=U.attributes,G=D.getAttributes(),F=A.defaultAttributeValues;for(let Y in G){let k=G[Y];if(k.location>=0){let te=N[Y];if(te===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){let re=te.normalized,ee=te.itemSize,Ce=e.get(te);if(Ce===void 0)continue;let Be=Ce.buffer,X=Ce.type,Q=Ce.bytesPerElement,ue=X===i.INT||X===i.UNSIGNED_INT||te.gpuType===Xl;if(te.isInterleavedBufferAttribute){let oe=te.data,Ne=oe.stride,Ue=te.offset;if(oe.isInstancedInterleavedBuffer){for(let Fe=0;Fe<k.locationSize;Fe++)p(k.location+Fe,oe.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Fe=0;Fe<k.locationSize;Fe++)x(k.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Fe=0;Fe<k.locationSize;Fe++)v(k.location+Fe,ee/k.locationSize,X,re,Ne*Q,(Ue+ee/k.locationSize*Fe)*Q,ue)}else{if(te.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,te.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let oe=0;oe<k.locationSize;oe++)x(k.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let oe=0;oe<k.locationSize;oe++)v(k.location+oe,ee/k.locationSize,X,re,ee*Q,ee/k.locationSize*oe*Q,ue)}}else if(F!==void 0){let re=F[Y];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(k.location,re);break;case 3:i.vertexAttrib3fv(k.location,re);break;case 4:i.vertexAttrib4fv(k.location,re);break;default:i.vertexAttrib1fv(k.location,re)}}}}y()}function M(){T();for(let b in n){let A=n[b];for(let D in A){let U=A[D];for(let N in U)h(U[N].object),delete U[N];delete A[D]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let D in A){let U=A[D];for(let N in U)h(U[N].object),delete U[N];delete A[D]}delete n[b.id]}function w(b){for(let A in n){let D=n[A];if(D[b.id]===void 0)continue;let U=D[b.id];for(let N in U)h(U[N].object),delete U[N];delete D[b.id]}}function T(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function A1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)t.update(g,n,d[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function E1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==An&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ci&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Bn&&!T)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let w=e.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:m,vertexTextures:M,maxSamples:S}}function R1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ri,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let y=r?0:n,v=y*4,m=p.clippingState||null;c.value=m,m=h(g,d,v,f);for(let M=0;M!==v;++M)m[M]=t[M];p.clippingState=m,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,g!==!0||x===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,m=f;v!==_;++v,m+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(x,m),x[m+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function C1(i){let e=new WeakMap;function t(o,a){return a===Nc?o.mapping=Ls:a===Fc&&(o.mapping=Ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Fc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ts(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Vs=class extends Ko{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ts=4,Nu=[.125,.215,.35,.446,.526,.582],$i=20,fc=new Vs,Fu=new Te,dc=null,pc=0,mc=0,gc=!1,Zi=(1+Math.sqrt(5))/2,Ss=1/Zi,Ou=[new P(-Zi,Ss,0),new P(Zi,Ss,0),new P(-Ss,0,Zi),new P(Ss,0,Zi),new P(0,Zi,-Ss),new P(0,Zi,Ss),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],$o=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,pc,mc),this._renderer.xr.enabled=gc,e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:Hr,format:An,colorSpace:Kt,depthBuffer:!1},s=Bu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(r)),this._blurMaterial=I1(r,e,t)}return s}_compileMaterial(e){let t=new be(this._lodPlanes[0],e);this._renderer.compile(t,fc)}_sceneToCubeUV(e,t,n,s){let a=new kt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fu),h.toneMapping=Li,h.autoClear=!1;let f=new Ye({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new be(new Ke,f),_=!1,x=e.background;x?x.isColor&&(f.color.copy(x),e.background=null,_=!0):(f.color.copy(Fu),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;So(s,y*v,p>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;So(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,fc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ou[(s-r-1)%Ou.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),_=r/g,x=isFinite(r)?1+Math.floor(h*_):$i;x>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$i}`);let p=[],y=0;for(let w=0;w<$i;++w){let T=w/_,E=Math.exp(-T*T/2);p.push(E),w===0?y+=E:w<x&&(y+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let m=this._sizeLods[s],M=3*m*(s>v-Ts?s-v+Ts:0),S=4*(this._cubeSize-m);So(t,M,S,3*m,2*m),c.setRenderTarget(t),c.render(u,fc)}};function P1(i){let e=[],t=[],n=[],s=i,r=i-Ts+1+Nu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ts?c=Nu[o-i+Ts-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,x=2,p=1,y=new Float32Array(_*g*f),v=new Float32Array(x*g*f),m=new Float32Array(p*g*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,T=S>2?0:-1,E=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];y.set(E,_*g*S),v.set(d,x*g*S);let b=[S,S,S,S,S,S];m.set(b,p*g*S)}let M=new rt;M.setAttribute("position",new Lt(y,_)),M.setAttribute("uv",new Lt(v,x)),M.setAttribute("faceIndex",new Lt(m,p)),e.push(M),s>Ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bu(i,e,t){let n=new zn(i,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function I1(i,e,t){let n=new Float32Array($i),s=new P(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function zu(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function ku(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function L1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Nc||c===Fc,h=c===Ls||c===Ds;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $o(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new $o(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function D1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function U1(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let x=0,p=_.length;x<p;x++)e.remove(_[x])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let x=0,p=_.length;x<p;x++)e.update(_[x],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let v=0,m=y.length;v<m;v+=3){let M=y[v+0],S=y[v+1],w=y[v+2];d.push(M,S,S,w,w,M)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,m=y.length/3-1;v<m;v+=3){let M=v+0,S=v+1,w=v+2;d.push(M,S,S,w,w,M)}}else return;let x=new(kf(d)?Zo:Yo)(d,1);x.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,x)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function N1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=f[p];t.update(x,n,1)}function u(d,f,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y];for(let y=0;y<_.length;y++)t.update(p,n,_[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O1(i,e,t){let n=new WeakMap,s=new st;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let E=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let m=a.attributes.position.count*v,M=1;m>e.maxTextureSize&&(M=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let S=new Float32Array(m*M*4*u),w=new Xo(S,m,M,u);w.type=Bn,w.needsUpdate=!0;let T=v*4;for(let b=0;b<u;b++){let A=x[b],D=p[b],U=y[b],N=m*M*4*b;for(let G=0;G<A.count;G++){let F=G*T;f===!0&&(s.fromBufferAttribute(A,G),S[N+F+0]=s.x,S[N+F+1]=s.y,S[N+F+2]=s.z,S[N+F+3]=0),g===!0&&(s.fromBufferAttribute(D,G),S[N+F+4]=s.x,S[N+F+5]=s.y,S[N+F+6]=s.z,S[N+F+7]=0),_===!0&&(s.fromBufferAttribute(U,G),S[N+F+8]=s.x,S[N+F+9]=s.y,S[N+F+10]=s.z,S[N+F+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new ie(m,M)},n.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var jo=class extends Zt{constructor(e,t,n,s,r,o,a,c,l,h=Rs){if(h!==Rs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Rs&&(n=Qi),n===void 0&&h===Ns&&(n=Us),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wf=new Zt,Vu=new jo(1,1),Xf=new Xo,qf=new Ar,Yf=new Jo,Hu=[],Gu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sa(i,e){let t=Gu[e];t===void 0&&(t=new Int32Array(e),Gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;qu.set(n),i.uniformMatrix2fv(this.addr,!1,qu),Wt(t,n)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Xu.set(n),i.uniformMatrix3fv(this.addr,!1,Xu),Wt(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Wu.set(n),i.uniformMatrix4fv(this.addr,!1,Wu),Wt(t,n)}}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function J1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vu.compareFunction=zf,r=Vu):r=Wf,t.setTexture2D(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qf,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yf,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xf,s)}function sx(i){switch(i){case 5126:return z1;case 35664:return k1;case 35665:return V1;case 35666:return H1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return $1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,e){i.uniform1fv(this.addr,e)}function ox(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function ax(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function lx(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hx(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ux(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function px(i,e){i.uniform3iv(this.addr,e)}function mx(i,e){i.uniform4iv(this.addr,e)}function gx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function vx(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Wf,r[o])}function Mx(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||qf,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Yf,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=Sa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Xf,r[o])}function wx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}var fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},pl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Yu(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),o=xc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yu(t,l===void 0?new fl(a,i,e):new dl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pl(a),Yu(t,u)),t=u}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Tx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Zu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Ex=0;function Rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Cx(i){let e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(i),n;switch(e===t?n="":e===Ho&&t===Vo?n="LinearDisplayP3ToLinearSRGB":e===Vo&&t===Ho&&(n="LinearSRGBToLinearDisplayP3"),i){case Kt:case Ma:return[n,"LinearTransferOETF"];case je:case jl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ku(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Rx(i.getShaderSource(e),o)}else return s}function Px(i,e){let t=Cx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ix(i,e){let t;switch(e){case zp:t="Linear";break;case kp:t="Reinhard";break;case Vp:t="Cineon";break;case Hp:t="ACESFilmic";break;case Wp:t="AgX";break;case Xp:t="Neutral";break;case Gp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bo=new P;function Lx(){$e.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Ux(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function gr(i){return i!==""}function Ju(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $u(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(Fx,Bx)}var Ox=new Map;function Bx(i,e){let t=Xe[e];if(t===void 0){let n=Ox.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ml(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(i){return i.replace(zx,kx)}function kx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function Hx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:e="ENVMAP_MODE_REFRACTION";break}return e}function Wx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hl:e="ENVMAP_BLENDING_MULTIPLY";break;case Gl:e="ENVMAP_BLENDING_MIX";break;case Bp:e="ENVMAP_BLENDING_ADD";break}return e}function Xx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function qx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Vx(t),l=Hx(t),h=Gx(t),u=Wx(t),d=Xx(t),f=Dx(t),g=Ux(r),_=s.createProgram(),x,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(x=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Qu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Li?Ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),o=ml(o),o=Ju(o,t),o=$u(o,t),a=ml(a),a=Ju(a,t),a=$u(a,t),o=ju(o),a=ju(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+x+o,m=y+p+a,M=Zu(s,s.VERTEX_SHADER,v),S=Zu(s,s.FRAGMENT_SHADER,m);s.attachShader(_,M),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(M).trim(),N=s.getShaderInfoLog(S).trim(),G=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,S);else{let Y=Ku(s,M,"vertex"),k=Ku(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Y+`
`+k)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||N==="")&&(F=!1);F&&(A.diagnostics={runnable:G,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:N,prefix:p}})}s.deleteShader(M),s.deleteShader(S),T=new Ps(s,_),E=Nx(s,_)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Ax)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ex++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=S,this}var Yx=0,gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xl(e),t.set(e,n)),n}},xl=class{constructor(e){this.id=Yx++,this.code=e,this.usedTimes=0}};function Zx(i,e,t,n,s,r,o){let a=new qo,c=new gl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,A,D,U,N){let G=U.fog,F=N.geometry,Y=b.isMeshStandardMaterial?U.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),te=k&&k.mapping===_a?k.image.height:null,re=_[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));let ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ce=ee!==void 0?ee.length:0,Be=0;F.morphAttributes.position!==void 0&&(Be=1),F.morphAttributes.normal!==void 0&&(Be=2),F.morphAttributes.color!==void 0&&(Be=3);let X,Q,ue,oe;if(re){let fn=Xn[re];X=fn.vertexShader,Q=fn.fragmentShader}else X=b.vertexShader,Q=b.fragmentShader,c.update(b),ue=c.getVertexShaderID(b),oe=c.getFragmentShaderID(b);let Ne=i.getRenderTarget(),Ue=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,We=!!b.map,J=!!b.matcap,L=!!k,he=!!b.aoMap,ae=!!b.lightMap,ne=!!b.bumpMap,le=!!b.normalMap,Le=!!b.displacementMap,_e=!!b.emissiveMap,I=!!b.metalnessMap,R=!!b.roughnessMap,V=b.anisotropy>0,Z=b.clearcoat>0,$=b.dispersion>0,K=b.iridescence>0,Ee=b.sheen>0,fe=b.transmission>0,Me=V&&!!b.anisotropyMap,Qe=Z&&!!b.clearcoatMap,se=Z&&!!b.clearcoatNormalMap,Se=Z&&!!b.clearcoatRoughnessMap,ke=K&&!!b.iridescenceMap,Ve=K&&!!b.iridescenceThicknessMap,we=Ee&&!!b.sheenColorMap,et=Ee&&!!b.sheenRoughnessMap,He=!!b.specularMap,_t=!!b.specularColorMap,O=!!b.specularIntensityMap,ve=fe&&!!b.transmissionMap,q=fe&&!!b.thicknessMap,j=!!b.gradientMap,ge=!!b.alphaMap,ye=b.alphaTest>0,tt=!!b.alphaHash,Bt=!!b.extensions,un=Li;b.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(un=i.toneMapping);let it={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:Q,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:oe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Kt,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:J,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:te,aoMap:he,lightMap:ae,bumpMap:ne,normalMap:le,displacementMap:f&&Le,emissiveMap:_e,normalMapObjectSpace:le&&b.normalMapType===Jp,normalMapTangentSpace:le&&b.normalMapType===$l,metalnessMap:I,roughnessMap:R,anisotropy:V,anisotropyMap:Me,clearcoat:Z,clearcoatMap:Qe,clearcoatNormalMap:se,clearcoatRoughnessMap:Se,dispersion:$,iridescence:K,iridescenceMap:ke,iridescenceThicknessMap:Ve,sheen:Ee,sheenColorMap:we,sheenRoughnessMap:et,specularMap:He,specularColorMap:_t,specularIntensityMap:O,transmission:fe,transmissionMap:ve,thicknessMap:q,gradientMap:j,opaque:b.transparent===!1&&b.blending===Es&&b.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:tt,combine:b.combine,mapUv:We&&x(b.map.channel),aoMapUv:he&&x(b.aoMap.channel),lightMapUv:ae&&x(b.lightMap.channel),bumpMapUv:ne&&x(b.bumpMap.channel),normalMapUv:le&&x(b.normalMap.channel),displacementMapUv:Le&&x(b.displacementMap.channel),emissiveMapUv:_e&&x(b.emissiveMap.channel),metalnessMapUv:I&&x(b.metalnessMap.channel),roughnessMapUv:R&&x(b.roughnessMap.channel),anisotropyMapUv:Me&&x(b.anisotropyMap.channel),clearcoatMapUv:Qe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(b.sheenRoughnessMap.channel),specularMapUv:He&&x(b.specularMap.channel),specularColorMapUv:_t&&x(b.specularColorMap.channel),specularIntensityMapUv:O&&x(b.specularIntensityMap.channel),transmissionMapUv:ve&&x(b.transmissionMap.channel),thicknessMapUv:q&&x(b.thicknessMap.channel),alphaMapUv:ge&&x(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||V),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(We||ge),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Be,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:un,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ct,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function y(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)A.push(D),A.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(v(A,b),m(A,b),A.push(i.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function v(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function m(b,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),b.push(a.mask)}function M(b){let A=_[b.type],D;if(A){let U=Xn[A];D=Bm.clone(U.uniforms)}else D=b.uniforms;return D}function S(b,A){let D;for(let U=0,N=h.length;U<N;U++){let G=h[U];if(G.cacheKey===A){D=G,++D.usedTimes;break}}return D===void 0&&(D=new qx(i,A,b,r),h.push(D)),D}function w(b){if(--b.usedTimes===0){let A=h.indexOf(b);h[A]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function Kx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,x){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:x},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=x),e++,p}function a(u,d,f,g,_,x){let p=o(u,d,f,g,_,x);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,_,x){let p=o(u,d,f,g,_,x);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Jx),n.length>1&&n.sort(d||ef),s.length>1&&s.sort(d||ef)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function $x(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Te};break;case"SpotLight":t={position:new P,direction:new P,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var e_=0;function t_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function n_(i){let e=new jx,t=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Ge,o=new Ge;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,x=0,p=0,y=0,v=0,m=0,M=0,S=0,w=0;l.sort(t_);for(let E=0,b=l.length;E<b;E++){let A=l[E],D=A.color,U=A.intensity,N=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],U);w++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,k=t.get(A);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=A.shadow.matrix,y++}n.directional[f]=F,f++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(D).multiplyScalar(U),F.distance=N,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[_]=F;let Y=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,Y.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[_]=Y.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=G,m++}_++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(D).multiplyScalar(U),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[x]=F,x++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let Y=A.shadow,k=t.get(A);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=A.shadow.matrix,v++}n.point[g]=F,g++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(U),F.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==x||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==v||T.numSpotShadows!==m||T.numSpotMaps!==M||T.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=m+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=x,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=v,T.numSpotShadows=m,T.numSpotMaps=M,T.numLightProbes=w,n.version=e_++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,x=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let m=n.directional[u];m.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),u++}else if(v.isSpotLight){let m=n.spot[f];m.position.setFromMatrixPosition(v.matrixWorld),m.position.applyMatrix4(x),m.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let m=n.rectArea[g];m.position.setFromMatrixPosition(v.matrixWorld),m.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),m.halfWidth.set(v.width*.5,0,0),m.halfHeight.set(0,v.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let m=n.point[d];m.position.setFromMatrixPosition(v.matrixWorld),m.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let m=n.hemi[_];m.direction.setFromMatrixPosition(v.matrixWorld),m.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:n}}function nf(i){let e=new n_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function i_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nf(i),e.set(s,[a])):r>=o.length?(a=new nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _l=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`;function o_(i,e,t){let n=new Er,s=new ie,r=new ie,o=new st,a=new _l({depthPacking:Kp}),c=new vl,l={},h=t.maxTextureSize,u={[qn]:Yt,[Yt]:qn,[ct]:ct},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rf;let p=this.type;this.render=function(S,w,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ii),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=p!==si&&this.type===si,N=p===si&&this.type!==si;for(let G=0,F=S.length;G<F;G++){let Y=S[G],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let te=k.getFrameExtents();if(s.multiply(te),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,k.mapSize.y=r.y)),k.map===null||U===!0||N===!0){let ee=this.type!==si?{minFilter:sn,magFilter:sn}:{};k.map!==null&&k.map.dispose(),k.map=new zn(s.x,s.y,ee),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let re=k.getViewportCount();for(let ee=0;ee<re;ee++){let Ce=k.getViewport(ee);o.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),D.viewport(o),k.updateMatrices(Y,ee),n=k.getFrustum(),m(w,T,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===si&&y(k,T),k.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(E,b,A)};function y(S,w){let T=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new zn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,T,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,T,f,_,null)}function v(S,w,T,E){let b=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)b=A;else if(b=T.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=b.uuid,U=w.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let G=N[U];G===void 0&&(G=b.clone(),N[U]=G,w.addEventListener("dispose",M)),b=G}if(b.visible=w.visible,b.wireframe=w.wireframe,E===si?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=T}return b}function m(S,w,T,E,b){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===si)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let U=e.update(S),N=S.material;if(Array.isArray(N)){let G=U.groups;for(let F=0,Y=G.length;F<Y;F++){let k=G[F],te=N[k.materialIndex];if(te&&te.visible){let re=v(S,te,E,b);S.onBeforeShadow(i,S,w,T,U,re,k),i.renderBufferDirect(T,null,U,re,S,k),S.onAfterShadow(i,S,w,T,U,re,k)}}}else if(N.visible){let G=v(S,N,E,b);S.onBeforeShadow(i,S,w,T,U,G,null),i.renderBufferDirect(T,null,U,G,S,null),S.onAfterShadow(i,S,w,T,U,G,null)}}let D=S.children;for(let U=0,N=D.length;U<N;U++)m(D[U],w,T,E,b)}function M(S){S.target.removeEventListener("dispose",M);for(let T in l){let E=l[T],b=S.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var a_={[Rc]:Cc,[Pc]:Dc,[Ic]:Uc,[Is]:Lc,[Cc]:Rc,[Dc]:Pc,[Uc]:Ic,[Lc]:Is};function c_(i){function e(){let O=!1,ve=new st,q=null,j=new st(0,0,0,0);return{setMask:function(ge){q!==ge&&!O&&(i.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){O=ge},setClear:function(ge,ye,tt,Bt,un){un===!0&&(ge*=Bt,ye*=Bt,tt*=Bt),ve.set(ge,ye,tt,Bt),j.equals(ve)===!1&&(i.clearColor(ge,ye,tt,Bt),j.copy(ve))},reset:function(){O=!1,q=null,j.set(-1,0,0,0)}}}function t(){let O=!1,ve=!1,q=null,j=null,ge=null;return{setReversed:function(ye){ve=ye},setTest:function(ye){ye?ue(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ye){q!==ye&&!O&&(i.depthMask(ye),q=ye)},setFunc:function(ye){if(ve&&(ye=a_[ye]),j!==ye){switch(ye){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ye}},setLocked:function(ye){O=ye},setClear:function(ye){ge!==ye&&(i.clearDepth(ye),ge=ye)},reset:function(){O=!1,q=null,j=null,ge=null}}}function n(){let O=!1,ve=null,q=null,j=null,ge=null,ye=null,tt=null,Bt=null,un=null;return{setTest:function(it){O||(it?ue(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(it){ve!==it&&!O&&(i.stencilMask(it),ve=it)},setFunc:function(it,fn,$n){(q!==it||j!==fn||ge!==$n)&&(i.stencilFunc(it,fn,$n),q=it,j=fn,ge=$n)},setOp:function(it,fn,$n){(ye!==it||tt!==fn||Bt!==$n)&&(i.stencilOp(it,fn,$n),ye=it,tt=fn,Bt=$n)},setLocked:function(it){O=it},setClear:function(it){un!==it&&(i.clearStencil(it),un=it)},reset:function(){O=!1,ve=null,q=null,j=null,ge=null,ye=null,tt=null,Bt=null,un=null}}}let s=new e,r=new t,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,x=null,p=null,y=null,v=null,m=null,M=null,S=new Te(0,0,0),w=0,T=!1,E=null,b=null,A=null,D=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,F=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=F>=1):Y.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=F>=2);let k=null,te={},re=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Ce=new st().fromArray(re),Be=new st().fromArray(ee);function X(O,ve,q,j){let ge=new Uint8Array(4),ye=i.createTexture();i.bindTexture(O,ye),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<q;tt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ve+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ye}let Q={};Q[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),r.setFunc(Is),ae(!1),ne(au),ue(i.CULL_FACE),L(Ii);function ue(O){l[O]!==!0&&(i.enable(O),l[O]=!0)}function oe(O){l[O]!==!1&&(i.disable(O),l[O]=!1)}function Ne(O,ve){return h[O]!==ve?(i.bindFramebuffer(O,ve),h[O]=ve,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ue(O,ve){let q=d,j=!1;if(O){q=u.get(ve),q===void 0&&(q=[],u.set(ve,q));let ge=O.textures;if(q.length!==ge.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,tt=ge.length;ye<tt;ye++)q[ye]=i.COLOR_ATTACHMENT0+ye;q.length=ge.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function Fe(O){return f!==O?(i.useProgram(O),f=O,!0):!1}let We={[Ki]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[Sp]:i.FUNC_REVERSE_SUBTRACT};We[bp]=i.MIN,We[wp]=i.MAX;let J={[Tp]:i.ZERO,[Ap]:i.ONE,[Ep]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[Dp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Cp]:i.DST_ALPHA,[Rp]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[Lp]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Fp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function L(O,ve,q,j,ge,ye,tt,Bt,un,it){if(O===Ii){g===!0&&(oe(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),O!==yp){if(O!==_||it!==T){if((x!==Ki||v!==Ki)&&(i.blendEquation(i.FUNC_ADD),x=Ki,v=Ki),it)switch(O){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}p=null,y=null,m=null,M=null,S.set(0,0,0),w=0,_=O,T=it}return}ge=ge||ve,ye=ye||q,tt=tt||j,(ve!==x||ge!==v)&&(i.blendEquationSeparate(We[ve],We[ge]),x=ve,v=ge),(q!==p||j!==y||ye!==m||tt!==M)&&(i.blendFuncSeparate(J[q],J[j],J[ye],J[tt]),p=q,y=j,m=ye,M=tt),(Bt.equals(S)===!1||un!==w)&&(i.blendColor(Bt.r,Bt.g,Bt.b,un),S.copy(Bt),w=un),_=O,T=!1}function he(O,ve){O.side===ct?oe(i.CULL_FACE):ue(i.CULL_FACE);let q=O.side===Yt;ve&&(q=!q),ae(q),O.blending===Es&&O.transparent===!1?L(Ii):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),s.setMask(O.colorWrite);let j=O.stencilWrite;o.setTest(j),j&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(O){E!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),E=O)}function ne(O){O!==_p?(ue(i.CULL_FACE),O!==b&&(O===au?i.cullFace(i.BACK):O===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),b=O}function le(O){O!==A&&(G&&i.lineWidth(O),A=O)}function Le(O,ve,q){O?(ue(i.POLYGON_OFFSET_FILL),(D!==ve||U!==q)&&(i.polygonOffset(ve,q),D=ve,U=q)):oe(i.POLYGON_OFFSET_FILL)}function _e(O){O?ue(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function I(O){O===void 0&&(O=i.TEXTURE0+N-1),k!==O&&(i.activeTexture(O),k=O)}function R(O,ve,q){q===void 0&&(k===null?q=i.TEXTURE0+N-1:q=k);let j=te[q];j===void 0&&(j={type:void 0,texture:void 0},te[q]=j),(j.type!==O||j.texture!==ve)&&(k!==q&&(i.activeTexture(q),k=q),i.bindTexture(O,ve||Q[O]),j.type=O,j.texture=ve)}function V(){let O=te[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(O){Ce.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ce.copy(O))}function we(O){Be.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Be.copy(O))}function et(O,ve){let q=c.get(ve);q===void 0&&(q=new WeakMap,c.set(ve,q));let j=q.get(O);j===void 0&&(j=i.getUniformBlockIndex(ve,O.name),q.set(O,j))}function He(O,ve){let j=c.get(ve).get(O);a.get(ve)!==j&&(i.uniformBlockBinding(ve,j,O.__bindingPointIndex),a.set(ve,j))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},k=null,te={},h={},u=new WeakMap,d=[],f=null,g=!1,_=null,x=null,p=null,y=null,v=null,m=null,M=null,S=new Te(0,0,0),w=0,T=!1,E=null,b=null,A=null,D=null,U=null,Ce.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ue,disable:oe,bindFramebuffer:Ne,drawBuffers:Ue,useProgram:Fe,setBlending:L,setMaterial:he,setFlipSided:ae,setCullFace:ne,setLineWidth:le,setPolygonOffset:Le,setScissorTest:_e,activeTexture:I,bindTexture:R,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:$,texImage2D:Se,texImage3D:ke,updateUBOMapping:et,uniformBlockBinding:He,texStorage2D:Qe,texStorage3D:se,texSubImage2D:K,texSubImage3D:Ee,compressedTexSubImage2D:fe,compressedTexSubImage3D:Me,scissor:Ve,viewport:we,reset:_t}}function sf(i,e,t,n){let s=l_(n);switch(t){case Df:return i*e;case Nf:return i*e;case Ff:return i*e*2;case mi:return i*e/s.components*s.byteLength;case Zl:return i*e/s.components*s.byteLength;case va:return i*e*2/s.components*s.byteLength;case Kl:return i*e*2/s.components*s.byteLength;case Uf:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:case kc:return Math.max(i,16)*Math.max(e,8)/4;case Oc:case zc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bo:case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Of:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(i){switch(i){case ci:case Pf:return{byteLength:1,components:1};case wr:case If:case Hr:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Qi:case Xl:case Bn:return{byteLength:4,components:1};case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function h_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return f?new OffscreenCanvas(I,R):Tr("canvas")}function _(I,R,V){let Z=1,$=_e(I);if(($.width>V||$.height>V)&&(Z=V/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(Z*$.width),Ee=Math.floor(Z*$.height);u===void 0&&(u=g(K,Ee));let fe=R?g(K,Ee):u;return fe.width=K,fe.height=Ee,fe.getContext("2d").drawImage(I,0,0,K,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+K+"x"+Ee+")."),fe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function x(I){return I.generateMipmaps&&I.minFilter!==sn&&I.minFilter!==yt}function p(I){i.generateMipmap(I)}function y(I,R,V,Z,$=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=R;if(R===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),R===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),R===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),R===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),R===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),R===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),R===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),R===i.RGBA){let Ee=$?ko:$e.getTransfer(Z);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Ee===wt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(I,R){let V;return I?R===null||R===Qi||R===Us?V=i.DEPTH24_STENCIL8:R===Bn?V=i.DEPTH32F_STENCIL8:R===wr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qi||R===Us?V=i.DEPTH_COMPONENT24:R===Bn?V=i.DEPTH_COMPONENT32F:R===wr&&(V=i.DEPTH_COMPONENT16),V}function m(I,R){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==yt?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function M(I){let R=I.target;R.removeEventListener("dispose",M),w(R),R.isVideoTexture&&h.delete(R)}function S(I){let R=I.target;R.removeEventListener("dispose",S),E(R)}function w(I){let R=n.get(I);if(R.__webglInit===void 0)return;let V=I.source,Z=d.get(V);if(Z){let $=Z[R.__cacheKey];$.usedTimes--,$.usedTimes===0&&T(I),Object.keys(Z).length===0&&d.delete(V)}n.remove(I)}function T(I){let R=n.get(I);i.deleteTexture(R.__webglTexture);let V=I.source,Z=d.get(V);delete Z[R.__cacheKey],o.memory.textures--}function E(I){let R=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(R.__webglFramebuffer[Z]))for(let $=0;$<R.__webglFramebuffer[Z].length;$++)i.deleteFramebuffer(R.__webglFramebuffer[Z][$]);else i.deleteFramebuffer(R.__webglFramebuffer[Z]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Z])}else{if(Array.isArray(R.__webglFramebuffer))for(let Z=0;Z<R.__webglFramebuffer.length;Z++)i.deleteFramebuffer(R.__webglFramebuffer[Z]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Z=0;Z<R.__webglColorRenderbuffer.length;Z++)R.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Z]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=I.textures;for(let Z=0,$=V.length;Z<$;Z++){let K=n.get(V[Z]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(I)}let b=0;function A(){b=0}function D(){let I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function U(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function N(I,R){let V=n.get(I);if(I.isVideoTexture&&le(I),I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Be(V,I,R);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+R)}function G(I,R){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Be(V,I,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+R)}function F(I,R){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Be(V,I,R);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+R)}function Y(I,R){let V=n.get(I);if(I.version>0&&V.__version!==I.version){X(V,I,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+R)}let k={[Nt]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[ji]:i.MIRRORED_REPEAT},te={[sn]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[xr]:i.LINEAR_MIPMAP_NEAREST,[Vt]:i.LINEAR_MIPMAP_LINEAR},re={[$p]:i.NEVER,[im]:i.ALWAYS,[jp]:i.LESS,[zf]:i.LEQUAL,[Qp]:i.EQUAL,[nm]:i.GEQUAL,[em]:i.GREATER,[tm]:i.NOTEQUAL};function ee(I,R){if(R.type===Bn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===yt||R.magFilter===xr||R.magFilter===ws||R.magFilter===Vt||R.minFilter===yt||R.minFilter===xr||R.minFilter===ws||R.minFilter===Vt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,k[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,k[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,k[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===sn||R.minFilter!==ws&&R.minFilter!==Vt||R.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ce(I,R){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",M));let Z=R.source,$=d.get(Z);$===void 0&&($={},d.set(Z,$));let K=U(R);if(K!==I.__cacheKey){$[K]===void 0&&($[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),$[K].usedTimes++;let Ee=$[I.__cacheKey];Ee!==void 0&&($[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(R)),I.__cacheKey=K,I.__webglTexture=$[K].texture}return V}function Be(I,R,V){let Z=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Z=i.TEXTURE_3D);let $=Ce(I,R),K=R.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+V);let Ee=n.get(K);if(K.version!==Ee.__version||$===!0){t.activeTexture(i.TEXTURE0+V);let fe=$e.getPrimaries($e.workingColorSpace),Me=R.colorSpace===Ci?null:$e.getPrimaries(R.colorSpace),Qe=R.colorSpace===Ci||fe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let se=_(R.image,!1,s.maxTextureSize);se=Le(R,se);let Se=r.convert(R.format,R.colorSpace),ke=r.convert(R.type),Ve=y(R.internalFormat,Se,ke,R.colorSpace,R.isVideoTexture);ee(Z,R);let we,et=R.mipmaps,He=R.isVideoTexture!==!0,_t=Ee.__version===void 0||$===!0,O=K.dataReady,ve=m(R,se);if(R.isDepthTexture)Ve=v(R.format===Ns,R.type),_t&&(He?t.texStorage2D(i.TEXTURE_2D,1,Ve,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ve,se.width,se.height,0,Se,ke,null));else if(R.isDataTexture)if(et.length>0){He&&_t&&t.texStorage2D(i.TEXTURE_2D,ve,Ve,et[0].width,et[0].height);for(let q=0,j=et.length;q<j;q++)we=et[q],He?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,we.width,we.height,Se,ke,we.data):t.texImage2D(i.TEXTURE_2D,q,Ve,we.width,we.height,0,Se,ke,we.data);R.generateMipmaps=!1}else He?(_t&&t.texStorage2D(i.TEXTURE_2D,ve,Ve,se.width,se.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se.width,se.height,Se,ke,se.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,se.width,se.height,0,Se,ke,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){He&&_t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ve,et[0].width,et[0].height,se.depth);for(let q=0,j=et.length;q<j;q++)if(we=et[q],R.format!==An)if(Se!==null)if(He){if(O)if(R.layerUpdates.size>0){let ge=sf(we.width,we.height,R.format,R.type);for(let ye of R.layerUpdates){let tt=we.data.subarray(ye*ge/we.data.BYTES_PER_ELEMENT,(ye+1)*ge/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ye,we.width,we.height,1,Se,tt,0,0)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,we.width,we.height,se.depth,Se,we.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ve,we.width,we.height,se.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,we.width,we.height,se.depth,Se,ke,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ve,we.width,we.height,se.depth,0,Se,ke,we.data)}else{He&&_t&&t.texStorage2D(i.TEXTURE_2D,ve,Ve,et[0].width,et[0].height);for(let q=0,j=et.length;q<j;q++)we=et[q],R.format!==An?Se!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ve,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,we.width,we.height,Se,ke,we.data):t.texImage2D(i.TEXTURE_2D,q,Ve,we.width,we.height,0,Se,ke,we.data)}else if(R.isDataArrayTexture)if(He){if(_t&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ve,se.width,se.height,se.depth),O)if(R.layerUpdates.size>0){let q=sf(se.width,se.height,R.format,R.type);for(let j of R.layerUpdates){let ge=se.data.subarray(j*q/se.data.BYTES_PER_ELEMENT,(j+1)*q/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,se.width,se.height,1,Se,ke,ge)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,ke,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,se.width,se.height,se.depth,0,Se,ke,se.data);else if(R.isData3DTexture)He?(_t&&t.texStorage3D(i.TEXTURE_3D,ve,Ve,se.width,se.height,se.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,ke,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,se.width,se.height,se.depth,0,Se,ke,se.data);else if(R.isFramebufferTexture){if(_t)if(He)t.texStorage2D(i.TEXTURE_2D,ve,Ve,se.width,se.height);else{let q=se.width,j=se.height;for(let ge=0;ge<ve;ge++)t.texImage2D(i.TEXTURE_2D,ge,Ve,q,j,0,Se,ke,null),q>>=1,j>>=1}}else if(et.length>0){if(He&&_t){let q=_e(et[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ve,q.width,q.height)}for(let q=0,j=et.length;q<j;q++)we=et[q],He?O&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Se,ke,we):t.texImage2D(i.TEXTURE_2D,q,Ve,Se,ke,we);R.generateMipmaps=!1}else if(He){if(_t){let q=_e(se);t.texStorage2D(i.TEXTURE_2D,ve,Ve,q.width,q.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,ke,se)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Se,ke,se);x(R)&&p(Z),Ee.__version=K.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function X(I,R,V){if(R.image.length!==6)return;let Z=Ce(I,R),$=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let K=n.get($);if($.version!==K.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);let Ee=$e.getPrimaries($e.workingColorSpace),fe=R.colorSpace===Ci?null:$e.getPrimaries(R.colorSpace),Me=R.colorSpace===Ci||Ee===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Qe=R.isCompressedTexture||R.image[0].isCompressedTexture,se=R.image[0]&&R.image[0].isDataTexture,Se=[];for(let j=0;j<6;j++)!Qe&&!se?Se[j]=_(R.image[j],!0,s.maxCubemapSize):Se[j]=se?R.image[j].image:R.image[j],Se[j]=Le(R,Se[j]);let ke=Se[0],Ve=r.convert(R.format,R.colorSpace),we=r.convert(R.type),et=y(R.internalFormat,Ve,we,R.colorSpace),He=R.isVideoTexture!==!0,_t=K.__version===void 0||Z===!0,O=$.dataReady,ve=m(R,ke);ee(i.TEXTURE_CUBE_MAP,R);let q;if(Qe){He&&_t&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,et,ke.width,ke.height);for(let j=0;j<6;j++){q=Se[j].mipmaps;for(let ge=0;ge<q.length;ge++){let ye=q[ge];R.format!==An?Ve!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,ye.width,ye.height,Ve,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,et,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,0,0,ye.width,ye.height,Ve,we,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge,et,ye.width,ye.height,0,Ve,we,ye.data)}}}else{if(q=R.mipmaps,He&&_t){q.length>0&&ve++;let j=_e(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,et,j.width,j.height)}for(let j=0;j<6;j++)if(se){He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Se[j].width,Se[j].height,Ve,we,Se[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,Se[j].width,Se[j].height,0,Ve,we,Se[j].data);for(let ge=0;ge<q.length;ge++){let tt=q[ge].image[j].image;He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,tt.width,tt.height,Ve,we,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,et,tt.width,tt.height,0,Ve,we,tt.data)}}else{He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ve,we,Se[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,et,Ve,we,Se[j]);for(let ge=0;ge<q.length;ge++){let ye=q[ge];He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,0,0,Ve,we,ye.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ge+1,et,Ve,we,ye.image[j])}}}x(R)&&p(i.TEXTURE_CUBE_MAP),K.__version=$.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function Q(I,R,V,Z,$,K){let Ee=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),Me=y(V.internalFormat,Ee,fe,V.colorSpace);if(!n.get(R).__hasExternalTextures){let se=Math.max(1,R.width>>K),Se=Math.max(1,R.height>>K);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,K,Me,se,Se,R.depth,0,Ee,fe,null):t.texImage2D($,K,Me,se,Se,0,Ee,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,$,n.get(V).__webglTexture,0,ae(R)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,$,n.get(V).__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,R,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){let Z=R.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,K=v(R.stencilBuffer,$),Ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=ae(R);ne(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,K,R.width,R.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,K,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,K,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,I)}else{let Z=R.textures;for(let $=0;$<Z.length;$++){let K=Z[$],Ee=r.convert(K.format,K.colorSpace),fe=r.convert(K.type),Me=y(K.internalFormat,Ee,fe,K.colorSpace),Qe=ae(R);V&&ne(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Me,R.width,R.height):ne(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Me,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(R.depthTexture).__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let Z=n.get(R.depthTexture).__webglTexture,$=ae(R);if(R.depthTexture.format===Rs)ne(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(R.depthTexture.format===Ns)ne(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ne(I){let R=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Z){let $=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),R.__depthDisposeCallback=$}R.__boundDepthTexture=Z}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");oe(R.__webglFramebuffer,I)}else if(V){R.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Z]),R.__webglDepthbuffer[Z]===void 0)R.__webglDepthbuffer[Z]=i.createRenderbuffer(),ue(R.__webglDepthbuffer[Z],I,!1);else{let $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=R.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ue(R.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(I,R,V){let Z=n.get(I);R!==void 0&&Q(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ne(I)}function Fe(I){let R=I.texture,V=n.get(I),Z=n.get(R);I.addEventListener("dispose",S);let $=I.textures,K=I.isWebGLCubeRenderTarget===!0,Ee=$.length>1;if(Ee||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=R.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let Me=0;Me<R.mipmaps.length;Me++)V.__webglFramebuffer[fe][Me]=i.createFramebuffer()}else V.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<R.mipmaps.length;fe++)V.__webglFramebuffer[fe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let fe=0,Me=$.length;fe<Me;fe++){let Qe=n.get($[fe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<$.length;fe++){let Me=$[fe];V.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let Qe=r.convert(Me.format,Me.colorSpace),se=r.convert(Me.type),Se=y(Me.internalFormat,Qe,se,Me.colorSpace,I.isXRRenderTarget===!0),ke=ae(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Se,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ee(i.TEXTURE_CUBE_MAP,R);for(let fe=0;fe<6;fe++)if(R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)Q(V.__webglFramebuffer[fe][Me],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Me);else Q(V.__webglFramebuffer[fe],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);x(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let fe=0,Me=$.length;fe<Me;fe++){let Qe=$[fe],se=n.get(Qe);t.bindTexture(i.TEXTURE_2D,se.__webglTexture),ee(i.TEXTURE_2D,Qe),Q(V.__webglFramebuffer,I,Qe,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),x(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(fe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,Z.__webglTexture),ee(fe,R),R.mipmaps&&R.mipmaps.length>0)for(let Me=0;Me<R.mipmaps.length;Me++)Q(V.__webglFramebuffer[Me],I,R,i.COLOR_ATTACHMENT0,fe,Me);else Q(V.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,fe,0);x(R)&&p(fe),t.unbindTexture()}I.depthBuffer&&Ne(I)}function We(I){let R=I.textures;for(let V=0,Z=R.length;V<Z;V++){let $=R[V];if(x($)){let K=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ee=n.get($).__webglTexture;t.bindTexture(K,Ee),p(K),t.unbindTexture()}}}let J=[],L=[];function he(I){if(I.samples>0){if(ne(I)===!1){let R=I.textures,V=I.width,Z=I.height,$=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(I),fe=R.length>1;if(fe)for(let Me=0;Me<R.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Me=0;Me<R.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let Qe=n.get(R[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,$,i.NEAREST),c===!0&&(J.length=0,L.length=0,J.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(J.push(K),L.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Me=0;Me<R.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Me]);let Qe=n.get(R[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ae(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function le(I){let R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Le(I,R){let V=I.colorSpace,Z=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Kt&&V!==Ci&&($e.getTransfer(V)===wt?(Z!==An||$!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=G,this.setTexture3D=F,this.setTextureCube=Y,this.rebindTextures=Ue,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ne}function u_(i,e){function t(n,s=Ci){let r,o=$e.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.BYTE;if(n===If)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Hr)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===Uf)return i.RGB;if(n===An)return i.RGBA;if(n===Nf)return i.LUMINANCE;if(n===Ff)return i.LUMINANCE_ALPHA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===mi)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===va)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===Uo||n===No||n===Fo||n===Oo)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Hc||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Hc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===Jc||n===$c||n===jc||n===Qc||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===sl||n===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Of||n===ol||n===al||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ut=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f_={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),p=this._getHandJoint(l,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sl=class extends Di{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new Ml,x=t.getContextAttributes(),p=null,y=null,v=[],m=[],M=new ie,S=null,w=new kt;w.layers.enable(1),w.viewport=new st;let T=new kt;T.layers.enable(2),T.viewport=new st;let E=[w,T],b=new yl;b.layers.enable(1),b.layers.enable(2);let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=v[X];return Q===void 0&&(Q=new yr,v[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=v[X];return Q===void 0&&(Q=new yr,v[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=v[X];return Q===void 0&&(Q=new yr,v[X]=Q),Q.getHandSpace()};function U(X){let Q=m.indexOf(X.inputSource);if(Q===-1)return;let ue=v[Q];ue!==void 0&&(ue.update(X.inputSource,X.frame,l||o),ue.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let X=0;X<v.length;X++){let Q=m[X];Q!==null&&(m[X]=null,v[X].disconnect(Q))}A=null,D=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0){let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:An,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let Q=null,ue=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?Ns:Rs,ue=x.stencil?Us:Qi);let Ne={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ne),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:An,type:ci,depthTexture:new jo(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function G(X){for(let Q=0;Q<X.removed.length;Q++){let ue=X.removed[Q],oe=m.indexOf(ue);oe>=0&&(m[oe]=null,v[oe].disconnect(ue))}for(let Q=0;Q<X.added.length;Q++){let ue=X.added[Q],oe=m.indexOf(ue);if(oe===-1){for(let Ue=0;Ue<v.length;Ue++)if(Ue>=m.length){m.push(ue),oe=Ue;break}else if(m[Ue]===null){m[Ue]=ue,oe=Ue;break}if(oe===-1)break}let Ne=v[oe];Ne&&Ne.connect(ue)}}let F=new P,Y=new P;function k(X,Q,ue){F.setFromMatrixPosition(Q.matrixWorld),Y.setFromMatrixPosition(ue.matrixWorld);let oe=F.distanceTo(Y),Ne=Q.projectionMatrix.elements,Ue=ue.projectionMatrix.elements,Fe=Ne[14]/(Ne[10]-1),We=Ne[14]/(Ne[10]+1),J=(Ne[9]+1)/Ne[5],L=(Ne[9]-1)/Ne[5],he=(Ne[8]-1)/Ne[0],ae=(Ue[8]+1)/Ue[0],ne=Fe*he,le=Fe*ae,Le=oe/(-he+ae),_e=Le*-he;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(_e),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ne[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let I=Fe+Le,R=We+Le,V=ne-_e,Z=le+(oe-_e),$=J*We/R*I,K=L*We/R*I;X.projectionMatrix.makePerspective(V,Z,$,K,I,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function te(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ue=X.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ue=_.depthFar)),b.near=T.near=w.near=Q,b.far=T.far=w.far=ue,(A!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,D=b.far);let oe=X.parent,Ne=b.cameras;te(b,oe);for(let Ue=0;Ue<Ne.length;Ue++)te(Ne[Ue],oe);Ne.length===2?k(b,w,T):b.projectionMatrix.copy(w.projectionMatrix),re(X,b,oe)};function re(X,Q,ue){ue===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ue.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Bs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let ee=null;function Ce(X,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;ue.length!==b.cameras.length&&(b.cameras.length=0,oe=!0);for(let Ue=0;Ue<ue.length;Ue++){let Fe=ue[Ue],We=null;if(f!==null)We=f.getViewport(Fe);else{let L=u.getViewSubImage(d,Fe);We=L.viewport,Ue===0&&(e.setRenderTargetTextures(y,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(y))}let J=E[Ue];J===void 0&&(J=new kt,J.layers.enable(Ue),J.viewport=new st,E[Ue]=J),J.matrix.fromArray(Fe.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Fe.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(We.x,We.y,We.width,We.height),Ue===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),oe===!0&&b.cameras.push(J)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Ue=u.getDepthInformation(ue[0]);Ue&&Ue.isValid&&Ue.texture&&_.init(e,Ue,s.renderState)}}for(let ue=0;ue<v.length;ue++){let oe=m[ue],Ne=v[ue];oe!==null&&Ne!==void 0&&Ne.update(oe,Q,l||o)}ee&&ee(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Be=new Gf;Be.setAnimationLoop(Ce),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}},Yi=new kn,m_=new Ge;function g_(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Hf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,y,v,m){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,m)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,y,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Yt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Yt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,m=y.envMapRotation;v&&(x.envMap.value=v,Yi.copy(m),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),x.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Yi)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,y,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=v*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,y){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let y=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let m=v.program;n.uniformBlockBinding(y,m)}function l(y,v){let m=s[y.id];m===void 0&&(g(y),m=h(y),s[y.id]=m,y.addEventListener("dispose",x));let M=v.program;n.updateUBOMapping(y,M);let S=e.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function h(y){let v=u();y.__bindingPointIndex=v;let m=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,m),m}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],m=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,w=m.length;S<w;S++){let T=Array.isArray(m[S])?m[S]:[m[S]];for(let E=0,b=T.length;E<b;E++){let A=T[E];if(f(A,S,E,M)===!0){let D=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],N=0;for(let G=0;G<U.length;G++){let F=U[G],Y=_(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+N,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,m,M){let S=y.value,w=v+"_"+m;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{let T=M[w];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return M[w]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(y){let v=y.uniforms,m=0,M=16;for(let w=0,T=v.length;w<T;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,A=E.length;b<A;b++){let D=E[b],U=Array.isArray(D.value)?D.value:[D.value];for(let N=0,G=U.length;N<G;N++){let F=U[N],Y=_(F),k=m%M,te=k%Y.boundary,re=k+te;m+=te,re!==0&&M-re<Y.storage&&(m+=M-re),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=m,m+=Y.storage}}}let S=m%M;return S>0&&(m+=M-S),y.__size=m,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function x(y){let v=y.target;v.removeEventListener("dispose",x);let m=o.indexOf(v.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Qo=class{constructor(e={}){let{canvas:t=ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,x=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Li,this.toneMappingExposure=1;let v=this,m=!1,M=0,S=0,w=null,T=-1,E=null,b=new st,A=new st,D=null,U=new Te(0),N=0,G=t.width,F=t.height,Y=1,k=null,te=null,re=new st(0,0,G,F),ee=new st(0,0,G,F),Ce=!1,Be=new Er,X=!1,Q=!1,ue=new Ge,oe=new Ge,Ne=new P,Ue=new st,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function J(){return w===null?Y:1}let L=n;function he(C,B){return t.getContext(C,B)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",ye,!1),L===null){let B="webgl2";if(L=he(B,C),L===null)throw he(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ae,ne,le,Le,_e,I,R,V,Z,$,K,Ee,fe,Me,Qe,se,Se,ke,Ve,we,et,He,_t,O;function ve(){ae=new D1(L),ae.init(),He=new u_(L,ae),ne=new E1(L,ae,e,He),le=new c_(L),ne.reverseDepthBuffer&&le.buffers.depth.setReversed(!0),Le=new F1(L),_e=new Kx,I=new h_(L,ae,le,_e,ne,He,Le),R=new C1(v),V=new L1(v),Z=new Gm(L),_t=new T1(L,Z),$=new U1(L,Z,Le,_t),K=new B1(L,$,Z,Le),Ve=new O1(L,ne,I),se=new R1(_e),Ee=new Zx(v,R,V,ae,ne,_t,se),fe=new g_(v,_e),Me=new $x,Qe=new i_(ae),ke=new w1(v,R,V,le,K,d,c),Se=new o_(v,K,ne),O=new x_(L,Le,ne,le),we=new A1(L,ae,Le),et=new N1(L,ae,Le),Le.programs=Ee.programs,v.capabilities=ne,v.extensions=ae,v.properties=_e,v.renderLists=Me,v.shadowMap=Se,v.state=le,v.info=Le}ve();let q=new Sl(v,L);this.xr=q,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ae.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ae.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(G,F,!1))},this.getSize=function(C){return C.set(G,F)},this.setSize=function(C,B,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=C,F=B,t.width=Math.floor(C*Y),t.height=Math.floor(B*Y),H===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(G*Y,F*Y).floor()},this.setDrawingBufferSize=function(C,B,H){G=C,F=B,Y=H,t.width=Math.floor(C*H),t.height=Math.floor(B*H),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,B,H,W){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,B,H,W),le.viewport(b.copy(re).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,B,H,W){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,B,H,W),le.scissor(A.copy(ee).multiplyScalar(Y).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){le.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){te=C},this.getClearColor=function(C){return C.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(C=!0,B=!0,H=!0){let W=0;if(C){let z=!1;if(w!==null){let ce=w.texture.format;z=ce===Jl||ce===Kl||ce===Zl}if(z){let ce=w.texture.type,xe=ce===ci||ce===Qi||ce===wr||ce===Us||ce===ql||ce===Yl,Ae=ke.getClearColor(),Re=ke.getClearAlpha(),Oe=Ae.r,ze=Ae.g,Ie=Ae.b;xe?(f[0]=Oe,f[1]=ze,f[2]=Ie,f[3]=Re,L.clearBufferuiv(L.COLOR,0,f)):(g[0]=Oe,g[1]=ze,g[2]=Ie,g[3]=Re,L.clearBufferiv(L.COLOR,0,g))}else W|=L.COLOR_BUFFER_BIT}B&&(W|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),H&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Me.dispose(),Qe.dispose(),_e.dispose(),R.dispose(),V.dispose(),K.dispose(),_t.dispose(),O.dispose(),Ee.dispose(),q.dispose(),q.removeEventListener("sessionstart",$h),q.removeEventListener("sessionend",jh),Vi.stop()};function j(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;let C=Le.autoReset,B=Se.enabled,H=Se.autoUpdate,W=Se.needsUpdate,z=Se.type;ve(),Le.autoReset=C,Se.enabled=B,Se.autoUpdate=H,Se.needsUpdate=W,Se.type=z}function ye(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function tt(C){let B=C.target;B.removeEventListener("dispose",tt),Bt(B)}function Bt(C){un(C),_e.remove(C)}function un(C){let B=_e.get(C).programs;B!==void 0&&(B.forEach(function(H){Ee.releaseProgram(H)}),C.isShaderMaterial&&Ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,H,W,z,ce){B===null&&(B=Fe);let xe=z.isMesh&&z.matrixWorld.determinant()<0,Ae=pp(C,B,H,W,z);le.setMaterial(W,xe);let Re=H.index,Oe=1;if(W.wireframe===!0){if(Re=$.getWireframeAttribute(H),Re===void 0)return;Oe=2}let ze=H.drawRange,Ie=H.attributes.position,lt=ze.start*Oe,bt=(ze.start+ze.count)*Oe;ce!==null&&(lt=Math.max(lt,ce.start*Oe),bt=Math.min(bt,(ce.start+ce.count)*Oe)),Re!==null?(lt=Math.max(lt,0),bt=Math.min(bt,Re.count)):Ie!=null&&(lt=Math.max(lt,0),bt=Math.min(bt,Ie.count));let It=bt-lt;if(It<0||It===1/0)return;_t.setup(z,W,Ae,H,Re);let _n,ot=we;if(Re!==null&&(_n=Z.get(Re),ot=et,ot.setIndex(_n)),z.isMesh)W.wireframe===!0?(le.setLineWidth(W.wireframeLinewidth*J()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(z.isLine){let De=W.linewidth;De===void 0&&(De=1),le.setLineWidth(De*J()),z.isLineSegments?ot.setMode(L.LINES):z.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else z.isPoints?ot.setMode(L.POINTS):z.isSprite&&ot.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ot.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let De=z._multiDrawStarts,Qt=z._multiDrawCounts,at=z._multiDrawCount,Dn=Re?Z.get(Re).bytesPerElement:1,cs=_e.get(W).currentProgram.getUniforms();for(let vn=0;vn<at;vn++)cs.setValue(L,"_gl_DrawID",vn),ot.render(De[vn]/Dn,Qt[vn])}else if(z.isInstancedMesh)ot.renderInstances(lt,It,z.count);else if(H.isInstancedBufferGeometry){let De=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Qt=Math.min(H.instanceCount,De);ot.renderInstances(lt,It,Qt)}else ot.render(lt,It)};function it(C,B,H){C.transparent===!0&&C.side===ct&&C.forceSinglePass===!1?(C.side=Yt,C.needsUpdate=!0,no(C,B,H),C.side=qn,C.needsUpdate=!0,no(C,B,H),C.side=ct):no(C,B,H)}this.compile=function(C,B,H=null){H===null&&(H=C),x=Qe.get(H),x.init(B),y.push(x),H.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(x.pushLight(z),z.castShadow&&x.pushShadow(z))}),C!==H&&C.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(x.pushLight(z),z.castShadow&&x.pushShadow(z))}),x.setupLights();let W=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ce=z.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let Ae=ce[xe];it(Ae,H,z),W.add(Ae)}else it(ce,H,z),W.add(ce)}),y.pop(),x=null,W},this.compileAsync=function(C,B,H=null){let W=this.compile(C,B,H);return new Promise(z=>{function ce(){if(W.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&W.delete(xe)}),W.size===0){z(C);return}setTimeout(ce,10)}ae.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let fn=null;function $n(C){fn&&fn(C)}function $h(){Vi.stop()}function jh(){Vi.start()}let Vi=new Gf;Vi.setAnimationLoop($n),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(C){fn=C,q.setAnimationLoop(C),C===null?Vi.stop():Vi.start()},q.addEventListener("sessionstart",$h),q.addEventListener("sessionend",jh),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,B,w),x=Qe.get(C,y.length),x.init(B),y.push(x),oe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Be.setFromProjectionMatrix(oe),Q=this.localClippingEnabled,X=se.init(this.clippingPlanes,Q),_=Me.get(C,p.length),_.init(),p.push(_),q.enabled===!0&&q.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();ce!==null&&ka(ce,B,-1/0,v.sortObjects)}ka(C,B,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(k,te),We=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,We&&ke.addToRenderList(_,C),this.info.render.frame++,X===!0&&se.beginShadows();let H=x.state.shadowsArray;Se.render(H,C,B),X===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=_.opaque,z=_.transmissive;if(x.setupLights(),B.isArrayCamera){let ce=B.cameras;if(z.length>0)for(let xe=0,Ae=ce.length;xe<Ae;xe++){let Re=ce[xe];eu(W,z,C,Re)}We&&ke.render(C);for(let xe=0,Ae=ce.length;xe<Ae;xe++){let Re=ce[xe];Qh(_,C,Re,Re.viewport)}}else z.length>0&&eu(W,z,C,B),We&&ke.render(C),Qh(_,C,B);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(v,C,B),_t.resetDefaultState(),T=-1,E=null,y.pop(),y.length>0?(x=y[y.length-1],X===!0&&se.setGlobalState(v.clippingPlanes,x.state.camera)):x=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ka(C,B,H,W){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)H=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Be.intersectsSprite(C)){W&&Ue.setFromMatrixPosition(C.matrixWorld).applyMatrix4(oe);let xe=K.update(C),Ae=C.material;Ae.visible&&_.push(C,xe,Ae,H,Ue.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Be.intersectsObject(C))){let xe=K.update(C),Ae=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ue.copy(C.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ue.copy(xe.boundingSphere.center)),Ue.applyMatrix4(C.matrixWorld).applyMatrix4(oe)),Array.isArray(Ae)){let Re=xe.groups;for(let Oe=0,ze=Re.length;Oe<ze;Oe++){let Ie=Re[Oe],lt=Ae[Ie.materialIndex];lt&&lt.visible&&_.push(C,xe,lt,H,Ue.z,Ie)}}else Ae.visible&&_.push(C,xe,Ae,H,Ue.z,null)}}let ce=C.children;for(let xe=0,Ae=ce.length;xe<Ae;xe++)ka(ce[xe],B,H,W)}function Qh(C,B,H,W){let z=C.opaque,ce=C.transmissive,xe=C.transparent;x.setupLightsView(H),X===!0&&se.setGlobalState(v.clippingPlanes,H),W&&le.viewport(b.copy(W)),z.length>0&&to(z,B,H),ce.length>0&&to(ce,B,H),xe.length>0&&to(xe,B,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function eu(C,B,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[W.id]===void 0&&(x.state.transmissionRenderTarget[W.id]=new zn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Hr:ci,minFilter:Vt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let ce=x.state.transmissionRenderTarget[W.id],xe=W.viewport||b;ce.setSize(xe.z,xe.w);let Ae=v.getRenderTarget();v.setRenderTarget(ce),v.getClearColor(U),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),We&&ke.render(H);let Re=v.toneMapping;v.toneMapping=Li;let Oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),x.setupLightsView(W),X===!0&&se.setGlobalState(v.clippingPlanes,W),to(C,H,W),I.updateMultisampleRenderTarget(ce),I.updateRenderTargetMipmap(ce),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ie=0,lt=B.length;Ie<lt;Ie++){let bt=B[Ie],It=bt.object,_n=bt.geometry,ot=bt.material,De=bt.group;if(ot.side===ct&&It.layers.test(W.layers)){let Qt=ot.side;ot.side=Yt,ot.needsUpdate=!0,tu(It,H,W,_n,ot,De),ot.side=Qt,ot.needsUpdate=!0,ze=!0}}ze===!0&&(I.updateMultisampleRenderTarget(ce),I.updateRenderTargetMipmap(ce))}v.setRenderTarget(Ae),v.setClearColor(U,N),Oe!==void 0&&(W.viewport=Oe),v.toneMapping=Re}function to(C,B,H){let W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ce=C.length;z<ce;z++){let xe=C[z],Ae=xe.object,Re=xe.geometry,Oe=W===null?xe.material:W,ze=xe.group;Ae.layers.test(H.layers)&&tu(Ae,B,H,Re,Oe,ze)}}function tu(C,B,H,W,z,ce){C.onBeforeRender(v,B,H,W,z,ce),C.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(v,B,H,W,C,ce),z.transparent===!0&&z.side===ct&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,v.renderBufferDirect(H,B,W,z,C,ce),z.side=qn,z.needsUpdate=!0,v.renderBufferDirect(H,B,W,z,C,ce),z.side=ct):v.renderBufferDirect(H,B,W,z,C,ce),C.onAfterRender(v,B,H,W,z,ce)}function no(C,B,H){B.isScene!==!0&&(B=Fe);let W=_e.get(C),z=x.state.lights,ce=x.state.shadowsArray,xe=z.state.version,Ae=Ee.getParameters(C,z.state,ce,B,H),Re=Ee.getProgramCacheKey(Ae),Oe=W.programs;W.environment=C.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(C.isMeshStandardMaterial?V:R).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",tt),Oe=new Map,W.programs=Oe);let ze=Oe.get(Re);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===xe)return iu(C,Ae),ze}else Ae.uniforms=Ee.getUniforms(C),C.onBeforeCompile(Ae,v),ze=Ee.acquireProgram(Ae,Re),Oe.set(Re,ze),W.uniforms=Ae.uniforms;let Ie=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ie.clippingPlanes=se.uniform),iu(C,Ae),W.needsLights=gp(C),W.lightsStateVersion=xe,W.needsLights&&(Ie.ambientLightColor.value=z.state.ambient,Ie.lightProbe.value=z.state.probe,Ie.directionalLights.value=z.state.directional,Ie.directionalLightShadows.value=z.state.directionalShadow,Ie.spotLights.value=z.state.spot,Ie.spotLightShadows.value=z.state.spotShadow,Ie.rectAreaLights.value=z.state.rectArea,Ie.ltc_1.value=z.state.rectAreaLTC1,Ie.ltc_2.value=z.state.rectAreaLTC2,Ie.pointLights.value=z.state.point,Ie.pointLightShadows.value=z.state.pointShadow,Ie.hemisphereLights.value=z.state.hemi,Ie.directionalShadowMap.value=z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ie.spotShadowMap.value=z.state.spotShadowMap,Ie.spotLightMatrix.value=z.state.spotLightMatrix,Ie.spotLightMap.value=z.state.spotLightMap,Ie.pointShadowMap.value=z.state.pointShadowMap,Ie.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function nu(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Ps.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function iu(C,B){let H=_e.get(C);H.outputColorSpace=B.outputColorSpace,H.batching=B.batching,H.batchingColor=B.batchingColor,H.instancing=B.instancing,H.instancingColor=B.instancingColor,H.instancingMorph=B.instancingMorph,H.skinning=B.skinning,H.morphTargets=B.morphTargets,H.morphNormals=B.morphNormals,H.morphColors=B.morphColors,H.morphTargetsCount=B.morphTargetsCount,H.numClippingPlanes=B.numClippingPlanes,H.numIntersection=B.numClipIntersection,H.vertexAlphas=B.vertexAlphas,H.vertexTangents=B.vertexTangents,H.toneMapping=B.toneMapping}function pp(C,B,H,W,z){B.isScene!==!0&&(B=Fe),I.resetTextureUnits();let ce=B.fog,xe=W.isMeshStandardMaterial?B.environment:null,Ae=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Kt,Re=(W.isMeshStandardMaterial?V:R).get(W.envMap||xe),Oe=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,ze=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ie=!!H.morphAttributes.position,lt=!!H.morphAttributes.normal,bt=!!H.morphAttributes.color,It=Li;W.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(It=v.toneMapping);let _n=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=_n!==void 0?_n.length:0,De=_e.get(W),Qt=x.state.lights;if(X===!0&&(Q===!0||C!==E)){let wn=C===E&&W.id===T;se.setState(W,C,wn)}let at=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Qt.state.version||De.outputColorSpace!==Ae||z.isBatchedMesh&&De.batching===!1||!z.isBatchedMesh&&De.batching===!0||z.isBatchedMesh&&De.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&De.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&De.instancing===!1||!z.isInstancedMesh&&De.instancing===!0||z.isSkinnedMesh&&De.skinning===!1||!z.isSkinnedMesh&&De.skinning===!0||z.isInstancedMesh&&De.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&De.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&De.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&De.instancingMorph===!1&&z.morphTexture!==null||De.envMap!==Re||W.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==Oe||De.vertexTangents!==ze||De.morphTargets!==Ie||De.morphNormals!==lt||De.morphColors!==bt||De.toneMapping!==It||De.morphTargetsCount!==ot)&&(at=!0):(at=!0,De.__version=W.version);let Dn=De.currentProgram;at===!0&&(Dn=no(W,B,z));let cs=!1,vn=!1,Va=!1,Ut=Dn.getUniforms(),Si=De.uniforms;if(le.useProgram(Dn.program)&&(cs=!0,vn=!0,Va=!0),W.id!==T&&(T=W.id,vn=!0),cs||E!==C){ne.reverseDepthBuffer?(ue.copy(C.projectionMatrix),Sm(ue),bm(ue),Ut.setValue(L,"projectionMatrix",ue)):Ut.setValue(L,"projectionMatrix",C.projectionMatrix),Ut.setValue(L,"viewMatrix",C.matrixWorldInverse);let wn=Ut.map.cameraPosition;wn!==void 0&&wn.setValue(L,Ne.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&Ut.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ut.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,vn=!0,Va=!0)}if(z.isSkinnedMesh){Ut.setOptional(L,z,"bindMatrix"),Ut.setOptional(L,z,"bindMatrixInverse");let wn=z.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ut.setValue(L,"boneTexture",wn.boneTexture,I))}z.isBatchedMesh&&(Ut.setOptional(L,z,"batchingTexture"),Ut.setValue(L,"batchingTexture",z._matricesTexture,I),Ut.setOptional(L,z,"batchingIdTexture"),Ut.setValue(L,"batchingIdTexture",z._indirectTexture,I),Ut.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Ut.setValue(L,"batchingColorTexture",z._colorsTexture,I));let Ha=H.morphAttributes;if((Ha.position!==void 0||Ha.normal!==void 0||Ha.color!==void 0)&&Ve.update(z,H,Dn),(vn||De.receiveShadow!==z.receiveShadow)&&(De.receiveShadow=z.receiveShadow,Ut.setValue(L,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Si.envMap.value=Re,Si.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(Si.envMapIntensity.value=B.environmentIntensity),vn&&(Ut.setValue(L,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&mp(Si,Va),ce&&W.fog===!0&&fe.refreshFogUniforms(Si,ce),fe.refreshMaterialUniforms(Si,W,Y,F,x.state.transmissionRenderTarget[C.id]),Ps.upload(L,nu(De),Si,I)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ps.upload(L,nu(De),Si,I),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ut.setValue(L,"center",z.center),Ut.setValue(L,"modelViewMatrix",z.modelViewMatrix),Ut.setValue(L,"normalMatrix",z.normalMatrix),Ut.setValue(L,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let wn=W.uniformsGroups;for(let Ga=0,xp=wn.length;Ga<xp;Ga++){let su=wn[Ga];O.update(su,Dn),O.bind(su,Dn)}}return Dn}function mp(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function gp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,B,H){_e.get(C.texture).__webglTexture=B,_e.get(C.depthTexture).__webglTexture=H;let W=_e.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let H=_e.get(C);H.__webglFramebuffer=B,H.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,H=0){w=C,M=B,S=H;let W=!0,z=null,ce=!1,xe=!1;if(C){let Re=_e.get(C);if(Re.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Re.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Re.__hasExternalTextures)I.rebindTextures(C,_e.get(C.texture).__webglTexture,_e.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ie=C.depthTexture;if(Re.__boundDepthTexture!==Ie){if(Ie!==null&&_e.has(Ie)&&(C.width!==Ie.image.width||C.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);let ze=_e.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?z=ze[B][H]:z=ze[B],ce=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?z=_e.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[H]:z=ze,b.copy(C.viewport),A.copy(C.scissor),D=C.scissorTest}else b.copy(re).multiplyScalar(Y).floor(),A.copy(ee).multiplyScalar(Y).floor(),D=Ce;if(le.bindFramebuffer(L.FRAMEBUFFER,z)&&W&&le.drawBuffers(C,z),le.viewport(b),le.scissor(A),le.setScissorTest(D),ce){let Re=_e.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Re.__webglTexture,H)}else if(xe){let Re=_e.get(C.texture),Oe=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Re.__webglTexture,H||0,Oe)}T=-1},this.readRenderTargetPixels=function(C,B,H,W,z,ce,xe){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xe!==void 0&&(Ae=Ae[xe]),Ae){le.bindFramebuffer(L.FRAMEBUFFER,Ae);try{let Re=C.texture,Oe=Re.format,ze=Re.type;if(!ne.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-W&&H>=0&&H<=C.height-z&&L.readPixels(B,H,W,z,He.convert(Oe),He.convert(ze),ce)}finally{let Re=w!==null?_e.get(w).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(C,B,H,W,z,ce,xe){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=_e.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xe!==void 0&&(Ae=Ae[xe]),Ae){let Re=C.texture,Oe=Re.format,ze=Re.type;if(!ne.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-W&&H>=0&&H<=C.height-z){le.bindFramebuffer(L.FRAMEBUFFER,Ae);let Ie=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ie),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(B,H,W,z,He.convert(Oe),He.convert(ze),0);let lt=w!==null?_e.get(w).__webglFramebuffer:null;le.bindFramebuffer(L.FRAMEBUFFER,lt);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Mm(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ie),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(Ie),L.deleteSync(bt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,H=0){C.isTexture!==!0&&(zo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let W=Math.pow(2,-H),z=Math.floor(C.image.width*W),ce=Math.floor(C.image.height*W),xe=B!==null?B.x:0,Ae=B!==null?B.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,xe,Ae,z,ce),le.unbindTexture()},this.copyTextureToTexture=function(C,B,H=null,W=null,z=0){C.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],B=arguments[2],z=arguments[3]||0,H=null);let ce,xe,Ae,Re,Oe,ze;H!==null?(ce=H.max.x-H.min.x,xe=H.max.y-H.min.y,Ae=H.min.x,Re=H.min.y):(ce=C.image.width,xe=C.image.height,Ae=0,Re=0),W!==null?(Oe=W.x,ze=W.y):(Oe=0,ze=0);let Ie=He.convert(B.format),lt=He.convert(B.type);I.setTexture2D(B,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let bt=L.getParameter(L.UNPACK_ROW_LENGTH),It=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_n=L.getParameter(L.UNPACK_SKIP_PIXELS),ot=L.getParameter(L.UNPACK_SKIP_ROWS),De=L.getParameter(L.UNPACK_SKIP_IMAGES),Qt=C.isCompressedTexture?C.mipmaps[z]:C.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ae),L.pixelStorei(L.UNPACK_SKIP_ROWS,Re),C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,Oe,ze,ce,xe,Ie,lt,Qt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,Oe,ze,Qt.width,Qt.height,Ie,Qt.data):L.texSubImage2D(L.TEXTURE_2D,z,Oe,ze,ce,xe,Ie,lt,Qt),L.pixelStorei(L.UNPACK_ROW_LENGTH,bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_n),L.pixelStorei(L.UNPACK_SKIP_ROWS,ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,De),z===0&&B.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),le.unbindTexture()},this.copyTextureToTexture3D=function(C,B,H=null,W=null,z=0){C.isTexture!==!0&&(zo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,W=arguments[1]||null,C=arguments[2],B=arguments[3],z=arguments[4]||0);let ce,xe,Ae,Re,Oe,ze,Ie,lt,bt,It=C.isCompressedTexture?C.mipmaps[z]:C.image;H!==null?(ce=H.max.x-H.min.x,xe=H.max.y-H.min.y,Ae=H.max.z-H.min.z,Re=H.min.x,Oe=H.min.y,ze=H.min.z):(ce=It.width,xe=It.height,Ae=It.depth,Re=0,Oe=0,ze=0),W!==null?(Ie=W.x,lt=W.y,bt=W.z):(Ie=0,lt=0,bt=0);let _n=He.convert(B.format),ot=He.convert(B.type),De;if(B.isData3DTexture)I.setTexture3D(B,0),De=L.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)I.setTexture2DArray(B,0),De=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);let Qt=L.getParameter(L.UNPACK_ROW_LENGTH),at=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Dn=L.getParameter(L.UNPACK_SKIP_PIXELS),cs=L.getParameter(L.UNPACK_SKIP_ROWS),vn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),L.pixelStorei(L.UNPACK_SKIP_ROWS,Oe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze),C.isDataTexture||C.isData3DTexture?L.texSubImage3D(De,z,Ie,lt,bt,ce,xe,Ae,_n,ot,It.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(De,z,Ie,lt,bt,ce,xe,Ae,_n,It.data):L.texSubImage3D(De,z,Ie,lt,bt,ce,xe,Ae,_n,ot,It),L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,at),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,cs),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vn),z===0&&B.generateMipmaps&&L.generateMipmap(De),le.unbindTexture()},this.initRenderTarget=function(C){_e.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){M=0,S=0,w=null,le.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jl?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===Ma?"display-p3":"srgb"}},Hs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var li=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new P,Cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=On(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var rf=new P,of=new st,af=new st,__=new P,cf=new Ge,wo=new P,_c=new hn,lf=new Ge,vc=new zs,ea=class extends be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(s),e.ray.intersectsSphere(_c)!==!1&&(lf.copy(s).invert(),vc.copy(e.ray).applyMatrix4(lf),!(this.boundingBox!==null&&vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;of.fromBufferAttribute(s.attributes.skinIndex,e),af.fromBufferAttribute(s.attributes.skinWeight,e),rf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=af.getComponent(r);if(o!==0){let a=of.getComponent(r);cf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(__.copy(rf).applyMatrix4(cf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Pr=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pn=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=sn,h=sn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hf=new Ge,v_=new Ge,ta=class i{constructor(e=[],t=[]){this.uuid=En(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:v_;hf.multiplyMatrices(a,t[r]),hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pn(t,e,e,An,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pr),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ns=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Ge,uf=new Ge,To=[],ff=new ln,y_=new Ge,fr=new be,dr=new hn,na=class extends be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,y_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),ff.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),dr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),uf.multiplyMatrices(n,bs),fr.matrixWorld=uf,fr.raycast(e,To);for(let o=0,a=To.length;o<a;o++){let c=To[o];c.instanceId=r,c.object=this,t.push(c)}To.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pn(new Float32Array(s*this.count),s,this.count,mi,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ir=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new P,sa=new P,df=new Ge,pr=new zs,Ao=new hn,yc=new P,pf=new P,Gs=class extends Rt{constructor(e=new rt,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ia.fromBufferAttribute(t,s-1),sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,e.ray.intersectsSphere(Ao)===!1)return;df.copy(s).invert(),pr.copy(e.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,x=g-1;_<x;_+=l){let p=h.getX(_),y=h.getX(_+1),v=Eo(this,e,pr,c,p,y);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),x=h.getX(f),p=Eo(this,e,pr,c,_,x);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,x=g-1;_<x;_+=l){let p=Eo(this,e,pr,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=Eo(this,e,pr,c,g-1,f);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Eo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ia.fromBufferAttribute(o,s),sa.fromBufferAttribute(o,r),t.distanceSqToSegment(ia,sa,yc,pf)>n)return;yc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yc);if(!(c<e.near||c>e.far))return{distance:c,point:pf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var mf=new P,gf=new P,ra=class extends Gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)mf.fromBufferAttribute(t,s),gf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mf.distanceTo(gf);e.setAttribute("lineDistance",new Pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oa=class extends Gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xf=new Ge,bl=new zs,Ro=new hn,Co=new P,aa=class extends Rt{constructor(e=new rt,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;xf.copy(s).invert(),bl.copy(e.ray).applyMatrix4(xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let x=l.getX(g);Co.fromBufferAttribute(u,x),_f(Co,x,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Co.fromBufferAttribute(u,g),_f(Co,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _f(i,e,t,n,s,r,o){let a=bl.distanceSqToPoint(i);if(a<t){let c=new P;bl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Tt=class extends Zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ie:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,c=new Ge;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(qt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends Dr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Po=new P,Mc=new th,Sc=new th,bc=new th,nt=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),l=Po);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),Mc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,x),Sc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,x),bc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,x)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Sc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),bc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Mc.calc(c),Sc.calc(c),bc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function M_(i,e){let t=1-i;return t*t*e}function S_(i,e){return 2*(1-i)*i*e}function b_(i,e){return i*i*e}function Mr(i,e,t,n){return M_(i,e)+S_(i,t)+b_(i,n)}function w_(i,e){let t=1-i;return t*t*t*e}function T_(i,e){let t=1-i;return 3*t*t*i*e}function A_(i,e){return 3*(1-i)*i*i*e}function E_(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return w_(i,e)+T_(i,t)+A_(i,n)+E_(i,s)}var ca=class extends Rn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends Rn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y),Sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Rn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ur=class extends Rn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Rn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Rn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y),Mr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(vf(a,c.x,l.x,h.x,u.x),vf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:nt,CubicBezierCurve:ca,CubicBezierCurve3:Tl,EllipseCurve:Dr,LineCurve:la,LineCurve3:Ur,QuadraticBezierCurve:Ws,QuadraticBezierCurve3:ha,SplineCurve:ua}),Nr=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fa[s.type]().fromJSON(s))}return this}},Xs=class extends Nr{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ws(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ca(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Dr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var qs=class i extends rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rn=class i extends rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],x=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function y(){let m=new P,M=new P,S=0,w=(t-e)/n;for(let T=0;T<=r;T++){let E=[],b=T/r,A=b*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,N=U*c+a,G=Math.sin(N),F=Math.cos(N);M.x=A*G,M.y=-b*n+x,M.z=A*F,u.push(M.x,M.y,M.z),m.set(G,w,F).normalize(),d.push(m.x,m.y,m.z),f.push(U,1-b),E.push(g++)}_.push(E)}for(let T=0;T<s;T++)for(let E=0;E<r;E++){let b=_[E][T],A=_[E+1][T],D=_[E+1][T+1],U=_[E][T+1];e>0&&(h.push(b,A,U),S+=3),t>0&&(h.push(A,D,U),S+=3)}l.addGroup(p,S,0),p+=S}function v(m){let M=g,S=new ie,w=new P,T=0,E=m===!0?e:t,b=m===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,x*b,0),d.push(0,b,0),f.push(.5,.5),g++;let A=g;for(let D=0;D<=s;D++){let N=D/s*c+a,G=Math.cos(N),F=Math.sin(N);w.x=E*F,w.y=x*b,w.z=E*G,u.push(w.x,w.y,w.z),d.push(0,b,0),S.x=G*.5+.5,S.y=F*.5*b+.5,f.push(S.x,S.y),g++}for(let D=0;D<s;D++){let U=M+D,N=A+D;m===!0?h.push(N,N+1,U):h.push(N+1,N,U),T+=3}l.addGroup(p,T,m===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Al=class i extends rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new P,m=new P,M=new P;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],m),f(t[S+2],M),c(v,m,M,y)}function c(y,v,m,M){let S=M+1,w=[];for(let T=0;T<=S;T++){w[T]=[];let E=y.clone().lerp(m,T/S),b=v.clone().lerp(m,T/S),A=S-T;for(let D=0;D<=A;D++)D===0&&T===S?w[T][D]=E:w[T][D]=E.clone().lerp(b,D/A)}for(let T=0;T<S;T++)for(let E=0;E<2*(S-T)-1;E++){let b=Math.floor(E/2);E%2===0?(d(w[T][b+1]),d(w[T+1][b]),d(w[T][b])):(d(w[T][b+1]),d(w[T+1][b+1]),d(w[T+1][b]))}}function l(y){let v=new P;for(let m=0;m<r.length;m+=3)v.x=r[m+0],v.y=r[m+1],v.z=r[m+2],v.normalize().multiplyScalar(y),r[m+0]=v.x,r[m+1]=v.y,r[m+2]=v.z}function h(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let m=x(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(m,1-M)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],m=o[y+2],M=o[y+4],S=Math.max(v,m,M),w=Math.min(v,m,M);S>.9&&w<.1&&(v<.2&&(o[y+0]+=1),m<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let m=y*3;v.x=e[m+0],v.y=e[m+1],v.z=e[m+2]}function g(){let y=new P,v=new P,m=new P,M=new P,S=new ie,w=new ie,T=new ie;for(let E=0,b=0;E<r.length;E+=9,b+=6){y.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),m.set(r[E+6],r[E+7],r[E+8]),S.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),M.copy(y).add(v).add(m).divideScalar(3);let A=x(M);_(S,b+0,y,A),_(w,b+2,v,A),_(T,b+4,m,A)}}function _(y,v,m,M){M<0&&y.x===1&&(o[v]=y.x-1),m.x===0&&m.z===0&&(o[v]=M/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Fr=class extends Xs{constructor(e){super(e),this.uuid=En(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xs().fromJSON(s))}return this}},R_={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Zf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=D_(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Or(r,o,t,a,c,f,0),o}};function Zf(i,e,t,n,s){let r,o;if(s===W_(i,e,t,n)>0)for(r=e;r<t;r+=n)o=yf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=yf(r,i[r],i[r+1],o);return o&&ba(o,o.next)&&(zr(o),o=o.next),o}function is(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ba(t,t.next)||Et(t.prev,t,t.next)===0)){if(zr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Or(i,e,t,n,s,r,o){if(!i)return;!o&&r&&B_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?P_(i,n,s,r):C_(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=I_(is(i),e,t),Or(i,e,t,n,s,r,2)):o===2&&L_(i,e,t,n,s,r):Or(is(i),e,t,n,s,r,1);break}}}function C_(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&As(s,a,r,c,o,l,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function P_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Et(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,x=h>u?h>d?h:d:u>d?u:d,p=El(f,g,e,t,n),y=El(_,x,e,t,n),v=i.prevZ,m=i.nextZ;for(;v&&v.z>=p&&m&&m.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&As(a,h,c,u,l,d,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,m.x>=f&&m.x<=_&&m.y>=g&&m.y<=x&&m!==s&&m!==o&&As(a,h,c,u,l,d,m.x,m.y)&&Et(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==o&&As(a,h,c,u,l,d,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;m&&m.z<=y;){if(m.x>=f&&m.x<=_&&m.y>=g&&m.y<=x&&m!==s&&m!==o&&As(a,h,c,u,l,d,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function I_(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ba(s,r)&&Kf(s,n,n.next,r)&&Br(s,r)&&Br(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function L_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&V_(o,a)){let c=Jf(o,a);o=is(o,o.next),c=is(c,c.next),Or(o,e,t,n,s,r,0),Or(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function D_(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Zf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(k_(l));for(s.sort(U_),r=0;r<s.length;r++)t=N_(s[r],t);return t}function U_(i,e){return i.x-e.x}function N_(i,e){let t=F_(i,e);if(!t)return e;let n=Jf(t,i);return is(n,n.next),is(t,t.next)}function F_(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&As(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Br(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&O_(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function O_(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function B_(i,e,t,n){let s=i;do s.z===0&&(s.z=El(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z_(s)}function z_(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function El(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function k_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function As(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function V_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!H_(i,e)&&(Br(i,e)&&Br(e,i)&&G_(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||ba(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ba(i,e){return i.x===e.x&&i.y===e.y}function Kf(i,e,t,n){let s=Lo(Et(i,e,t)),r=Lo(Et(i,e,n)),o=Lo(Et(t,n,i)),a=Lo(Et(t,n,e));return!!(s!==r&&o!==a||s===0&&Io(i,t,e)||r===0&&Io(i,n,e)||o===0&&Io(t,i,n)||a===0&&Io(t,e,n))}function Io(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Lo(i){return i>0?1:i<0?-1:0}function H_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Kf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Br(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function G_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jf(i,e){let t=new Rl(i.i,i.x,i.y),n=new Rl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yf(i,e,t,n){let s=new Rl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function W_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var br=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Mf(e),Sf(n,e);let o=e.length;t.forEach(Mf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Sf(n,t[c]);let a=R_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Mf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Sf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var da=class i extends rt{constructor(e=new Fr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:X_,v,m=!1,M,S,w,T;p&&(v=p.getSpacedPoints(h),m=!0,d=!1,M=p.computeFrenetFrames(h,!1),S=new P,w=new P,T=new P),d||(x=0,f=0,g=0,_=0);let E=a.extractPoints(l),b=E.shape,A=E.holes;if(!br.isClockWise(b)){b=b.reverse();for(let J=0,L=A.length;J<L;J++){let he=A[J];br.isClockWise(he)&&(A[J]=he.reverse())}}let U=br.triangulateShape(b,A),N=b;for(let J=0,L=A.length;J<L;J++){let he=A[J];b=b.concat(he)}function G(J,L,he){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(L,he)}let F=b.length,Y=U.length;function k(J,L,he){let ae,ne,le,Le=J.x-L.x,_e=J.y-L.y,I=he.x-J.x,R=he.y-J.y,V=Le*Le+_e*_e,Z=Le*R-_e*I;if(Math.abs(Z)>Number.EPSILON){let $=Math.sqrt(V),K=Math.sqrt(I*I+R*R),Ee=L.x-_e/$,fe=L.y+Le/$,Me=he.x-R/K,Qe=he.y+I/K,se=((Me-Ee)*R-(Qe-fe)*I)/(Le*R-_e*I);ae=Ee+Le*se-J.x,ne=fe+_e*se-J.y;let Se=ae*ae+ne*ne;if(Se<=2)return new ie(ae,ne);le=Math.sqrt(Se/2)}else{let $=!1;Le>Number.EPSILON?I>Number.EPSILON&&($=!0):Le<-Number.EPSILON?I<-Number.EPSILON&&($=!0):Math.sign(_e)===Math.sign(R)&&($=!0),$?(ae=-_e,ne=Le,le=Math.sqrt(V)):(ae=Le,ne=_e,le=Math.sqrt(V/2))}return new ie(ae/le,ne/le)}let te=[];for(let J=0,L=N.length,he=L-1,ae=J+1;J<L;J++,he++,ae++)he===L&&(he=0),ae===L&&(ae=0),te[J]=k(N[J],N[he],N[ae]);let re=[],ee,Ce=te.concat();for(let J=0,L=A.length;J<L;J++){let he=A[J];ee=[];for(let ae=0,ne=he.length,le=ne-1,Le=ae+1;ae<ne;ae++,le++,Le++)le===ne&&(le=0),Le===ne&&(Le=0),ee[ae]=k(he[ae],he[le],he[Le]);re.push(ee),Ce=Ce.concat(ee)}for(let J=0;J<x;J++){let L=J/x,he=f*Math.cos(L*Math.PI/2),ae=g*Math.sin(L*Math.PI/2)+_;for(let ne=0,le=N.length;ne<le;ne++){let Le=G(N[ne],te[ne],ae);oe(Le.x,Le.y,-he)}for(let ne=0,le=A.length;ne<le;ne++){let Le=A[ne];ee=re[ne];for(let _e=0,I=Le.length;_e<I;_e++){let R=G(Le[_e],ee[_e],ae);oe(R.x,R.y,-he)}}}let Be=g+_;for(let J=0;J<F;J++){let L=d?G(b[J],Ce[J],Be):b[J];m?(w.copy(M.normals[0]).multiplyScalar(L.x),S.copy(M.binormals[0]).multiplyScalar(L.y),T.copy(v[0]).add(w).add(S),oe(T.x,T.y,T.z)):oe(L.x,L.y,0)}for(let J=1;J<=h;J++)for(let L=0;L<F;L++){let he=d?G(b[L],Ce[L],Be):b[L];m?(w.copy(M.normals[J]).multiplyScalar(he.x),S.copy(M.binormals[J]).multiplyScalar(he.y),T.copy(v[J]).add(w).add(S),oe(T.x,T.y,T.z)):oe(he.x,he.y,u/h*J)}for(let J=x-1;J>=0;J--){let L=J/x,he=f*Math.cos(L*Math.PI/2),ae=g*Math.sin(L*Math.PI/2)+_;for(let ne=0,le=N.length;ne<le;ne++){let Le=G(N[ne],te[ne],ae);oe(Le.x,Le.y,u+he)}for(let ne=0,le=A.length;ne<le;ne++){let Le=A[ne];ee=re[ne];for(let _e=0,I=Le.length;_e<I;_e++){let R=G(Le[_e],ee[_e],ae);m?oe(R.x,R.y+v[h-1].y,v[h-1].x+he):oe(R.x,R.y,u+he)}}}X(),Q();function X(){let J=s.length/3;if(d){let L=0,he=F*L;for(let ae=0;ae<Y;ae++){let ne=U[ae];Ne(ne[2]+he,ne[1]+he,ne[0]+he)}L=h+x*2,he=F*L;for(let ae=0;ae<Y;ae++){let ne=U[ae];Ne(ne[0]+he,ne[1]+he,ne[2]+he)}}else{for(let L=0;L<Y;L++){let he=U[L];Ne(he[2],he[1],he[0])}for(let L=0;L<Y;L++){let he=U[L];Ne(he[0]+F*h,he[1]+F*h,he[2]+F*h)}}n.addGroup(J,s.length/3-J,0)}function Q(){let J=s.length/3,L=0;ue(N,L),L+=N.length;for(let he=0,ae=A.length;he<ae;he++){let ne=A[he];ue(ne,L),L+=ne.length}n.addGroup(J,s.length/3-J,1)}function ue(J,L){let he=J.length;for(;--he>=0;){let ae=he,ne=he-1;ne<0&&(ne=J.length-1);for(let le=0,Le=h+x*2;le<Le;le++){let _e=F*le,I=F*(le+1),R=L+ae+_e,V=L+ne+_e,Z=L+ne+I,$=L+ae+I;Ue(R,V,Z,$)}}}function oe(J,L,he){c.push(J),c.push(L),c.push(he)}function Ne(J,L,he){Fe(J),Fe(L),Fe(he);let ae=s.length/3,ne=y.generateTopUV(n,s,ae-3,ae-2,ae-1);We(ne[0]),We(ne[1]),We(ne[2])}function Ue(J,L,he,ae){Fe(J),Fe(L),Fe(ae),Fe(L),Fe(he),Fe(ae);let ne=s.length/3,le=y.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);We(le[0]),We(le[1]),We(le[3]),We(le[1]),We(le[2]),We(le[3])}function Fe(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function We(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return q_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fa[s.type]().fromJSON(s)),new i(n,e.options)}},X_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ie(r,o),new ie(a,c),new ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ie(o,1-c),new ie(l,1-u),new ie(d,1-g),new ie(_,1-p)]:[new ie(a,1-c),new ie(h,1-u),new ie(f,1-g),new ie(x,1-p)]}};function q_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class i extends Al{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pa=class i extends rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new P,g=new ie;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let p=r+x/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let x=_*(n+1);for(let p=0;p<n;p++){let y=p+x,v=y,m=y+n+1,M=y+n+2,S=y+1;a.push(v,m,S),a.push(m,M,S)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ct=class i extends rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,d=new P,f=[],g=[],_=[],x=[];for(let p=0;p<=n;p++){let y=[],v=p/n,m=0;p===0&&o===0?m=.5/t:p===n&&c===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),x.push(S+m,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=h[p][y+1],m=h[p][y],M=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&f.push(v,m,S),(p!==n-1||c<Math.PI)&&f.push(m,M,S)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Vn=class i extends rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,x=f/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(_),u.y=(e+t*Math.cos(x))*Math.sin(_),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,x=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(_,x,y),o.push(x,p,y)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ft=class i extends rt{constructor(e=new ha(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new ie,h=new P,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function _(){for(let v=0;v<t;v++)x(v);x(r===!1?t:0),y(),p()}function x(v){h=e.getPointAt(v/t,h);let m=o.normals[v],M=o.binormals[v];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,T=Math.sin(w),E=-Math.cos(w);c.x=E*m.x+T*M.x,c.y=E*m.y+T*M.y,c.z=E*m.z+T*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let m=1;m<=s;m++){let M=(s+1)*(v-1)+(m-1),S=(s+1)*v+(m-1),w=(s+1)*v+m,T=(s+1)*(v-1)+m;g.push(M,S,T),g.push(S,w,T)}}function y(){for(let v=0;v<=t;v++)for(let m=0;m<=s;m++)l.x=v/t,l.y=m/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var gt=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Zs=class extends dn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Te(16777215),this.specular=new Te(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Y_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Z_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function bf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function $f(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case du:r=e,a=2*t-n;break;case pu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case du:o=e,c=2*n-t;break;case pu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,x=_*g,p=-d*x+2*d*_-d*g,y=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*x+(1.5+f)*_+.5*g,m=f*x-f*_;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+v*o[c+M]+m*o[u+M];return r}},Pl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Il=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Y_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Os;var Ni=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Fs;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends Cn{};ma.prototype.ValueTypeName="color";var hi=class extends Cn{};hi.prototype.ValueTypeName="number";var Ll=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ui=class extends Cn{InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};ui.prototype.ValueTypeName="quaternion";ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Fs;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends Cn{};fi.prototype.ValueTypeName="vector";var ga=class{constructor(e="",t=-1,n=[],s=Yp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=En(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(J_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Z_(c);c=bf(c,1,h),l=bf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new hi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let x=[],p=[];$f(f,x,p,g),x.length!==0&&_.push(new u(d,x,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let x=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];x.push(v.time),p.push(v.morphTarget===_?1:0)}s.push(new hi(".morphTargetInfluence["+_+"]",x,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(fi,f+".position",d,"pos",s),n(ui,f+".quaternion",d,"rot",s),n(fi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function K_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hi;case"vector":case"vector2":case"vector3":case"vector4":return fi;case"color":return ma;case"quaternion":return ui;case"bool":case"boolean":return Ni;case"string":return Fi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function J_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=K_(i.type);if(i.times===void 0){let t=[],n=[];$f(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},$_=new Dl,di=class{constructor(e){this.manager=e!==void 0?e:$_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var ii={},Ul=class extends Error{constructor(e,t){super(e),this.response=t}},kr=class extends di{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ii[e]!==void 0){ii[e].push({onLoad:t,onProgress:n,onError:s});return}ii[e]=[],ii[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ii[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,x=new ReadableStream({start(p){y();function y(){u.read().then(({done:v,value:m})=>{if(v)p.close();else{_+=m.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let S=0,w=h.length;S<w;S++){let T=h[S];T.onProgress&&T.onProgress(M)}p.enqueue(m),y()}},v=>{p.error(v)})}}});return new Response(x)}else throw new Ul(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Pi.add(e,l);let h=ii[e];delete ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Nl=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Tr("img");function c(){h(),Pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Oi=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,o=new Nl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ks=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},pi=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wc=new Ge,wf=new P,Tf=new P,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(wf),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=class extends Vr{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Js=class extends Ks{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Af=new Ge,mr=new P,Tc=new P,Ol=class extends Vr{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(mr),Tc.copy(n.position),Tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tc),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),Af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af)}},At=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bl=class extends Vr{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yn=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xa=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Pi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(e,c),r.manager.itemStart(e)}};var nh="\\[\\]\\.:\\/",j_=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Q_="[^"+nh.replace("\\.","")+"]",ev=/((?:WC+[\/:])*)/.source.replace("WC",ih),tv=/(WCOD+)?/.source.replace("WCOD",Q_),nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),sv=new RegExp("^"+ev+tv+nv+iv+"$"),rv=["material","materials","bones","map"],zl=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(e){let t=sv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=zl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function jf(i,e,t){let n=document.createElement("canvas");n.width=950,n.height=500;let s=n.getContext("2d");for(let _=0;_<13;_++)s.fillStyle=_%2?"#f9f5eb":"#b94345",s.fillRect(0,_*500/13,950,40);s.fillStyle="#26375a",s.fillRect(570,0,380,270),s.fillStyle="white";for(let _=0;_<9;_++)for(let x=0;x<6-_%2;x++){let p=601+x*63+_%2*31.5,y=26+_*27;s.beginPath();for(let v=0;v<10;v++){let m=v*Math.PI/5-Math.PI/2,M=v%2?5:13;s.lineTo(p+Math.cos(m)*M,y+Math.sin(m)*M)}s.closePath(),s.fill()}s.fillStyle="rgba(240,231,210,.65)",s.fillRect(938,0,12,500),s.fillStyle="rgba(52,38,34,.18)",s.fillRect(0,0,950,12),s.fillRect(0,489,950,11);function r(_,x,p,y){s.beginPath(),s.moveTo(_,x),s.lineTo(_+p,x+y),s.setLineDash([]),s.strokeStyle="#20191652",s.lineWidth=2,s.stroke(),s.setLineDash([3,2]),s.strokeStyle="#fff8e899",s.lineWidth=1,s.translate(1,-1),s.stroke(),s.translate(-1,1)}for(let _ of[6,13,489,496])r(0,_,950,0);for(let _ of[5,12,937,946])r(_,0,0,500);for(let _=1;_<13;_++)r(0,_*500/13,_<7?570:950,0);r(570,0,0,270);let o=5875,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296;for(let _=0;_<145e3;_++)s.fillStyle=_%2?"#fef4dc14":"#24191a1f",s.fillRect(a()*950,a()*500,1+a()*4,1);let c=new Je(1,1,138,94),{position:l,uv:h}=c.attributes,u=[],d=_=>Math.exp(-_*_);for(let _=0;_<l.count;_++){let x=h.getX(_),p=h.getY(_),y=1-p,m=pe.smoothstep(y,0,.19)*(1-pe.smoothstep(x,.92,1)),M=d((y-.81)*8)*d(x*7),S=x-.34+.115*y+.012*Math.sin(y*9),w=d(S*14),T=y-.18-(1-x)*1.14,E=d(29*T),b=d((y-.021)*112)+d((y-.98)*180),A=.018*d((x-.19)*10)-.031*d((x-.51)*5),D=e-.014-(1-x)*1.081+m*(.151*y**5*d(x*6)+.056*Math.sin(5*y)*d(x*8)-.036*M-.039*w),U=2.205-.18*(1-x)-y*(.876-.165*(1-x))+m*(-.011*Math.sin(8*x)-A*y-.033*w+.019*E+.037*M+.011*Math.sin(11*y+x*9)),N=.005*Math.sin(69*x+19*y+3*Math.sin(7*y))+.004*Math.sin(72*y+6*x+5*Math.cos(11*x)),G=t+.003*b+m*(.084*w-.069*d((S-.116)*11)+.052*Math.sin(9*x+y*2)-.111*M+.024*E+.038*d((x-.78)*10)*Math.sin(31*y+12*x)+.022*d((y-.42+.21*x)*32)*d((x-.29)*3)+N);l.setXYZ(_,D,U,G);let F=.95-.22*d((S-.075)*23)*m-.16*E*m-.09*b;u.push(F,F,F)}c.setAttribute("color",new Pe(u,3)),c.computeVertexNormals();let f=new Tt(n);f.colorSpace=je,f.anisotropy=4;let g=new gt({map:f,side:ct,vertexColors:!0,roughness:.96,emissiveMap:f,emissive:16772834,emissiveIntensity:.23});i(c,g)}function Qf({add:i,box:e,oval:t,cylinder:n,white:s,trim:r,black:o,foil:a,blue:c,mat:l}){let h=l(6444099),u=l(9123123),d=l(12105134);d.bumpMap=s.bumpMap,d.bumpScale=.001;function f(S,w){let T=Math.cos(S),E=Math.sin(S),b=Math.max(0,T),A=Math.sin(w*Math.PI),D=F=>Math.sign(F)*Math.abs(F)**(.93-.23*A-.13*b),U=.65+.35*Math.sin(5*S+8*w),N=(.18+.82*A)*(1-.7*b)*(.0038*Math.sin(10*S+4*w+Math.sin(S*6))+.002*U*Math.sin(24*w+3*Math.cos(S*4))+.0016*Math.cos(19*S-11*w)),G=.171+.054*A+.022*w+N;return new P(G*D(E),1.611+(.16+.054*A+.028*w+N)*D(T),.253+.034*b**3-w*(.35+.034*b**3)+.003*Math.sin(6*S+7*w))}let g=new Je(1,1,96,38),_=g.attributes.position;for(let S=0;S<_.count;S++){let w=f(Math.PI-2*Math.PI*(S%97)/96,Math.floor(S/97)/38);_.setXYZ(S,w.x,w.y,w.z)}g.computeVertexNormals(),d.side=ct;let x=d.clone();x.userData.exposedCloth=!0,i(g,x,0,0,0);for(let[S,w,T]of[[0,.008,h],[.022,.009,s],[.045,.007,s],[.094,.003,r],[.112,.002,r],[.73,.004,s]]){let E=Array.from({length:96},(b,A)=>f(A*Math.PI/48,S));i(new ft(new nt(E,!0),96,w,7,!0),T,0,0,0)}let p=new Je(1,1,56,14),y=p.attributes.position;for(let S=0;S<y.count;S++){let w=2*(S%57)/56-1,T=Math.floor(S/57)/14,E=f(w*1.29,.018+.35*T),b=(1-w*w)*(1-T)**2;y.setXYZ(S,E.x*1.035,E.y+.006+.012*b+.0012*Math.sin(18*w+9*T),E.z+.006+.031*b)}p.computeVertexNormals();let v=x.clone();v.color.setHex(14012613),i(p,v,0,0,0);let m=new Je(1,1,56,1),M=m.attributes.position;for(let S=0;S<=56;S++){let w=f((S/28-1)*1.29,0);M.setXYZ(S,y.getX(S),y.getY(S),y.getZ(S)),M.setXYZ(57+S,w.x,w.y,w.z)}m.computeVertexNormals(),i(m,d,0,0,0);for(let S of[0,2]){let w=Array.from({length:57},(T,E)=>new P().fromBufferAttribute(y,S*57+E));i(new ft(new nt(w),56,S?.002:.005,6),S?r:s,0,0,0)}i(new Vn(.17,.01,10,72).scale(1.04,.965,1),o,0,1.612,.226),e(s,0,1.223,.225,.265,.186,.133,.019),e(r,0,1.224,.29,.258,.17,.008,.004),e(d,0,1.224,.295,.247,.162,.009,.004),e(s,0,1.314,.257,.27,.017,.096,.008,-.06);for(let S of[-1,1]){e(s,S*.12,1.222,.301,.009,.166,.008,.004);for(let w of[1.156,1.285])e(a,S*.135,w,.259,.016,.023,.064,.004),n(h,S*.134,w,.294,.006,.008,Math.PI/2);for(let w=0;w<15;w++)e(r,S*.11,1.156+.009*w,.3,.002,.005,.002,5e-4)}e(a,-.019,1.253,.304,.061,.106,.009,.003),e(r,-.019,1.255,.31,.044,.087,.006,.002);for(let S of[-1,1])for(let w of[1.212,1.294])n(h,-.019+S*.024,w,.311,.003,.006,Math.PI/2);e(s,-.02,1.192,.303,.05,.014,.007,.002),e(r,-.082,1.204,.303,.023,.087,.009,.004);for(let S=0;S<8;S++)e(h,-.082,1.172+S*.009,.308,.015,.003,.003,.001);for(let S=0;S<3;S++)e(S===0?u:r,.08,1.29-S*.009,.301,.036,.004,.002,.001);for(let S=0;S<5;S++)e(r,.071,1.148+S*.006,.301,.074-S%3*.012,.002,.003,.001);for(let S of[-1,1]){let w=new nt([[.058*S,1.138,.256],[.055*S,1.064,.273],[.104*S,.97,.245],[.147*S,.871,.21],[.23*S,.842,.123]].map(T=>new P(...T)));i(new ft(w,36,.023,10,!1),r,0,0,0);for(let T=0;T<27;T++){let E=T/27,b=w.getPoint(E),A=new Vn(.022,.003,5,12);A.applyQuaternion(new cn().setFromUnitVectors(new P(0,0,1),w.getTangent(E))),i(A,s,b.x,b.y,b.z)}for(let T=0;T<2;T++)n(a,S*.13,1.074-T*.099,.202,.039,.065,Math.PI/2),n(T?u:c,S*.13,1.074-T*.099,.237,.033,.021,Math.PI/2),t(T?u:c,S*.13,1.074-T*.099,.248,.026,.026,.021)}}function ed(i){let e=document.createElement("canvas");e.width=380,e.height=208;let t=e.getContext("2d");t.fillStyle="#c4bfb5",t.fillRect(0,0,380,208),t.fillStyle="#8f3638";for(let a=0;a<13;a+=2)t.fillRect(8,6+15*a,364,15);t.fillStyle="#394258",t.fillRect(8,6,147,105),t.fillStyle="#e2dfd3";for(let a=0;a<9;a++)for(let c=0;c<6-a%2;c++){t.beginPath();for(let l=0;l<10;l++){let h=l%2?1.9:4.7,u=l*Math.PI/5;t.lineTo(20+24.5*c+12.25*(a%2)+h*Math.sin(u),16+10.5*a-h*Math.cos(u))}t.fill()}let n=new Tt(e);n.colorSpace=je,n.anisotropy=4;let s=new Je(1,1,36,20),r=s.attributes.position;for(let a=0;a<r.count;a++){let c=r.getX(a),l=r.getY(a),h=1.03+1.51*c,u=.121+.002*Math.sin(13*c+5*l);r.setXYZ(a,.246-.021*l+u*Math.sin(h),1.292+.093*l-.019*c,.013+u*Math.cos(h))}s.computeVertexNormals();let o=new be(s,new gt({map:n,roughness:.99,side:ct}));o.receiveShadow=!0,i.add(o)}function td(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=11374,n=()=>(t=1664525*t+1013904223>>>0)/4294967296;e.fillStyle="#888",e.fillRect(0,0,512,512);for(let r of[64,26,8,3]){e.globalAlpha=r===64?.83:.36;for(let o=0;o<Math.floor(8e5/(r*r));o++){let a=n()*512,c=n()*512,l=n()*Math.PI*2,h=40+Math.round(n()*198);e.fillStyle="rgb("+h+","+h+","+h+")",e.beginPath(),e.moveTo(a,c),e.lineTo(a+r*Math.cos(l),c+r*Math.sin(l)),e.lineTo(a-r*.69*Math.sin(l),c+r*.63*Math.cos(l)),e.fill()}}let s=new Tt(i);return s.wrapS=s.wrapT=Nt,s.repeat.set(4,4),s}function nd(i,e){let t=i.color.r>i.color.b*2;i.metalness=t?.32:.11,!(i.map||!t&&i.color.r<.2)&&(i.roughness=t?.48:.75,t&&i.color.setHex(14126658),i.customProgramCacheKey=()=>t?"wrap":"satin",i.onBeforeCompile=n=>{n.uniforms.folds={value:e},n.vertexShader=`varying vec3 sheetPos;
`+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   sheetPos=(modelMatrix*vec4(position,1.)).xyz;
  `),n.fragmentShader=`varying vec3 sheetPos; uniform sampler2D folds;
`+n.fragmentShader.replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 axis=abs(inverseTransformDirection(normal,viewMatrix));
   vec2 st=axis.y>max(axis.x,axis.z)?sheetPos.xz:
           vec2(axis.x>axis.z?sheetPos.z:sheetPos.x,sheetPos.y);
   vec2 weave=st*vec2(1.27,.68);
   float pleat=texture2D(folds,weave).r;
   float crease=texture2D(folds,mat2(3.3,-1.1,1.1,3.3)*st).r;
   float wrinkle=pleat*.69+crease*.31;
   vec2 slope=vec2(dFdx(wrinkle),dFdy(wrinkle));
   normal=normalize(normal-vec3(slope*${t?"2.55":".48"},0.));
   diffuseColor.rgb*=${t?"clamp(.10+2.8*wrinkle*wrinkle,.13,1.85)":"(.78+.34*wrinkle)"};
  `).replace("#include <opaque_fragment>",`
   ${t?`
    // Broad, broken reflections of the bright plain against dark sky.
    vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float earthward=smoothstep(-.06,.37,-reflected.y);
    outgoingLight+=vec3(.29,.17,.075)*earthward*wrinkle*wrinkle;
    outgoingLight+=vec3(.76,.61,.39)*smoothstep(.68,.97,wrinkle)*earthward;
   `:""}
   #include <opaque_fragment>
  `)})}var sh=[[-3.3,6.6,.58],[-6,5.7,1.23]];function id({scene:i,add:e,box:t,cylinder:n,batch:s,mat:r,height:o,photo:a,ready:c}){let l=r(11973804,.51,.25),h=r(3026992),u=r(8223094,.68,.16),d=r(12810578,.49,.28),f=r(13157816),g=r(2502706,.23,.14);d.side=ct,d.map=ov(a,c);let _=td();d.bumpMap=_,d.bumpScale=.004;function x(m,M){let[S,w]=sh[m],T=new ut;s(T),T.position.set(S,o(S,w)-.012,w),T.rotation.y=M,i.add(T)}function p(m,M,...S){e(new ft(new nt(S.map(w=>new P(...w))),18,M,7),m,0,0,0)}t(f,0,.068,0,.715,.124,.754,.022),t(l,0,.139,0,.759,.034,.793),t(u,0,.321,0,.64,.072,.703,.01,.49),t(g,0,.361,.021,.602,.017,.687,.006,.49);for(let m=-4;m<=4;m++)for(let M=-4;M<=4;M++){let S=M*.072;n((m+M)%3?h:g,m*.064,.378-S*Math.sin(.49),.031+S*Math.cos(.49),.027,.009,.49)}for(let m of[-1,1]){t(l,.328*m,.326,0,.037,.092,.725,.005,.49),t(f,.288*m,.262,-.198,.042,.247,.158),p(l,.014,[m*.335,.134,-.31],[m*.329,.345,-.356],[m*.322,.565,-.333],[m*.206,.57,-.324]);for(let M=-3;M<=3;M++)n(h,m*.35,.327-M*.042,M*.079,.011,.013,0,Math.PI/2)}x(0,-.4),t(u,0,.09,0,.614,.195,.73,.017);let y=new rn(.282,.335,.48,64,22),v=y.attributes.position;for(let m=0;m<v.count;m++){let M=Math.atan2(v.getX(m),v.getZ(m)),S=v.getY(m),w=1+.041*Math.cos(13*M+2*S)+.028*Math.sin(21*M-7*S)+.016*Math.cos(7*M+37*S);v.setX(m,v.getX(m)*w),v.setZ(m,v.getZ(m)*w)}y.computeVertexNormals(),e(y,d,0,.397,0),n(l,0,.65,0,.258,.025),n(u,0,.712,0,.086,.112),n(l,0,.803,0,.055,.117),p(f,.016,[0,.82,0],[-.12,1.13,0],[-.27,1.53,0]);for(let m of[-1,1]){t(l,.364*m,.214,0,.066,.094,.77,.006);for(let M=0;M<2;M++){let S=m*(.563+M*.354);t(u,S,.224,.003,.35,.041,.751,.005),t(g,S,.247,.003,.33,.012,.725,.003);for(let w=-3;w<=3;w++)t(h,S,.254,w*.095,.317,.006,.006,0);for(let w of[-1,1])t(l,S,.247,w*.383,.354,.037,.023,.004)}for(let M of[-1,1])t(f,.338*m,.114,M*.305,.079,.257,.073,.01);p(d,.005,[.229*m,.485,0],[.33*m,.526,-.06],[.465*m,.351,-.14],[.524*m,.26,-.16]);for(let M=-4;M<=4;M++)t(h,m*.341,.261,M*.072,.021,.016,.038,.004),t(l,m*.477,.258,M*.082,.186,.009,.003,0);t(l,.12*m,.728,0,.018,.206,.025,.003),p(l,.008,[.12*m,.82,0],[.16*m,.859,0],[.17*m,.869,.11],[.171*m,.807,.119]),n(d,.169*m,.802,.12,.017,.021)}for(let m=0;m<9;m++){let M=m*2.4,S=new Je(.197,.233,8,8),w=S.attributes.position;for(let T=0;T<w.count;T++)w.setZ(T,.016*Math.sin(m+T*4)+.013*Math.cos(T*3));S.computeVertexNormals(),e(S,d,.308*Math.sin(M),.285,.308*Math.cos(M),-.43,M,0)}return x(1,.21),d.map}function ov(i,e){let n=new Uint8Array(262144).fill(255),s=new pn(n,256,256);s.wrapS=s.wrapT=ji,s.repeat.set(5,1),s.generateMipmaps=!0,s.minFilter=Vt,s.magFilter=yt,s.needsUpdate=!0;let r=new Image;return r.onload=()=>{let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.drawImage(r,1720,2640,490,355,0,0,256,256);let c=a.getImageData(0,0,256,256).data;for(let l=0;l<c.length;l+=4){let h=c[l],u=Math.min(255,Math.max(42,Math.round(151+(h-89)*1.67)));n[l]=n[l+1]=n[l+2]=u}s.needsUpdate=!0,e()},r.src=i,s}var Wr=new P;function Pn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Wr.copy(e),Wr[n]=0,Wr.normalize();let l=.5*o/(o+a),h=1-Wr.angleTo(i)/c;return Math.sign(Wr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var en=class extends Ke{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new P,_=.5/s;for(let x=0,p=0;x<h.length;x+=3,p+=2)switch(a.fromArray(h,x),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[x+0]=l.x*Math.sign(a.x)+c.x*r,h[x+1]=l.y*Math.sign(a.y)+c.y*r,h[x+2]=l.z*Math.sign(a.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/f)){case 0:g.set(1,0,0),d[p+0]=Pn(g,c,"z","y",r,n),d[p+1]=1-Pn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),d[p+0]=1-Pn(g,c,"z","y",r,n),d[p+1]=1-Pn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),d[p+0]=1-Pn(g,c,"x","z",r,e),d[p+1]=Pn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Pn(g,c,"x","z",r,e),d[p+1]=1-Pn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-Pn(g,c,"x","y",r,e),d[p+1]=1-Pn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),d[p+0]=Pn(g,c,"x","y",r,e),d[p+1]=1-Pn(g,c,"y","x",r,t);break}}};function bn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new rt,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=sd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=sd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function sd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Lt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function rh(i,e){if(e===Bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gr||e===ya){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Gr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function oh(i,e,t){let n=new Ys(1,i>.047&&e*e+t*t<144?1:0),s=n.attributes.position,r=e*5.15+t*18.21;for(let o=0;o<s.count;o++){let a=s.getX(o),c=s.getY(o),l=s.getZ(o),h=1+.21*Math.sin(r+3*a+5*l)*Math.cos(5*c-r)+.16*Math.sin(7*c+2*a+r);s.setXYZ(o,(a*h+c*.27)*i*(1.27+.38*Math.cos(r)),Math.min(.68+c*.19+a*.07,c*h)*i*(.64+.22*Math.sin(r)),l*h*i)}return n.computeVertexNormals(),n}function Xr(i,e){let n=new Uint8Array(65536);for(let r=0;r<n.length;r++){let o=r%256*Math.PI*2/256,a=(r>>8)*Math.PI*2/256;i=Math.imul(i,1664525)+1013904223>>>0;let c=i/4294967296-.5,l=Math.sin(8*o+3*Math.sin(3*a)+Math.cos(5*o-a)),h=e?Math.sin(81*o)*Math.sin(94*a):Math.sin(17*o-3*Math.cos(12*a));n[r]=128+c*(e?37:142)+49*l+18*h}let s=new pn(n,256,256,mi);return s.wrapS=s.wrapT=Nt,s.generateMipmaps=!0,s.minFilter=Vt,s.magFilter=yt,s.needsUpdate=!0,s}function rd(){let i=new li,e=new Map,t=9541773,n=2238248,s=11383981,r=13617069,o=5528923;function a(_,x,p,y,v,m=0,M=0,S=0){_.index&&(_=_.toNonIndexed()),_.rotateX(m),_.rotateY(M),_.rotateZ(S),_.translate(p,y,v),e.has(x)||e.set(x,[]),e.get(x).push(_)}let c=(_,x,p,y,v,m,M,S=0,w=0,T=0)=>a(S?new en(v,m,M,2,S):new Ke(v,m,M),_,x,p,y,w,T),l=(_,x,p,y,v,m)=>a(new rn(v,v,m,32),_,x,p,y,Math.PI/2),h=(_,x,p)=>a(new ft(new nt(p.map(y=>new P(...y))),40,x,8),_,0,0,0),u=new Fr;u.moveTo(-1.43,0),u.lineTo(-1.43,2.29),u.lineTo(1.43,2.29),u.lineTo(1.43,0),u.closePath();for(let _ of[-1,1]){let x=[[1.133*_,1.62],[.303*_,1.967],[.283*_,.888]].map(([T,E])=>new ie(T,E)),p=[];for(let T=0;T<3;T++){let E=x[T],b=E.clone().lerp(x[(T+2)%3],.105),A=E.clone().lerp(x[(T+1)%3],.105);p.push(...new Ws(b,E,A).getPoints(8))}let y=new Xs(p);y.closePath(),u.holes.push(y);for(let[T,E,b]of[[.052,.01,o],[.039,.046,t],[.014,.079,s],[.027,-.04,n]]){let A=new Nr;p.forEach((D,U)=>{let N=p[(U+1)%p.length];A.add(new Ur(new P(D.x,D.y,E),new P(N.x,N.y,E)))}),a(new ft(A,144,T,10,!0),b,0,0,0)}for(let T=0;T<3;T++)for(let E=1;E<9;E++){let b=x[T].clone().lerp(x[(T+1)%3],E/9);l(n,b.x,b.y,.091,.008,.007),l(s,b.x,b.y,.095,.005,.004)}h(n,.012,[[_*1.085,1.757,.058],[_*.898,1.853,.059],[_*.61,1.976,.063],[_*.303,2.057,.091]]);for(let T=0;T<7;T++){let E=_*(.472+T*.088),b=1.011+T*.077;l(o,E,b,.007,.012,.012),l(s,E,b,.014,.008,.005)}for(let T=0;T<3;T++){let E=.158+.025*T;h(T===0?o:n,.009,[[.195*_,.982,E],[.31*_,.751,E],[.445*_,.685,E],[.693*_,.732,E],[.902*_,.69,E],[1.042*_,.829,E]])}c(o,1.39*_,1,.73,.15,2.5,1.7),c(t,1.22*_,1.48,.378,.21,1.23,.743,.025,0,_*.19);for(let T=0;T<4;T++){let E=.924+T*.275;c(o,1.078*_,E,.357,.081,.258,.64,.012);for(let b=0;b<7;b++)c(n,1.03*_,E,.123+b*.077,.021,.063,.048,.007),c(s,1.012*_,E,.123+b*.077,.032,.021,.013,.005),c(r,1.035*_,E+.065,.123+b*.077,.012,.01,.052)}for(let T=0;T<3;T++){let E=.18+T*.11;h(T===0?r:o,.018,[[1.08*_,2,E],[.877*_,2.107,E],[.28*_,2.12,E],[.16*_,1.874,E-.1]]),c(s,.734*_,2.121,E,.035,.061,.06)}c(o,.706*_,.53,.044,.916,.615,.203,.038),c(t,.816*_,.924,.038,.656,.273,.142,.018),c(n,.802*_,1.067,.122,.662,.026,.087,.011);for(let T=0;T<8;T++){let E=(.539+T*.077)*_;c(r,E,1.011,.112,.048,.007,.006),l(n,E,.961,.121,.019,.026),l(T===2?10239277:s,E,.96,.14,.009,.023)}let v=_*.842;c(o,v,1.956,.058,.179,.127,.087,.016),h(s,.018,[[v,1.97,.069],[v,1.923,.147],[v,1.88,.165]]),a(new rn(.035,.072,.145,28),s,v,1.85,.166,.28,0,-_*.34),a(new rn(.064,.066,.012,28),r,v-.027*_,1.782,.148,.28,0,-_*.34);let m=new en(.294,.148,.084,5,.028),M=m.attributes.position;for(let T=0;T<M.count;T++){let E=M.getX(T),b=M.getY(T);M.setZ(T,M.getZ(T)+.006*Math.sin(E*62+2*Math.sin(b*28))+.004*Math.sin(81*b+29*E))}m.computeVertexNormals(),a(m,r,.867*_,1.166,.05),c(8945512,.867*_,1.195,.101,.289,.032,.012,.005);for(let T of[.753,.966])c(s,T*_,1.196,.111,.044,.043,.009,.003),c(n,T*_,1.196,.118,.031,.024,.006);for(let T=0;T<6;T++)c(o,(.807+.023*T)*_,1.134,.102,.007,.051,.007);let S=new en(.65,.23,.45,7,.065),w=S.attributes.position;for(let T=0;T<w.count;T++){let E=w.getX(T),b=w.getZ(T);w.setY(T,w.getY(T)+.013*Math.sin(42*E+4*Math.cos(9*b))+.006*Math.sin(87*E-10*b))}S.computeVertexNormals(),a(S,r,_*.511,2.111,.357);for(let T of[.347,.716])c(9668460,_*T,1.982,.348,.043,.02,.38,.008),c(s,_*T,1.977,.49,.057,.017,.048,.006)}a(new da(u,{depth:.064,bevelEnabled:!1}),t,0,0,-.064),c(n,0,1.23,.065,.487,1.89,.179,.021),c(t,0,1.227,.16,.437,1.82,.039,.012),c(o,0,2.26,.6,3,.122,1.7),c(o,0,.03,.6,3,.122,1.7);for(let _=0;_<4;_++){let x=1.906-_*.354;c(o,0,x,.19,.411,.347,.049,.008);for(let p of[-1,1]){let y=.102*p;for(let[v,m,M]of[[.084,.216,n],[.074,.226,s],[.065,.231,1844260]])l(M,y,x+.039,m,v,.013);for(let v=-6;v<=6;v++){let m=v*.37;a(new Ke(.003,v%3?.008:.016,.003),r,y+.052*Math.sin(m),x+.039+.052*Math.cos(m),.239,0,0,-m)}a(new Ke(.004,.075,.003),_===1?13332548:r,y,x+.04,.242,0,0,p*(.47+_*.82)),l(s,y,x+.04,.243,.011,.01);for(let v of[-1,1])l(s,p*.18,x+.15*v,.217,.006,.005),c(r,y+v*.039,x-.068,.216,.057,.005,.004),l(n,y+v*.039,x-.113,.22,.02,.021),l(s,y+v*.039,x-.113,.237,.009,.024)}}for(let[_,x]of e){let p=new gt({color:_,roughness:_===s?.32:.81,metalness:_===s?.51:.055});(_===r||_===t||_===o)&&(p.bumpMap=Xr(_,_===r),p.bumpScale=_===r?8e-4:19e-5);let y=bn(x),v=y.attributes.position,m=[];for(let M=0;M<v.count;M++){let S=Math.abs(v.getX(M)),w=v.getY(M),T=v.getZ(M),b=(.73+.27*pe.smoothstep(T,-.02,.11))*(.76+.24*pe.smoothstep(Math.abs(S-.24),0,.093));m.push(b,b,b)}y.setAttribute("color",new Pe(m,3)),p.vertexColors=!0,p.onBeforeCompile=M=>{M.vertexShader=`varying vec3 localPos;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),M.fragmentShader=`varying vec3 localPos;
`+M.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 grit=fract(floor(localPos*680.)*.1031);
    grit+=dot(grit,grit.yzx+33.33);
    float chip=fract((grit.x+grit.y)*grit.z);
    diffuseColor.rgb*=.925+.15*chip-.19*step(.984,chip);
   `)},i.add(new be(y,p))}let d=new pi(11914718,6643282,.72),f=new At(16769975,.47,2.8);f.position.set(-.82,1.88,.58);let g=new At(15201791,.58,2.8);return g.position.set(-.47,1.31,.28),i.add(d,f,g),function(x,p,y,v,m,M){p.position.set(-.575+M+.059*Math.sin(6*y),1.563-.039*y,.84-.32*pe.smoothstep(y,.1,.84)),p.rotation.set(-.16+m-.096*Math.sin(y*Math.PI),v-.205*(1-pe.smoothstep(y,.05,.35)),0,"YXZ"),g.intensity=.43+.38*y,x.autoClear=!1,x.clearDepth(),x.render(i,p),x.autoClear=!0}}function od(i,e,t){let n=new ut;i.add(n);let s=new Oi().load(e("0-12"));s.colorSpace=je;let r=new Ht({side:ct,uniforms:{earth:{value:s},mixing:{value:0},glow:{value:0}},vertexShader:`varying vec2 frame;
   void main(){frame=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 frame;
   uniform float mixing,glow;
   uniform sampler2D earth;
   void main(){
    vec3 daylight=mix(vec3(.84,.79,.73),vec3(.107,.32,.62),smoothstep(.21,.73,frame.y));
    vec2 uv=vec2(.794-(frame.y-.5)*1.63,frame.x);
    vec3 plate=texture2D(earth,clamp(uv,0.,1.)).rgb;
    vec3 cloud=mix(daylight,vec3(.94,.77,.56),glow*.75);
    gl_FragColor=vec4(mix(cloud,plate,mixing),1.);
    #include <colorspace_fragment>
   }`}),o=new be(new Je(22,19),r);o.rotation.y=-Math.PI/2,o.position.set(6,2.1,0),n.add(o);let a=new ut;n.add(a);function c(p,y,v,m,M,S=0){let w=new be(new Ke(.18,v,m),new Ye({color:M}));w.position.set(3.6,p,y),w.rotation.x=S,a.add(w)}for(let p=-1;p<5;p++){let y=p*3.75;c(y,0,.28,10,7685176),c(y+.17,0,.048,10,12288100);for(let v of[-2.7,.8,4.3])c(y+1.9,v,.14,5.1,9130560,p%2?.8:-.8)}for(let p=0;p<4;p++){let y=-1.62+p*3.8;c(y,0,.22,10,5391939);for(let v=0;v<3;v++)c(y+.25+v*.17,0,.032,10,7230539);for(let v=-4;v<=4;v++)c(y+.39,v,.72,.045,5324600)}for(let p of[-4.4,-.92,2.6])c(6,p,21,.27,6569268);let l=new At(16771525,0,3.8);l.position.set(.49,1.86,.24),n.add(l);let h=i.children.find(p=>p.isHemisphereLight),u=h.intensity,d=pe.smoothstep,f=!1,g=!1;function _(){n.visible=!1,h.intensity=u,f=!1,g=!1}_();function x(p,y,v,m){n.visible=!0;let M=d(p,0,4.7),S=d(p,5,12),w=d(p,11,17),T=matchMedia("(prefers-reduced-motion: reduce)").matches?0:d(p,4,6)*(1-d(p,10,15));!g&&p>=14&&(t.chapter("cabin"),g=!0),!f&&p>=4&&(t.chapter("launch"),f=!0),a.position.y=.52-24*S,r.uniforms.glow.value=d(p,5,9)*(1-d(p,9,13)),r.uniforms.mixing.value=w,h.intensity=u-M*1.42+w*.46,l.intensity=M*(.31+.09*Math.sin(33*S)+.26*r.uniforms.glow.value),y.position.set(-.11+.37*M,1.76+.11*M+.003*T*Math.sin(17*p),.15+.31*M),y.rotation.set(.47+m-.47*M+.003*T*Math.cos(21*p),Math.PI+.44+v+.8*M+.003*T*Math.sin(24*p),-.047*M*(1-w),"YXZ"),y.fov=83-28*M-12*w,y.updateProjectionMatrix()}return{frame:x,reset:_}}function ad(i,e){let t=new Image,n=1024,s=128,r=n+s,o=new Uint8Array(n*n).fill(128),a=new pn(o,n,n,mi);return a.wrapS=a.wrapT=Nt,a.generateMipmaps=!0,a.minFilter=Vt,a.magFilter=yt,a.needsUpdate=!0,t.onload=()=>{let c=document.createElement("canvas");c.width=c.height=r;let l=c.getContext("2d",{willReadFrequently:!0});l.drawImage(t,235,2100,1660,1660,0,0,r,r);let h=l.getImageData(0,0,r,r).data;l.filter="blur(17px)",l.drawImage(t,235,2100,1660,1660,0,0,r,r);let u=l.getImageData(0,0,r,r).data;function d(f,g){let _=(f+g*r)*4+1;return Math.max(-65,Math.min(65,h[_]-u[_]))}for(let f=0;f<n;f++)for(let g=0;g<n;g++){let _=pe.smoothstep(g,0,s),x=pe.smoothstep(f,0,s),p=v=>_*d(g,v)+(_<1?(1-_)*d(g+n,v):0),y=x*p(f)+(x<1?(1-x)*p(f+n):0);o[f*n+g]=Math.max(0,Math.min(255,128+1.82*y))}a.needsUpdate=!0,e()},t.src=i,a}function cd(i){let e,t,n,s=!1,r=!1,o="",a,c=0,l=[],h={hall:[.042,0,.018,0,0],road:[.12,.126,.014,0,0],lift:[.1,.054,.033,0,0],room:[.046,.005,.035,0,0],launch:[.25,.19,.068,0,0],cabin:[.061,.008,.016,.014,0],suit:[.017,0,0,.038,0],water:[.017,0,.017,0,.11]};function u(){if(!e)return;let _=o==="3-8"?"water":["surface","2-4"].includes(o)?"suit":["0-3","0-4","van","1-21"].includes(o)?"hall":o in h?o:"cabin";l.forEach((x,p)=>x.gain.setTargetAtTime(h[_][p],e.currentTime,.31)),t.gain.setTargetAtTime(s||r||document.hidden?0:1.85,e.currentTime,.045)}function d(_,x,p,y){let v=e.createBufferSource(),m=e.createBiquadFilter();return v.buffer=n,v.loop=!0,m.type="bandpass",m.frequency.value=_,m.Q.value=x,v.connect(m).connect(p),v.start(0,y),v}function f(){if(!(s||!window.AudioContext)){if(!e){e=new AudioContext,t=e.createGain(),t.gain.value=0,t.connect(e.destination),n=e.createBuffer(2,e.sampleRate*8,e.sampleRate);let _=19690716;for(let x=0;x<2;x++){let p=n.getChannelData(x);for(let y=0;y<p.length;y++)_=Math.imul(_,1664525)+1013904223>>>0,p[y]=_/2147483648-1}for(let[x,p,y,v]of[[92,2,.13,.14],[237,.84,3.7,.11],[1090,.62,.18,.11],[1630,1,.244,.53],[498,.46,.115,.69]]){let m=e.createGain(),M=e.createGain();m.gain.value=0,m.connect(M).connect(t),l.push(m),d(x,p,m,l.length*1.17);let S=e.createOscillator(),w=e.createGain();S.frequency.value=y,w.gain.value=v,S.connect(w).connect(M.gain),S.start()}u()}e.state==="suspended"&&e.resume().catch(()=>{})}}function g(_,x){if(!(!e||s||r)){if(a){let p=Math.hypot(_-a.x,x-a.z);if(c=p<.55?c+p:0,c>.6){c=0;let y=e.currentTime,v=o==="surface",m=e.createGain();m.connect(t),m.gain.setValueAtTime(0,y),m.gain.linearRampToValueAtTime(v?.044:.22,y+.014),m.gain.exponentialRampToValueAtTime(1e-4,y+.235);let M=d(v?1340:175,v?.52:1.6,m,y%7);M.stop(y+.26),M.onended=()=>m.disconnect()}}a={x:_,z:x}}}return i.hidden=!window.AudioContext,i.onclick=()=>{s=!s,i.textContent=s?"Enable sound":"Mute sound",s||f(),u()},document.addEventListener("pointerdown",f),document.addEventListener("keydown",f),document.addEventListener("visibilitychange",u),{step:g,chapter(_){o=_,c=0,a=null,u()},pause(_){r=_,u()}}}function ld(i){let e={"0-13":"5292","0-15":"5390","0-12":"5298","0-17":"5355","0-20":"5405"},t=document.getElementById("film"),n=document.getElementById("negative"),s=document.getElementById("inspect"),r=document.getElementById("filmCredit"),o=new Map,a=0,c=1,l=0,h=0,u;function d(){let g=Math.min(innerWidth/4400,innerHeight/4600),_=4400*g*c,x=4600*g*c,p=(y,v)=>Math.sign(y)*Math.min(Math.abs(y),Math.max(0,v));l=p(l,(_-innerWidth)/2),h=p(h,(x-innerHeight)/2),n.style.width=_+"px",n.style.height=x+"px",n.style.transform="translate("+((innerWidth-_)/2+l)+"px,"+((innerHeight-x)/2+h)+"px)"}function f(g,_=0,x=0){let p=Math.min(8,Math.max(1,g));l=_-(_-l)*p/c,h=x-(x-h)*p/c,c=p,d()}return s.onclick=()=>{l=h=0,c=1,t.querySelector("p").textContent=s.dataset.frame+" \xB7 NASA JSC \xB7 Pinch or scroll \xB7 Tap to return",n.src=i(s.dataset.frame),n.alt=s.dataset.frame,t.showModal(),d(),t.querySelector("p").getAnimations().forEach(g=>{g.cancel(),g.play()})},t.onwheel=g=>{g.preventDefault(),f(c*Math.exp(-.0018*g.deltaY),g.clientX-innerWidth/2,g.clientY-innerHeight/2)},t.onpointerdown=g=>{if(t.setPointerCapture(g.pointerId),o.set(g.pointerId,g),o.size>1){u=null,a=0;return}u=[g.clientX,g.clientY,l,h]},t.onpointermove=g=>{if(o.has(g.pointerId)){if(o.set(g.pointerId,g),o.size===2){let[_,x]=o.values(),p=Math.hypot(_.clientX-x.clientX,_.clientY-x.clientY);a&&f(c*p/a,(_.clientX+x.clientX-innerWidth)/2,(_.clientY+x.clientY-innerHeight)/2),a=p;return}u&&(l=u[2]+g.clientX-u[0],h=u[3]+g.clientY-u[1],d())}},t.onpointerup=g=>{u&&Math.hypot(g.clientX-u[0],g.clientY-u[1])<6&&t.close(),u=null},t.onlostpointercapture=g=>{o.delete(g.pointerId),u=null},t.onclose=()=>{t.blur(),o.clear(),u=null},t.onkeydown=g=>{if(t.open&&(g.stopPropagation(),g.key!=="Escape")){if(g.key==="Enter"){t.close();return}["+","="].includes(g.key)&&f(c*1.5),g.key==="-"&&f(c/1.5),g.key==="ArrowRight"&&(l-=66),g.key==="ArrowLeft"&&(l+=66),g.key==="ArrowUp"&&(h+=66),g.key==="ArrowDown"&&(h-=66),d()}},addEventListener("resize",()=>{t.open&&d()}),g=>{s.hidden=r.hidden=!e[g],e[g]&&(s.dataset.frame="AS11-36-"+e[g])}}function hd(i,e,t,n,s,r,o){let a,c,l,h,u,d,f;function g(p,y){a=y?e.position.clone():new P(0,1.59,-1.64),h=y?Math.atan2(Math.sin(e.rotation.y),Math.cos(e.rotation.y)):0,u=y?e.rotation.x:0,c=2300+Math.max(0,a.z+1.64)*580,l=p,d=!1,f=null}let _=pe.smoothstep;function x(p,y,v){let m=p-l,M=s.geometry.parameters.radius,S=Math.min(.43,M/(Math.hypot(1,e.aspect)*Math.tan(31*Math.PI/180))*.87),w=s.position.clone();w.z+=S;let T=_(m,0,c);if(!d)return d=T===1,e.position.lerpVectors(a,w,T),e.rotation.set(u*(1-T),h*(1-T),0,"YXZ"),e.fov=62,e.updateProjectionMatrix(),i.render(t,e),"approach";f===null&&(f=p);let E=(p-f-5700)/1e3;if(E>=0)return o.frame(E,e,y,v),i.render(n,e),i.domElement.dataset.passenger=E.toFixed(3),E>=20?"done":"seated";let b=_(p-f,0,5300),A=360/Math.PI*Math.atan(Math.tan(r.fov*Math.PI/360)*Math.tan(31*Math.PI/180)*S/M);return e.fov=pe.lerp(A,83,b),e.updateProjectionMatrix(),e.position.copy(r.position).addScaledVector(new P(-.11,.04,.15),b),e.rotation.set(r.rotation.x+b*(v+.08),r.rotation.y+b*(y+.44),0,"YXZ"),i.render(n,e),"inside"}return{start:g,frame:x}}function av(){let e=new Float32Array(262144),t=39959,n=0;function s(){return(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}for(let o=8;o<=512;o*=2){let a=Float32Array.from({length:o*o},s),c=(h,u)=>a[u%o*o+h%o],l=(8/o)**.63;n+=l;for(let h=0;h<512;h++)for(let u=0;u<512;u++){let d=u*o/512,f=h*o/512,g=d|0,_=f|0,x=pe.smoothstep(d-g,0,1),p=pe.smoothstep(f-_,0,1);e[h*512+u]+=l*pe.lerp(pe.lerp(c(g,_),c(g+1,_),x),pe.lerp(c(g,_+1),c(g+1,_+1),x),p)}}let r=new pn(Uint8Array.from(e,o=>255*o/n),512,512,mi);return r.wrapS=r.wrapT=Nt,r.generateMipmaps=!0,r.minFilter=Vt,r.magFilter=yt,r.needsUpdate=!0,r}function ud(){let i=new be(new Ct(310,32,20),new Ht({side:Yt,depthWrite:!1,uniforms:{weather:{value:av()}},vertexShader:`varying vec3 v;void main(){
   v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec3 v;uniform sampler2D weather;void main(){
   vec3 r=normalize(v);
   float h=max(0.,r.y);
   float a=distance(r,normalize(vec3(1.,.19,-.26)));
   vec3 haze=mix(vec3(.53,.61,.67),vec3(.95,.64,.36),exp(-2.*a));
   vec3 light=mix(haze,vec3(.046,.183,.366),1.-exp(-5.*h));
   vec2 q=r.xz/(.09+h);
   float low=texture2D(weather,q*.18).r;
   float streak=texture2D(weather,q*vec2(.063,.19)+.33).r;
   float cloud=smoothstep(.535,.71,low+.26*(streak-.5));
   float veil=smoothstep(.51,.77,streak)*.42;
   vec3 cloudColor=mix(vec3(.39,.42,.49),vec3(1.,.93,.83),smoothstep(.52,.74,low));
   light=mix(light,cloudColor,smoothstep(.005,.09,h)*min(.92,cloud+veil));
   light+=vec3(1.,.65,.3)*.017/(a*a+.0014);
   gl_FragColor=vec4(light,1.);
   #include <colorspace_fragment>
  }`}));return i.renderOrder=20,i}function fd(i,e,t){let n=document.createElement("canvas");n.width=n.height=2048;let s=n.getContext("2d");s.translate(1024,1024),s.scale(4,4),s.fillStyle="#55573e",s.fillRect(-256,-256,512,512);function r(u,d){for(let f=0;f<u;f++)s.fillStyle=["#242c2577","#34342366","#8b875866","#aaa47b44"][f%4],s.beginPath(),s.ellipse(e()*512-256,e()*512-256,d*e(),d*e()*.6,e()*3,0,7),s.fill()}r(9500,9),r(95e3,1.6);function o(u,d,f){s.strokeStyle=d,s.lineWidth=f,s.stroke(u)}let a=new Path2D("M55 -260 C140 -140 37 -43 78 31 S145 123 101 260 M-255 -32 Q-117 -105 -79 -55 T-126 50 T-163 260");o(a,"#999169",43),o(a,"#353e31",41),s.globalCompositeOperation="destination-out",o(a,"black",38);let c=s.getImageData(0,0,2048,2048).data;s.globalCompositeOperation="source-over";for(let u=4;u<2044;u+=2)for(let d=4;d<2044;d+=2){let f=(2048*u+d)*4+3;c[f]||!(c[f-16]||c[f+16]||c[f-32768]||c[f+32768])||(s.fillStyle=e()<.5?"#343a28":"#464632",s.beginPath(),s.ellipse(d/4-256,u/4-256,e()*2,e()*1.5,e()*3,0,7),s.fill())}s.globalCompositeOperation="destination-out",s.fillRect(162,-256,95,512),s.globalCompositeOperation="source-over";for(let u of[new Path2D("M-32 256 Q-20 90 -27 57 C-62 -25 -25 -61 8 -55 S47 -31 47 2 Q46 48 123 75 L152 88"),new Path2D("M-43 12 L12 12 Q24 12 24 -5 L24 -255")])o(u,"#c2b69c",6),o(u,"#555452",4.8),o(u,"#bbb18f",.19);s.fillStyle="#beb6a6",s.fillRect(-23,-27,45,51),s.fillStyle="#756e61";for(let u=-24;u<24;u+=3)s.fillRect(-23,u,45,.08),u>-23&&s.fillRect(u,-27,.08,51);for(let u=0;u<17e3;u++)s.fillStyle=u%2?"#342f2116":"#ffffdf1a",s.fillRect(-23+45*e(),-27+51*e(),e()*1.2,.35);for(let u of[-1,1]){for(let d=0;d<4;d++){let f=u*(27+e()*7),g=21-d*13+e()*4,_=2.4+e();s.fillStyle="#242221ac",s.fillRect(f-10,g-2,12,6),t(i,9012865,f,_/2,g,6,_,4),t(i,13947327,f,_,g,6.3,.19,4.3),t(i,6579296,f+1,_+.32,g,1.6,.55,1),t(i,13420731,f+1,_+.61,g,1.7,.1,1.1);for(let x=-2;x<=2;x++)t(i,3684403,f+x,_*.68,g+2.02,.73,.72,.06)}for(let d=0;d<10;d++){let f=u*20,g=21-d*5;t(i,5592918,f,2,g,.1,4,.1),t(i,15328462,f,4,g,.58,.23,.35),s.fillStyle="#312c2580",s.fillRect(f-8,g,.95,.48),s.fillRect(f-7,g,7,.15)}}let l=new Tt(n);l.colorSpace=je,l.anisotropy=4;let h=new be(new Je(512,512),new Ye({map:l,alphaTest:.48}));h.rotation.x=-Math.PI/2,h.position.y=-.045,i.add(h)}function dd(i){let e=new ut,t=[new ut,new ut];i.add(e),e.add(...t);let n=3753033,s=9912878,r=13091766,o=7567735,a=14984267,c=new Map;function l(m,M,S,w,T,E,b,A,D=0,U=0){c.has(m)||c.set(m,new Map);let N=c.get(m);N.has(M)||N.set(M,[]),N.get(M).push(new Ke(E,b,A).rotateX(D).rotateZ(U).translate(S,w,T))}let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d");u.strokeStyle="#404745",u.lineWidth=5,u.beginPath();for(let m of[-128,0,128])u.moveTo(m,0),u.lineTo(m+128,128),u.moveTo(m,128),u.lineTo(m+128,0);u.stroke();function d(m,M,S,w,T,E,b){let A=new Tt(h);A.wrapS=A.wrapT=Nt,A.repeat.set(T*7,E*7),A.anisotropy=4,A.colorSpace=je;let D=new be(new Je(T,E),new Ye({map:A,transparent:!0,side:ct,depthWrite:!1}));D.position.set(M,S,w),D.rotation.y=b,m.add(D)}l(e,n,0,-.08,12,2.94,.16,2.85),l(e,n,0,2.91,12,2.94,.13,2.85),l(e,o,0,1.45,13.39,2.94,2.9,.11);for(let m=-14;m<=14;m++)l(e,n,m*.1,1.45,13.317,.035,2.88,.048);for(let m of[-1,1]){let M=t[m===1?1:0];for(let S of[.08,.89,2.76])l(M,n,.735*m,S,10.64,1.47,.09,.086);for(let S of[.042,1.412])l(M,n,m*S,1.41,10.64,.075,2.77,.082);l(M,o,m*.734,.475,10.64,1.36,.72,.049),d(M,m*.735,1.82,10.64,1.37,1.84,0),d(e,1.41*m,1.84,12,2.68,1.99,Math.PI/2),l(e,o,m*1.42,.413,12,.1,.83,2.8);for(let S of[.84,2.79])l(e,n,m*1.394,S,12,.09,.082,2.8);l(e,a,m*1.265,.99,12,.052,.052,2.66);for(let S of[10.72,13.24]){l(e,n,m*1.39,1.45,S,.11,2.9,.12),l(e,n,m*1.306,.99,S,.18,.053,.057),l(i,s,m*1.79,-16,S,.29,40,.32);for(let w=-6;w<=0;w++)l(i,s,m*1.79,w*5,S,.39,.21,.41)}for(let S=0;S<7;S++){let w=2.5-5*S;l(i,s,m*1.79,w,12,.16,5.55,.14,S%2?.47:-.47),l(i,s,m*1.79,w-2.5,12,.32,.24,3.02)}for(let S of[4.28,6.25,8.25,10.36]){l(i,r,m*1.28,1.48,S,.12,2.97,.12);for(let w of[.21,1.19,2.72])l(i,o,m*1.2,w,S,.055,.073,.14)}for(let S of[.18,.64,1.14,2.72])l(i,S===1.14?a:n,m*1.19,S,7.25,.067,.065,6.45);for(let S of[5.23,7.25,9.25])l(i,r,1.32*m,1.47,S,.076,3.4,.08,.59);l(i,a,1.07*m,.018,7.24,.057,.009,6.44)}l(i,n,0,-.115,7.3,2.73,.23,6.58),l(i,r,0,3,7.26,2.78,.17,6.55);for(let m=0;m<64;m++)l(i,o,0,.005,4.06+m*.102,2.48,.008,.016);for(let m=0;m<7;m++)l(i,o,0,2.87,4.06+m,2.61,.12,.068);let f=new be(new Ke(1.45,.044,.22),new Ye({color:16773066}));f.position.set(0,2.81,12),e.add(f);let g=new At(16768694,4,3.5);g.position.set(0,2.61,12),e.add(g);let _=new ut;_.position.set(0,-30,0),i.add(_);let x=1969;fd(_,()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,l);for(let[m,M]of c)for(let[S,w]of M){let T=new be(bn(w),new gt({color:S,roughness:.61}));m===i&&(T.castShadow=T.receiveShadow=!0),m.add(T)}i.background=new Te(16761231),i.fog=new Hs(11847894,.0074),i.add(ud());let p=new be(new Je(550,550),new Ht({vertexShader:`varying vec3 p;void main(){
   p=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,fragmentShader:`varying vec3 p;void main(){
   vec3 d=normalize(p-cameraPosition);
   float r=fract(sin(dot(floor(p.xz*vec2(6.,1.7)),vec2(12.9898,78.233)))*43758.5453);
   float sun=max(0.,d.x)*exp(-20.*abs(d.z+.25+.19*(r-.5)));
   vec3 lake=mix(vec3(.015,.052,.077),vec3(.065,.15,.21),smoothstep(.5,.99,1.+d.y));
   lake=lake*(.83+.3*r)+vec3(1.,.61,.28)*sun*(.1+2.*pow(r,4.));
   gl_FragColor=vec4(mix(vec3(.53,.61,.67),lake,exp(-.000074*dot(p-cameraPosition,p-cameraPosition))),1.);
   #include <colorspace_fragment>
  }`}));p.rotation.x=-Math.PI/2,p.position.y=-30.28,i.add(p);let y=new Yn(16768942,2.25);y.position.set(13,2.47,3.62),y.target.position.set(0,0,7),y.castShadow=!0,Object.assign(y.shadow.camera,{left:-6,right:6,bottom:-3,top:4,near:.1,far:25}),y.shadow.camera.updateProjectionMatrix(),y.shadow.normalBias=.009,y.shadow.bias=-25e-5,y.shadow.mapSize.set(1024,1024),i.add(y,y.target);let v=pe.smoothstep;return m=>{e.position.y=-30*(1-v(m,.025,.7));let M=v(m,.72,.88);return t[0].position.x=-1.46*M,t[1].position.x=1.46*M,e.position.y}}function pd(){let e=new Uint8ClampedArray(4194304).fill(128),t=5878,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;for(let o=0;o<14300;o++){let a=40+n()*1968,c=40+n()*1968,l=1.4+Math.pow(n(),4)*13,h=.76+.46*n(),u=(n()<.27?-1:1)*(.11+.24*n())*l*24;for(let d=Math.floor(c-1.65*l);d<=c+1.65*l;d++)for(let f=Math.floor(a-1.4*l);f<=a+1.4*l;f++){let g=((f-a)**2+((d-c)*h)**2)/(l*l);if(g>1.75)continue;let _=Math.max(0,1-g);e[d*2048+f]+=u*(.22*Math.max(0,1-2*Math.abs(g-.91))-_*_)*(.8+.4*n())}}function s(o,a,c){let l=1024+o*84,h=1024-a*84,u=Math.cos(c),d=Math.sin(c);for(let f=Math.floor(h)-18;f<=h+18;f++)for(let g=Math.floor(l)-18;g<=l+18;g++){let _=(g-l)*u-(f-h)*d,x=(g-l)*d+(f-h)*u,p=Math.hypot(Math.max(0,Math.abs(_)-2),Math.max(0,Math.abs(x)-8.7))-4.9+.8*(n()-.5),y=f*2048+g;if(!(p>2.4))if(p>=0)e[y]+=Math.max(0,1-p*.47)*(14+38*n());else{let v=Math.cos(2.29*x+.07*_);e[y]=Math.min(128,e[y])*.22+43+18*v+10*n()}}}function r(o,a,c,l){if(c<17||c>=2031||l<3||l>=2045){o[a+1]=o[a+2]=128,o[a+3]=255;return}let h=l*2048+c;o[a+1]=128+(e[h+1]-e[h-1])*.49,o[a+2]=128+(e[h-2048]-e[h+2048])*.49;let u=0;for(let d=1;d<=16;d++)u=Math.max(u,e[h-d-Math.round(d*.116)*2048]-e[h]-d*7);o[a+3]=255-Math.min(208,u*4.6)}return{press:s,pack:r}}function md(i,e,t,n,s){let r=pd(),o=document.createElement("canvas");o.width=o.height=2048;let a=o.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,2048,2048),a.translate(1024,1024),a.scale(84,-84);for(let[v,m,M]of t){let S=a.createRadialGradient(v,m,0,v,m,2.35*M);S.addColorStop(0,"rgba(0,0,0,.85)"),S.addColorStop(.45,"rgba(0,0,0,.3)"),S.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=S,a.fillRect(v-2.4*M,m-2.4*M,M*4.8,M*4.8)}function c(v){let m=new pn(new Uint8Array(v*v*4),v,v);return m.magFilter=yt,m.minFilter=Vt,m.generateMipmaps=!0,m}let l=c(2048),h=c(64);function u(v,m,M){let{width:S,data:w}=v.image,T=a.getImageData(m-1,M-1,S+2,S+2).data,E=(S+2)*4;for(let b=0;b<S;b++)for(let A=0;A<S;A++){let D=(b+1)*E+(A+1)*4,U=((S-1-b)*S+A)*4;w[U]=T[D],r.pack(w,U,A+m,b+M)}v.needsUpdate=!0}function d(v,m,M,S=!1){r.press(v,m,M),a.save(),a.translate(v,m),a.rotate(-M),a.fillStyle="rgba(44,44,44,.34)",a.beginPath(),a.ellipse(0,0,.119,.206,0,0,Math.PI*2),a.fill(),a.beginPath(),a.roundRect(-.078,-.16,.156,.32,.056),a.fillStyle="#575757",a.fill(),a.strokeStyle="#a9a9a9",a.lineWidth=.012,a.stroke(),a.clip();for(let w=-4;w<=4;w++)a.fillStyle="#c6c6c6",a.fillRect(-.07,w*.032,.14,.013),a.fillStyle="#232323",a.fillRect(-.07,w*.032+.013,.14,.009);a.restore();for(let w=0;w<52;w++){let T=w*2.4,E=.93+.16*Math.sin(193*w+v),b=E*.083*Math.cos(T),A=E*.17*Math.sin(T);a.fillStyle=w%3?"rgba(66,66,66,.44)":"rgba(187,187,187,.75)",a.fillRect(v+b*Math.cos(M)+A*Math.sin(M),m-b*Math.sin(M)+A*Math.cos(M),.011,.014)}if(S){let w=Math.round(1024+84*v)-32,T=Math.round(1024-84*m)-32;u(h,w,T),n.copyTextureToTexture(h,l,null,new ie(w,2048-T-64))}}let f=[[[-6,.2],[-3,.6],[-1,1.8],[1.1,1.1],[2.7,.65],[5,-2]],[[-5,-1],[-3,.4],[-2,2.4],[-.6,3.3],[1.6,3.9],[4,3.6],[7,2]],[[-3,.35],[-1.8,.3],[-.3,-.4],[1.2,-.5],[1.6,1],[1.2,2.7],[1.65,4.2]],[[-1,3.18],[-2.12,4.34],[-2.63,6.36],[-3.2,7.29],[-4.3,6.7],[-5.94,6.53],[-6.86,6.24],[-7.7,5.16]]],g=[];for(let v of f){let m=new nt(v.map(([w,T])=>new P(w,0,T))),M=m.getLength(),S=1;for(let w=0;w<M;w+=.27+e()*.24){let{x:T,z:E}=m.getPointAt(w/M),b=m.getTangentAt(w/M),A=S*(.07+.115*e());S*=-1,g.push([T+b.z*A,E-b.x*A,Math.atan2(b.x,b.z)+.55*(e()-.5)]);for(let D=0;D<10;D++){let U=T+.64*(e()-.5),N=E+.64*(e()-.5),G=.05+.32*e(),F=a.createRadialGradient(U,N,0,U,N,G);F.addColorStop(0,"rgba(0,0,0,.16)"),F.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=F,a.fillRect(U-G,N-G,2*G,2*G)}}}for(let v of g)d(...v);u(l,0,0);let _={value:1};i.onBeforeCompile=v=>{v.uniforms.lunarFilm={value:s},v.uniforms.tracks={value:l},v.uniforms.walked=_,v.fragmentShader=`uniform sampler2D lunarFilm; uniform sampler2D tracks; uniform float walked;
`+v.fragmentShader.replace("#include <map_fragment>",`
   #include <map_fragment>
   vec2 p=vMapUv/.48;
   float streak=texture2D(map,mat2(.061,.049,-.049,.061)*p).g;
   vec2 micro=mat2(1.61,.8,-.8,1.61)*p;
   float flecks=texture2D(map,micro).r;
   diffuseColor.rgb*=clamp(.65+flecks*1.65,.65,1.45);
   // Two ground-space scales keep soil detail stable under translations.
   vec2 grainUv=mat2(.441,.31,-.31,.441)*p+vec2(.2,.13);
   float closeFilm=texture2D(lunarFilm,grainUv).r-.502;
   float wideFilm=texture2D(lunarFilm,p*.162).r-.502;
   // Break up the photographic repeat with a third, oblique scale.
   // Its broad clumps modulate the strength of the finer particles.
   vec2 drift=mat2(.081,-.058,.058,.081)*p;
   float bank=texture2D(lunarFilm,drift+vec2(.31,.09)).r-.502;
   float relief=closeFilm*(1.2+bank)+.84*wideFilm+.64*bank;
   // Reduce the inherited warm tint of the source dust texture.
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.24,.68,.08))),.62);
   diffuseColor.rgb*=clamp(1.+2.05*relief,.29,1.85);
   vec4 printData=texture2D(tracks,p*(84./2048.)+.5);
   float tread=printData.r;
   diffuseColor.rgb*=clamp(.55+1.9*streak,.6,1.65)*mix(1.,1.992*tread*printData.a,walked);
  `).replace("#include <normal_fragment_maps>",`
    #include <normal_fragment_maps>
    vec2 slope=(printData.gb-vec2(128./255.))*2.;
    vec2 grains=vec2(dFdx(closeFilm),dFdy(closeFilm));
    normal=normalize(normal-mat3(viewMatrix)*vec3(slope.x,0.,slope.y)*.86*walked-vec3(grains*.49,0.));
  `).replace("#include <opaque_fragment>",`
   // Stylized mixture of diffuse and single scattering on dusty ground.
   // Three supplies both light direction and surface normals in eye space.
   vec3 eye=normalize(vViewPosition);
   vec3 sun=directionalLights[0].direction;
   float incidence=max(0.,dot(normal,sun));
   float emission=max(.0,dot(normal,eye));
   float opposition=pow(max(0.,dot(sun,eye)),9.);
   float response=mix(.95,1.14/(.34+incidence+emission),.51);
   // Keep the directional response on sunlit dust. Simulate weak
   // reflected light on obscured slopes without washing out contacts.
   float facing=clamp(dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.)),0.,1.);
   vec3 bounce=diffuseColor.rgb*vec3(.045,.049,.054)*(1.45-.55*facing);
   outgoingLight=outgoingLight*clamp(response,.75,1.68)*(1.27+.48*opposition)+bounce;
   #include <opaque_fragment>
  `)};let x,p,y=1;return{chapter(v){_.value=v?0:1,x=void 0},step(v,m,M){if(x!==void 0){let S=Math.hypot(v-x,m-p);if(S<.48)return;S<1&&Math.max(Math.abs(v),Math.abs(m))<11.8&&(y=-y,d(v+.12*y*Math.cos(M),m-.12*y*Math.sin(M),M+.1*y,!0))}x=v,p=m}}}function gd(i){let s=new Float32Array(1769472),r=new Float32Array(s.length),o=new P,a=o.clone(),c=o.clone();function l(f,g,_){f.fromBufferAttribute(g,_).multiplyScalar(24),f.x+=48,f.y+=12,f.z+=84}for(let f of i.values())for(let g of f){let _=g.attributes.position,x=g.index.array;for(let p=0;p<x.length;p+=3){l(o,_,x[p]),l(a,_,x[p+1]),l(c,_,x[p+2]);let y=Math.max(1,Math.ceil(1.45*Math.max(o.distanceTo(a),o.distanceTo(c),a.distanceTo(c))));a.sub(o).divideScalar(y),c.sub(o).divideScalar(y);for(let v=0;v<=y;v++)for(let m=0;m<=y-v;m++){let M=Math.floor(o.x+v*a.x+m*c.x),S=Math.floor(o.y+v*a.y+m*c.y),w=Math.floor(o.z+v*a.z+m*c.z);M>=0&&M<96&&S>=0&&S<96&&w>=0&&w<192&&(s[M+96*S+9216*w]=1)}}}function h(f){for(let g of[1,96,9216]){let _=g*f;for(let p=_;p<s.length-_;p++){let y=s[p];for(let v=g;v<=_;v+=g)y+=s[p-v]+s[p+v];r[p]=y/(2*f+1)}let x=r;r=s,s=x}}h(1),h(1);let u=new Uint8Array(s.length*2);for(let f=0;f<s.length;f++)u[f*2]=Math.round(255*s[f]);h(3),h(3);for(let f=0;f<s.length;f++)u[f*2+1]=Math.round(255*s[f]);let d=new Ar(u,96,96,192);return d.format=va,d.magFilter=d.minFilter=yt,d.needsUpdate=!0,d}function xd({box:i}){for(let s of[-1,1]){let r=(o,a,c,l,h,u,d)=>i(o,s*a,c,l,h,u,d);r(3422010,1.313,1.816,7.94,.12,2.55,.26),r(9016476,1.299,1.82,8.061,.098,2.54,.053),r(14145230,1.368,1.82,8.014,.044,2.54,.138),r(9016476,1.26,1.817,7.83,.032,2.53,.287),r(3422010,1.876,1.78,7.895,.99,2.42,.054);for(let o=0;o<2;o++)r(14145230,1.638+o*.491,1.845,7.95,.483,2.226,.059);r(9016476,1.883,.686,7.944,.98,.227,.061),r(9016476,1.879,1.389,7.988,.99,.092,.047),r(3422010,1.879,1.328,7.988,.99,.012,.03),r(3422010,2.388,1.83,11.35,.036,2.59,6.9);for(let o=0;o<7;o++){let a=8.39+o*.985;if(r(14145230,2.329,1.913,a,.068,2.328,.972),r(9016476,2.295,1.913,a+.486,.024,2.337,.014),r(9016476,2.275,1.38,a,.065,.076,.981),o%2===0){r(9016476,2.28,1.938,a-.232,.039,.167,.094),r(3422010,2.253,1.938,a-.232,.021,.135,.071);for(let c of[1.91,1.966])r(1184533,2.24,c,a-.232,.009,.032,.033)}}r(9016476,2.305,.65,11.36,.115,.18,6.86),r(14145230,2.5,3.31,11.36,.47,.41,6.88),r(9016476,2.253,3.094,11.36,.066,.038,6.88);for(let o of[9.2,12.75])r(14145230,.632,3.437,o,.044,.165,1.94),r(9016476,.604,3.353,o,.025,.02,1.945)}for(let s of[9.2,12.75])for(let r=-5;r<=5;r++)i(14145230,0,3.389,s+r*.184,1.228,.062,.014);i(3422010,0,3.042,7.969,2.688,.096,.24),i(9016476,0,3.057,8.09,2.75,.058,.048),i(9016476,0,.559,7.814,2.52,.014,.159);for(let s=0;s<10;s++)i(2237733,0,.551,7.086+s*.067,2.55,.009,.031);for(let s=0;s<5;s++){let r=.151+s*.099,o=5.17+s*.42;for(let a=0;a<6;a++)i(2302757,0,r,o-.144+a*.052,2.51,.012,.026)}}function _d(i){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  vec2 q=samplePoint.xz;
  vec3 ray=reflect(normalize(samplePoint-cameraPosition),vec3(0.,1.,0.));
  vec2 hit=q+ray.xz*(2.88/max(.08,ray.y));
  float along=min(abs(hit.y-9.2),abs(hit.y-12.75));
  float soft=1.-smoothstep(.22,1.31,abs(hit.x));
  float panel=soft*(1.-smoothstep(.26,1.81,along));
  float wear=.87+.024*sin(q.x*72.+sin(q.y*23.))+.12*fleck;
  float spill=(1.-smoothstep(7.83,10.44,q.y))*(1.-smoothstep(.74,1.6,abs(q.x)));
  outgoingLight+=wear*(vec3(.093,.087,.073)*panel+vec3(.036,.058,.092)*spill);
  #include <opaque_fragment>
 `)}function vd(i){function s(r,o,a,c,l,h,u,d,f){let g=f==="staff",_=f==="press",x=f==="watch",p=g?12236716:x?3749431:6575941,y=!1;function v(b,A,D,U,N){b.translate(D,U,N),y&&b.translate(-E,-1.51,0).rotateX(g?-.1:x?.065:0).rotateY(g?-.98:x?-.59:_?0:-.35).translate(E,1.51,0),b.scale(c,c,c).rotateY(a),i(b,A,r,.036,o)}function m(b,A,D,U,N,G,F){v(new Ct(1,14,10).scale(N,G,F),b,A,D,U)}function M(b,A,D,U,N,G,F,Y=.005){v(new en(N,G,F,1,Y),b,A,D,U)}function S(b,A,D=.025){let U=[],N=[];A.forEach(([Y,k,te,re=0,ee=0],Ce)=>{for(let Be=0;Be<18;Be++){let X=Be*Math.PI*2/18,Q=Ce*18+Be,ue=Ce*18+(Be+1)%18,oe=1+D*(Math.sin(5*X+Y*3)+.66*Math.cos(8*X+23*Y));U.push(re+k*oe*Math.cos(X),Y,ee+te*oe*Math.sin(X)),Ce&&N.push(Q-18,Q,ue,ue,ue-18,Q-18)}});let F=new rt;F.setAttribute("position",new Pe(U,3)),F.setAttribute("uv",new Lt(new Float32Array(U.length/3*2),2)),F.setIndex(N),F.computeVertexNormals(),v(F,b,0,0,0)}function w(b,A,D,U,N){let G=new P(...A),F=new P(...D),Y=F.clone().sub(G),k=new rn(N,U,Y.length()+.022,14);k.applyQuaternion(new cn().setFromUnitVectors(new P(0,1,0),Y.normalize())),v(k,b,...G.lerp(F,.5).toArray())}function T(b,A,D){let U=new nt(A.map(N=>new P(...N)));v(new ft(U,9,D,6),b,0,0,0)}let E=_?.048:g?-.019:.023;for(let b of[-1,1]){let A=b*(_?.195:g?.153:.116),D=b*E*2.1;T(h,[[b*.11,.78,.106],[b*.113,.496,D*.51+.115],[A*.92,.28,D*.7+.077],[A,.125,D+.086]],.004),M(2104346,A,.021,D+.042,.114,.038,.274,.017),m(g?3683635:2104346,A,.062,D+.044,.06,.045,.137),S(h,[[.061,.065,.078,A,D],[.088,.082,.098,A,D],[.117,.078,.087,A,D],[.143,.081,.093,A,D+.008],[.28,.073,.079,A*.92,D*.7],[.452,.076,.082,b*.116,D*.54+.024],[.49,.084,.093,b*.114,D*.51+.027],[.514,.08,.089,b*.11,D*.5+.021],[.71,.094,.114,b*.1,0],[.836,.103,.124,b*.09,-.013],[.965,.086,.105,b*.08,0]])}S(h,[[.78,.123,.077],[.85,.18,.13],[.94,.168,.115],[1,.145,.102]]),S(g?11973802:2104346,[[.931,.173,.122],[.97,.169,.122]],0),S(l,[[x?.785:.937,.192,.15],[x?.899:.944,.189,.141],[.951,.178,.133],[.993,.19,.135],[1.023,.178,.126],[1.055,.186,.133],[1.14,.169,.12,E*.45],[1.28,.19,.136,E*.8,.009],[1.38,.212,.12,E],[1.425,.195,.099,E],[1.47,.09,.076,E],[1.477,0,0,E]],.033),m(u,E,1.492,.006,.064,.098,.064),S(l,[[1.443,.106,.089,E],[1.496,.081,.076,E]],0);for(let b of[-1,1]){let A=[E+b*.18,1.357,0],D=[E+b*(_?.278:.237),_?1.294:1.073,_?.229:.024],U=x?[b*.128,1.012,.162]:_?[E+b*.103,1.562,.21]:f==="fold"?[E-b*.116,1.24+b*.044,.173]:[b*.224,.828+b*.022,.096+b*.045];m(l,...A,.081,.08,.093);let N=A.map((k,te)=>k*.34+D[te]*.66);if(w(l,A,N,.079,.071),w(g||x?l:u,N,D,.059,.051),m(g||x?l:u,...D,.052,.054,.052),w(g||x?l:u,D,U,g?.061:.053,g?.045:.031),x&&(w(l,N,D,.074,.07),m(l,...D,.07,.073,.073)),g||x){let k=U.map((te,re)=>te*.86+D[re]*.14);w(l,D,k,.07,.058),w(p,k,U,.057,.05)}let[G,F,Y]=U;if(m(u,G,F+(_?.039:g?-.04:0),Y,.035,.054,.032),g){for(let k=0;k<4;k++)m(u,G-.01*b,F-.09+.004*Math.abs(1-k),Y-.023+k*.015,.013,.033,.009);m(u,G-.022*b,F-.05,Y+.025,.014,.031,.014)}T(l,[[E+b*.065,1.484,.041],[E+b*.066,1.438,.072],[E+b*.058,1.397,.102]],.018),x&&T(p,[[E+b*.089,1.449,.063],[E+b*.119,1.363,.112],[E+b*.02,1.154,.123]],.022)}if(x)S(14144453,[[1.198,.01,.01,E,.132],[1.368,.066,.017,E,.121],[1.448,.067,.02,E,.082]],0),T(2105641,[[E,1.443,.109],[E,1.389,.138],[E,1.206,.146]],.019);else{T(l,[[E,1.426,.099],[E*.8,1.28,.145],[E*.45,1.14,.12],[0,.982,.13]],.009);for(let[b,A]of[[1.37,.129],[1.29,.146],[1.2,.135],[1.11,.127],[1.016,.133]])m(g?9539202:14144453,E*(b-.98)*2.5,b,A,.005,.005,.004);M(l,E-.081,1.295,.121,.082,.083,.011),M(p,E-.081,1.328,.126,.081,.008,.006),g&&m(4872553,E+.083,1.328,.114,.024,.026,.007)}y=!0,S(u,[[1.509,0,0,E,.062],[1.518,.038,.035,E,.069],[1.538,.058,.061,E,.041],[1.565,.072,.081,E,.027],[1.6,.084,.095,E,.017],[1.627,.086,.092,E,.015],[1.647,.085,.099,E,.015],[1.707,.082,.095,E,.008],[1.744,0,0,E]],0),m(d,E,1.671,-.026,.094,.102,.102),m(u,E,1.607,.112,.016,.025,.015),m(u,E,1.591,.122,.017,.011,.016),m(6305585,E,1.559,.107,.026,.003,.003);for(let b of[-1,1])m(u,E+b*.085,1.606,.001,.015,.029,.017),m(d,E+b*.036,1.643,.106,.024,.005,.006),m(3417641,E+b*.037,1.626,.103,.014,.004,.004),(x||_)&&(M(2105641,E+b*.042,1.632,.112,.075,.038,.018,.008),M(2105641,E+b*.082,1.637,.056,.007,.01,.105),M(2105641,E,1.635,.116,.024,.009,.009));g&&(S(14144453,[[1.656,.098,.12,E],[1.67,.105,.124,E],[1.735,.103,.12,E],[1.763,.078,.09,E],[1.777,0,0,E]],.012),m(p,E,1.663,.118,.103,.008,.092),m(14144453,E,1.669,.117,.104,.008,.093),S(p,[[1.66,.104,.124,E],[1.674,.106,.126,E]],0)),y=!1,_&&(M(2105641,E,1.623,.198,.189,.112,.09),m(1316122,E,1.62,.266,.047,.047,.068),m(5793141,E,1.62,.329,.034,.034,.009))}s(-2.05,1.87,.67,.995,14144453,14144453,9723460,3418661,"staff"),s(-2.91,1.72,.88,.958,9007962,3487288,7884089,2695712,"press"),s(-3.56,1.99,1.2,1.024,8689310,3157547,11105620,4864304,"fold"),s(-3.14,2.62,1.12,.973,6379342,5327171,6504494,2169624,"watch")}function yd({room:i,solid:e,rod:t,box:n,ride:s}){s||cv(i);function l(d,f,g,_,x,p,y,v){let m=new Je(1,1,y*10,20),M=m.attributes.position,S=[];for(let w=0;w<M.count;w++){let T=m.attributes.uv.getX(w),E=m.attributes.uv.getY(w),b=T*y*6.283+.43*Math.sin(13*T+v)+.36*Math.cos(6*E+v+T*7),A=Math.cos(b)+.19*Math.sin(b*2+E),D=.91+.09*Math.cos(6.28*E)+.035*Math.sin(3*E+v),U=E<.051||E>.949;M.setXYZ(w,(T-.5)*_*D+.012*Math.sin(4*E+v)*Math.sin(E*Math.PI),(E-.5)*x+.008*Math.sin(17*T+v)*(1-E),.022*A+.008*Math.cos(8*T+E*4)+(U?.004:0));let N=(.76+.29*A)*(U?.78:1)*(1-.38*E**6-.21*(1-E)**5);S.push(N,N,N)}m.setAttribute("color",new Pe(S,3)),m.computeVertexNormals(),e(m,12103318,d,f,g,0,p)}function h(d,f,g){let _=g?.155:.58,x=g?.56:.152,p=1.37,y=new Ke(_,x,p,g?5:12,g?12:5,88),v=y.attributes.position,m=new P(_/2-.051,x/2-.051,p/2-.051),M=m.clone().negate(),S=new P,w=S.clone(),T=[];for(let E=0;E<v.count;E++){S.fromBufferAttribute(v,E),w.copy(S).clamp(M,m),S.sub(w).setLength(.051).add(w);let b=g?S.y/x:S.x/_,A=g?-d*S.x/_:S.y/x,D=S.z/.18,U=Math.exp(-10*Math.sin(Math.PI*D)**2),N=Math.exp(-48*b*b-14*Math.sin(Math.PI*D)**2),G=(.022-.021*U-.009*N+.002*Math.cos(D*16+7*b))*pe.smoothstep(A,.18,.5)*(1-4*b*b);g?S.x-=d*(G-.071*S.y):S.y+=G,v.setXYZ(E,S.x,S.y,S.z);let F=(.99-.33*U-.36*N)*(g?.71+.28*(b+.5):.93-.34*d*b);T.push(F,F,F)}y.setAttribute("color",new Pe(T,3)),y.computeVertexNormals(),e(y,7754044,d*(g?1.058:.84),g?1.436:1.114,f)}for(let d of[-1,1]){n(5456696,d*1.025,2.474,-2.109,.173,.162,4.67,.031),n(15065036,d*.993,2.503,-2.109,.214,.142,4.67,.042),t(9016476,d*.909,2.44,-2.109,.014,4.67,Math.PI/2);for(let f=0;f<4;f++){let g=.225-1.43*f;n(9016476,d*.945,2.467,g,.115,.097,.026,.009),n(10057044,d*.548,2.566,g,.83,.006,.009)}if(l(d*.54,1.99,-4.412+d*.018,1.19,.74,0,12,d),s)l(d*.625,1.96,.184,1.11,.78,Math.PI,12,d);else{l(d*1.63,2.025,.83,.299,.88,-d*.22,6,d);for(let f=0;f<7;f++){let g=1.5+f*.043;e(new Vn(.022,.005,6,12),9016476,d*g,2.469,.817+(g-1.61)*.224,0,Math.PI/2)}n(9016476,d*1.812,1.977,.803,.717,.016,.018,.005,-d*.22),n(9016476,d*1.81,2.482,.811,.89,.026,.033,.01,-d*.22),n(9016476,d*1.81,1.564,.81,.89,.017,.022,.006,-d*.22)}for(let f=0;f<3;f++){let g=-.49-1.43*f;for(let _ of[-1,1])l(d*.971,2.04,g+_*.53,.228,.646,-d*Math.PI/2,4,_+f);for(let _ of[1.709,2.375])n(2697255,d*1.031,_,g,.074,.045,1.394,.009),n(9016476,d*.994,_+.009,g,.023,.014,1.376,.004);h(d,g,!0),h(d,g,!1),t(10910548,d*.557,1.158,g,.008,1.284,Math.PI/2),t(10910548,d*1.018,1.702,g,.008,1.28,Math.PI/2)}}for(let d of[-.41,-1.91,-3.41]){n(9016476,0,2.527,d,.28,.058,1.11,.022);let f=new be(new Ke(.217,.024,1.025),new Ye({color:16774615}));f.position.set(0,2.489,d),i.add(f);for(let g=-6;g<=6;g++)n(13617592,0,2.476,d+g*.071,.212,.006,.006);for(let g of[-1,1])n(9016476,0,2.48,d+g*.484,.238,.024,.024,.005)}let u=new At(16771791,2.9,3.6);u.position.set(0,2.22,-3.53),i.add(u)}function cv(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#111722",t.fillRect(0,0,512,512);let n=t.createRadialGradient(161,147,3,184,178,72);n.addColorStop(0,"#e1eee9"),n.addColorStop(.52,"#577e98"),n.addColorStop(.8,"#27445e"),n.addColorStop(1,"#0d1726"),t.fillStyle=n,t.beginPath(),t.arc(184,178,71,0,Math.PI*2),t.fill(),t.save(),t.clip(),t.strokeStyle="#e7ede389";for(let c=0;c<16;c++)t.lineWidth=2+3*Math.cos(c)**2,t.beginPath(),t.moveTo(103,122+c*7),t.bezierCurveTo(154,166+c*6,173,87+c*9,213,113+c*6),t.stroke();t.restore();let s=1969,r=()=>(s=s*16807%2147483647)/2147483647;for(let c=0;c<3;c++){t.fillStyle=["#7c8287","#b5b5af","#dbd5c7"][c],t.beginPath(),t.moveTo(0,512);for(let l=0;l<=512;l+=4)t.lineTo(l,316+c*23+17*Math.sin(l*.017+c)+7*Math.cos(l*.047+c*6)+r()*6);t.lineTo(512,512),t.fill()}for(let c=0;c<440;c++){let l=512*r(),h=378+134*r(),u=1+r()**8*32;t.fillStyle="#3532359e",t.beginPath(),t.ellipse(l,h,u,u*.23,0,0,Math.PI*2),t.fill(),t.fillStyle="#f9eee1",t.fillRect(l-u,h+u*.19,u*1.3,2)}for(let[c,l,h]of[[247,18,"#c7a359"],[235,3,"#dbbf79"]])t.strokeStyle=h,t.lineWidth=l,t.beginPath(),t.arc(256,256,c,0,Math.PI*2),t.stroke();let o=new Tt(e);o.colorSpace=je;let a=new be(new qs(.319,72),new gt({map:o,roughness:.56}));a.rotation.y=.22,a.position.set(-1.812,.946,.745),i.add(a)}function wa({solid:i,box:e,contact:t,compact:n=!1},s,r){function h(p,y,v,m,M,S,w,T=0){i(new Ct(1,n?12:18,n?8:12).scale(M,S,w),p,s+y,v,r+m,T)}function u(p,y,v){let m=new nt(p.map(M=>new P(...M)));i(new ft(m,p.length>4?26:14,y,7),v,s,0,r)}function d(p,y=15328989,v=1){let m=new nt(p.map(([U,N,G])=>new P(U,N,G))),M=n?20:32,S=16*(p.length-1),w=[],T=[],E=[],b=[],A=new P(1,0,0);for(let U=0;U<=S;U++){let N=U/S,G=m.getPoint(N),F=m.getTangent(N),Y=new P().crossVectors(F,A).normalize(),k=new P().crossVectors(Y,F),te=Math.min(p.length-2,Math.floor(U/16)),[,,,re,ee]=p[te],[,,,Ce,Be]=p[te+1],X=pe.smoothstep(U/16-te,0,1);for(let Q=0;Q<M;Q++){let ue=2*Math.PI*Q/M,oe=U*.68+3.2*Math.sin(ue+U*.084)+1.37*Math.sin(ue*3-U*.12)+.55*Math.sin(U*.46+ue*6)+.37*Math.sin(U*1.87-ue*3),Ne=.41*Math.sin(oe)+.19*Math.cos(oe*1.72)+.21*Math.sin(7*ue+U*.18)-.42*Math.pow(.5+.5*Math.cos(oe),6),Ue=pe.lerp(re,Ce,X)*(1+Ne*pe.lerp(ee,Be,X)),Fe=G.clone().addScaledVector(k,Ue*Math.cos(ue)).addScaledVector(Y,v*Ue*Math.sin(ue)),We=(.96+.38*Ne)*(.67+.33*pe.smoothstep(Fe.z,-.21,.08)),J=Math.abs(Fe.x),L=Math.exp(-44*J)*pe.smoothstep(Fe.z,.12,.4),he=Math.exp(-20*Math.abs(Fe.y-1.35)-17*Math.abs(J-.265)),ae=We*(1-.46*L-.5*he);b.push(ae,ae,ae+.045*(1-ae)),w.push(...Fe.toArray()),E.push(Q/M,N);let ne=U*M+Q,le=U*M+(Q+1)%M;U&&T.push(ne-M,le-M,le,le,ne,ne-M)}}let D=new rt;D.setAttribute("position",new Pe(w,3)),D.setAttribute("color",new Pe(b,3)),D.setAttribute("uv",new Pe(E,2)),D.setIndex(T),D.computeVertexNormals(),i(D,y,s,0,r)}t(s,1.144,r+.12,.83,.88),d([[0,1.14,.07,.14,.02],[0,1.26,.055,.246,.09],[0,1.39,-.004,.228,.12],[0,1.56,-.048,.245,.06],[0,1.72,-.09,.269,.035],[0,1.81,-.12,.204,.03],[0,1.854,-.13,.103,.03]],15328989,.73),h(5784892,0,1.826,-.114,.165,.045,.147,-.19),h(12102044,0,1.845,-.112,.161,.031,.143,-.19),h(5327687,0,1.889,-.12,.075,.109,.069),h(5393222,0,1.999,-.111,.099,.137,.118,.12),h(15000283,0,2.062,-.146,.119,.103,.135);let f=2504281,g=9711649,_=15000283;function x(p,y,v,m,M){u([[-v,p+.018,y-.045],[-v*.5,p,y-.01],[.01,p-.009,y],[v*.6,p+.002,y-.014],[v,p+.015,y-.045]],m,M)}x(1.835,.07,.132,.012,1645353),x(1.814,.083,.146,.013,12235940);for(let[p,y,v,m]of[[-.095,1.705,.117,f],[.069,1.66,.14,g],[-.088,1.55,.153,1645353],[.119,1.538,.137,f]])h(12235940,p,y,v-.017,.058,.06,.032),h(7829104,p,y,v,.046,.046,.027),h(m,p,y+.005,v+.021,.039,.04,.025),h(1645353,p,y+.008,v+.037,.026,.028,.014);u([[-.067,1.724,.136],[-.004,1.592,.143],[.035,1.48,.167],[.071,1.388,.176],[.166,1.324,.234]],.01,1645353),e(13410613,s-.092,1.469,r+.17,.066,.095,.034,.012,-.21),x(1.413,.181,.185,.006,12235940);for(let p of[-1,1]){u([[p*.107,2.045,-.06],[p*.079,1.977,-.023],[p*.061,1.911,-.035],[p*.053,1.84,-.046]],.009,1645353),u([[p*.008,2.161,-.138],[p*.061,2.138,-.113],[p*.096,2.085,-.082]],.003,12235940),u([[p*.205,1.797,-.12],[p*.225,1.766,.007],[p*.231,1.664,.043]],.009,_),h(f,p*.374,1.662,-.047,.022,.047,.051);let y=s+p*.29;e(12235940,y,1.24,r+.398,.039,.154,.216,.017),e(_,y+p*.019,1.239,r+.398,.034,.145,.209,.015),e(13881283,y+p*.037,1.275,r+.398,.018,.06,.214,.008),u([[p*.271,1.279,.493],[p*.315,1.183,.589],[p*.327,1.046,.679],[p*.302,.853,.725]],.005,12235940);for(let v of[-1,0,1]){let m=.383*p+.028*v;u([[m,1.512,.408],[m,1.512,.456],[m,1.485,.503]],.003,3750728)}}for(let p of[-1,1]){h(1645353,p*.099,2.006,-.134,.037,.111,.117,-.15),u([[p*.217,1.703,-.024],[p*.215,1.55,.044],[p*.177,1.42,.1],[p*.129,1.323,.161]],.004,12235940);let y=.19*p,v=.652+p*.037;d([[.104*p,1.27,-.025,.113,.035],[.14*p,1.26,.196,.148,.078],[.162*p,1.241,.414,.14,.095],[y,1.195,.566,.137,.115],[y,1.074,v,.142,.146],[y,.963,v+.025,.124,.19],[y,.779,v+.043,.104,.134],[y,.68,v+.053,.089,.107]]),t(s+y,.559,r+v+.12,.42,.61),h(7426602,y,.581,v+.121,.099,.024,.191),h(13936431,y,.643,v+.121,.101,.079,.191),u([[y-.08,.627,v+.006],[y-.093,.627,v+.16],[y,.628,v+.308],[y+.093,.627,v+.16],[y+.08,.627,v+.006]],.004,10054696),t(s+p*.41,1.406,r+.225,.215,.62),h(13936431,y,.692,v+.04,.096,.072,.103);for(let M=0;M<3;M++){let S=v+.049*M+.06;u([[y-.083,.66,S],[y-.064,.711,S+.009],[y,.748-.011*M,S],[y+.065,.71,S],[y+.084,.657,S]],.006,12620327)}let m=.383*p;d([[.173*p,1.696,-.102,.097,.052],[.282*p,1.684,-.057,.124,.07],[.34*p,1.547,.006,.107,.142],[m,1.502,.113,.103,.137],[m,1.501,.234,.092,.1],[m,1.487,.357,.076,.048]]);for(let[M,S]of[[.348,7366247],[.365,p<0?8992043:2635863],[.383,11708060]])h(S,m,1.486,M,.079,.077,.017);h(1645353,m,1.46,.436,.067,.053,.088,.3);for(let M=0;M<4;M++){let S=m+p*(M-1.5)*.029,w=1.377+.01*Math.abs(M-1);u([[S,1.456,.471],[S,1.439,.514],[S,1.401,.536],[S,w,.533]],.014,1645353),h(1645353,S,w,.533,.014,.014,.014)}u([[m,1.46,.426],[m-p*.065,1.449,.461],[m-p*.081,1.42,.487]],.019,1645353)}}function Md({box:i,rod:e,solid:t,room:n}){function l(y,v=.005,m=5852995,M=!0){let S=new nt(y.map(w=>new P(...w)),M);t(new ft(S,Math.max(48,y.length*2),v,6,M),m,0,0,0)}function h(y,v,m,M,S,w,T,E){let b=new Ke(M,S,w,46,34,6),A=b.attributes.position;function D(k,te,re){let ee=2*k/M,Ce=2*te/S,Be=(1-ee*ee)*(1-Ce*Ce),X=(18+3*Math.sin(E))*Ce+E+ee*3+6*Ce*ee*ee+3*Math.sin(4*ee+E)+Ce*ee*8,Q=(.012*Math.sin(X)+.006*Math.sin(1.83*X))*(.09+.91*ee*ee)+.007*Math.sin(26*ee+8*Ce+E)*Ce**4,ue=.061*Math.exp(-6*ee*ee-3*(Ce+.16)**2),oe=re+(re>0?1:-.2)*(.068*Be-ue+Q)*Math.min(1,Math.abs(re)*2/w);return[y+k*(1-.045*Ce**8)+.007*Math.sin(4*Ce+E)*ee*ee,v+te*(1-.064*ee**8)*Math.cos(T)-oe*Math.sin(T)+.009*Math.sin(3*ee+E),m+te*Math.sin(T)+oe*Math.cos(T)]}let U=new P,N=new P,G=new P(M/2-.044,S/2-.044,w/2-.044),F=G.clone().negate();for(let k=0;k<A.count;k++)N.fromBufferAttribute(A,k),U.copy(N).clamp(F,G),N.sub(U).setLength(.044).add(U),A.setXYZ(k,...D(N.x,N.y,N.z));b.computeVertexNormals(),t(b,15130572,0,0,0);let Y=[];for(let k of[1,-1]){for(let te=0;te<22;te++)Y.push(D(k*(te/11-1)*(M/2-.036),k*(S/2-.036),w/2+.003));for(let te=0;te<34;te++)Y.push(D(k*(M/2-.036),k*(1-te/17)*(S/2-.036),w/2+.003))}l(Y,.0055)}let u=document.createElement("canvas");u.width=u.height=128;let d=u.getContext("2d"),f=d.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"#161210de"),f.addColorStop(.51,"#16121082"),f.addColorStop(1,"#16121000"),d.fillStyle=f,d.fillRect(0,0,128,128);let g=new Ye({map:new Tt(u),transparent:!0,depthWrite:!1});function _(y,v,m,M,S){let w=new be(new Je(M,S),g);w.rotation.x=-Math.PI/2,w.position.set(y,v,m),n.add(w)}function x(y,v){for(let m of[-1,1]){let M=y+m*.081,S=v+.18+m*.029,w=2237749;_(M,1.143,S,.225,.434),i(w,M,1.177,S,.127,.071,.133,.034),e(9016476,M,1.187,S-.09,.069,.055,Math.PI/2),e(2698287,M,1.187,S-.12,.06,.007,Math.PI/2),e(1316126,M,1.187,S-.125,.047,.009,Math.PI/2);for(let T=0;T<4;T++){let E=M+m*(T-1.5)*.029,b=.071+.034*Math.sin(T*1.25);l([[E,1.177,S+.03],[E,1.176,S+.064],[E+.004*m,1.169,S+.046+b],[E+.01*m,1.155,S+.051+b]],.014,w,!1),t(new Ct(.014,10,8),w,E+.01*m,1.155,S+.051+b)}l([[M+m*.037,1.17,S-.012],[M+m*.075,1.17,S+.01],[M+m*.083,1.16,S+.062]],.019,w,!1)}}for(let y of[-1,1]){let v=1.56*y;for(let m of[10,12.7]){i(2698287,v,.66,m,.687,.191,.731,.038),i(12235940,v,.858,m,.833,.276,.87,.077),i(15130572,v,1.035,m,.814,.212,.866,.093),t(new en(.744,.291,.192,3,.049),12235940,v,.924,m+.51,-.23),t(new en(.842,1.233,.167,3,.064),12235940,v,1.566,m-.495,-.245),_(v,.559,m,1.76,1.87),_(v,1.143,m-.259,1.06,.43),y<0&&m>12&&x(v-.116,m),y<0&&m===10&&wa({solid:t,box:i,contact:_},v,m),h(v,1.464,m-.318,.736,.616,.133,-.25,m*y),h(v,1.967,m-.44,.782,.439,.146,-.25,m*y+1);for(let E of[-1,1]){let b=v+.414*E;e(9016476,b,.85,m+.01,.017,.8,Math.PI/2),e(9016476,b,.834,m-.36,.021,.36),e(2698287,b,.636,m-.36,.029,.058),i(9016476,b,1.271,m,.106,.02,.77,.008),i(12235940,b,1.074,m,.119,.548,.795,.04),i(15130572,b,1.347,m+.036,.175,.115,.907,.049),l([[b-.067,1.34,m-.35],[b-.076,1.34,m+.41],[b,1.34,m+.485],[b+.076,1.34,m+.41],[b+.067,1.34,m-.35],[b,1.34,m-.41]]),e(9016476,b,.784,m+.371,.023,.425),e(9016476,b,.815,m+.366,.026,.217,Math.PI/2),i(9016476,v+E*.284,.83,m+.472,.027,.044,.297,.008)}let M=new nt([[2.362*y,1.594,m-.49],[2.22*y,1.59,m-.39],[2.142*y,1.3,m-.281],[2.129*y,1.091,m+.116],[2.14*y,1.287,m+.433],[2.19*y,1.599,m+.339],[2.145*y,1.51,m+.058],[2.139*y,1.315,m+.081]].map(E=>new P(...E))),S=new ft(M,260,.046,10),w=S.attributes.position,T=S.attributes.normal;for(let E=0;E<w.count;E++){let b=.004*Math.cos(Math.floor(E/11)*Math.PI/2);w.setXYZ(E,w.getX(E)+b*T.getX(E),w.getY(E)+b*T.getY(E),w.getZ(E)+b*T.getZ(E))}S.computeVertexNormals(),t(S,15065036,0,0,0),e(2309986,2.139*y,1.307,m+.081,.047,.086),e(9016476,2.139*y,1.244,m+.081,.034,.041),i(9016476,2.369*y,1.59,m-.49,.073,.203,.161,.024),i(2698287,2.355*y,1.935,m+.48,.028,.148,.082,.009)}}let p=new At(16120575,4.3,5);p.position.set(-.05,2.88,14.29),n.add(p)}function Sd({room:i,box:e,rod:t,solid:n}){e(5466240,0,4.1,-8,35,11,.4);for(let a=-3;a<=3;a++){let c=a*4.52;e(9017767,c-2.26,4.1,-7.58,.38,9,.49);for(let l=-2;l<=2;l++){let h=c+l*.819;e(3622486,h,7.185,-7.784,.015,4.63,.041),e(4739934,h,3.36,-7.675,.805,.13,.202),e(1121579,h,4.82,-7.631,.807,.081,.136),(l+a)%3&&e(4610153,h,4.54,-7.643,.768,.012,.037)}e(5396827,c,2.68,-7.742,4.18,.016,.04),e(3818056,c,4.22,-7.721,4.17,1.42,.07),e(11183773,c,3.495,-7.645,4.19,.111,.23);for(let l=-2;l<=2;l++){let h=c+l*.816;e((l+a)%3?2636102:1516076,h,4.22,-7.667,.793,1.32,.029),e(7700874,h+.408,4.22,-7.637,.023,1.39,.051)}for(let l=-1;l<=1;l++)e(6450544,c+l*1.04,1.41,-7.747,.015,2.78,.039)}e(4344139,0,1.11,-6.97,33,2.22,1.03),e(6778992,0,2.221,-6.92,33,.077,1.13);for(let a=-6;a<=6;a++){let c=a*2.33;t(5858409,c,1.303,-5.606,.042,2.62),e(1252131,c,1.31,-5.79,2.33,2.58,.053);for(let l=-6;l<=6;l++)e(6845562,c+l*2.33/13,1.31,-5.674,.018,2.54,.019);for(let l=1;l<16;l++)e(7437443,c,l*.161,-5.668,2.33,.019,.021);for(let l=-1;l<=1;l++){let h=c+l*.7766;n(new Ke(.774,.057,1.44),7898515,h,2.964,-6.102,.56),n(new Ke(.028,.087,1.44),4345429,h+.378,2.972,-6.102,.56)}e(9674145,c,2.58,-5.487,2.33,.096,.058),e(2503740,c,2.504,-5.519,2.33,.064,.065)}for(let a of[.11,1.27,2.56])t(7700874,0,a,-5.59,.041,30,0,Math.PI/2);for(let a of[-1,1])e(12434865,a*2.746,.009,-1.94,.136,.016,6.22),e(10789527,a*3.22,.073,-4.51,3.05,.16,.272),t(5396827,a*3.36,.617,-4.47,.089,1.2),t(12555327,a*3.36,.914,-4.47,.093,.38);t(7700874,-3.18,1.36,.54,.036,2.72),n(new Ke(.61,.61,.047),9667951,-3.18,2.512,.54,0,.23,Math.PI/4),e(7700874,-3.18,2.502,.619,.05,.718,.063);for(let a=0;a<10;a++)t(3488315,-3.18,2.211+.063*a,.658,.009,.016,Math.PI/2);let o=new At(12573951,26,10);o.position.set(-4.57,3.76,-2.76),i.add(o)}function bd(i){let e=[],t=[],n=[],s=[],a=new Te(i>0?11893346:9985608),c=u=>u*u,l=(u,d)=>Math.exp(-c(u)-c(d));for(let u=0;u<=68;u++){let d=u/68,f=d<.14?-1+d*2.8:d<.85?-.608+(d-.14)*1.37:.3647+(d-.85)*4.23533,g=Math.sqrt(Math.max(0,1-f*f));for(let _=0;_<80;_++){let x=_/80,p=x<.8?(x-.4)*3.3:1.32+(x-.8)*(Math.PI*2-2.64)*5,y=g*Math.sin(p),v=g*Math.cos(p),m=Math.abs(y),M=pe.smoothstep(v,.03,.53),S=(m-.365-i*.018)/.215,w=.06+.019*S+.012*i,T=l(S*.77,(f-w)/.136),E=l(S*.67,(f-.228+.039*S*S)/.049),b=l(y/.131,(f+.018)/.325),A=l(y/.162,(f+.134)/.092),D=l((m-.118)/.047,(f+.19)/.025),U=l((m-.52)/.31,(f+.109)/.204),N=f+.413-(.032+.018*i)*c(y/.301)+.012*Math.cos(20*y),G=l(y/.278,N/.063),F=l(y/.28,N/.017),Y=l(y/.39,(f+.674)/.214),k=.71+.29*pe.smoothstep(f,-.91,-.19),te=.014*b+.015*A+.009*l((m-.135)/.082,(f+.149)/.067)+.006*U+.003*E-.006*T+.005*l(S,(f-w)/.074)+.009*G-.002*F+.024*Y+.015*l(y/.44,(f+.332)/.18);e.push(y*k*(.103+i*.003),.137*f,.125*v+M*te);let re=1-.49*T-.48*D-.33*l(y/.23,(f+.211)/.044)-.28*pe.smoothstep(f,.23,.65)-.32*m**3-.16*Y,ee=a.clone().multiplyScalar(re);ee.g*=1-.22*U-.43*G,ee.b*=1-.16*U,ee.lerp(new Te(5254438),Math.min(1,.94*F+.94*E+.41*D));let Ce=(1-S*S)*.034;Ce>0&&Math.abs(f-w)<Ce&&ee.setHex(c(S+.072*i)+c((f-w)/.143)<.172?3154205:9004628),ee.multiplyScalar(1-.78*l(S*.84,(f-w-Ce)/.022)),t.push(ee.r,ee.g,ee.b),s.push(x,d);let Be=u*80+_,X=u*80+(_+1)%80;u&&n.push(Be-80,X-80,Be,Be,X-80,X)}}let h=new rt;for(let[u,d,f]of[["position",e,3],["color",t,3],["uv",s,2]])h.setAttribute(u,new Pe(d,f));return h.setIndex(n),h}function wd(i,e){let t=[],n=matchMedia("(prefers-reduced-motion: reduce)");i.userData.glance=o=>{for(let{head:a,side:c}of t){let l=c>0?o:.96-o,h=n.matches?0:pe.smoothstep(l,.15,.32)*(1-pe.smoothstep(l,.63,.81));a.rotation.y=c*(.09+.42*h),a.rotation.x=.045+h*.064}};let s=new gt({vertexColors:!0,roughness:.79}),r=new Zs({color:9283257,specular:16379868,shininess:74,transparent:!0,opacity:.115,depthWrite:!1});r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(vViewPosition);
   float rim=pow(1.-abs(dot(eye,normal)),2.);
   vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
   float strip=(1.-smoothstep(.02,.12,abs(ray.x)))*smoothstep(.34,.68,ray.y);
   float band=(1.-smoothstep(.055,.26,abs(ray.y)))*smoothstep(.5,.94,abs(ray.x));
   outgoingLight+=vec3(1.,.92,.74)*strip+.23*band;
   diffuseColor.a+=.49*rim+.15*strip+.08*band;
   #include <opaque_fragment>
  `)};for(let o of[-1,1]){let u=function(y,v,m,M,S,w=0,T=0){if(v===5393222)return;y.rotateX(w).rotateY(T).translate(m,M,S),y.computeBoundingBox();let E=y.boundingBox.min.y>1.85,b=y.attributes.position,A=new Te(v),D=[],U=y.attributes.color;for(let N=0;N<b.count;N++){let G=b.getX(N),F=b.getY(N),Y=b.getZ(N),k=pe.smoothstep(Y,.11,.42)*pe.smoothstep(F,1.29,1.43),te=1-pe.smoothstep(F,.74,1.28);G*=.92-k*(o>0?.49:.4),Y=Y*.89-.16*te+.19*(F-1.15),F=F*.957+.139-k*(.085+.011*o),b.setXYZ(N,G,F,Y);let re=.68+.29*pe.smoothstep(F,1.24,1.75);D.push(A.r*re*(U?.getX(N)??1),A.g*re*(U?.getY(N)??1),A.b*re*(U?.getZ(N)??1))}y.setAttribute("color",new Pe(D,3)),y.computeVertexNormals(),E?l.push(y.translate(0,-2.04,-.066)):c.push(y)},d=function(y,v,m,M,S,w,T,E,b){u(new Ke(S,w,T),y,v,m,M,0,b)},f=function(y,v,m,M,S,w,T,E=0){u(new Ct(1,12,8).scale(S,w,T).rotateZ(E),y,v,m,M)},a=o>0?-3.52:-2.79,c=[],l=[],h=new ut;h.position.set(o*.745,0,a),h.rotation.y=o>0?-1.08:1.33,i.add(h),wa({solid:u,box:d,contact:()=>{},compact:!0},0,0),u(bd(o),16777215,0,1.992,-.104);for(let y of[-1,1])f(2170400,y*.125,2.006,-.13,.021,.073,.081);let g=new be(bn(c),s);g.castShadow=g.receiveShadow=!0,h.add(g);let _=new be(bn(l),s);_.position.set(0,2.04,.066),_.castShadow=_.receiveShadow=!0,h.add(_),t.push({head:_,side:o});let x=new be(new Ct(1,36,24),r);x.scale.set(.169,.19,.189),x.position.set(0,2.041,.072),h.add(x);let p=new be(new Vn(.149,.012,8,44),new gt({color:8946041,metalness:.48}));p.position.set(0,1.907,.051),p.rotation.x=Math.PI/2,h.add(p),e(.744*o,1.214,a,.88,1.38),e(.29*o,.656,a+.26,.85,1.03)}i.userData.glance(0)}function Td({room:i,solid:e,box:t,rod:n},s){let h=(p,y,v)=>e(new ft(new nt(v.map(m=>new P(...m))),30,y,7),p,0,0,0),u=document.createElement("canvas");u.width=u.height=128;let d=u.getContext("2d"),f=d.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"rgba(0,0,0,.84)"),f.addColorStop(.58,"rgba(0,0,0,.4)"),f.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=f,d.fillRect(0,0,128,128);let g=new Ye({map:new Tt(u),transparent:!0,depthWrite:!1});function _(p,y,v,m,M){let S=new be(new Je(m,M),g);S.rotation.x=-Math.PI/2,S.position.set(p,y,v),i.add(S)}function x(p,y,v){_(p,y+.008,v,.65,.79);let m=new en(.396,.36,.49,6,.071),M=m.attributes.position;for(let S=0;S<M.count;S++){let w=M.getX(S),T=M.getY(S),E=M.getZ(S);M.setX(S,w*(1+.043*Math.sin(47*T+2*Math.sin(23*E))+.023*Math.cos(39*E+9*T))),M.setY(S,T+.009*Math.sin(42*w+13*E))}m.computeVertexNormals(),e(m,15065036,p,y+.184,v);for(let S of[-1,1]){let w=v+S*.147;t(11314833,p,y+.369,w,.31,.012,.038,.005);for(let T of[-1,1])t(11314833,p+T*.203,y+.178,w,.017,.264,.04,.005),t(9016476,p+T*.215,y+.224,w,.009,.044,.06,.004),t(2434857,p+T*.221,y+.224,w,.008,.021,.039),h(11314833,.018,[[p+T*.203,y+.27,w],[p+T*.19,y+.346,w],[p+T*.141,y+.367,w]])}h(2434857,.014,[[p,y+.37,v-.133],[p,y+.436,v-.09],[p,y+.44,v+.09],[p,y+.37,v+.133]]),t(11314833,p,y+.205,v+.25,.242,.166,.016,.008),t(15065036,p,y+.21,v+.261,.22,.134,.007),t(4542565,p,y+.239,v+.267,.17,.017,.005);for(let S=0;S<3;S++)t(7828585,p-.028,y+.207-S*.017,v+.267,.11,.004,.005)}if(!s){for(let p of[-1,1]){for(let m of[10,12.7]){let M=p*1.56;_(M,.562,m,2.18,2.46)}let y=p*1.61,v=11.57;_(y,.56,v,1.64,1.48);for(let m of[-.29,.29])for(let M of[-.3,.3])n(2434857,y+m,.636,v+M,.073,.05,0,Math.PI/2),n(9016476,y+m,.636,v+M,.028,.06,0,Math.PI/2),n(9016476,y+m,1.107,v+M,.019,.868);for(let m of[.779,1.429]){t(9016476,y,m,v,.66,.049,.694,.015),t(4804175,y,m+.026,v,.587,.009,.611);for(let M of[-1,1])t(9016476,y+M*.321,m+.049,v,.018,.068,.685)}if(x(y,.816,v),p===1){_(y,1.463,v,.72,.59),t(15065036,y,1.718,v,.408,.508,.256,.049),t(9016476,y,1.718,v+.113,.402,.499,.047,.02),t(15065036,y,1.718,v+.13,.384,.481,.041,.019),h(9016476,.012,[[y-.139,1.949,v],[y-.082,2.052,v],[y+.082,2.052,v],[y+.139,1.949,v]]),t(2434857,y,2.059,v,.162,.036,.034,.015);for(let m of[-1,1]){for(let M of[1.53,1.86])n(9016476,y+m*.146,M,v+.16,.022,.024,Math.PI/2),n(2434857,y+m*.146,M,v+.175,.011,.009,Math.PI/2);t(9016476,y+m*.21,1.693,v,.031,.084,.18,.007)}for(let m=0;m<5;m++)t(11314833,y,1.767-m*.018,v+.154,.15,.008,.009);n(9016476,y,1.563,v+.158,.057,.035,Math.PI/2),n(2434857,y,1.563,v+.181,.041,.016,Math.PI/2)}else{for(let[M,S,w]of[[0,.18,2434857],[.032,.192,9016476],[.064,.185,10306350],[.083,.173,15065036]])n(w,y,1.49+M,v,S,.029);e(new Ct(1,28,20).scale(.173,.18,.081),15065036,y,1.719,v-.112);let m=new be(new Ct(.213,40,30,0,Math.PI*2,0,2.37),new Zs({color:9545398,transparent:!0,opacity:.28,shininess:28,specular:16777215}));m.position.set(y,1.72,v),i.add(m);for(let M of[-1,1])n(9016476,y+M*.197,1.711,v,.042,.026,0,Math.PI/2)}}_(0,.006,.22,4.9,4.14);for(let p of[-1,1]){let v=function(m,M,S,w,T,E){t(m,p*(1.812+M),S,.719+M*.224,w,T,E,.006,y)},y=-p*.22;for(let m of[-1,1]){v(9016476,.5*m,1.6,.025,1.936,.023),v(9016476,0,1.6+m*.948,1.04,.027,.026);for(let M=0;M<9;M++)n(2434857,p*(1.812+m*.501),.72+M*.22,.738+m*.112,.008,.01,Math.PI/2)}v(2434857,.318,1.418,.16,.103,.052),v(9016476,.318,1.418,.143,.082,.062);for(let m of[.81,.92,1.03,1.14])v(3942686,.004,m,.86,.005,.009);for(let m of[.808,1.005]){t(9016476,p*1.188,m,.522,.17,.157,.046,.022),t(m<1?10034708:11683872,p*1.188,m,.553,.143,.133,.034,.019);for(let M=-3;M<=3;M++)t(15435360,p*1.188+M*.016,m,.573,.004,.092,.004)}t(9016476,p*1.102,.358,.552,.492,.129,.193,.033)}}wd(i,_),x(.771,1.204,-.58),x(-.77,1.204,-3.66);for(let p of[-1,1]){for(let y=0;y<3;y++){let v=-.49-1.43*y;_(p*.77,.647,v,1.31,2.75),t(2434857,p*.609,.86,v,.027,.27,1.16,.013),t(5323568,p*.589,.86,v,.022,.238,1.11,.009),t(9016476,p*.574,.921,v,.022,.022,.169,.006);for(let m=-2;m<=2;m++){let M=v+m*.18;n(10057044,p*.985,1.445,M,.014,.029,0,Math.PI/2),t(9016476,p*1.063,1.696,M,.047,.049,.013)}}for(let y=0;y<11;y++)t(4802885,p*(.037+y*.046),.647,-2.15,.013,.01,4.91)}}function Ad(i){i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 panePoint;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panePoint=position;`),e.fragmentShader=`varying vec3 panePoint;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 ray=reflect(-normalize(vViewPosition),normal);
   ray=inverseTransformDirection(ray,viewMatrix);
   float strip=abs(ray.y-.42);
   float reflection=.013*max(0.,ray.y)+.047*(1.-smoothstep(.01,.07,strip));
   reflection*=.4+.6*smoothstep(.16,.91,cos(ray.x*11.+ray.z*6.));
   outgoingLight+=vec3(.91,.96,1.)*reflection;
   // Approximate the opposite padded wall and ceiling in the parked
   // side windows. Intersect reflected sightlines with the scenic planes.
   if(panePoint.z<.22 && abs(panePoint.x)>1. && panePoint.z> -4.15){
    vec3 wall=panePoint+ray*(2.04/max(.04,abs(ray.x)));
    float bay=abs(mod(wall.z+.49+.715,1.43)-.715);
    float join=smoothstep(.42,.53,bay);
    float frame=1.-smoothstep(.025,.065,abs(wall.y-1.7));
    float width=smoothstep(-4.35,-4.06,wall.z)*(1.-smoothstep(.11,.32,wall.z));
    float pleat=.66+.34*cos(104.*bay+sin(7.*wall.y));
    float channels=.8+.2*cos(wall.z*35.);
    vec3 vinyl=vec3(.082,.035,.018)*channels*smoothstep(.98,1.44,wall.y);
    vec3 curtains=vec3(.09,.077,.052)*join*pleat+vec3(.008,.011,.018);
    vec3 reflected=mix(vinyl,curtains,smoothstep(1.65,1.74,wall.y))+.08*frame;
    reflected=mix(reflected,vec3(.115,.086,.055),smoothstep(2.31,2.53,wall.y));
    vec3 roof=panePoint+ray*((2.49-panePoint.y)/max(.02,ray.y));
    float lens=1.-smoothstep(.066,.18,abs(roof.x));
    lens*=1.-smoothstep(.44,.56,abs(mod(roof.z+1.16,1.5)-.75));
    lens*=step(-3.96,roof.z)*step(roof.z,.11)*step(.02,ray.y);
    outgoingLight=outgoingLight*.6+width*reflected+vec3(.38,.31,.21)*lens;
   }
   #include <opaque_fragment>
  `)}}function Ed(i,e,t){let a=[],c=[],l=(u,d,f,g,_,x,p)=>{a.push(u,f,d-_,u,f,d+_,u+x,f+g,d+_*.8);for(let y of[.34,.52,1])c.push(.29*p*y,.267*p*y,.13*p*y)};for(let u of[-1,1]){for(let d=0;d<37;d++){let f=u*(d%3?33+t()*7:12+t()*6),g=35-d*4.5,_=1+t()*4;for(let x=0;x<480;x++){let p=t()*6.283,y=Math.sqrt(t());l(f+_*y*Math.cos(p)*.54,g+_*y*Math.sin(p),-.065,(.27+t()*1.14)*(1.23-y*.7),.035+t()*.131,u*(t()-.45)*.55,.21+.63*t())}}for(let d=0;d<12500;d++){let f=50-188*t(),g=u*(8.8+2.9*t()+.62*Math.sin(f*.59));l(g,f,-.08,.24+t()*(.56+.31*Math.cos(f*.76)),.044,.26-t()*.53,.32+t()*.52)}e(9604996,u*26,.003,-195,38,.105,125),e(11776165,u*8.41,.105,-195,.27,.17,125);for(let d=0;d<26;d++){let f=-133-3.6*d;e(8949129,u*10.1,1.03,f,.065,2,.065),e(4606292,u*10.1,1.86,f-1.8,.037,.042,3.61),e(4606292,u*10.1,.28,f-1.8,.037,.04,3.61)}for(let[d,f,g,_]of[[-141,24,3.4,4],[-159,18,4.55,5],[-182,27,5.4,6],[-207,20,3.9,5]]){let x=_*3.13;e(12106158,u*(f+5),g/2,d,10,g,x),e(2831936,u*(f+4.65),g,d,11,.19,x+.52),e(8949129,u*(f+4.65),g+.135,d,11,.12,x+.52),e(4606292,u*(f-.045),.32,d,.11,.57,x);for(let p=0;p<_;p++){let y=d+(p-(_-1)/2)*3.13;if(e(8949129,u*(f-.09),g/2,y-1.49,.19,g,.16),p===1){e(4606292,u*(f-.054),1.17,y,.12,2.32,1.42),e(5793909,u*(f-.13),1.15,y,.06,2.16,1.23),e(2831936,u*(f-.19),1.61,y,.08,.71,.85),e(4606292,u*(f-.68),2.6,y,1.44,.12,2.57),e(16769443,u*(f-.57),2.515,y,.17,.053,.69);continue}e(2831936,u*(f-.055),2.07,y,.126,1.42,2.54),e(12106158,u*(f-.208),1.315,y,.44,.107,2.72);for(let v=-1;v<=1;v++){let m=y+v*.8;e(t()<.39?16769443:4347752,u*(f-.135),2.07,m,.036,1.26,.735),e(4606292,u*(f-.16),2.33,m,.036,.039,.744)}}}}let h=new rt;h.setAttribute("position",new Pe(a,3)),h.setAttribute("color",new Pe(c,3)),i.add(new be(h,new Ye({side:ct,vertexColors:!0})))}function Rd(i,e){let t=document.createElement("canvas");t.width=2048,t.height=256;let n=t.getContext("2d");for(let o=0;o<3;o++){n.fillStyle=["#545451","#343d3b","#202c29"][o];for(let a=0;a<175;a++){let c=e()*2048,l=132+o*26+e()*43+13*Math.sin(c*.02);n.fillRect(c-16,l,32,256-l);for(let h=0;h<90;h++){let u=e()*Math.PI*2,d=e()*26;n.beginPath(),n.arc(c+d*Math.cos(u),l+d*Math.sin(u),e()*6+.8,0,Math.PI*2),n.fill()}}}for(let o=0;o<41;o++){let a=e()*2048,c=36+e()*104;n.save(),n.translate(a,c),n.rotate(e()*.31-.155),n.fillStyle="#292e29",n.fillRect(-2,0,4,230),n.strokeStyle="#202923";for(let l=0;l<17;l++){let h=(e()-.5)*74,u=e()*47-22;n.lineWidth=1+e()*3,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(h*.72,u-21,h,u),n.stroke(),n.lineWidth=.9;for(let d=0;d<18;d++){let f=d/18,g=h*f*(1.44-.44*f),_=2*f*(1-f)*(u-21)+f*f*u;n.beginPath(),n.moveTo(g,_),n.lineTo(g+h*.1,_+e()*8),n.stroke()}}n.restore()}let s=new Tt(t);s.colorSpace=je,s.wrapS=Nt,s.repeat.x=5;let r=new Ye({map:s,alphaTest:.37,side:ct});for(let o of[-1,1]){for(let c=0;c<2;c++){let l=new be(new Je(438,10+c*2),r);l.rotation.y=-o*Math.PI/2,l.position.set(o*(44+c*14),4.9+c,-90+c*28),i.add(l)}let a=new be(new Je(31,510),new Ht({uniforms:{treeline:{value:s}},vertexShader:"varying vec3 p; varying vec2 q;void main(){q=position.xy;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform sampler2D treeline;varying vec3 p;varying vec2 q;
    float hash(vec2 a){return fract(sin(dot(a,vec2(12.9898,78.233)))*43758.5453);}
    void main(){
     vec3 d=normalize(p-cameraPosition);
     float g=hash(floor(q*vec2(7.,1.4)));
     float glint=exp(-abs(d.z+.28+(g-.5)*.22)*12.)*max(0.,d.x);
     vec3 water=mix(vec3(.07,.095,.13),vec3(.47,.29,.21),(1.-smoothstep(.03,.13,-d.y)));
     // Reflect the near grove along the sightline, with broken ripples.
     float along=(44.-abs(p.x))/max(.02,abs(d.x));
     vec2 uv=vec2((sign(p.x)*(6.-q.y+d.z*along)/438.+.5)*5.,
       (-d.y*along+.05)/10.);
     uv+=vec2(.012,.051)*(g-.5);
     vec4 trees=texture2D(treeline,uv);
     water=mix(water,trees.rgb+vec3(.065,.046,.042),.73*trees.a);
     gl_FragColor=vec4(water*(.78+.36*g)+vec3(1.,.57,.21)*glint*(.25+1.9*g*g),1.);
     #include <colorspace_fragment>
    }`}));a.rotation.x=-Math.PI/2,a.position.set(o*27,-.049,-84),i.add(a)}}function Cd(i){let e=new ut,t=new Map;i.add(e),i.fog=new Hs(16764831,.009);let n=new be(new Ct(344,48,24),new Ht({side:Yt,depthWrite:!1,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 ray;
  float noise(vec2 a){
   vec2 f=fract(a),i=floor(a);
   f=f*f*(3.-2.*f);
   vec4 g=fract(sin(dot(i,vec2(41.,73.))+vec4(0.,41.,73.,114.))*4375.51);
   return mix(mix(g.x,g.y,f.x),mix(g.z,g.w,f.x),f.y);
  }
  void main(){
   vec3 d=normalize(ray);
   float r=distance(d,normalize(vec3(1.,.079,-.29)));
   vec3 c=mix(vec3(1.,.51,.27),vec3(.055,.14,.31),smoothstep(-.06,.48,d.y));
   vec2 q=vec2(d.z*6.+d.x*1.3,d.y*24.);
   float cloud=noise(q)+.5*noise(2.4*q)+.25*noise(6.*q);
   c=mix(c,vec3(.28,.23,.26)+vec3(.35,.16,.05)*smoothstep(.9,1.3,cloud),
    .78*smoothstep(.61,1.21,cloud)*smoothstep(.015,.103,d.y));
   c+=vec3(1.,.58,.22)*(.019/(.015+r*r*4.)+1.-smoothstep(.017,.021,r));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`}));i.add(n);let s=711,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function o(u,d,f,g,_){t.has(u)||t.set(u,[]),t.get(u).push(d.translate(f,g,_))}let a=(u,d,f,g,_,x,p)=>o(u,new Ke(_,x,p),d,f,g),c=4606292,l=16769443;a(3553605,0,-.12,-84,10,.22,440),a(4541238,0,-.26,-84,500,.4,530);for(let u of[-1,1]){for(let d=0;d<420;d++){let f=75-353*r();o(5461812,new Ys(1,0).scale(1,.14+r()*.54,1.2),u*(7+4*r()),0,f)}for(let d=0;d<80;d++){let f=60-3.7*d;a(c,4.35*u,.36,f,.095,.74,.09),a(l,4.29*u,.59,f,.04,.094,.09)}a(9144192,u*4.35,.49,-85,.15,.16,307);for(let d=0;d<12;d++){let f=40-d*22;a(c,u*6,3.4,f,.088,6.8,.088),a(c,u*5.4,6.78,f,1.3,.08,.11),a(l,u*4.9,6.7,f,.48,.1,.19)}}for(let u=0;u<4;u++){let d=-159-u*9;a(c,31,14,d,.34,28,.35);for(let f=0;f<6;f++)a(l,30.8,27-f%2,d+Math.floor(f/2)-1,.7,.57,.61)}Rd(e,r),Ed(e,a,r);for(let[u,d]of t){let f=u===l?new Ye({color:u}):new gt({color:u,roughness:u===4347752?.26:.87,metalness:u===c?.47:.06});e.add(new be(bn(d),f))}let h=new Yn(16759418,2.6);return h.position.set(9,1,-3),i.add(h),u=>{e.position.z=154*(u-Math.sin(2*Math.PI*u)/(2*Math.PI)),h.intensity=2.1+.55*Math.cos(e.position.z*.32)}}function Pd({room:i,box:e,solid:t,rod:n}){let c=new be(new Ct(1,48,28),new Ye({color:2505552,combine:Gl,reflectivity:.29}));c.scale.set(.048,.283,.283),c.position.set(-1.138,1.993,-.57),i.add(c),i.userData.reflectGlass=u=>{let d=new ts(128),f=new es(.07,55,d);f.position.copy(c.position),f.position.x+=.087,c.visible=!1,f.update(u,i),c.visible=!0,c.material.envMap=d.texture,c.material.needsUpdate=!0,u.shadowMap.needsUpdate=!0,delete i.userData.reflectGlass};for(let u of[-1,1]){let d=u*1.352;for(let f of[.39,2.315]){e(4539714,d,f,-1.37,.097,.103,3.07,.008),e(9016476,d-u*.023,f,-1.37,.111,.088,3.06,.009),e(14604489,d-u*.061,f+.008,-1.37,.06,.065,3.054,.009);for(let g=0;g<14;g++)n(4539714,d-u*.095,f,-2.82+g*.22,.007,.008,0,Math.PI/2)}for(let f=0;f<7;f++){let g=-2.5+f;e(12105386,u*1.399,.272,g,.041,.136,.963,.008),e(9016476,u*1.392,2.584,g,.044,.064,.967,.008);for(let _ of[-.431,.431])n(4539714,u*1.371,.276,g+_,.008,.021,0,Math.PI/2)}for(let f of[1.4,2.8]){e(4539714,u*1.296,1.279,f,.01,.009,1.18),e(9016476,u*1.294,1.288,f,.014,.008,1.18);for(let g of[1.39,1.97])e(9016476,u*1.297,g,f-.578,.038,.126,.034,.01)}for(let f of[-1.6,1.95]){e(4539714,u*.632,2.892,f,.043,.036,1.88);for(let g=0;g<18;g++)e(14604489,u*.63,2.867,f-.866+g*.102,.054,.071,.016,.004)}}function l(u,d,f){let g=new nt(u.map(_=>new P(..._)));t(new ft(g,56,d,12),f,0,0,0)}l([[-1.445,1.65,-1.78],[-1.29,1.84,-1.78],[-1.17,2.25,-1.74],[-.77,2.653,-1.53],[-.26,2.749,-1.46],[.98,2.76,-1.35]],.027,14604489),l([[-1.18,1.24,-1.46],[-1.12,.86,-1.53],[-1.13,.51,-1.17],[-1.15,.482,-.34],[-1.13,.79,.06]],.022,4539714);for(let u of[.857,1.219,2.382]){e(9016476,-1.163,u,-.57,.028,.021,1.295,.006);for(let d of[-1.14,-.57,.01])n(4539714,-1.143,u,d,.007,.016,0,Math.PI/2)}for(let u=0;u<3;u++){let d=-1.32+u*.37;e(11709600,1.391,1.975,d,.068,.526,.354,.023);for(let f=0;f<9;f++)e(15590606,1.346,1.756+f*.054,d,.036,.041,.337,.006)}for(let u of[-1,1]){let d=-.57+.32*u;t(new Ke(.033,1.514,.032),9016476,1.294,.791,d,0,0,.044);for(let f=0;f<5;f++)n(4539714,1.022+.044*f,.231+f*.27,d,.012,.027,0,Math.PI/2)}let h=new At(10668287,1.35,3.8);h.position.set(-.37,1.76,1.29),i.add(h)}function Id({room:i,box:e,rod:t,solid:n}){Pd({room:i,box:e,rod:t,solid:n});let s=9016476,r=3553591,o=15590606,a=14604489,c=10695200,l=7765374,h=2632753;function u(m,M,S){let w=new nt(S.map(T=>new P(...T)));n(new ft(w,36,M,10),m,0,0,0)}function d(m,M,S,w,T,E,b=0){n(new Vn(M,S,10,72),m,w,T,E,0,b)}e(l,-1.356,1.615,-.57,.192,1.734,1.397,.051),e(a,-1.224,1.617,-.57,.102,1.696,1.352,.035);let f=-1.159;t(h,f,1.993,-.57,.324,.04,0,Math.PI/2),d(s,.28,.011,f+.043,1.993,-.57,Math.PI/2),d(r,.318,.021,f+.027,1.993,-.57,Math.PI/2);for(let m of[-.634,.634]){t(s,f-.012,1.616,-.57+m,.021,1.59);for(let M of[.88,1.25,1.66,2.08,2.36])t(r,f+.009,M,-.57+m,.008,.006,0,Math.PI/2)}d(h,.297,.022,f+.046,1.993,-.57,Math.PI/2),d(l,.323,.007,f+.035,1.993,-.57,Math.PI/2);for(let m of[1.306,.843])e(r,f-.01,m,-.57,.018,.012,1.24),e(a,f,m+.017,-.57,.027,.026,1.24,.008);for(let m=0;m<8;m++){let M=-1.03+m*.132;e(l,f,1.56,M,.031,.069,.085,.008),e(r,f+.017,1.56,M,.009,.045,.064,.004),e(12498593,f+.022,1.56,M,.006,.032,.048),t(s,f+.013,1.438,M,.039,.025,0,Math.PI/2),t(m%3===0?c:r,f+.027,1.438,M,.027,.043,0,Math.PI/2)}for(let m=0;m<4;m++){let M=-1.151+.031*m;u(m%2?s:l,.016,[[M,2.81,-1.82],[M,2.6,-1.24],[M,2.5,.13],[M,2.28,.21],[M,.89,.22],[M,.652,.11],[M,.625,-.96],[M,.78,-1.27],[M,1.29,-1.32]])}e(a,-1.225,1.31,-1.348,.404,.169,.197,.021),e(s,-1.107,1.234,-1.32,.178,.052,.081,.012);for(let m of[.91,1.81,2.21])e(c,-1.102,m,.22,.163,.043,.058,.01);for(let m of[-.81,-.19])e(c,-1.102,.63,m,.159,.058,.046,.01);for(let m of[-1.93,-1.58]){t(o,1.225,1.4,m,.143,2.78);for(let M=0;M<50;M++)t(a,1.225,.15+M*.051,m,.15,.017);for(let M of[.23,2.39,2.63])t(s,1.225,M,m,.154,.035);u(o,.143,[[1.225,2.64,m],[1.215,2.818,m],[1.099,2.841,m+.13],[1.085,2.841,m+.33]])}u(c,.025,[[1.33,1.867,-2.13],[1.067,1.93,-1.966],[1.067,2.049,-1.541],[1.32,2.11,-1.39]]);for(let m of[-1,1]){let M=-.57+.32*m;n(new Ke(.046,1.59,.045),c,1.17,.818,M,0,0,-.164),e(r,1.047,.062,M,.075,.093,.075,.013),t(s,1.271,1.494,M,.031,.076,0,Math.PI/2)}for(let m=0;m<5;m++)e(s,1.053+.044*m,.231+m*.27,-.57,.093,.042,.631,.011);e(c,1.276,1.605,-.57,.134,.06,.749,.014);for(let m of[-1,1]){for(let M of[.18,2.521])e(s,1.347*m,M,.5,.079,.041,6.8);for(let M of[1.4,2.8]){e(l,m*1.36,1.618,M,.089,1.117,1.228,.027),e(a,m*1.312,1.618,M,.023,1.09,1.201,.01);for(let S=0;S<7;S++)e(r,m*1.298,1.847+.032*S,M,.011,.012,.56);e(s,m*1.279,1.397,M+.382,.048,.171,.042,.013);for(let S of[-1,1])for(let w of[-1,1])t(r,1.297*m,1.62+S*.495,M+w*.546,.012,.01,0,Math.PI/2)}for(let M of[-1.6,1.95]){for(let S=0;S<3;S++)t(a,m*(.843+S*.157),2.758,M,.062,3.56,Math.PI/2);for(let S of[-1.31,0,1.31]){e(s,1.001*m,2.688,M+S,.56,.026,.067);for(let w of[.742,1.263])t(s,m*w,2.844,M+S,.012,.33)}e(l,.637*m,2.886,M,.041,.139,1.863)}}let g=document.createElement("canvas");g.width=g.height=128;let _=g.getContext("2d"),x=_.createRadialGradient(64,64,0,64,64,64);x.addColorStop(0,"rgba(0,0,0,.85)"),x.addColorStop(.6,"rgba(0,0,0,.42)"),x.addColorStop(1,"rgba(0,0,0,0)"),_.fillStyle=x,_.fillRect(0,0,128,128);let p=new Ye({map:new Tt(g),transparent:!0,depthWrite:!1});for(let[m,M,S,w]of[[0,-2.42,2.65,2.07],[1.23,-1.76,.83,1.51],[1.05,-.89,.42,.31],[1.05,-.25,.42,.31],[-1.36,-.57,.86,2.41]]){let T=new be(new Je(S,w),p);T.rotation.x=-Math.PI/2,T.position.set(m,.011,M),i.add(T)}e(11644837,0,1.5,-3,3,3,.16),e(l,0,1.45,-2.898,2.435,2.467,.044,.019),e(a,0,1.45,-2.867,2.37,2.404,.04,.018);let y=new pa(.855,1.156,304,28),v=y.attributes.position;for(let m=0;m<v.count;m++){let M=v.getX(m),S=v.getY(m),w=Math.atan2(S,M),T=(Math.hypot(M,S)-.855)/.301,E=1+.148*T*T*Math.sin(2*w)**2,b=.026*Math.sin(w*39+4*T+3*Math.cos(9*w)+Math.sin(19*w))+.013*Math.sin(83*w-7*T+2*Math.cos(17*w))+.016*Math.cos(13*w+T*4);v.setXYZ(m,M*E,S*E,.066*Math.sin(T*Math.PI)+b*Math.sin(T*Math.PI))}y.computeVertexNormals(),n(y,o,0,1.46,-2.82);for(let[m,M,S,w]of[[.823,.047,r,-2.807],[.845,.017,s,-2.753],[.884,.023,a,-2.76],[.793,.012,h,-2.76]])d(S,m,M,0,1.46,w);for(let m=0;m<24;m++){let M=m*Math.PI/12;t(s,.867*Math.sin(M),1.46+.867*Math.cos(M),-2.743,.013,.021,Math.PI/2)}for(let m=0;m<3;m++){let M=.178*(m+1),S=-1.989-m*.285;e(l,0,M/2,S,1.401,M,.304,.016),e(r,0,M,S,1.434,.026,.301,.009),e(s,0,M,S+.15,1.439,.036,.026,.006);for(let w=-2;w<=2;w++)e(5527896,0,M+.014,S+w*.048,1.37,.006,.015)}}function Ld({room:i,box:e,rod:t,solid:n,sign:s},r){let l=r?0:.55,h=r?-3:7.8,u=h+3.5,d=r?1.47:3;e(6777964,0,l-.06,u,d*2,.12,7.1),e(15526108,0,l+3.1,u,d*2,.18,7.1),r||e(15526108,0,l+1.5,h+7,d*2,3,.13);for(let f=0;f<12;f++){let g=h+.3+f*.58;e(8423306,0,l+2.995,g,d*2,.016,.022);for(let _=-Math.floor(d/.58);_<d/.58;_++)e((_+f)%2?10066323:9671565,_*.58+.29,l+.002,g,.576,.01,.576)}for(let f of[-1,1]){e(15526108,f*d,l+1.5,u,.1,3,7),e(3159608,f*(d-.057),l+.09,u,.04,.18,7);for(let g=0;g<7;g++){let _=h+.5+g;if(e(8423306,f*(d-.06),l+1.52,_,.02,3,.018),!r)e(14145230,f*2.68,1.87,_,.55,2.5,.97,.02),e(3159608,f*2.395,1.81,_+.33,.025,.21,.061),e(8423306,f*2.39,1.81,_+.33,.04,.046,.022);else if(g>=4){t(8423306,f*1.34,1.5,_,.04,3);for(let x of[.86,2.45])e(15526108,f*1.28,x,_,.22,.14,.99,.04)}}r||(e(15526108,f*2.16,2.05,h,1.69,3,.14),e(8423306,f*1.29,2.04,h,.09,3,.23))}r||Md({room:i,box:e,rod:t,solid:n});for(let f of[1.4,4.95]){let g=h+f;e(8423306,0,l+2.95,g,1.24,.09,1.84);for(let x=-2;x<=2;x++){let p=new be(new Ke(.135,.035,1.72),new Ye({color:16775647}));p.position.set(.222*x,l+2.89,g),i.add(p)}let _=new At(r?16765348:16120063,r?4.6:11.2,5);_.position.set(0,l+2.71,g),i.add(_)}if(!r){e(15526108,0,3.31,h,2.6,.48,.16),s("EXIT",.54,.17,0,3.27,h+.1),e(3159608,0,.46,7.41,2.64,.17,.75);return}Id({room:i,box:e,rod:t,solid:n})}function Ta(i=!1,e=!1){let t=new li,n=new Map;t.background=new Te(1123130);let s=15590606,r=9016476,o=1517111,a=5256488,c=9974828,l=1514529,h=[],u=!1;function d(M,S,w,T,E,b=0,A=0,D=0){M.index||M.setIndex(Array.from({length:M.attributes.position.count},(U,N)=>N)),M.rotateX(b),M.rotateY(A),M.rotateZ(D),M.translate(w,T,E),n.has(S)||n.set(S,[]),M.userData.outside=u,n.get(S).push(M)}function f(M,S,w,T,E,b,A,D=0,U=0){d(D?new en(E,b,A,2,D):new Ke(E,b,A),M,S,w,T,0,U)}function g(M,S,w,T,E,b,A=0,D=0){d(new rn(E,E,b,16),M,S,w,T,A,0,D)}let _=(M,S,w,T,E,b,A=0)=>{let D=document.createElement("canvas");D.width=768,D.height=160;let U=D.getContext("2d");U.fillStyle="#8c3025",U.fillRect(0,0,768,160),U.fillStyle="#f6edda",U.font="bold 98px sans-serif",U.textAlign="center",U.fillText(M,384,115,712);let N=new Tt(D);N.colorSpace=je;let G=new be(new Je(S,w),new gt({map:N}));G.position.set(T,E,b),G.rotation.y=A,t.add(G)};if(e||Ld({room:t,box:f,rod:g,solid:d,sign:_},i),!i){if(yd({room:t,solid:d,box:f,rod:g,ride:e}),Td({room:t,solid:d,box:f,rod:g},e),!e){u=!0,f(5527136,0,-.13,0,33,.25,32),f(11842218,0,.011,4.72,19,.05,7),f(14985782,0,.04,1.44,18,.012,.25);for(let M=-5;M<=5;M++)f(6776421,M*1.8,.041,4.72,.012,.01,7);Sd({room:t,box:f,rod:g,solid:d}),vd(d),xd({box:f,rod:g});for(let M of[-1,1]){f(s,3.54*M,2.24,4.91,.65,4.48,3.16),f(11249827,4.64*M,2.3,7.5,6.12,4.6,.51),f(9013893,1.35*M,.2,6.21,.17,.31,2.5);for(let S=0;S<3;S++){let w=5.1+1.11*S;g(14015192,M*1.35,.72+S*.13,w,.032,1.19+.26*S),g(7567993,M*1.35,.37,w,.069,.092),g(10528423,M*1.35,.421,w,.051,.021)}for(let S of[.86,1.57])g(14015192,M*1.35,S,6.21,.036,2.43,Math.PI/2-.23)}f(s,0,4.59,4.8,15,.3,5.6);for(let M=0;M<5;M++)f(4802116,0,.089+M*.099,5.17+M*.42,2.56,.117,.43),f(r,0,.145+M*.099,4.97+M*.42,2.56,.02,.045)}u=!1,f(l,0,.429,-2.16,2.51,.32,5.15,.125),f(6448228,0,.609,-2.16,2.36,.065,5.04),f(s,0,2.69,-2.16,2.62,.25,5.22,.12),f(s,0,1.624,-4.61,2.51,2.03,.13,.051),f(o,0,1.962,-4.53,2.31,.92,.05,.023),f(s,0,1.962,-4.49,.07,.91,.05),f(r,0,2.395,-4.41,2.31,.089,.118,.018),f(a,0,1.11,-4.5,2.21,.745,.072,.019),f(r,0,1.486,-4.431,2.29,.043,.117,.012);for(let M of[-1,1]){f(r,.58*M,1.593,-4.393,1.07,.024,.025),g(l,.57*M,1.544,-4.376,.007,.107),g(s,.57*M,1.48,-4.376,.016,.056);for(let S=0;S<10;S++)f(3482910,M*(.085+.103*S),1.1,-4.46,.009,.686,.013)}_("NO SMOKING",.41,.09,0,1.303,-4.44);for(let M of[-1,1]){if(e){f(s,M*1.229,1.095,-2.08,.169,1.08,4.99),f(s,M*1.229,2.52,-2.08,.169,.33,4.99);for(let S=0;S<4;S++)f(s,M*1.177,2,.225-1.43*S,.23,.9,.212);f(a,M*.63,1.6,.33,1.26,2,.11),f(l,M*.63,1.96,.25,1.04,.85,.05)}else f(s,M*1.229,1.6,-2.08,.169,2.16,4.99,.06);f(r,M*1.037,1.665,-2.13,.092,.032,4.31);for(let S=0;S<15;S++)g(l,M*.986,1.665,-.16-S*.277,.007,.012,0,Math.PI/2);f(a,M*1.132,1.2,-2.18,.08,1.05,4.79);for(let S=0;S<3;S++){let w=-.49-1.43*S;if(e)for(let T of[-1,1])f(r,M*1.08,2,w+T*.63,.065,.83,.059),f(r,M*1.08,1.99+.393*T,w,.069,.046,1.29);else f(r,M*1.129,1.99,w,.066,.918,1.322,.03),f(o,M*1.082,1.99,w,.044,.803,1.24,.021);f(5456696,M*.866,.879,w,.49,.465,1.356,.045),g(r,M*.995,2.364,w,.022,1.39,Math.PI/2);for(let T of[-1,1])g(r,M*1.043,2.364,w+.57*T,.023,.14,0,Math.PI/2);f(r,M*1.04,1.962,w,.031,.042,1.21),f(r,M*1.04,1.96,w,.031,.78,.045),g(r,M*.562,.883,w,.025,.52)}for(let S of[-3.52,-.73])g(l,M*1.199,.406,S,.41,.24,0,Math.PI/2),g(r,M*1.335,.406,S,.233,.05,0,Math.PI/2);f(s,M*1.19,1.61,.442,.24,2.09,.13,.04),f(c,M*1.202,1.285,.513,.208,.05,.015),f(l,M*1.202,1.34,.513,.208,.031,.015),f(s,M*1.813,1.593,.613,1.13,2.039,.11,.045,-M*.22),f(a,M*1.812,1.594,.677,1.041,1.973,.055,.026,-M*.22),f(l,M*1.798,2.036,.741,.816,.884,.043,.021,-M*.22),f(o,M*1.796,2.037,.77,.742,.803,.043,.02,-M*.22),g(r,M*2.13,1.423,.85,.029,.21,0,Math.PI/2);for(let S=0;S<3;S++)f(r,M*1.287,1+S*.638,.698,.107,.138,.08,.023)}_("NO SMOKING",.603,.13,-1.84,1.35,.761,.22);for(let M=0;M<3;M++){for(let S=-4;S<=4;S++)f(4276548,0,.175+M*.176,1.161-M*.307+.031*S,1.66,.006,.008,.002);f(l,0,.12+M*.176,1.161-M*.307,1.729,.105,.327,.028),f(3552308,0,.075+M*.176,1.044-M*.307,1.664,.195,.166);for(let S of[-1,1])f(r,S*.805,.083+M*.176,1.147-M*.307,.066,.162,.348,.011);f(r,0,.149+M*.176,1.326-M*.307,1.721,.055,.039)}}let x=new Set([12103318,7754044,a,5456696,12235940,15130572,15065036,14145230,10066323,9671565]);function p(M){if(M.some(w=>w.userData.outside)&&M.some(w=>!w.userData.outside))return[!0,!1].flatMap(w=>Array.from(p(M.filter(T=>T.userData.outside===w))));if(i||e||M.reduce((w,T)=>w+T.index.count,0)<18e3)return[M];let S=new Map;for(let w of M){w.computeBoundingSphere();let{x:T,z:E}=w.boundingSphere.center,b=E<.5?T<0?6:7:E<4?0:E<8?1:E<11.4?T<0?2:3:T<0?4:5;S.has(b)||S.set(b,[]),S.get(b).push(w)}return S.values()}let y=i?gd(n):null;for(let[M,S]of n)for(let w of p(S)){let T=new be(bn(w),new gt({color:M,roughness:M===r?.35:.74,metalness:M===r?.37:0}));(M===12103318||M===7754044)&&(T.material.vertexColors=!0,T.material.roughness=M===12103318?.95:.48,T.material.side=ct),(M===5527136||M===11842218)&&(T.material.roughness=.92,T.material.onBeforeCompile=b=>{b.vertexShader=`varying vec2 pavement;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pavement=position.xz;`),b.fragmentShader=`
     varying vec2 pavement;
     float mottling(vec2 q){
      vec3 h=fract(q.xyx*.1031);
      h+=dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
     }
     float aggregate(vec2 q){
      vec2 p=floor(q),t=smoothstep(vec2(0.),vec2(1.),fract(q));
      return mix(mix(mottling(p),mottling(p+vec2(1,0)),t.x),
       mix(mottling(p+vec2(0,1)),mottling(p+1.),t.x),t.y);
     }
    `+b.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float stones=aggregate(pavement*94.);
     float wear=aggregate(pavement*4.)*.09+aggregate(pavement*.81)*.16;
     float grit=mottling(floor(pavement*270.));
     float stains=aggregate(pavement*1.7)*aggregate(pavement*6.);
     diffuseColor.rgb*=.58+wear+.42*stones+.15*grit-.21*stains;
     float x=abs(pavement.x),z=pavement.y;
     // The coach and stairs occlude ambient light even beyond the spotlight.
     float under=length(max(vec2(x-1.12,z-.44),vec2(0.)));
     float stair=length(max(vec2(x-.84,z-1.25),vec2(0.)));
     diffuseColor.rgb*=.31+.69*smoothstep(0.,.93,under);
     diffuseColor.rgb*=.38+.62*smoothstep(0.,.31,stair);
     // Soft pooled shade at the feet along the screened edge.
     vec2 group=(pavement-vec2(-3.19,2.08))*vec2(.83,1.22);
     vec2 attendant=(pavement-vec2(-2.05,1.87))*vec2(1.38,2.08);
     diffuseColor.rgb*=.46+.54*smoothstep(.02,1.,min(dot(group,group),dot(attendant,attendant)));
     float joint=abs(z-3.32);
     diffuseColor.rgb*=mix(.31,1.,smoothstep(.003,.016,joint));
     diffuseColor.rgb*=.73+.27*smoothstep(0.,.17,abs(z-1.29));
     diffuseColor.rgb*=.43+.57*smoothstep(0.,1.16,z+5.55);
    `)}),M===15328989&&(T.material.vertexColors=!0,T.material.roughness=.91),M===1645353&&(T.material.roughness=.42);let E=!i&&!e&&(M===10066323||M===9671565);if(E&&(T.material.color.setHex(M===10066323?7627866:7956831),T.material.roughness=.43),M===o&&Ad(T.material),M===15328989||x.has(M)||M===r||M===s){let b=M===7754044||M===12103318||M===s&&!i,A=M===15130572,D=!i&&!e&&(M===14145230||M===12235940);A&&(T.material.roughness=.89),T.material.customProgramCacheKey=()=>b?"carriage":D?"room-finish":E?"waxed":A?"seat-canvas":M===a?"van-walnut":"van-grain",T.material.onBeforeCompile=U=>{U.vertexShader=`varying vec3 samplePoint;
`+U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
samplePoint=position;`),U.fragmentShader=`varying vec3 samplePoint;
`+U.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     vec3 cell=floor(samplePoint*vec3(340.,290.,340.));
     vec3 noise=fract(cell*.1031);
     noise+=dot(noise,noise.yzx+33.33);
     float fleck=fract((noise.x+noise.y)*noise.z);
     diffuseColor.rgb*=.93+.14*fleck;
     ${b?`
      vec3 p=samplePoint;
      float side=abs(p.x);
      float inside=(1.-smoothstep(.15,.56,p.z))*smoothstep(-4.7,-4.35,p.z);
      float rim=smoothstep(.58,1.16,side);
      float seam=1.-smoothstep(.0,.128,abs(p.y-1.196));
      float valance=smoothstep(2.28,2.56,p.y);
      float endFade=1.-smoothstep(-4.51,-3.92,p.z);
      float ambient=1.-rim*(.49*seam+.45*valance+.18)-.25*endFade;
      float daylight=exp(-abs(p.y-1.77)*3.)*rim;
      diffuseColor.rgb*=mix(vec3(1.),vec3(ambient)+daylight*vec3(.04,.13,.24),inside);
     `:""}
     ${D?`
      // Bounce fades under padded arms and behind the two rows of chairs.
      vec3 q=samplePoint;
      float wall=smoothstep(2.12,2.25,abs(q.x));
      float row=min(abs(q.z-9.84),abs(q.z-12.54));
      float shade=(1.-smoothstep(.32,1.38,row))*(1.-smoothstep(1.12,2.41,q.y));
      float edge=1.-smoothstep(.02,.16,abs(q.y-1.294));
      float reveal=1.-smoothstep(7.91,8.48,q.z);
      float weight=mix(.36*edge+.24*(1.-smoothstep(.79,1.12,q.y)),
        .42*shade+.24*reveal+.18*edge,wall);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.9,.94,1.)*(1.-weight),smoothstep(7.8,8.02,q.z));
     `:""}
     ${A?`
      // Soft contact darkening where padding meets the armrests and seat.
      float side=abs(abs(samplePoint.x)-1.56);
      float seam=abs(samplePoint.y-1.758);
      float fold=abs(samplePoint.y-1.15);
      float edge=smoothstep(.26,.37,side)*(1.-smoothstep(.37,.43,side));
      diffuseColor.rgb*=1.-.26*edge*(1.-smoothstep(1.3,1.54,samplePoint.y))
        -.24*exp(-seam*24.)-.28*exp(-fold*19.);
      diffuseColor.rgb*=.965+.063*fleck;
     `:""}
     ${M===a?`
      float q=samplePoint.y*81.+samplePoint.z*5.;
      float g=samplePoint.x*218.+samplePoint.z*183.+sin(q*.18)*2.+.28*sin(q);
      diffuseColor.rgb*=1.+.081*sin(g)+.049*sin(2.8*g)+.045*sin(.36*g);
     `:""}
     diffuseColor.rgb*=.74+.26*smoothstep(.65,1.62,samplePoint.y);
    `),E&&_d(U)}}if(i){M===14604489&&(T.material.roughness=.46),(M===r||M===7765374)&&(T.material.metalness=.31,T.material.roughness=.39);let A=M===10066323||M===9671565;A&&(T.material.roughness=.57);let D=T.material.onBeforeCompile,U=T.material.customProgramCacheKey();T.material.customProgramCacheKey=()=>U+(A?"-tile":"-gallery"),T.material.onBeforeCompile=N=>{D.call(T.material,N),N.vertexShader=`varying vec3 galleryPoint;
`+N.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
galleryPoint=position;`),N.uniforms.roomShade={value:y},N.fragmentShader=`uniform highp sampler3D roomShade; varying vec3 galleryPoint;
`+N.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 loc=galleryPoint;
     ${A?`
      // Broad, scuffed reflections of the two banks of ceiling strips.
      vec3 ray=reflect(normalize(loc-cameraPosition),vec3(0.,1.,0.));
      vec2 ceiling=loc.xz+ray.xz*2.89/max(.05,ray.y);
      float spread=abs(ceiling.x);
      float along=min(abs(ceiling.y+1.6),abs(ceiling.y-1.95));
      float gloss=exp(-spread*spread*.85-along*along*.46);
      float mottling=.72+.11*sin(loc.z*45.+sin(loc.x*28.))+.22*fleck;
      outgoingLight+=vec3(.118,.098,.08)*gloss*mottling;
     `:""}
     float side=abs(loc.x);
     float edge=1.-smoothstep(.94,1.42,side);
     float floorBounce=smoothstep(.04,.7,loc.y);
     float corner=(1.-edge)*(1.-floorBounce);
     float top=smoothstep(2.46,3.,loc.y);
     float nearWall=1.-smoothstep(-2.9,-2.14,loc.z);
     float gain=1.-.56*corner-.27*top*(1.-edge)-.29*nearWall*(1.-edge);
     vec3 outward=inverseTransformDirection(normal,viewMatrix);
     vec3 voxel=loc*24.+vec3(48.,12.,84.);
     vec3 grid=vec3(96.,96.,192.);
     float contact=texture(roomShade,(voxel+outward*2.05)/grid).r;
     float broad=texture(roomShade,(voxel+outward*4.1)/grid).g;
     float shade=clamp(1.06-1.7*contact-1.29*broad,.32,1.);
     vec3 tone=mix(vec3(.76,.86,1.02),vec3(1.015,.984,.966),shade);
     outgoingLight*=mix(vec3(1.),tone*gain*shade,1.-smoothstep(3.7,4.,loc.z));
     #include <opaque_fragment>
    `)}}!i&&!e&&(w[0].userData.outside?(h.push(T),T.renderOrder=4):[s,6448228,l].includes(M)?T.renderOrder=3:[a,o,r].includes(M)&&(T.renderOrder=2)),T.castShadow=T.receiveShadow=!0,t.add(T)}t.add(new pi(14084095,11573380,1.04));let v=new Js(16773080,108,20,1.06,.48);v.position.set(...i?[0,2.7,1]:[-2.4,4.17,3.27]),v.target.position.set(.78,.69,.64),i&&(v.target.position.set(0,1,-3),v.intensity=8),v.castShadow=!0,v.shadow.mapSize.setScalar(!i&&!e?2048:1024),v.shadow.normalBias=.012,t.add(v,v.target);let m=new At(16772828,i?1.3:1.8,5);if(m.position.set(0,2.32,-1.45),t.add(m),e){t.userData.move=Cd(t);for(let M of[-1,1]){let S=new be(new Je(4.17,.76),new Ye({color:10798303,transparent:!0,opacity:.073,depthWrite:!1}));S.rotation.y=-M*Math.PI/2,S.position.set(1.074*M,2,-1.92),t.add(S)}}if(h.length){let M=new P;t.userData.frameCabin=S=>{let w=S.position,T=w.z<1.35;if(T)for(let E of[-1,1])for(let b of[-1,1]){if(M.set(E,b,0).applyMatrix4(S.projectionMatrixInverse).applyQuaternion(S.quaternion),M.z>=0){T=!1;continue}let A=Math.min(0,.33-w.z)/M.z,D=w.y+A*M.y;(Math.abs(w.x+A*M.x)>.98||D>2.53||D<.68)&&(T=!1)}for(let E of h)E.visible=!T}}return t}var ss=[["0-3","16 JUL","Before dawn","At Kennedy Space Center, Neil Armstrong, Michael Collins and Buzz Aldrin sit down to breakfast. In a few hours they will leave Florida for the Moon.","S69-39764"],["0-4","16 JUL","The walkout","Armstrong leads Collins and Aldrin from the Manned Spacecraft Operations Building. Outside, a transfer van waits for the trip to Pad 39A.","S69-39956"],["van","16 JUL","The transfer van","Walk from the suit room to the van. Compressed reconstruction with estimated furnishings."],["road","16 JUL","Across the Cape","A compressed, imagined ride to Pad 39A. Drag to look around."],["1-21","JUL","Pad 39A","A narrow passage high above the pad leads to Columbia. This earlier rehearsal photograph shows the crew leaving the spacecraft through the White Room.","69HC704 \xB7 rehearsal"],["lift","16 JUL","Above the Cape","A compressed passenger view. Gate details recall rehearsal imagery. The view and journey are imagined."],["room","16 JUL","The White Room","Walk toward Columbia. A stage set inspired by rehearsal photographs. Imagined hatch framing the museum scan."],["board","16 JUL","Boarding Columbia","The preserved Columbia scan frames an imagined view of liftoff. The window scene compresses time and uses a later photograph of Earth."],["launch","16 JUL","Liftoff","At 9:32 a.m. EDT on July 16, Apollo 11 lifts off from Kennedy Space Center. These three photographs show the same moment from the tower.","S69-39961 / 39959 / 39960"],["0-12","16 JUL","Once around Earth","A weather system fills the view during the first orbit. Earth still stretches beyond the edges of the frame.","AS11-36-5298"],["0-13","16 JUL","Inside Columbia","Michael Collins handles a television camera in the command module. All three crew members share this cabin on the way out.","AS11-36-5292"],["museum","16 JUL","Columbia \u2022 Museum scan","Smithsonian Open Access. Drag to look around the preserved cabin. The open hatch reflects its museum condition."],["0-17","17 JUL","A world in one frame","A day into the journey, the crew can fit the whole sunlit curve of Earth into a single photograph.","AS11-36-5355"],["0-15","18 JUL","Inside Eagle","Aldrin visits the lunar module during the crossing. Eagle will carry just two people to the surface.","AS11-36-5390"],["0-20","19 JUL","The far side","Apollo 11 enters lunar orbit. On the far side of the Moon, the crew loses radio contact with Earth on every pass.","AS11-36-5405"],["descent","20 JUL","Sea of Tranquility","An imagined view from Eagle, compressed in time. Use A and D to lean. Collins remains in lunar orbit aboard Columbia."],["2-22","20 JUL","Tranquility Base","Eagle has landed. The cabin casts a long shadow over the rough ground visible outside.","AS11-37-5475"],["2-4","20 JUL EDT","Down the ladder","Armstrong steps onto the Moon at 10:56 p.m. in Florida, already July 21 in UTC. He photographs Aldrin following him down the ladder.","Ladder photograph \xB7 Neil Armstrong"],["surface","20 JUL EDT","Flag and bootprints","Explore the reconstructed site after the flag was planted."],["2-20","21 JUL","Reunion","From Columbia, Collins photographs Eagle returning with Armstrong and Aldrin. Earth hangs above the lunar horizon.","AS11-44-6642 \xB7 Michael Collins"],["3-4","24 JUL","The voyage home","The crew is back together inside Columbia. Earth grows larger in the windows as they near the end of the eight-day journey.","AS11-44-6677"],["3-8","24 JUL","Pacific splashdown","Columbia splashes down southwest of Hawaii. The capsule floats upside down briefly before righting itself. The recovery ship USS Hornet waits nearby.","S69-41567"]];var Yr=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Eh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bi.extractUrlBase(e);o=Bi.resolveURL(l,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Od){try{o[Ze.KHR_BINARY_GLTF]=new Rh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ze.KHR_MATERIALS_UNLIT:o[u]=new uh;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ch(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[u]=new Ph;break;case Ze.KHR_MESH_QUANTIZATION:o[u]=new Ih;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function lv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hh=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Kt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Yn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new At(h),l.distance=u;break;case"spot":l=new Js(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},uh=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Ye}extendParams(e,t,n){let s=[];e.color=new Te(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Kt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,je))}return Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Kt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,je)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],Kt),Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],Kt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,je)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wh=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Th=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ah=class{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Eh=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==In.TRIANGLES&&l.mode!==In.TRIANGLE_STRIP&&l.mode!==In.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Ge,x=new P,p=new cn,y=new P(1,1,1),v=new na(g.geometry,g.material,d);for(let m=0;m<d;m++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,m),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,m),c.SCALE&&y.fromBufferAttribute(c.SCALE,m),v.setMatrixAt(m,_.compose(x,p,y));for(let m in c)if(m==="_COLOR_0"){let M=c[m];v.instanceColor=new ns(M.array,M.itemSize,M.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&g.geometry.setAttribute(m,c[m]);Rt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Od="glTF",qr=12,Dd={JSON:1313821514,BIN:5130562},Rh=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Od)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-qr,r=new DataView(e,qr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Dd.JSON){let l=new Uint8Array(e,qr+o,a);this.content=n.decode(l)}else if(c===Dd.BIN){let l=qr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Dh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Dh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=js[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],x=c[g];x!==void 0&&(_.normalized=x)}u(f)},a,l,Kt,d)})})}},Ph=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ih=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},Aa=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,x=-2*f+3*d,p=f-d,y=1-x,v=p-d+u;for(let m=0;m!==a;m++){let M=o[_+m+a],S=o[_+m+c]*h,w=o[g+m+a],T=o[g+m]*h;r[m]=y*M+v*S+x*w+p*T}return r}},hv=new cn,Lh=class extends Aa{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return hv.fromArray(r).normalize().toArray(r),r}},In={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ud={9728:sn,9729:yt,9984:Wl,9985:xr,9986:ws,9987:Vt},Nd={33071:oi,33648:ji,10497:Nt},ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uv={CUBICSPLINE:void 0,LINEAR:Os,STEP:Fs},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function pv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mv(i){let e,t=i.extensions&&i.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=i.indices+":"+lh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+lh(i.targets[n]);return e}function lh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var xv=new Ge,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Oi(this.options.manager):this.textureLoader=new xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return rs(r,a,s),gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ah[s.type],a=js[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Lt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ah[s.type],l=js[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,x;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(y);v||(_=new l(a,p*f,s.count*f/h),v=new Rr(_,f/h),t.cache.add(y,v)),x=new Cr(v,c,d%f/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),x=new Lt(_,c,g);if(s.sparse!==void 0){let p=ah.SCALAR,y=js[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,m=s.sparse.values.byteOffset||0,M=new y(o[1],v,s.sparse.count*p),S=new l(o[2],m,s.sparse.count*c);a!==null&&(x=new Lt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let w=0,T=M.length;w<T;w++){let E=M[w];if(x.setX(E,S[w*c]),c>=2&&x.setY(E,S[w*c+1]),c>=3&&x.setZ(E,S[w*c+2]),c>=4&&x.setW(E,S[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Ud[d.magFilter]||yt,h.minFilter=Ud[d.minFilter]||Vt,h.wrapS=Nd[d.wrapS]||Nt,h.wrapT=Nd[d.wrapT]||Nt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let x=new Zt(_);x.needsUpdate=!0,d(x)}),t.load(Bi.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),gi(u,o),u.userData.mimeType=o.mimeType||gv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Lr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ir,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return gt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){let u=s[Ze.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Te(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Kt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,je)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ct);let h=r.alphaMode||ch.OPAQUE;if(h===ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ye&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ye&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ye){let u=r.emissiveFactor;a.emissive=new Te().setRGB(u[0],u[1],u[2],Kt)}return r.emissiveTexture!==void 0&&o!==Ye&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,je)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),gi(u,r),t.associations.set(u,{materials:e}),r.extensions&&rs(s,u,r),u})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Fd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=mv(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Fd(new rt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?fv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],x=o[f],p,y=l[f];if(x.mode===In.TRIANGLES||x.mode===In.TRIANGLE_STRIP||x.mode===In.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new ea(_,y):new be(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===In.TRIANGLE_STRIP?p.geometry=rh(p.geometry,ya):x.mode===In.TRIANGLE_FAN&&(p.geometry=rh(p.geometry,Gr));else if(x.mode===In.LINES)p=new ra(_,y);else if(x.mode===In.LINE_STRIP)p=new Gs(_,y);else if(x.mode===In.LINE_LOOP)p=new oa(_,y);else if(x.mode===In.POINTS)p=new aa(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&pv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),gi(p,r),x.extensions&&rs(s,p,x),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&rs(s,u[0],r),u[0];let d=new ut;r.extensions&&rs(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(pe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ge;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ta(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,x=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],x=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let m=d[y],M=f[y],S=g[y],w=_[y],T=x[y];if(m===void 0)continue;m.updateMatrix&&m.updateMatrix();let E=n._createAnimationTracks(m,M,S,w,T);if(E)for(let b=0;b<E.length;b++)p.push(E[b])}return new ga(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,xv)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Pr:l.length>1?h=new ut:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),gi(h,r),r.extensions&&rs(n,h,r),r.matrix!==void 0){let u=new Ge;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),gi(r,n),n.extensions&&rs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof dn||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];zi[r.path]===zi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(zi[r.path]){case zi.weights:l=hi;break;case zi.rotation:l=ui;break;case zi.position:case zi.scale:l=fi;break;default:switch(n.itemSize){case 1:l=hi;break;case 2:case 3:default:l=fi;break}break}let h=s.interpolation!==void 0?uv[s.interpolation]:Os,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+zi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ui?Lh:Aa;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _v(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=Uh(js[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Uh(js[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Fd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Dh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return $e.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),gi(i,e),_v(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?dv(i,e.targets,t):i})}var me=i=>document.getElementById(i),gn=new li,pt=new kt(41,1,.026,420),mt=new Qo({antialias:!1,powerPreference:"high-performance"}),Zd=mt.getContext(),Bd=Zd.getExtension("WEBGL_debug_renderer_info"),ir=Bd&&/swiftshader|llvmpipe/i.test(Zd.getParameter(Bd.UNMASKED_RENDERER_WEBGL)),jt=!0,$t=mt.domElement;document.body.appendChild($t);mt.shadowMap.enabled=!0;mt.shadowMap.type=ir?Ef:Vl;mt.shadowMap.autoUpdate=!1;mt.shadowMap.needsUpdate=!0;mt.setClearColor(263175);var Bh=!1;function Vh(){jt=!0,pt.aspect=innerWidth/innerHeight,pt.fov=pt.aspect<1?60:41,pt.updateProjectionMatrix(),mt.setPixelRatio(Math.min(devicePixelRatio,(ir?Bh?640:880:1536)/innerWidth,1120/innerHeight)),mt.setSize(innerWidth,innerHeight)}onresize=Vh;Vh();var zd=19690720,Ln=()=>(zd=Math.imul(zd,1664525)+1013904223>>>0)/4294967296,Jn=new Yn(16776440,5.85);Jn.position.set(-32,7.8,3.6);Jn.target.position.set(-1,0,0);Jn.castShadow=!0;Jn.shadow.mapSize.setScalar(2048);Object.assign(Jn.shadow.camera,{left:-14,right:14,bottom:-9,top:9,near:1,far:62});Jn.shadow.camera.updateProjectionMatrix();Jn.shadow.normalBias=.004;Jn.shadow.bias=-13e-5;gn.add(Jn,Jn.target,new pi(11779532,16775407,.67));var vv=new Oi,Ua=i=>window.assets?.[i]||"assets/"+i;function kd(i,e){let t=vv.load(Ua(i),n=>{if(jt=!0,!ir||!e)return;let s=document.createElement("canvas");s.width=n.image.width,s.height=n.image.height;let r=s.getContext("2d");r.drawImage(n.image,0,0);let o=r.getImageData(0,0,s.width,s.height),a=Uint8Array.from({length:256},(l,h)=>Math.round(255*$e.toWorkingColorSpace(new Te(h/255,0,0),je).r)),c=o.data;for(let l=0;l<c.length;l+=4)c[l]=a[c[l]],c[l+1]=a[c[l+1]],c[l+2]=a[c[l+2]];r.putImageData(o,0,0),n.image=s,n.needsUpdate=!0});return t.wrapS=t.wrapT=Nt,t.anisotropy=ir?1:4,e&&!ir&&(t.colorSpace=je),t}function Hh(i,e,t=gn){let n=new be(i,e);return n.castShadow=!0,n.receiveShadow=!e.userData.exposedCloth,t.add(n),n}var ki=(i,e=.8,t=0)=>new gt({color:i,roughness:e,metalness:t}),Kd=[];for(let i=0;i<155;i++){let e=Ln()*Math.PI*2,t=4+Ln()**1.7*66;Kd.push([t*Math.cos(e),t*Math.sin(e),Math.min(t*.12,.24+Ln()**2*5)])}function er(i,e){let t=Math.floor(i),n=Math.floor(e),s=pe.smoothstep(i-t,0,1),r=pe.smoothstep(e-n,0,1),o=(a,c)=>{let l=Math.imul(a,18739)^Math.imul(c,287117);return l=Math.imul(l^l>>>16,73244475),((l^l>>>16)>>>0)/4294967296-.5};return pe.lerp(pe.lerp(o(t,n),o(t+1,n),s),pe.lerp(o(t,n+1),o(t+1,n+1),s),r)}var Jd=ru(),$d=[[-5.54,.56],[-10.86,-.38],[-9.98,-5.8],[-4.51,-4.82]];function Qr(i,e){let t=Math.hypot(i,e),n=Math.min(1,t*.057),s=n*(1.06*er(.081*i,.081*e)+.44*er(.265*i,.265*e)),r=er(1.17*i,1.17*e);s+=(.053+.092*n)*r+.032*er(2.76*i,2.76*e);for(let[o,a,c]of Kd){if(Math.abs(i-o)>c*1.45||Math.abs(e-a)>c*1.45)continue;let l=Math.hypot(i-o,e-a)/c*(1+.15*r);s+=c*(.048*Math.exp(-((l-1)**2)*19)-.18*Math.max(0,1-l*l))}s+=Jd.relief(i,e,r)-Math.max(0,t-65)*.017;for(let[o,a]of $d){let c=(i-o)**2+(e-a)**2;if(c<1.44)return pe.lerp(-.035+.009*r,s,pe.smoothstep(c,.34,1.44))}return s}var rr=new Je(2,2,256,256).rotateX(-Math.PI/2),{position:tr,uv:yv}=rr.attributes,jd=[];function Vd(i){return i*19+i**3*28+i**15*97}for(let i=0;i<tr.count;i++){let e=Vd(tr.getX(i)),t=Vd(tr.getZ(i)),n=Qr(e,t),s=(Ln()-.5)*.017;tr.setXYZ(i,e,n+s,t),yv.setXY(i,e*.48,t*.48);let r=.7+.28*er(.46*e,.46*t)+.18*Ln()+.18*er(2.1*e,2.1*t);jd.push(.92*r,r,r*1.115)}rr.setAttribute("color",new Pe(jd,3));rr.computeVertexNormals();var Qd=new gt({map:kd("dust.jpg",!0),normalMap:kd("grain.jpg"),normalScale:new ie(1.12,1.12),roughness:1,vertexColors:!0}),Ra=rr.parameters.widthSegments,Ea=32;for(let i=0;i<Ra;i+=Ea)for(let e=0;e<Ra;e+=Ea){let t=new rt,n=[];for(let[o,a]of Object.entries(rr.attributes))t.setAttribute(o,a);let s=new ln,r=new P;for(let o=i;o<i+Ea;o++){let a=6*(o*Ra+e);for(let c of rr.index.array.subarray(a,a+Ea*6))n.push(c),s.expandByPoint(r.fromBufferAttribute(tr,c))}t.setIndex(n),t.boundingBox=s,t.boundingSphere=s.getBoundingSphere(new hn),Hh(t,Qd)}var Jr=new Map;function xn(i,e,t,n,s,r=0,o=0,a=0){i.index||i.setIndex(Array.from({length:i.attributes.position.count},(c,l)=>l)),i.rotateX(r),i.rotateY(o),i.rotateZ(a),i.translate(t,n,s),Jr.has(e)||Jr.set(e,[]),Jr.get(e).push(i)}function os(i=gn){for(let[e,t]of Jr)Hh(bn(t),e,i);Jr.clear()}var ep=ou(tr,Ra),Gh=[4473673,6710117,8486264,3749948].map(i=>ki(i)),Mv=Xr(11,!1),Wh=$d.map(([i,e])=>[i,e,.51]);for(let i of Gh)i.bumpMap=Mv,i.bumpScale=9e-4,i.roughness=.97;for(let i=0;i<2150;i++){let e=1+Ln()**1.75*34,t=Ln()*Math.PI*2,n=Math.cos(t)*e,s=Math.sin(t)*e,r=.009+.062*Ln()**5+Math.max(0,e-5)*.02*Ln()**9;e<11.6&&Wh.push([n,s,r]),xn(oh(r,n,s),Gh[i%4],n,ep(n,s)-.06*r,s,Ln()*.5,Ln()*6)}Jd.scatter((i,e,t,n,s)=>{Math.max(Math.abs(i),Math.abs(e))<11.6&&Wh.push([i,e,t]),xn(oh(t,i,e),Gh[Math.floor(s*4)%4],i,ep(i,e)-.09*t,e,n,s)});os();var Sv=new Set(gn.children),bv=ad(window.assets?.["AS11-40-5878"]||"archive/AS11-40-5878.jpg",()=>{jt=!0,document.body.dataset.grains="ready"}),tp=md(Qd,Ln,Wh,mt,bv),Xh=ki(11774880,.35,.36),Dt=ki(11842478),St=ki(10000274),Na=ki(2500394),sr=ki(4871012);function Ot(i,e,t,n,s,r,o,a=.015,c=0,l=0,h=0){xn(new en(s,r,o,1,a),i,e,t,n,c,l,h)}function Zn(i,e,t,n,s,r,o,a=0){xn(new Ct(1,24,16).scale(s,r,o),i,e,t,n,a)}function Wn(i,e,t,n,s,r,o=0,a=0){xn(new rn(s,s,r,20),i,e,t,n,o,0,a)}var wv=Xr(1969,!0);Dt.bumpMap=St.bumpMap=wv;Dt.bumpScale=St.bumpScale=77e-5;Dt.roughness=.96;var Hn=new ut;gn.add(Hn);Hn.position.set(1.27,Qr(1.27,.54),.54);Hn.rotation.y=-1.24;function La(i,e,t,n,s,r,o,a){let c=new rn(s*.97,s,r,34,46),l=c.attributes.position;for(let h=0;h<l.count;h++){let u=Math.atan2(l.getX(h),l.getZ(h)),d=l.getY(h)/r,f=1+.009*Math.sin(96*d+6*Math.cos(u*3))+.042*Math.sin(32*d+4*Math.cos(u))+.024*Math.sin(61*d+5*u)+.08*Math.cos(6*d)+.028*Math.cos(9*u+d*8);l.setX(h,l.getX(h)*f),l.setZ(h,l.getZ(h)*f)}c.computeVertexNormals(),xn(c,i,e,t,n,o,0,a)}function Hd(i,e){let t=.77+.64*e,n=Math.sin(48*e+2.3*Math.cos(3*i+e*5)+.65*Math.sin(8*i)),s=Math.exp(-(((e-.39)*10)**2)),r=.91+.09*Math.sin(Math.PI*e)-.06*s+.046*n+.018*Math.sin(106*e+7*i),o=a=>Math.sign(a)*Math.pow(Math.abs(a),.76);return new P(.238*o(Math.sin(i))*r,t,.203*o(Math.cos(i))*r)}{let i=new rn(1,1,1,72,74,!0),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=Hd(Math.atan2(e.getX(t),e.getZ(t)),e.getY(t)+.5);e.setXYZ(t,n.x,n.y,n.z)}i.computeVertexNormals(),xn(i,Dt,0,0,0),Zn(St,0,.813,0,.214,.078,.182);for(let t of[-1,1])for(let n of[.81,.86,1.68]){let s=Array.from({length:75},(r,o)=>Hd(n*t,o/74));xn(new ft(new nt(s),88,.004,5,!1),St,0,0,0)}}Ot(St,0,1.211,-.29,.486,.785,.314,.066,.056);Ot(Dt,0,1.224,-.321,.469,.746,.29,.063,.056);Ot(Dt,0,1.696,-.323,.46,.216,.281,.044,.04);for(let i of[.98,1.52,1.59])Ot(St,0,i,-.344,.486,.027,.268,.01);Qf({add:xn,box:Ot,oval:Zn,cylinder:Wn,white:Dt,trim:St,black:Na,foil:Xh,blue:sr,mat:ki});Wn(St,0,1.416,.035,.191,.102);Zn(Dt,0,1.61,.041,.211,.229,.232);Zn(Na,0,1.615,.105,.203,.181,.139);var $r=new Ye({color:16769714});$r.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <envmap_fragment>",`
  #include <envmap_fragment>

  // Low, cool veil over the sky and warm dust in the lower glass.
  #ifdef USE_ENVMAP
   float sky=smoothstep(-.21,.16,normalize(reflectVec).y);
   outgoingLight=outgoingLight*.95+mix(vec3(.024,.019,.013),vec3(.012,.025,.029),sky);
  #endif
 `)};var np=!1;function Tv(){let i=new ts(256),e=new es(.05,100,i);e.position.copy(Hn.position),e.position.y+=1.61;let t=Hn.clone();t.position.set(-2.52,Qr(-2.52,2.85),2.85),t.rotation.y=Math.atan2(Hn.position.x+2.52,Hn.position.z-2.85);let n=Dt.clone();n.emissive.setHex(10065547),t.traverse(s=>{s.material===$r?s.material=Na:(s.material===Dt||s.material===St)&&(s.material=n)}),gn.add(t),Hn.visible=!1,mt.shadowMap.needsUpdate=!0;try{e.update(mt,gn)}finally{gn.remove(t),Hn.visible=!0,n.dispose()}$r.envMap=i.texture,$r.needsUpdate=!0,mt.shadowMap.needsUpdate=!0,np=!0}xn(new Ct(1,64,40).scale(.19,.178,.166),$r,0,1.609,.171);for(let i of[-1,1]){let e=i*.13;La(Dt,e,.684,.005,.123,.421,.05,-i*.06),La(St,e,.314,.019,.115,.385,-.1,i*.038);for(let n of[.431,.49,.535])Wn(St,e,n,.011,.127,.019);Ot(sr,e,.112,.095,.232,.19,.386,.066),Ot(Na,e,.049,.094,.24,.049,.396,.019),Wn(St,.208*i,1.621,.036,.071,.032,0,Math.PI/2);let t=new nt([[.2*i,1.02,.183],[.276*i,.813,.16],[.294*i,.78,-.16],[.198*i,1.104,-.37]].map(n=>new P(...n)));xn(new ft(t,25,.016,8,!1),Dt,0,0,0)}for(let i of[-1,1]){for(let[e,t]of[[1.38,-.052],[1.03,-.052],[.328,.026]])Ot(St,i*.208,e,t,.038,.035,.32,.01);for(let e=0;e<3;e++)Ot(St,.246*i,1.65+.051*e,-.308,.021,.017,.265,.005);Ot(Dt,.182*i,.71,.111,.111,.12,.08,.021),Ot(sr,.182*i,.731,.153,.086,.01,.007)}for(let i of[-1,1]){for(let e of[.409,.46,.58,.614])Wn(Dt,i*.13,e,.012,.124,.021);for(let e of[.65,.77])Ot(St,i*.182,e,.15,.107,.008,.009,.002);Ot(Dt,i*.21,1.23,-.46,.019,.666,.031,.008),Ot(St,i*.21,1.415,-.458,.031,.028,.041,.004)}for(let i of[1.025,1.39])Ot(St,0,i,-.469,.42,.017,.018,.006);for(let i of[-1,1]){let e=new nt([[.21*i,.931,.145],[.193*i,1.23,.174],[.179*i,1.365,.135],[.18*i,1.42,-.01],[.16*i,1.383,-.19]].map(t=>new P(...t)));xn(new ft(e,26,.019,8,!1),St,0,0,0);for(let t of[1.051,1.324])Ot(St,i*.192,t,.19,.061,.023,.019,.004);for(let t=0;t<7;t++)Ot(St,i*.13,.075,.228-t*.043,.236,.011,.014,.003)}for(let i=0;i<4;i++)Wn(i%2?St:Dt,0,1.402+i*.013,.035,.206,.012);os(Hn);var ip=[];function Fh(i,e,t,n){let s=new ut,r=new ut;return i.add(s),s.position.set(e,t,n),s.add(r),r.position.set(-e,-t,-n),{pivot:s,geometry:r}}for(let i of[-1,1]){let e=Fh(Hn,.238*i,1.35,.005);Zn(Dt,.24*i,1.323,.01,.106,.115,.108),La(Dt,.266*i,1.209,.016,.102,.345,-.08,i*.21),Zn(Dt,.29*i,1.055,.035,.102,.097,.102),os(e.geometry),i===1&&ed(e.geometry);let t=Fh(e.geometry,.29*i,1.057,.035);La(Dt,.291*i,.926,.101,.093,.316,-.43,i*.06),Wn(St,.294*i,.802,.151,.093,.061,-.43);for(let s of[.811,.841])Wn(sr,i*.294,s,.15,.095,.008,-.43);os(t.geometry);let n=Fh(t.geometry,.294*i,.797,.156);Ot(St,i*.294,.737,.194,.108,.131,.14,.047,-.43),Ot(Dt,i*.344,.741,.19,.019,.084,.096,.009,-.43);for(let s=0;s<4;s++){let r=.163+.032*s,o=.665+.009*Math.abs(2-s)-.007*s,a=new nt([[.302*i,.717,r-.017],[.304*i,o+.01,r],[.283*i,o-.024,r+.014],[.251*i,o-.033,r+.02]].map(c=>new P(...c)));xn(new ft(a,14,.017,9,!1),St,0,0,0),Zn(sr,.25*i,o-.033,r+.02,.025,.018,.016),Zn(Dt,.316*i,o+.008,r,.009,.023,.014,-.31)}Zn(St,i*.237,.738,.236,.029,.058,.028,-.61),Zn(sr,i*.226,.704,.266,.024,.028,.021,-.61);for(let s=-1;s<=1;s++)Ot(St,i*.355,.738,.19+s*.021,.005,.056,.003,.001,-.43);os(n.geometry),ip.push({side:i,shoulder:e.pivot,elbow:t.pivot,wrist:n.pivot})}var Ca=0,zh=-1;function Zr(i){let e=pe.smoothstep;Yh===4&&!yi&&!Ft.size&&(Ca+=Math.min(.35,i));let t=matchMedia("(prefers-reduced-motion: reduce)").matches?0:e(Ca,.55,3.2)-e(Ca,5.1,8.7);if(!(Math.abs(zh-t)<.002)){zh=t;for(let{side:n,shoulder:s,elbow:r,wrist:o}of ip){let a=n===1?t:t*.24;s.rotation.set(-.09-a*.29,0,n*(.02+.13*a)),r.rotation.set(-.23-a*.99,-n*(.08+.41*a),0,"YXZ"),o.rotation.set(.08+.12*a,-n*.31*a,.17*n)}jt=!0,mt.shadowMap.needsUpdate=!0,$t.dataset.pose=t.toFixed(3)}}var Fa=-.51,qh=0;Wn(Xh,Fa,1.13,qh,.017,2.28);Wn(Xh,Fa-.55,2.115,qh,.009,1.115,0,Math.PI/2+.162);os();jf(Hh,Fa,qh);var Av=id({scene:gn,add:xn,box:Ot,cylinder:Wn,batch:os,mat:ki,height:Qr,photo:window.assets?.["AS11-40-5953"]||"archive/AS11-40-5953.jpg",ready(){jt=!0,document.body.dataset.blanket="ready"}}),nr=new ut;gn.add(nr);for(let i of gn.children)Sv.has(i)||(i.userData.exhibit=!0);new Yr().load(Ua("eagle.glb"),i=>{let e=i.scene,t=new ln().setFromObject(e),n=t.getSize(new P),s=t.getCenter(new P);console.log("Display model bounds",n.toArray(),s.toArray()),e.position.set(-s.x,-t.min.y,-s.z),e.traverse(r=>{if(r.isMesh){r.castShadow=r.receiveShadow=!0;let o=r.material;nd(o,Av)}}),nr.add(e),nr.scale.setScalar(6.8/n.y),nr.position.set(-7.72,-.065,-2.65),nr.rotation.y=.61,jt=!0,mt.shadowMap.needsUpdate=!0,document.body.dataset.ready="yes"},void 0,()=>{me("hint").textContent="Eagle could not load. Open this scene from its HTTP server."});var Pa=[[0,6.35,0,-.111,"Flag and bootprints","View Eagle"],[-1.8,10.35,.44,.136,"Eagle at rest","Walk the tracks"],[-2.16,4.17,-.17,-.59,"Tracks in the dust","Look back"],[5.3,-2.25,2.04,-.08,"Across Tranquility Base","See suit"],[-.11,1.74,-.85,-.14,"Surface suit study","See reflector"],[-2.37,8.64,.43,-.643,"Lunar reflector","See seismic experiment"],[-5.78,8.48,.094,-.363,"Passive seismic experiment","Flag view"]],Yh=0,mn,Jt,Mt,Pt,_i,yi=!1,Gd=0;function Oa(i){Zr.last=0,Ca=0,zh=-1,jt=!0,Yh=i,[mn,Jt,Mt,Pt]=Pa[i];let e=[5875,5875,5878,5875,5903,5952,5953][i];me("surfaceFilm").dataset.frame="AS11-40-"+e,me("surfaceFilm").textContent=e>=5952?"Inspect equipment photograph":e===5878?"Inspect bootprint":e===5903?"Inspect suit photograph":"Inspect flag photograph",me("title").textContent=Pa[i][4],me("next").textContent=Pa[i][5]+" \u2192"}Oa(0);me("next").onclick=()=>xt==="museum"?up((jr+1)%za.length):Oa((Yh+1)%Pa.length);me("reset").onclick=()=>Oa(0);me("photo").onclick=()=>{jt=!0,me("compare").hidden=!me("compare").hidden,me("photo").textContent=me("compare").hidden?"NASA photograph":"Return to 3D",me("photo").textContent=me("compare").hidden?"NASA photograph":"Return to 3D"};var Ft=new Set,Mi=me("options"),Wd=0,sp=0,Xd,vi,Ba,rp=()=>["van","room","surface"].includes(xt);function Zh(i){clearTimeout(Xd),me("cue").textContent=i,me("cue").classList.toggle("show",!!i);let e=++Wd;i&&requestAnimationFrame(()=>requestAnimationFrame(()=>{e===Wd&&(Xd=setTimeout(()=>me("cue").classList.remove("show"),2700))}))}var eo=cd(me("sound"));function Kh(){if(!Mi.open){if(!me("compare").hidden){me("photo").click();return}Ft.clear(),yi=!1,_i=null,Zh(""),sp=performance.now(),Mi.showModal(),eo.pause(!0)}}function op(){Mi.open&&(Kn+=performance.now()-sp,Mi.close(),eo.pause(!1),document.activeElement?.blur(),jt=!0)}Mi.oncancel=i=>{i.preventDefault(),op()};Mi.addEventListener("click",i=>{i.target.closest("button")&&op()},!0);me("access").onclick=me("menu").onclick=Kh;me("advance").onclick=()=>me("forward").click();me("closePhoto").onclick=()=>me("photo").click();onkeydown=i=>{if(!(Mi.open||i.altKey||i.ctrlKey||i.metaKey)){if(i.code==="Escape"&&!i.repeat){i.preventDefault(),Kh();return}if(!(!me("compare").hidden||i.target.tagName==="BUTTON"&&i.target.offsetWidth>0&&["Space","Enter"].includes(i.code))){if(i.code==="Space"){i.preventDefault(),i.repeat||me("forward").click();return}if(i.code==="KeyV"&&!me("next").hidden&&!i.repeat){me("next").click();return}(i.code==="ArrowUp"||i.code==="ArrowDown")&&(Pt=pe.clamp(Pt+(i.code==="ArrowUp"?.06:-.06),-1.42,1.23)),Ft.add(i.code),jt=!0}}};onkeyup=i=>Ft.delete(i.code);onblur=()=>{Ft.clear(),yi=!1,clearTimeout(Ba),vi=_i=null};$t.onpointerdown=i=>{$t.setPointerCapture(i.pointerId),_i=[i.clientX,i.clientY],vi=[..._i],rp()&&(Ba=setTimeout(()=>{yi=!0,vi=null},350))};$t.onpointerup=()=>{vi&&Kh()};$t.onlostpointercapture=()=>{_i=vi=null,yi=!1,clearTimeout(Ba)};$t.onpointermove=i=>{_i&&(vi&&Math.hypot(i.clientX-vi[0],i.clientY-vi[1])>6&&(vi=null,clearTimeout(Ba)),jt=!0,Mt-=(i.clientX-_i[0])*.003,Pt=pe.clamp(Pt-(i.clientY-_i[1])*.003,-1.42,1.23),_i=[i.clientX,i.clientY])};var qd=Ta(),or=Ta(!0),Oh=Ta(!1,!0),kh=dd(or),as=new li;as.add(new pi(16775921,13228272,2.75));var ap=new At(14872575,.48,3,1.5);ap.position.set(.63,2.16,.32);as.add(ap);var za=[[0,1.72,0,3.14,.39],[-.3,1.83,.42,1.83,.33],[.26,1.87,.46,-1.86,.34],[.34,1.75,.53,.3,-.16]],cp=new zn(1536,1536),Ia=new kt(89,1,.025,20),Jh=new be(new qs(.785,80),new Ye({map:cp.texture,fog:!1}));Jh.position.set(0,1.46,-2.773);or.add(Jh);var lp=od(as,i=>window.assets?.[i]||"archive/"+i+".jpg",eo),hp=hd(mt,pt,or,as,Jh,Ia,lp),jr=0;function up(i){jr=i,[mn,,Jt,Mt,Pt]=za[jr],me("next").textContent="Cabin view "+(jr+1)+" / 4 \u2192",jt=!0}new Yr().load(Ua("columbia.glb"),i=>{for(let e of i.scenes.slice(1))i.scene.add(e);i.scene.scale.setScalar(.01),i.scene.traverse(e=>{e.isMesh&&(e.material.side=ct,e.material.metalness=0,e.material.roughness=.84,e.material.map.anisotropy=4)}),as.add(i.scene),jt=!0,Ia.position.set(...za[0].slice(0,3)),Ia.rotation.set(.39,Math.PI,0,"YXZ"),mt.setRenderTarget(cp),mt.render(as,Ia),mt.setRenderTarget(null),document.body.dataset.museum="yes"},void 0,()=>{document.body.dataset.museum="error"});var Kr=i=>window.assets?.[i]||"archive/"+i+".jpg",Ev=ld(Kr);me("surfaceFilm").onclick=()=>{me("inspect").dataset.frame=me("surfaceFilm").dataset.frame,me("inspect").click()};var xi=0,xt="",Yd,Kn=0,fp,Qs=0,Da=ss.findIndex(i=>i[0]==="surface");function Gn(i){clearInterval(Yd),xi=i;let[e,t,n,s,r]=ss[i];Ev(e);let o=xt;lp.reset(),delete $t.dataset.passenger,eo.chapter(e==="launch"?"cabin":e),xt=e,jt=!0,yi=!1,Ft.clear(),mt.shadowMap.needsUpdate=!0,me("compare").hidden=!0;let a=e==="surface",c=e==="van",l=e==="museum",h=e==="descent",u=e!=="board"&&e!=="lift"&&e!=="road"&&e!=="room"&&!a&&!c&&!h&&!l;if(me("album").hidden=!u,me("surfaceFilm").hidden=!a,me("photo").hidden=!a&&!c,me("photo").textContent="NASA photograph",me("original").src=c?Kr("0-4"):Ua("as11-40-5875.jpg"),me("compare").querySelector("p").textContent=c?"July 16, 1969. Door colors and curtains reference this view. Cabin furnishings are approximate.":"July 1969. The 3D view estimates perspective, distance and terrain.",me("original").alt=c?"NASA crew walkout and transfer van":"NASA surface photograph AS11-40-5875",me("compare").querySelector("h1").textContent=c?"S69-39956 \xB7 NASA":"AS11-40-5875 \xB7 NASA / Neil Armstrong",me("reset").hidden=!a&&!c&&!l,me("jump").hidden=a,me("restart").hidden=i===0||i===ss.length-1,me("back").hidden=i===0,me("next").hidden=!a&&!l,me("forward").textContent=i===ss.length-1?"Start again":i===Da-1?"Explore in 3D \u2192":i===Da?"Reunion \u2192":"Continue \u2192",me("meta").textContent=l?"SMITHSONIAN   /   3D COLLECTION":u?"":"JULY 1969   /   "+(h||e==="board"||e==="lift"||e==="road"?"CINEMATIC RECONSTRUCTION":"3D RECONSTRUCTION"),me("title").textContent=n,me("hint").textContent=u||a?"":s,u)if(me("date").textContent=t+" 1969    /    APOLLO 11",me("headline").textContent=n,me("description").textContent=s,me("credit").textContent="NASA  /  "+r,me("plate").alt=n,e==="launch"){let d=0;me("plate").src=Kr("0-6"),Yd=setInterval(()=>{Mi.open||(d=(d+1)%3,me("plate").src=Kr("0-"+(d+6)))},1450)}else me("plate").src=Kr(e);else l?up(0):a?Oa(0):e==="board"?(kh(1),Kn=performance.now(),hp.start(0,o==="room"),Mt=0,Pt=0):h?(fp??=rd(),Mt=0,Pt=0,Qs=0,Kn=performance.now()):e==="lift"?(Kn=performance.now(),Mt=0,Pt=0):e==="room"?(kh(1),or.userData.reflectGlass?.(mt),mn=0,Jt=11.93,Mt=0,Pt=-.075):c?(mn=0,Jt=13.93,Mt=0,Pt=-.1):(Kn=performance.now(),e==="road"&&(Mt=-1.21,Pt=.085));me("advance").textContent=i===ss.length-1?"Start again":i===0?"Begin \u2192":"Continue \u2192",me("help").textContent=u?"Space to continue \xB7 Escape for options":(rp()?"WASD or hold to walk. ":"")+"Drag to look around. "+(l||a?"V changes view. ":"")+"Space to continue. Tap or Escape for options.",Zh(u?"":e==="board"?"Reconstruction to museum scan":e==="lift"?"Imagined ascent \xB7 time compressed":e==="road"?"Imagined ride \xB7 time compressed":h?"Reconstruction \xB7 Drag to look \xB7 A / D to lean":l?"Drag to look \xB7 V changes view \xB7 Esc for options":matchMedia("(pointer:coarse)").matches?"Hold to walk \xB7 drag to look \xB7 tap for options":"WASD to walk \xB7 drag to look \xB7 Esc for options"),tp.chapter(h);for(let d of gn.children)d.userData.exhibit&&(d.visible=!h)}me("jump").onclick=()=>Gn(Da);me("restart").onclick=()=>Gn(0);me("forward").onclick=()=>Gn((xi+1)%ss.length);me("back").onclick=()=>Gn(Math.max(0,xi-1));me("reset").onclick=()=>Gn(xi);Gn(location.hash==="#moon"?Da:0);function dp(i){requestAnimationFrame(dp);let e=Math.min(.18,(i-Gd)/1e3);if(Gd=i,Mi.open||!me("compare").hidden||!me("album").hidden){Zr.last=i;return}let t=!!(ir&&(xt==="room"||xt==="van")&&(yi||Ft.has("KeyW")||Ft.has("KeyS")||Ft.has("KeyA")||Ft.has("KeyD")));t!==Bh&&(Bh=t,Vh());let n=xt==="descent"?pt.aspect<1?80:65:xt==="museum"?83:xt==="van"||xt==="room"||xt==="lift"||xt==="road"?62:pt.aspect<1?60:41;if(pt.fov!==n&&(pt.fov=n,pt.updateProjectionMatrix()),xt==="museum"){if(!jt)return;jt=!1,pt.position.set(mn,za[jr][1],Jt),pt.rotation.set(Pt,Mt,0,"YXZ"),mt.render(as,pt);return}if(xt==="board"){if(document.body.dataset.museum!=="yes"){Kn=i,document.body.dataset.museum==="error"&&Gn(xi+1);return}let l=hp.frame(i-Kn,Mt,Pt);l==="seated"&&$t.dataset.board!=="seated"&&Zh("Liftoff \xB7 compressed reconstruction"),$t.dataset.board=l,l==="done"&&Gn(xi+1);return}if(xt==="lift"){let l=pe.clamp((i-Kn)/15500,0,1),h=pe.smoothstep(l,.07,.36)-pe.smoothstep(l,.54,.83);if(pt.position.set(0,kh(l)+1.59,11.93),pt.rotation.set(Pt-.075-.14*h,Mt-1.26*h,0,"YXZ"),mt.render(or,pt),$t.dataset.ascent=l.toFixed(4),l>=1){let u=Mt,d=Pt;Gn(xi+1),Mt=u,Pt=d-.075}return}if(xt==="road"){let l=pe.clamp((i-Kn)/19e3,0,1);Oh.userData.move(l),Oh.userData.glance(l);let h=Math.sin(Math.PI*l);pt.position.set(-.56,1.99+.013*h*Math.sin(51*l),-1.92),pt.rotation.set(Pt,Mt+.13*Math.sin(l*5),h*.009*Math.sin(41*l),"YXZ"),mt.render(Oh,pt),$t.dataset.ride=l.toFixed(3),l>=1&&Gn(xi+1);return}if(xt==="descent"){let l=pe.clamp((i-Kn)/23e3,0,1),h=pe.smoothstep(l,.05,.87);Qs=pe.clamp(Qs+e*.26*(Number(Ft.has("KeyD"))-Number(Ft.has("KeyA"))),-.136,.136),Mt=pe.clamp(Mt+e*(Number(Ft.has("ArrowLeft"))-Number(Ft.has("ArrowRight"))),-1.04,.77),Pt=pe.clamp(Pt,-.61,.56);let u=Mt-.205*(1-pe.smoothstep(h,.05,.35)),d=1-(1-h)**2;pt.position.set(2.4+6*(1-d)+Qs+.059*Math.sin(6*h),2.4+17*(1-d)-.039*h,-14+46*(1-d)),pt.rotation.set(-.16+Pt-.096*Math.sin(h*Math.PI),u+.21-.17*d,0,"YXZ"),mt.render(gn,pt),fp(mt,pt,h,Mt,Pt,Qs),$t.dataset.windowTime=l.toFixed(4),$t.dataset.lean=Qs.toFixed(3),l>=1&&Gn(xi+1);return}if(xt==="surface"&&Zr(Math.min(.4,(i-(Zr.last||i))/1e3)),Zr.last=i,!jt&&!yi&&!Ft.size)return;jt=!1;let s=Number(yi||Ft.has("KeyW"))-Number(Ft.has("KeyS")),r=Number(Ft.has("KeyD"))-Number(Ft.has("KeyA"));Mt+=e*(Number(Ft.has("ArrowLeft"))-Number(Ft.has("ArrowRight")));let o=e*1.26/Math.max(1,Math.hypot(s,r)),a=mn+o*(r*Math.cos(Mt)-s*Math.sin(Mt)),c=Jt-o*(s*Math.cos(Mt)+r*Math.sin(Mt));if(xt==="room")Jt=pe.clamp(c,-1.63,12.85),mn=pe.clamp(a,-.94,.94);else if(xt==="van"){Jt=pe.clamp(c,-3.94,14.24);let l=Jt<1.46?.47:Jt>8?.81:1.06;mn=pe.clamp(a,-l,l)}else Math.hypot(a,c)<21&&sh.every(([l,h,u])=>Math.hypot(a-l,c-h)>u)&&Math.hypot(a+7.72,c+2.65)>4.5&&Math.hypot(a-1.27,c-.54)>.59&&Math.hypot(a-Fa,c)>.38&&(mn=a,Jt=c);xt==="surface"&&!np&&nr.children.length&&Tv(),eo.step(mn,Jt),xt==="surface"&&tp.step(mn,Jt,Mt),pt.position.set(mn,xt==="room"?1.59:xt==="van"?1.59+.51*pe.smoothstep(Jt,4.92,7.08)+.61*pe.smoothstep(1.48-Jt,0,1.06):1.57+Qr(mn,Jt),Jt),pt.rotation.set(Pt,Mt,0,"YXZ"),xt==="van"&&qd.userData.frameCabin(pt),mt.render(xt==="room"?or:xt==="van"?qd:gn,pt),$t.dataset.eye=[mn,pt.position.y,Jt].map(l=>l.toFixed(3)).join(","),$t.dataset.triangles=String(mt.info.render.triangles),$t.dataset.frames=String(1+Number($t.dataset.frames||0))}requestAnimationFrame(dp);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
