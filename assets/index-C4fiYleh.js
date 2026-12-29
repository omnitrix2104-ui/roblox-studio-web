(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tu="170",ls={ROTATE:0,DOLLY:1,PAN:2},Dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},X0=0,Hd=1,$0=2,Bp=1,kp=2,Ri=3,fs=0,Sn=1,mi=2,cs=0,Hr=1,Vd=2,Gd=3,Wd=4,q0=5,Us=100,Y0=101,j0=102,Z0=103,K0=104,Q0=200,J0=201,tg=202,eg=203,oh=204,lh=205,ng=206,ig=207,sg=208,rg=209,ag=210,og=211,lg=212,cg=213,hg=214,ch=0,hh=1,uh=2,Jr=3,dh=4,fh=5,ph=6,mh=7,Op=0,ug=1,dg=2,hs=0,fg=1,pg=2,mg=3,zp=4,gg=5,_g=6,vg=7,Hp=300,ta=301,ea=302,gh=303,_h=304,Kl=306,ro=1e3,Vs=1001,vh=1002,Wn=1003,yg=1004,Do=1005,gi=1006,gc=1007,Gs=1008,Hi=1009,Vp=1010,Gp=1011,ao=1012,Au=1013,tr=1014,Ni=1015,vo=1016,Cu=1017,Ru=1018,na=1020,Wp=35902,Xp=1021,$p=1022,ii=1023,qp=1024,Yp=1025,Vr=1026,ia=1027,jp=1028,Pu=1029,Zp=1030,Du=1031,Iu=1033,hl=33776,ul=33777,dl=33778,fl=33779,yh=35840,xh=35841,Sh=35842,Mh=35843,Eh=36196,wh=37492,bh=37496,Th=37808,Ah=37809,Ch=37810,Rh=37811,Ph=37812,Dh=37813,Ih=37814,Lh=37815,Uh=37816,Nh=37817,Fh=37818,Bh=37819,kh=37820,Oh=37821,pl=36492,zh=36494,Hh=36495,Kp=36283,Vh=36284,Gh=36285,Wh=36286,xg=3200,Sg=3201,Qp=0,Mg=1,ss="",Ve="srgb",ua="srgb-linear",Ql="linear",Se="srgb",hr=7680,Xd=519,Eg=512,wg=513,bg=514,Jp=515,Tg=516,Ag=517,Cg=518,Rg=519,Xh=35044,$d="300 es",Fi=2e3,Il=2001;class rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qd=1234567;const za=Math.PI/180,oo=180/Math.PI;function Bi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function an(n,t,e){return Math.max(t,Math.min(e,n))}function Lu(n,t){return(n%t+t)%t}function Pg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Dg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function Ig(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function Lg(n,t=1){return t-Math.abs(Lu(n,t*2)-t)}function Ug(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ng(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Fg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Bg(n,t){return n+Math.random()*(t-n)}function kg(n){return n*(.5-Math.random())}function Og(n){n!==void 0&&(qd=n);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zg(n){return n*za}function Hg(n){return n*oo}function Vg(n){return(n&n-1)===0&&n!==0}function Gg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xg(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ei={DEG2RAD:za,RAD2DEG:oo,generateUUID:Bi,clamp:an,euclideanModulo:Lu,mapLinear:Pg,inverseLerp:Dg,lerp:Ha,damp:Ig,pingpong:Lg,smoothstep:Ug,smootherstep:Ng,randInt:Fg,randFloat:Bg,randFloatSpread:kg,seededRandom:Og,degToRad:zg,radToDeg:Hg,isPowerOfTwo:Vg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Wg,setQuaternionFromProperEuler:Xg,normalize:ye,denormalize:ti};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,s,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],x=s[1],y=s[4],v=s[7],P=s[2],T=s[5],C=s[8];return r[0]=a*_+o*x+l*P,r[3]=a*m+o*y+l*T,r[6]=a*d+o*v+l*C,r[1]=c*_+h*x+u*P,r[4]=c*m+h*y+u*T,r[7]=c*d+h*v+u*C,r[2]=f*_+p*x+g*P,r[5]=f*m+p*y+g*T,r[8]=f*d+p*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_c.makeScale(t,e)),this}rotate(t){return this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _c=new jt;function tm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $g(){const n=lo("canvas");return n.style.display="block",n}const Yd={};function Ra(n){n in Yd||(Yd[n]=!0,console.warn(n))}function qg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Yg(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jg(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const he={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(n.r=Gr(n.r),n.g=Gr(n.g),n.b=Gr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ss?Ql:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const jd=[.64,.33,.3,.6,.15,.06],Zd=[.2126,.7152,.0722],Kd=[.3127,.329],Qd=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[ua]:{primaries:jd,whitePoint:Kd,transfer:Ql,toXYZ:Qd,fromXYZ:Jd,luminanceCoefficients:Zd,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:jd,whitePoint:Kd,transfer:Se,toXYZ:Qd,fromXYZ:Jd,luminanceCoefficients:Zd,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});let ur;class Zg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ur===void 0&&(ur=lo("canvas")),ur.width=t.width,ur.height=t.height;const i=ur.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ur}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kg=0;class em{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function vc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qg=0;class mn extends rr{constructor(t=mn.DEFAULT_IMAGE,e=mn.DEFAULT_MAPPING,i=Vs,s=Vs,r=gi,a=Gs,o=ii,l=Hi,c=mn.DEFAULT_ANISOTROPY,h=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Bi(),this.name="",this.source=new em(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case Vs:t.x=t.x<0?0:1;break;case vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case Vs:t.y=t.y<0?0:1;break;case vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Hp;mn.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,i=0,s=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(p+1)/2,P=(d+1)/2,T=(h+f)/4,C=(u+_)/4,D=(g+m)/4;return y>v&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=T/i,r=C/i):v>P?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=C/r,s=D/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jg extends rr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new em(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends Jg{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class nm extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class t_ extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qe{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-o;const d=l*f+c*p+h*g+u*_,x=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const P=Math.sqrt(y),T=Math.atan2(P,d*x);m=Math.sin(m*T)/P,o=Math.sin(o*T)/P}const v=o*x;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(an(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yc=new R,tf=new Qe;class ar{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ma),Lo.subVectors(this.max,ma),dr.subVectors(t.a,ma),fr.subVectors(t.b,ma),pr.subVectors(t.c,ma),qi.subVectors(fr,dr),Yi.subVectors(pr,fr),ys.subVectors(dr,pr);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ys.z,ys.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ys.z,0,-ys.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ys.y,ys.x,0];return!xc(e,dr,fr,pr,Lo)||(e=[1,0,0,0,1,0,0,0,1],!xc(e,dr,fr,pr,Lo))?!1:(Uo.crossVectors(qi,Yi),e=[Uo.x,Uo.y,Uo.z],xc(e,dr,fr,pr,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ei=[new R,new R,new R,new R,new R,new R,new R,new R],Yn=new R,Io=new ar,dr=new R,fr=new R,pr=new R,qi=new R,Yi=new R,ys=new R,ma=new R,Lo=new R,Uo=new R,xs=new R;function xc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xs.fromArray(n,r);const o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const e_=new ar,ga=new R,Sc=new R;class Jl{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):e_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);const e=ga.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Sc)),this.expandByPoint(ga.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wi=new R,Mc=new R,No=new R,ji=new R,Ec=new R,Fo=new R,wc=new R;class tc{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mc.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Mc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=ji.dot(this.direction),l=-ji.dot(No),c=ji.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(No,f),p}intersectSphere(t,e){wi.subVectors(t.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){Ec.subVectors(e,t),Fo.subVectors(i,t),wc.crossVectors(Ec,Fo);let a=this.direction.dot(wc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ji.subVectors(this.origin,t);const l=o*this.direction.dot(Fo.crossVectors(ji,Fo));if(l<0)return null;const c=o*this.direction.dot(Ec.cross(ji));if(c<0||l+c>a)return null;const h=-o*ji.dot(wc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(t,e,i,s,r,a,o,l,c,h,u,f,p,g,_,m){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n_,t,i_)}lookAt(t,e,i){const s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Zi.crossVectors(i,Pn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Zi.crossVectors(i,Pn)),Zi.normalize(),Bo.crossVectors(Pn,Zi),s[0]=Zi.x,s[4]=Bo.x,s[8]=Pn.x,s[1]=Zi.y,s[5]=Bo.y,s[9]=Pn.y,s[2]=Zi.z,s[6]=Bo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],x=i[3],y=i[7],v=i[11],P=i[15],T=s[0],C=s[4],D=s[8],E=s[12],S=s[1],I=s[5],z=s[9],O=s[13],$=s[2],Y=s[6],q=s[10],K=s[14],W=s[3],nt=s[7],gt=s[11],Tt=s[15];return r[0]=a*T+o*S+l*$+c*W,r[4]=a*C+o*I+l*Y+c*nt,r[8]=a*D+o*z+l*q+c*gt,r[12]=a*E+o*O+l*K+c*Tt,r[1]=h*T+u*S+f*$+p*W,r[5]=h*C+u*I+f*Y+p*nt,r[9]=h*D+u*z+f*q+p*gt,r[13]=h*E+u*O+f*K+p*Tt,r[2]=g*T+_*S+m*$+d*W,r[6]=g*C+_*I+m*Y+d*nt,r[10]=g*D+_*z+m*q+d*gt,r[14]=g*E+_*O+m*K+d*Tt,r[3]=x*T+y*S+v*$+P*W,r[7]=x*C+y*I+v*Y+P*nt,r[11]=x*D+y*z+v*q+P*gt,r[15]=x*E+y*O+v*K+P*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*p-i*l*p)+_*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],x=u*m*c-_*f*c+_*l*p-o*m*p-u*l*d+o*f*d,y=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*d+a*u*d,P=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,T=e*x+i*y+s*v+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*C,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*d+i*l*d)*C,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*p-i*l*p)*C,t[4]=y*C,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*C,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*C,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*C,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*d+e*o*d)*C,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*C,t[12]=P*C,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*C,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*C,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,_=a*h,m=a*u,d=o*u,x=l*c,y=l*h,v=l*u,P=i.x,T=i.y,C=i.z;return s[0]=(1-(_+d))*P,s[1]=(p+v)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(f+d))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+y)*C,s[9]=(m-x)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=mr.set(s[0],s[1],s[2]).length();const a=mr.set(s[4],s[5],s[6]).length(),o=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);const c=1/r,h=1/a,u=1/o;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Fi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let p,g;if(o===Fi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Il)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fi){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,p=(i+s)*h;let g,_;if(o===Fi)g=(a+r)*u,_=-2*u;else if(o===Il)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const mr=new R,jn=new we,n_=new R(0,0,0),i_=new R(1,1,1),Zi=new R,Bo=new R,Pn=new R,ef=new we,nf=new Qe;class ri{constructor(t=0,e=0,i=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Uu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let s_=0;const sf=new R,gr=new Qe,bi=new we,ko=new R,_a=new R,r_=new R,a_=new Qe,rf=new R(1,0,0),af=new R(0,1,0),of=new R(0,0,1),lf={type:"added"},o_={type:"removed"},_r={type:"childadded",child:null},bc={type:"childremoved",child:null};class ze extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new R,e=new ri,i=new Qe,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new jt}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(af,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(af,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(_a,ko,this.up):bi.lookAt(ko,_a,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(bi),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),_r.child=t,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o_),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,r_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,a_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new R(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new R,Ti=new R,Tc=new R,Ai=new R,vr=new R,yr=new R,cf=new R,Ac=new R,Cc=new R,Rc=new R,Pc=new Ee,Dc=new Ee,Ic=new Ee;class Gn{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Ti.subVectors(i,e),Tc.subVectors(t,e);const a=Zn.dot(Zn),o=Zn.dot(Ti),l=Zn.dot(Tc),c=Ti.dot(Ti),h=Ti.dot(Tc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Pc.setScalar(0),Dc.setScalar(0),Ic.setScalar(0),Pc.fromBufferAttribute(t,e),Dc.fromBufferAttribute(t,i),Ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Dc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Ti.subVectors(t,e),Zn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Zn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;vr.subVectors(s,i),yr.subVectors(r,i),Ac.subVectors(t,i);const l=vr.dot(Ac),c=yr.dot(Ac);if(l<=0&&c<=0)return e.copy(i);Cc.subVectors(t,s);const h=vr.dot(Cc),u=yr.dot(Cc);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(vr,a);Rc.subVectors(t,r);const p=vr.dot(Rc),g=yr.dot(Rc);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(yr,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return cf.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(cf,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(i).addScaledVector(vr,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const im={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Lc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=Lu(t,1),e=an(e,0,1),i=an(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const i=im[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Gr(t.r),this.g=Gr(t.g),this.b=Gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return he.fromWorkingColorSpace(fn.copy(this),t),Math.round(an(fn.r*255,0,255))*65536+Math.round(an(fn.g*255,0,255))*256+Math.round(an(fn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(fn.copy(this),e);const i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ve){he.fromWorkingColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,s=fn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Oo);const i=Ha(Ki.h,Oo.h,e),s=Ha(Ki.s,Oo.s,e),r=Ha(Ki.l,Oo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new pt;pt.NAMES=im;let l_=0;class or extends rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Bi(),this.name="",this.blending=Hr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oh&&(i.blendSrc=this.blendSrc),this.blendDst!==lh&&(i.blendDst=this.blendDst),this.blendEquation!==Us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lr extends or{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Op,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new R,zo=new vt;class Mn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xh,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xh&&(t.usage=this.usage),t}}class sm extends Mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class rm extends Mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class be extends Mn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let c_=0;const zn=new we,Uc=new ze,xr=new R,Dn=new ar,va=new ar,en=new R;class Ye extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?rm:sm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];va.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Dn.min,va.min),Dn.expandByPoint(en),en.addVectors(Dn.max,va.max),Dn.expandByPoint(en)):(Dn.expandByPoint(va.min),Dn.expandByPoint(va.max))}Dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),en.add(xr)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new R,l[D]=new R;const c=new R,h=new R,u=new R,f=new vt,p=new vt,g=new vt,_=new R,m=new R;function d(D,E,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(_),o[E].add(_),o[S].add(_),l[D].add(m),l[E].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,E=x.length;D<E;++D){const S=x[D],I=S.start,z=S.count;for(let O=I,$=I+z;O<$;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new R,v=new R,P=new R,T=new R;function C(D){P.fromBufferAttribute(s,D),T.copy(P);const E=o[D];y.copy(E),y.sub(P.multiplyScalar(P.dot(E))).normalize(),v.crossVectors(T,E);const I=v.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,I)}for(let D=0,E=x.length;D<E;++D){const S=x[D],I=S.start,z=S.count;for(let O=I,$=I+z;O<$;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Mn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ye,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hf=new we,Ss=new tc,Ho=new Jl,uf=new R,Vo=new R,Go=new R,Wo=new R,Nc=new R,Xo=new R,df=new R,$o=new R;class et extends ze{constructor(t=new Ye,e=new lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Nc.fromBufferAttribute(u,t),a?Xo.addScaledVector(Nc,h):Xo.addScaledVector(Nc.sub(e),h))}e.add(Xo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Ho.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Ho,uf)===null||Ss.origin.distanceToSquared(uf)>(t.far-t.near)**2))&&(hf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(hf),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,P=y;v<P;v+=3){const T=o.getX(v),C=o.getX(v+1),D=o.getX(v+2);s=qo(this,d,t,i,c,h,u,T,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=o.getX(m),y=o.getX(m+1),v=o.getX(m+2);s=qo(this,a,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=x,P=y;v<P;v+=3){const T=v,C=v+1,D=v+2;s=qo(this,d,t,i,c,h,u,T,C,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const x=m,y=m+1,v=m+2;s=qo(this,a,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function h_(n,t,e,i,s,r,a,o){let l;if(t.side===Sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;$o.copy(o),$o.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:n}}function qo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Vo),n.getVertexPosition(l,Go),n.getVertexPosition(c,Wo);const h=h_(n,t,e,i,Vo,Go,Wo,df);if(h){const u=new R;Gn.getBarycoord(df,Vo,Go,Wo,u),s&&(h.uv=Gn.getInterpolatedAttribute(s,o,l,c,u,new vt)),r&&(h.uv1=Gn.getInterpolatedAttribute(r,o,l,c,u,new vt)),a&&(h.normal=Gn.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};Gn.getNormal(Vo,Go,Wo,f.normal),h.face=f,h.barycoord=u}return h}class ce extends Ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function g(_,m,d,x,y,v,P,T,C,D,E){const S=v/C,I=P/D,z=v/2,O=P/2,$=T/2,Y=C+1,q=D+1;let K=0,W=0;const nt=new R;for(let gt=0;gt<q;gt++){const Tt=gt*I-O;for(let Xt=0;Xt<Y;Xt++){const _e=Xt*S-z;nt[_]=_e*x,nt[m]=Tt*y,nt[d]=$,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[d]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Xt/C),u.push(1-gt/D),K+=1}}for(let gt=0;gt<D;gt++)for(let Tt=0;Tt<C;Tt++){const Xt=f+Tt+Y*gt,_e=f+Tt+Y*(gt+1),j=f+(Tt+1)+Y*(gt+1),rt=f+(Tt+1)+Y*gt;l.push(Xt,_e,rt),l.push(_e,j,rt),W+=6}o.addGroup(p,W,E),p+=W,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function sa(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){const t={};for(let e=0;e<n.length;e++){const i=sa(n[e]);for(const s in i)t[s]=i[s]}return t}function u_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function am(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const d_={clone:sa,merge:vn};var f_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vi extends or{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f_,this.fragmentShader=p_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sa(t.uniforms),this.uniformsGroups=u_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class om extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new R,ff=new vt,pf=new vt;class Tn extends om{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,ff,pf),e.subVectors(pf,ff)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(za*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Sr=-90,Mr=1;class m_ extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Tn(Sr,Mr,t,e);s.layers=this.layers,this.add(s);const r=new Tn(Sr,Mr,t,e);r.layers=this.layers,this.add(r);const a=new Tn(Sr,Mr,t,e);a.layers=this.layers,this.add(a);const o=new Tn(Sr,Mr,t,e);o.layers=this.layers,this.add(o);const l=new Tn(Sr,Mr,t,e);l.layers=this.layers,this.add(l);const c=new Tn(Sr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class lm extends mn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ta,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class g_ extends er{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ce(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:cs});r.uniforms.tEquirect.value=e;const a=new et(s,r),o=e.minFilter;return e.minFilter===Gs&&(e.minFilter=gi),new m_(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const Fc=new R,__=new R,v_=new jt;class is{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Fc.subVectors(i,e).cross(__.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Fc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||v_.getNormalMatrix(t),s=this.coplanarPoint(Fc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ms=new Jl,Yo=new R;class Nu{constructor(t=new is,e=new is,i=new is,s=new is,r=new is,a=new is){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],x=s[13],y=s[14],v=s[15];if(i[0].setComponents(l-r,f-c,m-p,v-d).normalize(),i[1].setComponents(l+r,f+c,m+p,v+d).normalize(),i[2].setComponents(l+a,f+h,m+g,v+x).normalize(),i[3].setComponents(l-a,f-h,m-g,v-x).normalize(),i[4].setComponents(l-o,f-u,m-_,v-y).normalize(),e===Fi)i[5].setComponents(l+o,f+u,m+_,v+y).normalize();else if(e===Il)i[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){return Ms.center.set(0,0,0),Ms.radius=.7071067811865476,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cm(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function y_(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class yi extends Ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){const x=d*f-a;for(let y=0;y<c;y++){const v=y*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(y/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){const y=x+c*d,v=x+c*(d+1),P=x+1+c*(d+1),T=x+1+c*d;p.push(y,v,T),p.push(v,P,T)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.widthSegments,t.heightSegments)}}var x_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S_=`#ifdef USE_ALPHAHASH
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
#endif`,M_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,R_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G_=`#define PI 3.141592653589793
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
} // validated`,W_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X_=`vec3 transformedNormal = objectNormal;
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
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",K_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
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
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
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
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_v=`PhysicalMaterial material;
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
#endif`,vv=`struct PhysicalMaterial {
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
}`,yv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rv=`#if defined( USE_POINTS_UV )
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
#endif`,Pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ty=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sy=`float getShadowMask() {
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
}`,ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,zy=`#define NORMAL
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
}`,Hy=`#define PHONG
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define TOON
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
}`,$y=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,Ky=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:x_,alphahash_pars_fragment:S_,alphamap_fragment:M_,alphamap_pars_fragment:E_,alphatest_fragment:w_,alphatest_pars_fragment:b_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:C_,batching_vertex:R_,begin_vertex:P_,beginnormal_vertex:D_,bsdfs:I_,iridescence_fragment:L_,bumpmap_pars_fragment:U_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:k_,color_fragment:O_,color_pars_fragment:z_,color_pars_vertex:H_,color_vertex:V_,common:G_,cube_uv_reflection_fragment:W_,defaultnormal_vertex:X_,displacementmap_pars_vertex:$_,displacementmap_vertex:q_,emissivemap_fragment:Y_,emissivemap_pars_fragment:j_,colorspace_fragment:Z_,colorspace_pars_fragment:K_,envmap_fragment:Q_,envmap_common_pars_fragment:J_,envmap_pars_fragment:tv,envmap_pars_vertex:ev,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:av,gradientmap_pars_fragment:ov,lightmap_pars_fragment:lv,lights_lambert_fragment:cv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:_v,lights_physical_pars_fragment:vv,lights_fragment_begin:yv,lights_fragment_maps:xv,lights_fragment_end:Sv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:bv,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Cv,map_particle_pars_fragment:Rv,metalnessmap_fragment:Pv,metalnessmap_pars_fragment:Dv,morphinstance_vertex:Iv,morphcolor_vertex:Lv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Nv,morphtarget_vertex:Fv,normal_fragment_begin:Bv,normal_fragment_maps:kv,normal_pars_fragment:Ov,normal_pars_vertex:zv,normal_vertex:Hv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:$v,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:jv,project_vertex:Zv,dithering_fragment:Kv,dithering_pars_fragment:Qv,roughnessmap_fragment:Jv,roughnessmap_pars_fragment:ty,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:sy,skinbase_vertex:ry,skinning_pars_vertex:ay,skinning_vertex:oy,skinnormal_vertex:ly,specularmap_fragment:cy,specularmap_pars_fragment:hy,tonemapping_fragment:uy,tonemapping_pars_fragment:dy,transmission_fragment:fy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:_y,worldpos_vertex:vy,background_vert:yy,background_frag:xy,backgroundCube_vert:Sy,backgroundCube_frag:My,cube_vert:Ey,cube_frag:wy,depth_vert:by,depth_frag:Ty,distanceRGBA_vert:Ay,distanceRGBA_frag:Cy,equirect_vert:Ry,equirect_frag:Py,linedashed_vert:Dy,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Uy,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:By,meshmatcap_frag:ky,meshnormal_vert:Oy,meshnormal_frag:zy,meshphong_vert:Hy,meshphong_frag:Vy,meshphysical_vert:Gy,meshphysical_frag:Wy,meshtoon_vert:Xy,meshtoon_frag:$y,points_vert:qy,points_frag:Yy,shadow_vert:jy,shadow_frag:Zy,sprite_vert:Ky,sprite_frag:Qy},ot={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},fi={basic:{uniforms:vn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:vn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new pt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:vn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:vn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:vn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new pt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:vn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:vn([ot.points,ot.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:vn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:vn([ot.common,ot.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:vn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:vn([ot.sprite,ot.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:vn([ot.common,ot.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:vn([ot.lights,ot.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};fi.physical={uniforms:vn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const jo={r:0,b:0,g:0},Es=new ri,Jy=new we;function tx(n,t,e,i,s,r,a){const o=new pt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const v=g(x);v===null?d(o,l):v&&v.isColor&&(d(v,1),y=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===Kl)?(h===void 0&&(h=new et(new ce(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:sa(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Es.copy(y.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(Es)),h.material.toneMapped=he.getTransfer(v.colorSpace)!==Se,(u!==v||f!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new et(new yi(2,2),new Vi({name:"BackgroundMaterial",uniforms:sa(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=he.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,y){x.getRGB(jo,am(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(o,l)},render:_,addToRenderList:m}}function ex(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(S,I,z,O,$){let Y=!1;const q=u(O,z,I);r!==q&&(r=q,c(r.object)),Y=p(S,O,z,$),Y&&g(S,O,z,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(S,I,z,O),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,I,z){const O=z.wireframe===!0;let $=i[S.id];$===void 0&&($={},i[S.id]=$);let Y=$[I.id];Y===void 0&&(Y={},$[I.id]=Y);let q=Y[O];return q===void 0&&(q=f(l()),Y[O]=q),q}function f(S){const I=[],z=[],O=[];for(let $=0;$<e;$++)I[$]=0,z[$]=0,O[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,I,z,O){const $=r.attributes,Y=I.attributes;let q=0;const K=z.getAttributes();for(const W in K)if(K[W].location>=0){const gt=$[W];let Tt=Y[W];if(Tt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor)),gt===void 0||gt.attribute!==Tt||Tt&&gt.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(S,I,z,O){const $={},Y=I.attributes;let q=0;const K=z.getAttributes();for(const W in K)if(K[W].location>=0){let gt=Y[W];gt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor));const Tt={};Tt.attribute=gt,gt&&gt.data&&(Tt.data=gt.data),$[W]=Tt,q++}r.attributes=$,r.attributesNum=q,r.index=O}function _(){const S=r.newAttributes;for(let I=0,z=S.length;I<z;I++)S[I]=0}function m(S){d(S,0)}function d(S,I){const z=r.newAttributes,O=r.enabledAttributes,$=r.attributeDivisors;z[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),$[S]!==I&&(n.vertexAttribDivisor(S,I),$[S]=I)}function x(){const S=r.newAttributes,I=r.enabledAttributes;for(let z=0,O=I.length;z<O;z++)I[z]!==S[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function y(S,I,z,O,$,Y,q){q===!0?n.vertexAttribIPointer(S,I,z,$,Y):n.vertexAttribPointer(S,I,z,O,$,Y)}function v(S,I,z,O){_();const $=O.attributes,Y=z.getAttributes(),q=I.defaultAttributeValues;for(const K in Y){const W=Y[K];if(W.location>=0){let nt=$[K];if(nt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const gt=nt.normalized,Tt=nt.itemSize,Xt=t.get(nt);if(Xt===void 0)continue;const _e=Xt.buffer,j=Xt.type,rt=Xt.bytesPerElement,Pt=j===n.INT||j===n.UNSIGNED_INT||nt.gpuType===Au;if(nt.isInterleavedBufferAttribute){const ht=nt.data,zt=ht.stride,$t=nt.offset;if(ht.isInstancedInterleavedBuffer){for(let ee=0;ee<W.locationSize;ee++)d(W.location+ee,ht.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let ee=0;ee<W.locationSize;ee++)y(W.location+ee,Tt/W.locationSize,j,gt,zt*rt,($t+Tt/W.locationSize*ee)*rt,Pt)}else{if(nt.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)d(W.location+ht,nt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let ht=0;ht<W.locationSize;ht++)y(W.location+ht,Tt/W.locationSize,j,gt,Tt*rt,Tt/W.locationSize*ht*rt,Pt)}}else if(q!==void 0){const gt=q[K];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(W.location,gt);break;case 3:n.vertexAttrib3fv(W.location,gt);break;case 4:n.vertexAttrib4fv(W.location,gt);break;default:n.vertexAttrib1fv(W.location,gt)}}}}x()}function P(){D();for(const S in i){const I=i[S];for(const z in I){const O=I[z];for(const $ in O)h(O[$].object),delete O[$];delete I[z]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;const I=i[S.id];for(const z in I){const O=I[z];for(const $ in O)h(O[$].object),delete O[$];delete I[z]}delete i[S.id]}function C(S){for(const I in i){const z=i[I];if(z[S.id]===void 0)continue;const O=z[S.id];for(const $ in O)h(O[$].object),delete O[$];delete z[S.id]}}function D(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function nx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ix(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ii&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Hi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ni&&!D)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:P,maxSamples:T}}function sx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new is,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const x=r?0:i,y=x*4;let v=d.clippingState||null;l.value=v,v=h(g,f,y,p);for(let P=0;P!==y;++P)v[P]=e[P];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=p;y!==_;++y,v+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function rx(n){let t=new WeakMap;function e(a,o){return o===gh?a.mapping=ta:o===_h&&(a.mapping=ea),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===gh||o===_h)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new g_(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class hm extends om{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ir=4,mf=[.125,.215,.35,.446,.526,.582],Ns=20,Bc=new hm,gf=new pt;let kc=null,Oc=0,zc=0,Hc=!1;const Ts=(1+Math.sqrt(5))/2,Er=1/Ts,_f=[new R(-Ts,Er,0),new R(Ts,Er,0),new R(-Er,0,Ts),new R(Er,0,Ts),new R(0,Ts,-Er),new R(0,Ts,Er),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class vf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){kc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,Oc,zc),this._renderer.xr.enabled=Hc,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ta||t.mapping===ea?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:vo,format:ii,colorSpace:ua,depthBuffer:!1},s=yf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ax(r)),this._blurMaterial=ox(r,t,e)}return s}_compileMaterial(t){const e=new et(this._lodPlanes[0],t);this._renderer.compile(e,Bc)}_sceneToCubeUV(t,e,i,s){const o=new Tn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(gf),h.toneMapping=hs,h.autoClear=!1;const p=new lr({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new et(new ce,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(gf),_=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):x===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const y=this._cubeSize;Zo(s,x*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ta||t.mapping===ea;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Zo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Bc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_f[(s-r-1)%_f.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new et(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ns-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ns;m>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ns}`);const d=[];let x=0;for(let C=0;C<Ns;++C){const D=C/_,E=Math.exp(-D*D/2);d.push(E),C===0?x+=E:C<m&&(x+=2*E)}for(let C=0;C<d.length;C++)d[C]=d[C]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const v=this._sizeLods[s],P=3*v*(s>y-Ir?s-y+Ir:0),T=4*(this._cubeSize-v);Zo(e,P,T,3*v,2*v),l.setRenderTarget(e),l.render(u,Bc)}}function ax(n){const t=[],e=[],i=[];let s=n;const r=n-Ir+1+mf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ir?l=mf[a-n+Ir-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,x=new Float32Array(_*g*p),y=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,D=T>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];x.set(E,_*g*T),y.set(f,m*g*T);const S=[T,T,T,T,T,T];v.set(S,d*g*T)}const P=new Ye;P.setAttribute("position",new Mn(x,_)),P.setAttribute("uv",new Mn(y,m)),P.setAttribute("faceIndex",new Mn(v,d)),t.push(P),s>Ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yf(n,t,e){const i=new er(n,t,e);return i.texture.mapping=Kl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ox(n,t,e){const i=new Float32Array(Ns),s=new R(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function xf(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Sf(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function lx(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===gh||l===_h,h=l===ta||l===ea;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new vf(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new vf(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function cx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hx(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let y=0,v=x.length;y<v;y+=3){const P=x[y+0],T=x[y+1],C=x[y+2];f.push(P,T,T,C,C,P)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const P=y+0,T=y+1,C=y+2;f.push(P,T,T,C,C,P)}}else return;const m=new(tm(f)?rm:sm)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function ux(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*a,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,t,e){const i=new WeakMap,s=new Ee;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let S=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var p=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let P=o.attributes.position.count*v,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*T*4*u),D=new nm(C,P,T,u);D.type=Ni,D.needsUpdate=!0;const E=v*4;for(let I=0;I<u;I++){const z=d[I],O=x[I],$=y[I],Y=P*T*4*I;for(let q=0;q<z.count;q++){const K=q*E;g===!0&&(s.fromBufferAttribute(z,q),C[Y+K+0]=s.x,C[Y+K+1]=s.y,C[Y+K+2]=s.z,C[Y+K+3]=0),_===!0&&(s.fromBufferAttribute(O,q),C[Y+K+4]=s.x,C[Y+K+5]=s.y,C[Y+K+6]=s.z,C[Y+K+7]=0),m===!0&&(s.fromBufferAttribute($,q),C[Y+K+8]=s.x,C[Y+K+9]=s.y,C[Y+K+10]=s.z,C[Y+K+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new vt(P,T)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function px(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class um extends mn{constructor(t,e,i,s,r,a,o,l,c,h=Vr){if(h!==Vr&&h!==ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Vr&&(i=tr),i===void 0&&h===ia&&(i=na),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Wn,this.minFilter=l!==void 0?l:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const dm=new mn,Mf=new um(1,1),fm=new nm,pm=new t_,mm=new lm,Ef=[],wf=[],bf=new Float32Array(16),Tf=new Float32Array(9),Af=new Float32Array(4);function da(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function _x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function yx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Je(e,i))return;Af.set(i),n.uniformMatrix2fv(this.addr,!1,Af),tn(e,i)}}function xx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Je(e,i))return;Tf.set(i),n.uniformMatrix3fv(this.addr,!1,Tf),tn(e,i)}}function Sx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Je(e,i))return;bf.set(i),n.uniformMatrix4fv(this.addr,!1,bf),tn(e,i)}}function Mx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function wx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function bx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function Tx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function Cx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function Rx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function Px(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mf.compareFunction=Jp,r=Mf):r=dm,e.setTexture2D(t||r,s)}function Dx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pm,s)}function Ix(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||mm,s)}function Lx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fm,s)}function Ux(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return vx;case 35674:return yx;case 35675:return xx;case 35676:return Sx;case 5124:case 35670:return Mx;case 35667:case 35671:return Ex;case 35668:case 35672:return wx;case 35669:case 35673:return bx;case 5125:return Tx;case 36294:return Ax;case 36295:return Cx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}function Nx(n,t){n.uniform1fv(this.addr,t)}function Fx(n,t){const e=da(t,this.size,2);n.uniform2fv(this.addr,e)}function Bx(n,t){const e=da(t,this.size,3);n.uniform3fv(this.addr,e)}function kx(n,t){const e=da(t,this.size,4);n.uniform4fv(this.addr,e)}function Ox(n,t){const e=da(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zx(n,t){const e=da(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Hx(n,t){const e=da(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vx(n,t){n.uniform1iv(this.addr,t)}function Gx(n,t){n.uniform2iv(this.addr,t)}function Wx(n,t){n.uniform3iv(this.addr,t)}function Xx(n,t){n.uniform4iv(this.addr,t)}function $x(n,t){n.uniform1uiv(this.addr,t)}function qx(n,t){n.uniform2uiv(this.addr,t)}function Yx(n,t){n.uniform3uiv(this.addr,t)}function jx(n,t){n.uniform4uiv(this.addr,t)}function Zx(n,t,e){const i=this.cache,s=t.length,r=ec(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||dm,r[a])}function Kx(n,t,e){const i=this.cache,s=t.length,r=ec(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pm,r[a])}function Qx(n,t,e){const i=this.cache,s=t.length,r=ec(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mm,r[a])}function Jx(n,t,e){const i=this.cache,s=t.length,r=ec(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fm,r[a])}function tS(n){switch(n){case 5126:return Nx;case 35664:return Fx;case 35665:return Bx;case 35666:return kx;case 35674:return Ox;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return $x;case 36294:return qx;case 36295:return Yx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return Jx}}class eS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ux(e.type)}}class nS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tS(e.type)}}class iS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Vc=/(\w+)(\])?(\[|\.)?/g;function Cf(n,t){n.seq.push(t),n.map[t.id]=t}function sS(n,t,e){const i=n.name,s=i.length;for(Vc.lastIndex=0;;){const r=Vc.exec(i),a=Vc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cf(e,c===void 0?new eS(o,n,t):new nS(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new iS(o),Cf(e,u)),e=u}}}class ml{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);sS(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Rf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const rS=37297;let aS=0;function oS(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Pf=new jt;function lS(n){he._getMatrix(Pf,he.workingColorSpace,n);const t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Ql:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Df(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+oS(n.getShaderSource(t),a)}else return s}function cS(n,t){const e=lS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hS(n,t){let e;switch(t){case fg:e="Linear";break;case pg:e="Reinhard";break;case mg:e="Cineon";break;case zp:e="ACESFilmic";break;case _g:e="AgX";break;case vg:e="Neutral";break;case gg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ko=new R;function uS(){he.getLuminanceCoefficients(Ko);const n=Ko.x.toFixed(4),t=Ko.y.toFixed(4),e=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function fS(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pS(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Pa(n){return n!==""}function If(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mS=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(n){return n.replace(mS,_S)}const gS=new Map;function _S(n,t){let e=Kt[t];if(e===void 0){const i=gS.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return $h(e)}const vS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(n){return n.replace(vS,yS)}function yS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function xS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function SS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ta:case ea:t="ENVMAP_TYPE_CUBE";break;case Kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function MS(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ea:t="ENVMAP_MODE_REFRACTION";break}return t}function ES(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Op:t="ENVMAP_BLENDING_MULTIPLY";break;case ug:t="ENVMAP_BLENDING_MIX";break;case dg:t="ENVMAP_BLENDING_ADD";break}return t}function wS(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function bS(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=xS(e),c=SS(e),h=MS(e),u=ES(e),f=wS(e),p=dS(e),g=fS(r),_=s.createProgram();let m,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pa).join(`
`),d.length>0&&(d+=`
`)):(m=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),d=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Kt.tonemapping_pars_fragment:"",e.toneMapping!==hs?hS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,cS("linearToOutputTexel",e.outputColorSpace),uS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=$h(a),a=If(a,e),a=Lf(a,e),o=$h(o),o=If(o,e),o=Lf(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=x+m+a,v=x+d+o,P=Rf(s,s.VERTEX_SHADER,y),T=Rf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(I){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(P).trim(),$=s.getShaderInfoLog(T).trim();let Y=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,P,T);else{const K=Df(s,P,"vertex"),W=Df(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+K+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||$==="")&&(q=!1);q&&(I.diagnostics={runnable:Y,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(P),s.deleteShader(T),D=new ml(s,_),E=pS(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,rS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=aS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}let TS=0;class AS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new CS(t),e.set(t,i)),i}}class CS{constructor(t){this.id=TS++,this.code=t,this.usedTimes=0}}function RS(n,t,e,i,s,r,a){const o=new Uu,l=new AS,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,z,O){const $=z.fog,Y=O.geometry,q=E.isMeshStandardMaterial?z.environment:null,K=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),W=K&&K.mapping===Kl?K.image.height:null,nt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tt=gt!==void 0?gt.length:0;let Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let _e,j,rt,Pt;if(nt){const ve=fi[nt];_e=ve.vertexShader,j=ve.fragmentShader}else _e=E.vertexShader,j=E.fragmentShader,l.update(E),rt=l.getVertexShaderID(E),Pt=l.getFragmentShaderID(E);const ht=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),$t=O.isInstancedMesh===!0,ee=O.isBatchedMesh===!0,ke=!!E.map,oe=!!E.matcap,Ge=!!K,B=!!E.aoMap,kn=!!E.lightMap,ie=!!E.bumpMap,se=!!E.normalMap,Ft=!!E.displacementMap,Ie=!!E.emissiveMap,Nt=!!E.metalnessMap,A=!!E.roughnessMap,M=E.anisotropy>0,H=E.clearcoat>0,Q=E.dispersion>0,tt=E.iridescence>0,Z=E.sheen>0,Dt=E.transmission>0,ut=M&&!!E.anisotropyMap,St=H&&!!E.clearcoatMap,le=H&&!!E.clearcoatNormalMap,it=H&&!!E.clearcoatRoughnessMap,Mt=tt&&!!E.iridescenceMap,kt=tt&&!!E.iridescenceThicknessMap,Ht=Z&&!!E.sheenColorMap,Et=Z&&!!E.sheenRoughnessMap,re=!!E.specularMap,Zt=!!E.specularColorMap,Ce=!!E.specularIntensityMap,U=Dt&&!!E.transmissionMap,ct=Dt&&!!E.thicknessMap,X=!!E.gradientMap,J=!!E.alphaMap,_t=E.alphaTest>0,dt=!!E.alphaHash,qt=!!E.extensions;let He=hs;E.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(He=n.toneMapping);const un={shaderID:nt,shaderType:E.type,shaderName:E.name,vertexShader:_e,fragmentShader:j,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:Pt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:ee,batchingColor:ee&&O._colorsTexture!==null,instancing:$t,instancingColor:$t&&O.instanceColor!==null,instancingMorph:$t&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ua,alphaToCoverage:!!E.alphaToCoverage,map:ke,matcap:oe,envMap:Ge,envMapMode:Ge&&K.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:kn,bumpMap:ie,normalMap:se,displacementMap:f&&Ft,emissiveMap:Ie,normalMapObjectSpace:se&&E.normalMapType===Mg,normalMapTangentSpace:se&&E.normalMapType===Qp,metalnessMap:Nt,roughnessMap:A,anisotropy:M,anisotropyMap:ut,clearcoat:H,clearcoatMap:St,clearcoatNormalMap:le,clearcoatRoughnessMap:it,dispersion:Q,iridescence:tt,iridescenceMap:Mt,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:re,specularColorMap:Zt,specularIntensityMap:Ce,transmission:Dt,transmissionMap:U,thicknessMap:ct,gradientMap:X,opaque:E.transparent===!1&&E.blending===Hr&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:_t,alphaHash:dt,combine:E.combine,mapUv:ke&&_(E.map.channel),aoMapUv:B&&_(E.aoMap.channel),lightMapUv:kn&&_(E.lightMap.channel),bumpMapUv:ie&&_(E.bumpMap.channel),normalMapUv:se&&_(E.normalMap.channel),displacementMapUv:Ft&&_(E.displacementMap.channel),emissiveMapUv:Ie&&_(E.emissiveMap.channel),metalnessMapUv:Nt&&_(E.metalnessMap.channel),roughnessMapUv:A&&_(E.roughnessMap.channel),anisotropyMapUv:ut&&_(E.anisotropyMap.channel),clearcoatMapUv:St&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(E.sheenRoughnessMap.channel),specularMapUv:re&&_(E.specularMap.channel),specularColorMapUv:Zt&&_(E.specularColorMap.channel),specularIntensityMapUv:Ce&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:ct&&_(E.thicknessMap.channel),alphaMapUv:J&&_(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(se||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ke||J),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:ke&&E.map.isVideoTexture===!0&&he.getTransfer(E.map.colorSpace)===Se,decodeVideoTextureEmissive:Ie&&E.emissiveMap.isVideoTexture===!0&&he.getTransfer(E.emissiveMap.colorSpace)===Se,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===mi,flipSided:E.side===Sn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:qt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&E.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return un.vertexUv1s=c.has(1),un.vertexUv2s=c.has(2),un.vertexUv3s=c.has(3),c.clear(),un}function d(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(x(S,E),y(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function x(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const S=g[E.type];let I;if(S){const z=fi[S];I=d_.clone(z.uniforms)}else I=E.uniforms;return I}function P(E,S){let I;for(let z=0,O=h.length;z<O;z++){const $=h[z];if($.cacheKey===S){I=$,++I.usedTimes;break}}return I===void 0&&(I=new bS(n,S,E,r),h.push(I)),I}function T(E){if(--E.usedTimes===0){const S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:D}}function PS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function DS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ff(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||DS),i.length>1&&i.sort(f||Ff),s.length>1&&s.sort(f||Ff)}function h(){for(let u=t,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function IS(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Bf,n.set(i,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function LS(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new pt};break;case"SpotLight":e={position:new R,direction:new R,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function US(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let NS=0;function FS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function BS(n){const t=new LS,e=US(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,r=new we,a=new we;function o(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,x=0,y=0,v=0,P=0,T=0,C=0;c.sort(FS);for(let E=0,S=c.length;E<S;E++){const I=c[E],z=I.color,O=I.intensity,$=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*O,u+=z.g*O,f+=z.b*O;else if(I.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(I.sh.coefficients[q],O);C++}else if(I.isDirectionalLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const K=I.shadow,W=e.get(I);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=I.shadow.matrix,x++}i.directional[p]=q,p++}else if(I.isSpotLight){const q=t.get(I);q.position.setFromMatrixPosition(I.matrixWorld),q.color.copy(z).multiplyScalar(O),q.distance=$,q.coneCos=Math.cos(I.angle),q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),q.decay=I.decay,i.spot[_]=q;const K=I.shadow;if(I.map&&(i.spotLightMap[P]=I.map,P++,K.updateMatrices(I),I.castShadow&&T++),i.spotLightMatrix[_]=K.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=Y,v++}_++}else if(I.isRectAreaLight){const q=t.get(I);q.color.copy(z).multiplyScalar(O),q.halfWidth.set(I.width*.5,0,0),q.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=q,m++}else if(I.isPointLight){const q=t.get(I);if(q.color.copy(I.color).multiplyScalar(I.intensity),q.distance=I.distance,q.decay=I.decay,I.castShadow){const K=I.shadow,W=e.get(I);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=q,g++}else if(I.isHemisphereLight){const q=t.get(I);q.skyColor.copy(I.color).multiplyScalar(O),q.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[d]=q,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==x||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==P||D.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=x,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=P,D.numLightProbes=C,i.version=NS++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const y=c[d];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function kf(n){const t=new BS(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kS(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new kf(n),t.set(s,[o])):r>=a.length?(o=new kf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class OS extends or{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zS extends or{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const HS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VS=`uniform sampler2D shadow_pass;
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
}`;function GS(n,t,e){let i=new Nu;const s=new vt,r=new vt,a=new Ee,o=new OS({depthPacking:Sg}),l=new zS,c={},h=e.maxTextureSize,u={[fs]:Sn,[Sn]:fs,[mi]:mi},f=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:HS,fragmentShader:VS}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ye;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bp;let d=this.type;this.render=function(T,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=n.getRenderTarget(),S=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(cs),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=d!==Ri&&this.type===Ri,$=d===Ri&&this.type!==Ri;for(let Y=0,q=T.length;Y<q;Y++){const K=T[Y],W=K.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const nt=W.getFrameExtents();if(s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y)),W.map===null||O===!0||$===!0){const Tt=this.type!==Ri?{minFilter:Wn,magFilter:Wn}:{};W.map!==null&&W.map.dispose(),W.map=new er(s.x,s.y,Tt),W.map.texture.name=K.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const gt=W.getViewportCount();for(let Tt=0;Tt<gt;Tt++){const Xt=W.getViewport(Tt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),z.viewport(a),W.updateMatrices(K,Tt),i=W.getFrustum(),v(C,D,W.camera,K,this.type)}W.isPointLightShadow!==!0&&this.type===Ri&&x(W,D),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,I)};function x(T,C){const D=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new er(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,D,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,D,p,_,null)}function y(T,C,D,E){let S=null;const I=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=D.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=S.uuid,O=C.uuid;let $=c[z];$===void 0&&($={},c[z]=$);let Y=$[O];Y===void 0&&(Y=S.clone(),$[O]=Y,C.addEventListener("dispose",P)),S=Y}if(S.visible=C.visible,S.wireframe=C.wireframe,E===Ri?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=n.properties.get(S);z.light=D}return S}function v(T,C,D,E,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Ri)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const O=t.update(T),$=T.material;if(Array.isArray($)){const Y=O.groups;for(let q=0,K=Y.length;q<K;q++){const W=Y[q],nt=$[W.materialIndex];if(nt&&nt.visible){const gt=y(T,nt,E,S);T.onBeforeShadow(n,T,C,D,O,gt,W),n.renderBufferDirect(D,null,O,gt,T,W),T.onAfterShadow(n,T,C,D,O,gt,W)}}}else if($.visible){const Y=y(T,$,E,S);T.onBeforeShadow(n,T,C,D,O,Y,null),n.renderBufferDirect(D,null,O,Y,T,null),T.onAfterShadow(n,T,C,D,O,Y,null)}}const z=T.children;for(let O=0,$=z.length;O<$;O++)v(z[O],C,D,E,S)}function P(T){T.target.removeEventListener("dispose",P);for(const D in c){const E=c[D],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const WS={[ch]:hh,[uh]:ph,[dh]:mh,[Jr]:fh,[hh]:ch,[ph]:uh,[mh]:dh,[fh]:Jr};function XS(n,t){function e(){let U=!1;const ct=new Ee;let X=null;const J=new Ee(0,0,0,0);return{setMask:function(_t){X!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),X=_t)},setLocked:function(_t){U=_t},setClear:function(_t,dt,qt,He,un){un===!0&&(_t*=He,dt*=He,qt*=He),ct.set(_t,dt,qt,He),J.equals(ct)===!1&&(n.clearColor(_t,dt,qt,He),J.copy(ct))},reset:function(){U=!1,X=null,J.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,X=null,J=null,_t=null;return{setReversed:function(dt){if(ct!==dt){const qt=t.get("EXT_clip_control");ct?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const He=_t;_t=null,this.setClear(He)}ct=dt},getReversed:function(){return ct},setTest:function(dt){dt?ht(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(dt){X!==dt&&!U&&(n.depthMask(dt),X=dt)},setFunc:function(dt){if(ct&&(dt=WS[dt]),J!==dt){switch(dt){case ch:n.depthFunc(n.NEVER);break;case hh:n.depthFunc(n.ALWAYS);break;case uh:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case dh:n.depthFunc(n.EQUAL);break;case fh:n.depthFunc(n.GEQUAL);break;case ph:n.depthFunc(n.GREATER);break;case mh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=dt}},setLocked:function(dt){U=dt},setClear:function(dt){_t!==dt&&(ct&&(dt=1-dt),n.clearDepth(dt),_t=dt)},reset:function(){U=!1,X=null,J=null,_t=null,ct=!1}}}function s(){let U=!1,ct=null,X=null,J=null,_t=null,dt=null,qt=null,He=null,un=null;return{setTest:function(ve){U||(ve?ht(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(ve){ct!==ve&&!U&&(n.stencilMask(ve),ct=ve)},setFunc:function(ve,$n,Si){(X!==ve||J!==$n||_t!==Si)&&(n.stencilFunc(ve,$n,Si),X=ve,J=$n,_t=Si)},setOp:function(ve,$n,Si){(dt!==ve||qt!==$n||He!==Si)&&(n.stencilOp(ve,$n,Si),dt=ve,qt=$n,He=Si)},setLocked:function(ve){U=ve},setClear:function(ve){un!==ve&&(n.clearStencil(ve),un=ve)},reset:function(){U=!1,ct=null,X=null,J=null,_t=null,dt=null,qt=null,He=null,un=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,y=null,v=null,P=null,T=null,C=new pt(0,0,0),D=0,E=!1,S=null,I=null,z=null,O=null,$=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,K=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=K>=2);let nt=null,gt={};const Tt=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),_e=new Ee().fromArray(Tt),j=new Ee().fromArray(Xt);function rt(U,ct,X,J){const _t=new Uint8Array(4),dt=n.createTexture();n.bindTexture(U,dt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<X;qt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(ct+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return dt}const Pt={};Pt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(n.DEPTH_TEST),a.setFunc(Jr),ie(!1),se(Hd),ht(n.CULL_FACE),B(cs);function ht(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function $t(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function ee(U,ct){let X=p,J=!1;if(U){X=f.get(ct),X===void 0&&(X=[],f.set(ct,X));const _t=U.textures;if(X.length!==_t.length||X[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,qt=_t.length;dt<qt;dt++)X[dt]=n.COLOR_ATTACHMENT0+dt;X.length=_t.length,J=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,J=!0);J&&n.drawBuffers(X)}function ke(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const oe={[Us]:n.FUNC_ADD,[Y0]:n.FUNC_SUBTRACT,[j0]:n.FUNC_REVERSE_SUBTRACT};oe[Z0]=n.MIN,oe[K0]=n.MAX;const Ge={[Q0]:n.ZERO,[J0]:n.ONE,[tg]:n.SRC_COLOR,[oh]:n.SRC_ALPHA,[ag]:n.SRC_ALPHA_SATURATE,[sg]:n.DST_COLOR,[ng]:n.DST_ALPHA,[eg]:n.ONE_MINUS_SRC_COLOR,[lh]:n.ONE_MINUS_SRC_ALPHA,[rg]:n.ONE_MINUS_DST_COLOR,[ig]:n.ONE_MINUS_DST_ALPHA,[og]:n.CONSTANT_COLOR,[lg]:n.ONE_MINUS_CONSTANT_COLOR,[cg]:n.CONSTANT_ALPHA,[hg]:n.ONE_MINUS_CONSTANT_ALPHA};function B(U,ct,X,J,_t,dt,qt,He,un,ve){if(U===cs){_===!0&&(zt(n.BLEND),_=!1);return}if(_===!1&&(ht(n.BLEND),_=!0),U!==q0){if(U!==m||ve!==E){if((d!==Us||v!==Us)&&(n.blendEquation(n.FUNC_ADD),d=Us,v=Us),ve)switch(U){case Hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,P=null,T=null,C.set(0,0,0),D=0,m=U,E=ve}return}_t=_t||ct,dt=dt||X,qt=qt||J,(ct!==d||_t!==v)&&(n.blendEquationSeparate(oe[ct],oe[_t]),d=ct,v=_t),(X!==x||J!==y||dt!==P||qt!==T)&&(n.blendFuncSeparate(Ge[X],Ge[J],Ge[dt],Ge[qt]),x=X,y=J,P=dt,T=qt),(He.equals(C)===!1||un!==D)&&(n.blendColor(He.r,He.g,He.b,un),C.copy(He),D=un),m=U,E=!1}function kn(U,ct){U.side===mi?zt(n.CULL_FACE):ht(n.CULL_FACE);let X=U.side===Sn;ct&&(X=!X),ie(X),U.blending===Hr&&U.transparent===!1?B(cs):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const J=U.stencilWrite;o.setTest(J),J&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function se(U){U!==X0?(ht(n.CULL_FACE),U!==I&&(U===Hd?n.cullFace(n.BACK):U===$0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),I=U}function Ft(U){U!==z&&(q&&n.lineWidth(U),z=U)}function Ie(U,ct,X){U?(ht(n.POLYGON_OFFSET_FILL),(O!==ct||$!==X)&&(n.polygonOffset(ct,X),O=ct,$=X)):zt(n.POLYGON_OFFSET_FILL)}function Nt(U){U?ht(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+Y-1),nt!==U&&(n.activeTexture(U),nt=U)}function M(U,ct,X){X===void 0&&(nt===null?X=n.TEXTURE0+Y-1:X=nt);let J=gt[X];J===void 0&&(J={type:void 0,texture:void 0},gt[X]=J),(J.type!==U||J.texture!==ct)&&(nt!==X&&(n.activeTexture(X),nt=X),n.bindTexture(U,ct||Pt[U]),J.type=U,J.texture=ct)}function H(){const U=gt[nt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){_e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),_e.copy(U))}function Et(U){j.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function re(U,ct){let X=c.get(ct);X===void 0&&(X=new WeakMap,c.set(ct,X));let J=X.get(U);J===void 0&&(J=n.getUniformBlockIndex(ct,U.name),X.set(U,J))}function Zt(U,ct){const J=c.get(ct).get(U);l.get(ct)!==J&&(n.uniformBlockBinding(ct,J,U.__bindingPointIndex),l.set(ct,J))}function Ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,gt={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,x=null,y=null,v=null,P=null,T=null,C=new pt(0,0,0),D=0,E=!1,S=null,I=null,z=null,O=null,$=null,_e.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:zt,bindFramebuffer:$t,drawBuffers:ee,useProgram:ke,setBlending:B,setMaterial:kn,setFlipSided:ie,setCullFace:se,setLineWidth:Ft,setPolygonOffset:Ie,setScissorTest:Nt,activeTexture:A,bindTexture:M,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:Mt,texImage3D:kt,updateUBOMapping:re,uniformBlockBinding:Zt,texStorage2D:le,texStorage3D:it,texSubImage2D:Z,texSubImage3D:Dt,compressedTexSubImage2D:ut,compressedTexSubImage3D:St,scissor:Ht,viewport:Et,reset:Ce}}function Of(n,t,e,i){const s=$S(i);switch(e){case Xp:return n*t;case qp:return n*t;case Yp:return n*t*2;case jp:return n*t/s.components*s.byteLength;case Pu:return n*t/s.components*s.byteLength;case Zp:return n*t*2/s.components*s.byteLength;case Du:return n*t*2/s.components*s.byteLength;case $p:return n*t*3/s.components*s.byteLength;case ii:return n*t*4/s.components*s.byteLength;case Iu:return n*t*4/s.components*s.byteLength;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dl:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xh:case Mh:return Math.max(n,16)*Math.max(t,8)/4;case yh:case Sh:return Math.max(n,8)*Math.max(t,8)/2;case Eh:case wh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Uh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pl:case zh:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kp:case Vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gh:case Wh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $S(n){switch(n){case Hi:case Vp:return{byteLength:1,components:1};case ao:case Gp:case vo:return{byteLength:2,components:1};case Cu:case Ru:return{byteLength:2,components:4};case tr:case Au:case Ni:return{byteLength:4,components:1};case Wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qS(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):lo("canvas")}function _(A,M,H){let Q=1;const tt=Nt(A);if((tt.width>H||tt.height>H)&&(Q=H/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Z=Math.floor(Q*tt.width),Dt=Math.floor(Q*tt.height);u===void 0&&(u=g(Z,Dt));const ut=M?g(Z,Dt):u;return ut.width=Z,ut.height=Dt,ut.getContext("2d").drawImage(A,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+Dt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function m(A){return A.generateMipmaps}function d(A){n.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,M,H,Q,tt=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=M;if(M===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),M===n.RGBA){const Dt=tt?Ql:he.getTransfer(Q);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Dt===Se?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,M){let H;return A?M===null||M===tr||M===na?H=n.DEPTH24_STENCIL8:M===Ni?H=n.DEPTH32F_STENCIL8:M===ao&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===tr||M===na?H=n.DEPTH_COMPONENT24:M===Ni?H=n.DEPTH_COMPONENT32F:M===ao&&(H=n.DEPTH_COMPONENT16),H}function P(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Wn&&A.minFilter!==gi?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){const M=A.target;M.removeEventListener("dispose",T),D(M),M.isVideoTexture&&h.delete(M)}function C(A){const M=A.target;M.removeEventListener("dispose",C),S(M)}function D(A){const M=i.get(A);if(M.__webglInit===void 0)return;const H=A.source,Q=f.get(H);if(Q){const tt=Q[M.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(A),Object.keys(Q).length===0&&f.delete(H)}i.remove(A)}function E(A){const M=i.get(A);n.deleteTexture(M.__webglTexture);const H=A.source,Q=f.get(H);delete Q[M.__cacheKey],a.memory.textures--}function S(A){const M=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let tt=0;tt<M.__webglFramebuffer[Q].length;tt++)n.deleteFramebuffer(M.__webglFramebuffer[Q][tt]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=A.textures;for(let Q=0,tt=H.length;Q<tt;Q++){const Z=i.get(H[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(H[Q])}i.remove(A)}let I=0;function z(){I=0}function O(){const A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function $(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Y(A,M){const H=i.get(A);if(A.isVideoTexture&&Ft(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,A,M);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function q(A,M){const H=i.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function K(A,M){const H=i.get(A);if(A.version>0&&H.__version!==A.version){j(H,A,M);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function W(A,M){const H=i.get(A);if(A.version>0&&H.__version!==A.version){rt(H,A,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const nt={[ro]:n.REPEAT,[Vs]:n.CLAMP_TO_EDGE,[vh]:n.MIRRORED_REPEAT},gt={[Wn]:n.NEAREST,[yg]:n.NEAREST_MIPMAP_NEAREST,[Do]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[gc]:n.LINEAR_MIPMAP_NEAREST,[Gs]:n.LINEAR_MIPMAP_LINEAR},Tt={[Eg]:n.NEVER,[Rg]:n.ALWAYS,[wg]:n.LESS,[Jp]:n.LEQUAL,[bg]:n.EQUAL,[Cg]:n.GEQUAL,[Tg]:n.GREATER,[Ag]:n.NOTEQUAL};function Xt(A,M){if(M.type===Ni&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===gi||M.magFilter===gc||M.magFilter===Do||M.magFilter===Gs||M.minFilter===gi||M.minFilter===gc||M.minFilter===Do||M.minFilter===Gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,nt[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,nt[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,nt[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,gt[M.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wn||M.minFilter!==Do&&M.minFilter!==Gs||M.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function _e(A,M){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));const Q=M.source;let tt=f.get(Q);tt===void 0&&(tt={},f.set(Q,tt));const Z=$(M);if(Z!==A.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[Z].usedTimes++;const Dt=tt[A.__cacheKey];Dt!==void 0&&(tt[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(M)),A.__cacheKey=Z,A.__webglTexture=tt[Z].texture}return H}function j(A,M,H){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);const tt=_e(A,M),Z=M.source;e.bindTexture(Q,A.__webglTexture,n.TEXTURE0+H);const Dt=i.get(Z);if(Z.version!==Dt.__version||tt===!0){e.activeTexture(n.TEXTURE0+H);const ut=he.getPrimaries(he.workingColorSpace),St=M.colorSpace===ss?null:he.getPrimaries(M.colorSpace),le=M.colorSpace===ss||ut===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let it=_(M.image,!1,s.maxTextureSize);it=Ie(M,it);const Mt=r.convert(M.format,M.colorSpace),kt=r.convert(M.type);let Ht=y(M.internalFormat,Mt,kt,M.colorSpace,M.isVideoTexture);Xt(Q,M);let Et;const re=M.mipmaps,Zt=M.isVideoTexture!==!0,Ce=Dt.__version===void 0||tt===!0,U=Z.dataReady,ct=P(M,it);if(M.isDepthTexture)Ht=v(M.format===ia,M.type),Ce&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Ht,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Ht,it.width,it.height,0,Mt,kt,null));else if(M.isDataTexture)if(re.length>0){Zt&&Ce&&e.texStorage2D(n.TEXTURE_2D,ct,Ht,re[0].width,re[0].height);for(let X=0,J=re.length;X<J;X++)Et=re[X],Zt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Et.width,Et.height,Mt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,X,Ht,Et.width,Et.height,0,Mt,kt,Et.data);M.generateMipmaps=!1}else Zt?(Ce&&e.texStorage2D(n.TEXTURE_2D,ct,Ht,it.width,it.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,Mt,kt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,it.width,it.height,0,Mt,kt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Zt&&Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Ht,re[0].width,re[0].height,it.depth);for(let X=0,J=re.length;X<J;X++)if(Et=re[X],M.format!==ii)if(Mt!==null)if(Zt){if(U)if(M.layerUpdates.size>0){const _t=Of(Et.width,Et.height,M.format,M.type);for(const dt of M.layerUpdates){const qt=Et.data.subarray(dt*_t/Et.data.BYTES_PER_ELEMENT,(dt+1)*_t/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,dt,Et.width,Et.height,1,Mt,qt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,it.depth,Mt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ht,Et.width,Et.height,it.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Et.width,Et.height,it.depth,Mt,kt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Ht,Et.width,Et.height,it.depth,0,Mt,kt,Et.data)}else{Zt&&Ce&&e.texStorage2D(n.TEXTURE_2D,ct,Ht,re[0].width,re[0].height);for(let X=0,J=re.length;X<J;X++)Et=re[X],M.format!==ii?Mt!==null?Zt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Et.width,Et.height,Mt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,X,Ht,Et.width,Et.height,0,Mt,kt,Et.data)}else if(M.isDataArrayTexture)if(Zt){if(Ce&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Ht,it.width,it.height,it.depth),U)if(M.layerUpdates.size>0){const X=Of(it.width,it.height,M.format,M.type);for(const J of M.layerUpdates){const _t=it.data.subarray(J*X/it.data.BYTES_PER_ELEMENT,(J+1)*X/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,it.width,it.height,1,Mt,kt,_t)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,kt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,it.width,it.height,it.depth,0,Mt,kt,it.data);else if(M.isData3DTexture)Zt?(Ce&&e.texStorage3D(n.TEXTURE_3D,ct,Ht,it.width,it.height,it.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,kt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,it.width,it.height,it.depth,0,Mt,kt,it.data);else if(M.isFramebufferTexture){if(Ce)if(Zt)e.texStorage2D(n.TEXTURE_2D,ct,Ht,it.width,it.height);else{let X=it.width,J=it.height;for(let _t=0;_t<ct;_t++)e.texImage2D(n.TEXTURE_2D,_t,Ht,X,J,0,Mt,kt,null),X>>=1,J>>=1}}else if(re.length>0){if(Zt&&Ce){const X=Nt(re[0]);e.texStorage2D(n.TEXTURE_2D,ct,Ht,X.width,X.height)}for(let X=0,J=re.length;X<J;X++)Et=re[X],Zt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Mt,kt,Et):e.texImage2D(n.TEXTURE_2D,X,Ht,Mt,kt,Et);M.generateMipmaps=!1}else if(Zt){if(Ce){const X=Nt(it);e.texStorage2D(n.TEXTURE_2D,ct,Ht,X.width,X.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,kt,it)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Mt,kt,it);m(M)&&d(Q),Dt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function rt(A,M,H){if(M.image.length!==6)return;const Q=_e(A,M),tt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);const Z=i.get(tt);if(tt.version!==Z.__version||Q===!0){e.activeTexture(n.TEXTURE0+H);const Dt=he.getPrimaries(he.workingColorSpace),ut=M.colorSpace===ss?null:he.getPrimaries(M.colorSpace),St=M.colorSpace===ss||Dt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const le=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,Mt=[];for(let J=0;J<6;J++)!le&&!it?Mt[J]=_(M.image[J],!0,s.maxCubemapSize):Mt[J]=it?M.image[J].image:M.image[J],Mt[J]=Ie(M,Mt[J]);const kt=Mt[0],Ht=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),re=y(M.internalFormat,Ht,Et,M.colorSpace),Zt=M.isVideoTexture!==!0,Ce=Z.__version===void 0||Q===!0,U=tt.dataReady;let ct=P(M,kt);Xt(n.TEXTURE_CUBE_MAP,M);let X;if(le){Zt&&Ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,re,kt.width,kt.height);for(let J=0;J<6;J++){X=Mt[J].mipmaps;for(let _t=0;_t<X.length;_t++){const dt=X[_t];M.format!==ii?Ht!==null?Zt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,dt.width,dt.height,Ht,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,re,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,dt.width,dt.height,Ht,Et,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,re,dt.width,dt.height,0,Ht,Et,dt.data)}}}else{if(X=M.mipmaps,Zt&&Ce){X.length>0&&ct++;const J=Nt(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,re,J.width,J.height)}for(let J=0;J<6;J++)if(it){Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt[J].width,Mt[J].height,Ht,Et,Mt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,re,Mt[J].width,Mt[J].height,0,Ht,Et,Mt[J].data);for(let _t=0;_t<X.length;_t++){const qt=X[_t].image[J].image;Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,qt.width,qt.height,Ht,Et,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,re,qt.width,qt.height,0,Ht,Et,qt.data)}}else{Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ht,Et,Mt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,re,Ht,Et,Mt[J]);for(let _t=0;_t<X.length;_t++){const dt=X[_t];Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Ht,Et,dt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,re,Ht,Et,dt.image[J])}}}m(M)&&d(n.TEXTURE_CUBE_MAP),Z.__version=tt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Pt(A,M,H,Q,tt,Z){const Dt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),St=y(H.internalFormat,Dt,ut,H.colorSpace),le=i.get(M),it=i.get(H);if(it.__renderTarget=M,!le.__hasExternalTextures){const Mt=Math.max(1,M.width>>Z),kt=Math.max(1,M.height>>Z);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,St,Mt,kt,M.depth,0,Dt,ut,null):e.texImage2D(tt,Z,St,Mt,kt,0,Dt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),se(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,tt,it.__webglTexture,0,ie(M)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,tt,it.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(A,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){const Q=M.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,Z=v(M.stencilBuffer,tt),Dt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=ie(M);se(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Z,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,A)}else{const Q=M.textures;for(let tt=0;tt<Q.length;tt++){const Z=Q[tt],Dt=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),St=y(Z.internalFormat,Dt,ut,Z.colorSpace),le=ie(M);H&&se(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,St,M.width,M.height):se(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,St,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,St,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const tt=Q.__webglTexture,Z=ie(M);if(M.depthTexture.format===Vr)se(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(M.depthTexture.format===ia)se(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function $t(A){const M=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const tt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),M.__depthDisposeCallback=tt}M.__boundDepthTexture=Q}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");zt(M.__webglFramebuffer,A)}else if(H){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),ht(M.__webglDepthbuffer[Q],A,!1);else{const tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ht(M.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(A,M,H){const Q=i.get(A);M!==void 0&&Pt(Q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&$t(A)}function ke(A){const M=A.texture,H=i.get(A),Q=i.get(M);A.addEventListener("dispose",C);const tt=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let St=0;St<M.mipmaps.length;St++)H.__webglFramebuffer[ut][St]=n.createFramebuffer()}else H.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)H.__webglFramebuffer[ut]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ut=0,St=tt.length;ut<St;ut++){const le=i.get(tt[ut]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&se(A)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const St=tt[ut];H.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);const le=r.convert(St.format,St.colorSpace),it=r.convert(St.type),Mt=y(St.internalFormat,le,it,St.colorSpace,A.isXRRenderTarget===!0),kt=ie(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let St=0;St<M.mipmaps.length;St++)Pt(H.__webglFramebuffer[ut][St],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,St);else Pt(H.__webglFramebuffer[ut],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(M)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ut=0,St=tt.length;ut<St;ut++){const le=tt[ut],it=i.get(le);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Xt(n.TEXTURE_2D,le),Pt(H.__webglFramebuffer,A,le,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),m(le)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,Q.__webglTexture),Xt(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let St=0;St<M.mipmaps.length;St++)Pt(H.__webglFramebuffer[St],A,M,n.COLOR_ATTACHMENT0,ut,St);else Pt(H.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,ut,0);m(M)&&d(ut),e.unbindTexture()}A.depthBuffer&&$t(A)}function oe(A){const M=A.textures;for(let H=0,Q=M.length;H<Q;H++){const tt=M[H];if(m(tt)){const Z=x(A),Dt=i.get(tt).__webglTexture;e.bindTexture(Z,Dt),d(Z),e.unbindTexture()}}}const Ge=[],B=[];function kn(A){if(A.samples>0){if(se(A)===!1){const M=A.textures,H=A.width,Q=A.height;let tt=n.COLOR_BUFFER_BIT;const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(A),ut=M.length>1;if(ut)for(let St=0;St<M.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let St=0;St<M.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);const le=i.get(M[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,H,Q,0,0,H,Q,tt,n.NEAREST),l===!0&&(Ge.length=0,B.length=0,Ge.push(n.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ge.push(Z),B.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<M.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);const le=i.get(M[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,le,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ie(A){return Math.min(s.maxSamples,A.samples)}function se(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ft(A){const M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ie(A,M){const H=A.colorSpace,Q=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==ua&&H!==ss&&(he.getTransfer(H)===Se?(Q!==ii||tt!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=W,this.rebindTextures=ee,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=kn,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=se}function YS(n,t){function e(i,s=ss){let r;const a=he.getTransfer(s);if(i===Hi)return n.UNSIGNED_BYTE;if(i===Cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vp)return n.BYTE;if(i===Gp)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===Au)return n.INT;if(i===tr)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===vo)return n.HALF_FLOAT;if(i===Xp)return n.ALPHA;if(i===$p)return n.RGB;if(i===ii)return n.RGBA;if(i===qp)return n.LUMINANCE;if(i===Yp)return n.LUMINANCE_ALPHA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===ia)return n.DEPTH_STENCIL;if(i===jp)return n.RED;if(i===Pu)return n.RED_INTEGER;if(i===Zp)return n.RG;if(i===Du)return n.RG_INTEGER;if(i===Iu)return n.RGBA_INTEGER;if(i===hl||i===ul||i===dl||i===fl)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yh||i===xh||i===Sh||i===Mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===wh||i===bh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eh||i===wh)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Th||i===Ah||i===Ch||i===Rh||i===Ph||i===Dh||i===Ih||i===Lh||i===Uh||i===Nh||i===Fh||i===Bh||i===kh||i===Oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Th)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ch)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ph)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ih)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oh)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===zh||i===Hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kp||i===Vh||i===Gh||i===Wh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class jS extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZS={type:"move"};class Gc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const KS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`;class JS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new mn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Vi({vertexShader:KS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends rr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const _=new JS,m=e.getContextAttributes();let d=null,x=null;const y=[],v=[],P=new vt;let T=null;const C=new Tn;C.viewport=new Ee;const D=new Tn;D.viewport=new Ee;const E=[C,D],S=new jS;let I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=y[j];return rt===void 0&&(rt=new Gc,y[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=y[j];return rt===void 0&&(rt=new Gc,y[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=y[j];return rt===void 0&&(rt=new Gc,y[j]=rt),rt.getHandSpace()};function O(j){const rt=v.indexOf(j.inputSource);if(rt===-1)return;const Pt=y[rt];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,c||a),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<y.length;j++){const rt=v[j];rt!==null&&(v[j]=null,y[j].disconnect(rt))}I=null,z=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,x=null,_e.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const rt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new er(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let rt=null,Pt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=m.stencil?ia:Vr,Pt=m.stencil?na:tr);const zt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new er(f.textureWidth,f.textureHeight,{format:ii,type:Hi,depthTexture:new um(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(j){for(let rt=0;rt<j.removed.length;rt++){const Pt=j.removed[rt],ht=v.indexOf(Pt);ht>=0&&(v[ht]=null,y[ht].disconnect(Pt))}for(let rt=0;rt<j.added.length;rt++){const Pt=j.added[rt];let ht=v.indexOf(Pt);if(ht===-1){for(let $t=0;$t<y.length;$t++)if($t>=v.length){v.push(Pt),ht=$t;break}else if(v[$t]===null){v[$t]=Pt,ht=$t;break}if(ht===-1)break}const zt=y[ht];zt&&zt.connect(Pt)}}const q=new R,K=new R;function W(j,rt,Pt){q.setFromMatrixPosition(rt.matrixWorld),K.setFromMatrixPosition(Pt.matrixWorld);const ht=q.distanceTo(K),zt=rt.projectionMatrix.elements,$t=Pt.projectionMatrix.elements,ee=zt[14]/(zt[10]-1),ke=zt[14]/(zt[10]+1),oe=(zt[9]+1)/zt[5],Ge=(zt[9]-1)/zt[5],B=(zt[8]-1)/zt[0],kn=($t[8]+1)/$t[0],ie=ee*B,se=ee*kn,Ft=ht/(-B+kn),Ie=Ft*-B;if(rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ie),j.translateZ(Ft),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),zt[10]===-1)j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Nt=ee+Ft,A=ke+Ft,M=ie-Ie,H=se+(ht-Ie),Q=oe*ke/A*Nt,tt=Ge*ke/A*Nt;j.projectionMatrix.makePerspective(M,H,Q,tt,Nt,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function nt(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let rt=j.near,Pt=j.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(Pt=_.depthFar)),S.near=D.near=C.near=rt,S.far=D.far=C.far=Pt,(I!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,z=S.far),C.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,S.layers.mask=C.layers.mask|D.layers.mask;const ht=j.parent,zt=S.cameras;nt(S,ht);for(let $t=0;$t<zt.length;$t++)nt(zt[$t],ht);zt.length===2?W(S,C,D):S.projectionMatrix.copy(C.projectionMatrix),gt(j,S,ht)};function gt(j,rt,Pt){Pt===null?j.matrix.copy(rt.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(rt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(rt.projectionMatrix),j.projectionMatrixInverse.copy(rt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=oo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Tt=null;function Xt(j,rt){if(h=rt.getViewerPose(c||a),g=rt,h!==null){const Pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ht=!1;Pt.length!==S.cameras.length&&(S.cameras.length=0,ht=!0);for(let $t=0;$t<Pt.length;$t++){const ee=Pt[$t];let ke=null;if(p!==null)ke=p.getViewport(ee);else{const Ge=u.getViewSubImage(f,ee);ke=Ge.viewport,$t===0&&(t.setRenderTargetTextures(x,Ge.colorTexture,f.ignoreDepthValues?void 0:Ge.depthStencilTexture),t.setRenderTarget(x))}let oe=E[$t];oe===void 0&&(oe=new Tn,oe.layers.enable($t),oe.viewport=new Ee,E[$t]=oe),oe.matrix.fromArray(ee.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ee.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ke.x,ke.y,ke.width,ke.height),$t===0&&(S.matrix.copy(oe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ht===!0&&S.cameras.push(oe)}const zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const $t=u.getDepthInformation(Pt[0]);$t&&$t.isValid&&$t.texture&&_.init(t,$t,s.renderState)}}for(let Pt=0;Pt<y.length;Pt++){const ht=v[Pt],zt=y[Pt];ht!==null&&zt!==void 0&&zt.update(ht,rt,c||a)}Tt&&Tt(j,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}const _e=new cm;_e.setAnimationLoop(Xt),this.setAnimationLoop=function(j){Tt=j},this.dispose=function(){}}}const ws=new ri,eM=new we;function nM(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,am(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,x,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const x=t.get(d),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,ws.copy(v),ws.x*=-1,ws.y*=-1,ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(ws)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,x,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Sn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iM(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const P=y.program;i.updateUBOMapping(x,P);const T=t.render.frame;r[x.id]!==T&&(f(x),r[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const v=n.createBuffer(),P=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=s[x.id],v=x.uniforms,P=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){const D=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,S=D.length;E<S;E++){const I=D[E];if(p(I,T,E,P)===!0){const z=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let $=0;for(let Y=0;Y<O.length;Y++){const q=O[Y],K=_(q);typeof q=="number"||typeof q=="boolean"?(I.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+$,I.__data)):q.isMatrix3?(I.__data[0]=q.elements[0],I.__data[1]=q.elements[1],I.__data[2]=q.elements[2],I.__data[3]=0,I.__data[4]=q.elements[3],I.__data[5]=q.elements[4],I.__data[6]=q.elements[5],I.__data[7]=0,I.__data[8]=q.elements[6],I.__data[9]=q.elements[7],I.__data[10]=q.elements[8],I.__data[11]=0):(q.toArray(I.__data,$),$+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,y,v,P){const T=x.value,C=y+"_"+v;if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:P[C]=T.clone(),!0;{const D=P[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return P[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(x){const y=x.uniforms;let v=0;const P=16;for(let C=0,D=y.length;C<D;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,I=E.length;S<I;S++){const z=E[S],O=Array.isArray(z.value)?z.value:[z.value];for(let $=0,Y=O.length;$<Y;$++){const q=O[$],K=_(q),W=v%P,nt=W%K.boundary,gt=W+nt;v+=nt,gt!==0&&P-gt<K.storage&&(v+=P-gt),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=K.storage}}}const T=v%P;return T>0&&(v+=P-T),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class sM{constructor(t={}){const{canvas:e=$g(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=hs,this.toneMappingExposure=1;const v=this;let P=!1,T=0,C=0,D=null,E=-1,S=null;const I=new Ee,z=new Ee;let O=null;const $=new pt(0);let Y=0,q=e.width,K=e.height,W=1,nt=null,gt=null;const Tt=new Ee(0,0,q,K),Xt=new Ee(0,0,q,K);let _e=!1;const j=new Nu;let rt=!1,Pt=!1;const ht=new we,zt=new we,$t=new R,ee=new Ee,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Ge(){return D===null?W:1}let B=i;function kn(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tu}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){const N="webgl2";if(B=kn(N,w),B===null)throw kn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ie,se,Ft,Ie,Nt,A,M,H,Q,tt,Z,Dt,ut,St,le,it,Mt,kt,Ht,Et,re,Zt,Ce,U;function ct(){ie=new cx(B),ie.init(),Zt=new YS(B,ie),se=new ix(B,ie,t,Zt),Ft=new XS(B,ie),se.reverseDepthBuffer&&f&&Ft.buffers.depth.setReversed(!0),Ie=new dx(B),Nt=new PS,A=new qS(B,ie,Ft,Nt,se,Zt,Ie),M=new rx(v),H=new lx(v),Q=new y_(B),Ce=new ex(B,Q),tt=new hx(B,Q,Ie,Ce),Z=new px(B,tt,Q,Ie),Ht=new fx(B,se,A),it=new sx(Nt),Dt=new RS(v,M,H,ie,se,Ce,it),ut=new nM(v,Nt),St=new IS,le=new kS(ie),kt=new tx(v,M,H,Ft,Z,p,l),Mt=new GS(v,Z,se),U=new iM(B,Ie,se,Ft),Et=new nx(B,ie,Ie),re=new ux(B,ie,Ie),Ie.programs=Dt.programs,v.capabilities=se,v.extensions=ie,v.properties=Nt,v.renderLists=St,v.shadowMap=Mt,v.state=Ft,v.info=Ie}ct();const X=new tM(v,B);this.xr=X,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=ie.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ie.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,K,!1))},this.getSize=function(w){return w.set(q,K)},this.setSize=function(w,N,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,K=N,e.width=Math.floor(w*W),e.height=Math.floor(N*W),V===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(q*W,K*W).floor()},this.setDrawingBufferSize=function(w,N,V){q=w,K=N,W=V,e.width=Math.floor(w*V),e.height=Math.floor(N*V),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(Tt)},this.setViewport=function(w,N,V,G){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,N,V,G),Ft.viewport(I.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Xt)},this.setScissor=function(w,N,V,G){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,N,V,G),Ft.scissor(z.copy(Xt).multiplyScalar(W).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(w){Ft.setScissorTest(_e=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(w=!0,N=!0,V=!0){let G=0;if(w){let F=!1;if(D!==null){const st=D.texture.format;F=st===Iu||st===Du||st===Pu}if(F){const st=D.texture.type,ft=st===Hi||st===tr||st===ao||st===na||st===Cu||st===Ru,At=kt.getClearColor(),Ct=kt.getClearAlpha(),Vt=At.r,Yt=At.g,Rt=At.b;ft?(g[0]=Vt,g[1]=Yt,g[2]=Rt,g[3]=Ct,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Vt,_[1]=Yt,_[2]=Rt,_[3]=Ct,B.clearBufferiv(B.COLOR,0,_))}else G|=B.COLOR_BUFFER_BIT}N&&(G|=B.DEPTH_BUFFER_BIT),V&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),St.dispose(),le.dispose(),Nt.dispose(),M.dispose(),H.dispose(),Z.dispose(),Ce.dispose(),U.dispose(),Dt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ld),X.removeEventListener("sessionend",Ud),vs.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=Ie.autoReset,N=Mt.enabled,V=Mt.autoUpdate,G=Mt.needsUpdate,F=Mt.type;ct(),Ie.autoReset=w,Mt.enabled=N,Mt.autoUpdate=V,Mt.needsUpdate=G,Mt.type=F}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){const N=w.target;N.removeEventListener("dispose",qt),He(N)}function He(w){un(w),Nt.remove(w)}function un(w){const N=Nt.get(w).programs;N!==void 0&&(N.forEach(function(V){Dt.releaseProgram(V)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,V,G,F,st){N===null&&(N=ke);const ft=F.isMesh&&F.matrixWorld.determinant()<0,At=V0(w,N,V,G,F);Ft.setMaterial(G,ft);let Ct=V.index,Vt=1;if(G.wireframe===!0){if(Ct=tt.getWireframeAttribute(V),Ct===void 0)return;Vt=2}const Yt=V.drawRange,Rt=V.attributes.position;let ue=Yt.start*Vt,Re=(Yt.start+Yt.count)*Vt;st!==null&&(ue=Math.max(ue,st.start*Vt),Re=Math.min(Re,(st.start+st.count)*Vt)),Ct!==null?(ue=Math.max(ue,0),Re=Math.min(Re,Ct.count)):Rt!=null&&(ue=Math.max(ue,0),Re=Math.min(Re,Rt.count));const Le=Re-ue;if(Le<0||Le===1/0)return;Ce.setup(F,G,At,V,Ct);let wn,pe=Et;if(Ct!==null&&(wn=Q.get(Ct),pe=re,pe.setIndex(wn)),F.isMesh)G.wireframe===!0?(Ft.setLineWidth(G.wireframeLinewidth*Ge()),pe.setMode(B.LINES)):pe.setMode(B.TRIANGLES);else if(F.isLine){let It=G.linewidth;It===void 0&&(It=1),Ft.setLineWidth(It*Ge()),F.isLineSegments?pe.setMode(B.LINES):F.isLineLoop?pe.setMode(B.LINE_LOOP):pe.setMode(B.LINE_STRIP)}else F.isPoints?pe.setMode(B.POINTS):F.isSprite&&pe.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)pe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))pe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const It=F._multiDrawStarts,Mi=F._multiDrawCounts,me=F._multiDrawCount,qn=Ct?Q.get(Ct).bytesPerElement:1,cr=Nt.get(G).currentProgram.getUniforms();for(let Rn=0;Rn<me;Rn++)cr.setValue(B,"_gl_DrawID",Rn),pe.render(It[Rn]/qn,Mi[Rn])}else if(F.isInstancedMesh)pe.renderInstances(ue,Le,F.count);else if(V.isInstancedBufferGeometry){const It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Mi=Math.min(V.instanceCount,It);pe.renderInstances(ue,Le,Mi)}else pe.render(ue,Le)};function ve(w,N,V){w.transparent===!0&&w.side===mi&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,Po(w,N,V),w.side=fs,w.needsUpdate=!0,Po(w,N,V),w.side=mi):Po(w,N,V)}this.compile=function(w,N,V=null){V===null&&(V=w),d=le.get(V),d.init(N),y.push(d),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();const G=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const st=F.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){const At=st[ft];ve(At,V,F),G.add(At)}else ve(st,V,F),G.add(st)}),y.pop(),d=null,G},this.compileAsync=function(w,N,V=null){const G=this.compile(w,N,V);return new Promise(F=>{function st(){if(G.forEach(function(ft){Nt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){F(w);return}setTimeout(st,10)}ie.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let $n=null;function Si(w){$n&&$n(w)}function Ld(){vs.stop()}function Ud(){vs.start()}const vs=new cm;vs.setAnimationLoop(Si),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(w){$n=w,X.setAnimationLoop(w),w===null?vs.stop():vs.start()},X.addEventListener("sessionstart",Ld),X.addEventListener("sessionend",Ud),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,N,D),d=le.get(w,y.length),d.init(N),y.push(d),zt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),j.setFromProjectionMatrix(zt),Pt=this.localClippingEnabled,rt=it.init(this.clippingPlanes,Pt),m=St.get(w,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&mc(st,N,-1/0,v.sortObjects)}mc(w,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,gt),oe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,oe&&kt.addToRenderList(m,w),this.info.render.frame++,rt===!0&&it.beginShadows();const V=d.state.shadowsArray;Mt.render(V,w,N),rt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,F=m.transmissive;if(d.setupLights(),N.isArrayCamera){const st=N.cameras;if(F.length>0)for(let ft=0,At=st.length;ft<At;ft++){const Ct=st[ft];Fd(G,F,w,Ct)}oe&&kt.render(w);for(let ft=0,At=st.length;ft<At;ft++){const Ct=st[ft];Nd(m,w,Ct,Ct.viewport)}}else F.length>0&&Fd(G,F,w,N),oe&&kt.render(w),Nd(m,w,N);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(v,w,N),Ce.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(d=y[y.length-1],rt===!0&&it.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function mc(w,N,V,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){G&&ee.setFromMatrixPosition(w.matrixWorld).applyMatrix4(zt);const ft=Z.update(w),At=w.material;At.visible&&m.push(w,ft,At,V,ee.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){const ft=Z.update(w),At=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ee.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),ee.copy(ft.boundingSphere.center)),ee.applyMatrix4(w.matrixWorld).applyMatrix4(zt)),Array.isArray(At)){const Ct=ft.groups;for(let Vt=0,Yt=Ct.length;Vt<Yt;Vt++){const Rt=Ct[Vt],ue=At[Rt.materialIndex];ue&&ue.visible&&m.push(w,ft,ue,V,ee.z,Rt)}}else At.visible&&m.push(w,ft,At,V,ee.z,null)}}const st=w.children;for(let ft=0,At=st.length;ft<At;ft++)mc(st[ft],N,V,G)}function Nd(w,N,V,G){const F=w.opaque,st=w.transmissive,ft=w.transparent;d.setupLightsView(V),rt===!0&&it.setGlobalState(v.clippingPlanes,V),G&&Ft.viewport(I.copy(G)),F.length>0&&Ro(F,N,V),st.length>0&&Ro(st,N,V),ft.length>0&&Ro(ft,N,V),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function Fd(w,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new er(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?vo:Hi,minFilter:Gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const st=d.state.transmissionRenderTarget[G.id],ft=G.viewport||I;st.setSize(ft.z,ft.w);const At=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor($),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),oe&&kt.render(V);const Ct=v.toneMapping;v.toneMapping=hs;const Vt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),rt===!0&&it.setGlobalState(v.clippingPlanes,G),Ro(w,V,G),A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Rt=0,ue=N.length;Rt<ue;Rt++){const Re=N[Rt],Le=Re.object,wn=Re.geometry,pe=Re.material,It=Re.group;if(pe.side===mi&&Le.layers.test(G.layers)){const Mi=pe.side;pe.side=Sn,pe.needsUpdate=!0,Bd(Le,V,G,wn,pe,It),pe.side=Mi,pe.needsUpdate=!0,Yt=!0}}Yt===!0&&(A.updateMultisampleRenderTarget(st),A.updateRenderTargetMipmap(st))}v.setRenderTarget(At),v.setClearColor($,Y),Vt!==void 0&&(G.viewport=Vt),v.toneMapping=Ct}function Ro(w,N,V){const G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=w.length;F<st;F++){const ft=w[F],At=ft.object,Ct=ft.geometry,Vt=G===null?ft.material:G,Yt=ft.group;At.layers.test(V.layers)&&Bd(At,N,V,Ct,Vt,Yt)}}function Bd(w,N,V,G,F,st){w.onBeforeRender(v,N,V,G,F,st),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(v,N,V,G,w,st),F.transparent===!0&&F.side===mi&&F.forceSinglePass===!1?(F.side=Sn,F.needsUpdate=!0,v.renderBufferDirect(V,N,G,F,w,st),F.side=fs,F.needsUpdate=!0,v.renderBufferDirect(V,N,G,F,w,st),F.side=mi):v.renderBufferDirect(V,N,G,F,w,st),w.onAfterRender(v,N,V,G,F,st)}function Po(w,N,V){N.isScene!==!0&&(N=ke);const G=Nt.get(w),F=d.state.lights,st=d.state.shadowsArray,ft=F.state.version,At=Dt.getParameters(w,F.state,st,N,V),Ct=Dt.getProgramCacheKey(At);let Vt=G.programs;G.environment=w.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(w.isMeshStandardMaterial?H:M).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",qt),Vt=new Map,G.programs=Vt);let Yt=Vt.get(Ct);if(Yt!==void 0){if(G.currentProgram===Yt&&G.lightsStateVersion===ft)return Od(w,At),Yt}else At.uniforms=Dt.getUniforms(w),w.onBeforeCompile(At,v),Yt=Dt.acquireProgram(At,Ct),Vt.set(Ct,Yt),G.uniforms=At.uniforms;const Rt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=it.uniform),Od(w,At),G.needsLights=W0(w),G.lightsStateVersion=ft,G.needsLights&&(Rt.ambientLightColor.value=F.state.ambient,Rt.lightProbe.value=F.state.probe,Rt.directionalLights.value=F.state.directional,Rt.directionalLightShadows.value=F.state.directionalShadow,Rt.spotLights.value=F.state.spot,Rt.spotLightShadows.value=F.state.spotShadow,Rt.rectAreaLights.value=F.state.rectArea,Rt.ltc_1.value=F.state.rectAreaLTC1,Rt.ltc_2.value=F.state.rectAreaLTC2,Rt.pointLights.value=F.state.point,Rt.pointLightShadows.value=F.state.pointShadow,Rt.hemisphereLights.value=F.state.hemi,Rt.directionalShadowMap.value=F.state.directionalShadowMap,Rt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Rt.spotShadowMap.value=F.state.spotShadowMap,Rt.spotLightMatrix.value=F.state.spotLightMatrix,Rt.spotLightMap.value=F.state.spotLightMap,Rt.pointShadowMap.value=F.state.pointShadowMap,Rt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Yt,G.uniformsList=null,Yt}function kd(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=ml.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Od(w,N){const V=Nt.get(w);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function V0(w,N,V,G,F){N.isScene!==!0&&(N=ke),A.resetTextureUnits();const st=N.fog,ft=G.isMeshStandardMaterial?N.environment:null,At=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ua,Ct=(G.isMeshStandardMaterial?H:M).get(G.envMap||ft),Vt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Yt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!V.morphAttributes.position,ue=!!V.morphAttributes.normal,Re=!!V.morphAttributes.color;let Le=hs;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=v.toneMapping);const wn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=wn!==void 0?wn.length:0,It=Nt.get(G),Mi=d.state.lights;if(rt===!0&&(Pt===!0||w!==S)){const On=w===S&&G.id===E;it.setState(G,w,On)}let me=!1;G.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Mi.state.version||It.outputColorSpace!==At||F.isBatchedMesh&&It.batching===!1||!F.isBatchedMesh&&It.batching===!0||F.isBatchedMesh&&It.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&It.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&It.instancing===!1||!F.isInstancedMesh&&It.instancing===!0||F.isSkinnedMesh&&It.skinning===!1||!F.isSkinnedMesh&&It.skinning===!0||F.isInstancedMesh&&It.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&It.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&It.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&It.instancingMorph===!1&&F.morphTexture!==null||It.envMap!==Ct||G.fog===!0&&It.fog!==st||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==it.numPlanes||It.numIntersection!==it.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Yt||It.morphTargets!==Rt||It.morphNormals!==ue||It.morphColors!==Re||It.toneMapping!==Le||It.morphTargetsCount!==pe)&&(me=!0):(me=!0,It.__version=G.version);let qn=It.currentProgram;me===!0&&(qn=Po(G,N,F));let cr=!1,Rn=!1,fa=!1;const Ue=qn.getUniforms(),ai=It.uniforms;if(Ft.useProgram(qn.program)&&(cr=!0,Rn=!0,fa=!0),G.id!==E&&(E=G.id,Rn=!0),cr||S!==w){Ft.buffers.depth.getReversed()?(ht.copy(w.projectionMatrix),Yg(ht),jg(ht),Ue.setValue(B,"projectionMatrix",ht)):Ue.setValue(B,"projectionMatrix",w.projectionMatrix),Ue.setValue(B,"viewMatrix",w.matrixWorldInverse);const Xi=Ue.map.cameraPosition;Xi!==void 0&&Xi.setValue(B,$t.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&Ue.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ue.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Rn=!0,fa=!0)}if(F.isSkinnedMesh){Ue.setOptional(B,F,"bindMatrix"),Ue.setOptional(B,F,"bindMatrixInverse");const On=F.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ue.setValue(B,"boneTexture",On.boneTexture,A))}F.isBatchedMesh&&(Ue.setOptional(B,F,"batchingTexture"),Ue.setValue(B,"batchingTexture",F._matricesTexture,A),Ue.setOptional(B,F,"batchingIdTexture"),Ue.setValue(B,"batchingIdTexture",F._indirectTexture,A),Ue.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Ue.setValue(B,"batchingColorTexture",F._colorsTexture,A));const pa=V.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0)&&Ht.update(F,V,qn),(Rn||It.receiveShadow!==F.receiveShadow)&&(It.receiveShadow=F.receiveShadow,Ue.setValue(B,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ai.envMap.value=Ct,ai.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(ai.envMapIntensity.value=N.environmentIntensity),Rn&&(Ue.setValue(B,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&G0(ai,fa),st&&G.fog===!0&&ut.refreshFogUniforms(ai,st),ut.refreshMaterialUniforms(ai,G,W,K,d.state.transmissionRenderTarget[w.id]),ml.upload(B,kd(It),ai,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ml.upload(B,kd(It),ai,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ue.setValue(B,"center",F.center),Ue.setValue(B,"modelViewMatrix",F.modelViewMatrix),Ue.setValue(B,"normalMatrix",F.normalMatrix),Ue.setValue(B,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const On=G.uniformsGroups;for(let Xi=0,$i=On.length;Xi<$i;Xi++){const zd=On[Xi];U.update(zd,qn),U.bind(zd,qn)}}return qn}function G0(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function W0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,N,V){Nt.get(w.texture).__webglTexture=N,Nt.get(w.depthTexture).__webglTexture=V;const G=Nt.get(w);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const V=Nt.get(w);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,V=0){D=w,T=N,C=V;let G=!0,F=null,st=!1,ft=!1;if(w){const Ct=Nt.get(w);if(Ct.__useDefaultFramebuffer!==void 0)Ft.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(Ct.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Ct.__hasExternalTextures)A.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Rt=w.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Nt.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(ft=!0);const Yt=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Yt[N])?F=Yt[N][V]:F=Yt[N],st=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?F=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(Yt)?F=Yt[V]:F=Yt,I.copy(w.viewport),z.copy(w.scissor),O=w.scissorTest}else I.copy(Tt).multiplyScalar(W).floor(),z.copy(Xt).multiplyScalar(W).floor(),O=_e;if(Ft.bindFramebuffer(B.FRAMEBUFFER,F)&&G&&Ft.drawBuffers(w,F),Ft.viewport(I),Ft.scissor(z),Ft.setScissorTest(O),st){const Ct=Nt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ct.__webglTexture,V)}else if(ft){const Ct=Nt.get(w.texture),Vt=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.__webglTexture,V||0,Vt)}E=-1},this.readRenderTargetPixels=function(w,N,V,G,F,st,ft){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(At=At[ft]),At){Ft.bindFramebuffer(B.FRAMEBUFFER,At);try{const Ct=w.texture,Vt=Ct.format,Yt=Ct.type;if(!se.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&V>=0&&V<=w.height-F&&B.readPixels(N,V,G,F,Zt.convert(Vt),Zt.convert(Yt),st)}finally{const Ct=D!==null?Nt.get(D).__webglFramebuffer:null;Ft.bindFramebuffer(B.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,N,V,G,F,st,ft){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(At=At[ft]),At){const Ct=w.texture,Vt=Ct.format,Yt=Ct.type;if(!se.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-G&&V>=0&&V<=w.height-F){Ft.bindFramebuffer(B.FRAMEBUFFER,At);const Rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.bufferData(B.PIXEL_PACK_BUFFER,st.byteLength,B.STREAM_READ),B.readPixels(N,V,G,F,Zt.convert(Vt),Zt.convert(Yt),0);const ue=D!==null?Nt.get(D).__webglFramebuffer:null;Ft.bindFramebuffer(B.FRAMEBUFFER,ue);const Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await qg(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,st),B.deleteBuffer(Rt),B.deleteSync(Re),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,V=0){w.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const G=Math.pow(2,-V),F=Math.floor(w.image.width*G),st=Math.floor(w.image.height*G),ft=N!==null?N.x:0,At=N!==null?N.y:0;A.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,ft,At,F,st),Ft.unbindTexture()},this.copyTextureToTexture=function(w,N,V=null,G=null,F=0){w.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,V=null);let st,ft,At,Ct,Vt,Yt,Rt,ue,Re;const Le=w.isCompressedTexture?w.mipmaps[F]:w.image;V!==null?(st=V.max.x-V.min.x,ft=V.max.y-V.min.y,At=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Vt=V.min.y,Yt=V.isBox3?V.min.z:0):(st=Le.width,ft=Le.height,At=Le.depth||1,Ct=0,Vt=0,Yt=0),G!==null?(Rt=G.x,ue=G.y,Re=G.z):(Rt=0,ue=0,Re=0);const wn=Zt.convert(N.format),pe=Zt.convert(N.type);let It;N.isData3DTexture?(A.setTexture3D(N,0),It=B.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),It=B.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),It=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,N.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,N.unpackAlignment);const Mi=B.getParameter(B.UNPACK_ROW_LENGTH),me=B.getParameter(B.UNPACK_IMAGE_HEIGHT),qn=B.getParameter(B.UNPACK_SKIP_PIXELS),cr=B.getParameter(B.UNPACK_SKIP_ROWS),Rn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Le.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Le.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ct),B.pixelStorei(B.UNPACK_SKIP_ROWS,Vt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Yt);const fa=w.isDataArrayTexture||w.isData3DTexture,Ue=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const ai=Nt.get(w),pa=Nt.get(N),On=Nt.get(ai.__renderTarget),Xi=Nt.get(pa.__renderTarget);Ft.bindFramebuffer(B.READ_FRAMEBUFFER,On.__webglFramebuffer),Ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xi.__webglFramebuffer);for(let $i=0;$i<At;$i++)fa&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,F,Yt+$i),w.isDepthTexture?(Ue&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.get(N).__webglTexture,F,Re+$i),B.blitFramebuffer(Ct,Vt,st,ft,Rt,ue,st,ft,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ue?B.copyTexSubImage3D(It,F,Rt,ue,Re+$i,Ct,Vt,st,ft):B.copyTexSubImage2D(It,F,Rt,ue,Re+$i,Ct,Vt,st,ft);Ft.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ue?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(It,F,Rt,ue,Re,st,ft,At,wn,pe,Le.data):N.isCompressedArrayTexture?B.compressedTexSubImage3D(It,F,Rt,ue,Re,st,ft,At,wn,Le.data):B.texSubImage3D(It,F,Rt,ue,Re,st,ft,At,wn,pe,Le):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Rt,ue,st,ft,wn,pe,Le.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Rt,ue,Le.width,Le.height,wn,Le.data):B.texSubImage2D(B.TEXTURE_2D,F,Rt,ue,st,ft,wn,pe,Le);B.pixelStorei(B.UNPACK_ROW_LENGTH,Mi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qn),B.pixelStorei(B.UNPACK_SKIP_ROWS,cr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Rn),F===0&&N.generateMipmaps&&B.generateMipmap(It),Ft.unbindTexture()},this.copyTextureToTexture3D=function(w,N,V=null,G=null,F=0){return w.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),Ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,V,G,F)},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Ft.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,Ft.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}class yo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new yo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rM extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class aM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new R;class Ll{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ll(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gm extends or{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wr;const ya=new R,br=new R,Tr=new R,Ar=new vt,xa=new vt,_m=new we,Qo=new R,Sa=new R,Jo=new R,zf=new vt,Wc=new vt,Hf=new vt;class oM extends ze{constructor(t=new gm){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new aM(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Ll(i,3,0,!1)),wr.setAttribute("uv",new Ll(i,2,3,!1))}this.geometry=wr,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),_m.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;tl(Qo.set(-.5,-.5,0),Tr,a,br,s,r),tl(Sa.set(.5,-.5,0),Tr,a,br,s,r),tl(Jo.set(.5,.5,0),Tr,a,br,s,r),zf.set(0,0),Wc.set(1,0),Hf.set(1,1);let o=t.ray.intersectTriangle(Qo,Sa,Jo,!1,ya);if(o===null&&(tl(Sa.set(-.5,.5,0),Tr,a,br,s,r),Wc.set(0,1),o=t.ray.intersectTriangle(Qo,Jo,Sa,!1,ya),o===null))return;const l=t.ray.origin.distanceTo(ya);l<t.near||l>t.far||e.push({distance:l,point:ya.clone(),uv:Gn.getInterpolation(ya,Qo,Sa,Jo,zf,Wc,Hf,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function tl(n,t,e,i,s,r){Ar.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(xa.x=r*Ar.x-s*Ar.y,xa.y=s*Ar.x+r*Ar.y):xa.copy(Ar),n.copy(t),n.x+=xa.x,n.y+=xa.y,n.applyMatrix4(_m)}class nc extends or{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ul=new R,Nl=new R,Vf=new we,Ma=new tc,el=new Jl,Xc=new R,Gf=new R;class Pi extends ze{constructor(t=new Ye,e=new nc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ul.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ul.distanceTo(Nl);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;Vf.copy(s).invert(),Ma.copy(t.ray).applyMatrix4(Vf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const d=h.getX(_),x=h.getX(_+1),y=nl(this,t,Ma,l,d,x);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),d=nl(this,t,Ma,l,_,m);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const d=nl(this,t,Ma,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=nl(this,t,Ma,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function nl(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(Ul.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),e.distanceSqToSegment(Ul,Nl,Xc,Gf)>i)return;Xc.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Xc);if(!(l<t.near||l>t.far))return{distance:l,point:Gf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Wf=new R,Xf=new R;class vm extends Pi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Wf.fromBufferAttribute(e,s),Xf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Wf.distanceTo(Xf);t.setAttribute("lineDistance",new be(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gs extends mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bu extends Ye{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=an(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,f=new vt,p=new R,g=new R,_=new R;let m=0,d=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,d=t[x+1].y-t[x].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let x=0;x<=e;x++){const y=i+x*h*s,v=Math.sin(y),P=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*P,a.push(u.x,u.y,u.z),f.x=x/e,f.y=T/(t.length-1),o.push(f.x,f.y);const C=l[3*T+0]*v,D=l[3*T+1],E=l[3*T+0]*P;c.push(C,D,E)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const v=y+x*t.length,P=v,T=v+t.length,C=v+t.length+1,D=v+1;r.push(P,T,D),r.push(C,D,T)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("uv",new be(o,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bu(t.points,t.segments,t.phiStart,t.phiLength)}}class sn extends Ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const _=[],m=i/2;let d=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(p,2));function x(){const v=new R,P=new R;let T=0;const C=(e-t)/i;for(let D=0;D<=r;D++){const E=[],S=D/r,I=S*(e-t)+t;for(let z=0;z<=s;z++){const O=z/s,$=O*l+o,Y=Math.sin($),q=Math.cos($);P.x=I*Y,P.y=-S*i+m,P.z=I*q,u.push(P.x,P.y,P.z),v.set(Y,C,q).normalize(),f.push(v.x,v.y,v.z),p.push(O,1-S),E.push(g++)}_.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){const S=_[E][D],I=_[E+1][D],z=_[E+1][D+1],O=_[E][D+1];(t>0||E!==0)&&(h.push(S,I,O),T+=3),(e>0||E!==r-1)&&(h.push(I,z,O),T+=3)}c.addGroup(d,T,0),d+=T}function y(v){const P=g,T=new vt,C=new R;let D=0;const E=v===!0?t:e,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;const I=g;for(let z=0;z<=s;z++){const $=z/s*l+o,Y=Math.cos($),q=Math.sin($);C.x=E*q,C.y=m*S,C.z=E*Y,u.push(C.x,C.y,C.z),f.push(0,S,0),T.x=Y*.5+.5,T.y=q*.5*S+.5,p.push(T.x,T.y),g++}for(let z=0;z<s;z++){const O=P+z,$=I+z;v===!0?h.push($,$+1,O):h.push($+1,$,O),D+=3}c.addGroup(d,D,v===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ku extends sn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ku(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ou extends Ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new R,v=new R,P=new R;for(let T=0;T<e.length;T+=3)p(e[T+0],y),p(e[T+1],v),p(e[T+2],P),l(y,v,P,x)}function l(x,y,v,P){const T=P+1,C=[];for(let D=0;D<=T;D++){C[D]=[];const E=x.clone().lerp(v,D/T),S=y.clone().lerp(v,D/T),I=T-D;for(let z=0;z<=I;z++)z===0&&D===T?C[D][z]=E:C[D][z]=E.clone().lerp(S,z/I)}for(let D=0;D<T;D++)for(let E=0;E<2*(T-D)-1;E++){const S=Math.floor(E/2);E%2===0?(f(C[D][S+1]),f(C[D+1][S]),f(C[D][S])):(f(C[D][S+1]),f(C[D+1][S+1]),f(C[D+1][S]))}}function c(x){const y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new R;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=m(x)/2/Math.PI+.5,P=d(x)/Math.PI+.5;a.push(v,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const y=a[x+0],v=a[x+2],P=a[x+4],T=Math.max(y,v,P),C=Math.min(y,v,P);T>.9&&C<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const x=new R,y=new R,v=new R,P=new R,T=new vt,C=new vt,D=new vt;for(let E=0,S=0;E<r.length;E+=9,S+=6){x.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),D.set(a[S+4],a[S+5]),P.copy(x).add(y).add(v).divideScalar(3);const I=m(P);_(T,S+0,x,I),_(C,S+2,y,I),_(D,S+4,v,I)}}function _(x,y,v,P){P<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.vertices,t.indices,t.radius,t.details)}}class Lr extends Ou{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lr(t.radius,t.detail)}}class xo extends Ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,f=new R,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){const x=[],y=d/i;let v=0;d===0&&a===0?v=.5/e:d===i&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const T=P/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+v,1-y),x.push(c++)}h.push(x)}for(let d=0;d<i;d++)for(let x=0;x<e;x++){const y=h[d][x+1],v=h[d][x],P=h[d+1][x],T=h[d+1][x+1];(d!==0||a>0)&&p.push(y,v,T),(d!==i-1||l<Math.PI)&&p.push(v,P,T)}this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fs extends Ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new R,u=new R,f=new R;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,x=(s+1)*p+g;a.push(_,m,x),a.push(m,d,x)}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class An extends or{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qp,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lM extends An{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const $f={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class cM{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const hM=new cM;class zu{constructor(t){this.manager=t!==void 0?t:hM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}zu.DEFAULT_MATERIAL_NAME="__DEFAULT";class uM extends zu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=$f.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=lo("img");function l(){h(),$f.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class dM extends zu{constructor(t){super(t)}load(t,e,i,s){const r=new mn,a=new uM(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Hu extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class fM extends Hu{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $c=new we,qf=new R,Yf=new R;class ym{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nu,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(qf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const jf=new we,Ea=new R,qc=new R;class pM extends ym{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ea.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ea),qc.copy(i.position),qc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(qc),i.updateMatrixWorld(),s.makeTranslation(-Ea.x,-Ea.y,-Ea.z),jf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jf)}}class mM extends Hu{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gM extends ym{constructor(){super(new hm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _M extends Hu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new gM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zf=new we;class xm{constructor(t,e,i=0,s=1/0){this.ray=new tc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Uu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zf),this}intersectObject(t,e=!0,i=[]){return qh(t,this,i,e),i.sort(Kf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,i,e);return i.sort(Kf),i}}function Kf(n,t){return n.distance-t.distance}function qh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)qh(r[a],t,e,!0)}}class Qf{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(an(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class vM extends vm{constructor(t=10,e=10,i=4473924,s=8947848){i=new pt(i),s=new pt(s);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,g=-o;f<=e;f++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const _=f===r?i:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Ye;h.setAttribute("position",new be(l,3)),h.setAttribute("color",new be(c,3));const u=new nc({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const il=new ar;class yM extends vm{constructor(t,e=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Ye;r.setIndex(new Mn(i,1)),r.setAttribute("position",new Mn(s,3)),super(r,new nc({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&il.setFromObject(this.object),il.isEmpty())return;const e=il.min,i=il.max,s=this.geometry.attributes.position,r=s.array;r[0]=i.x,r[1]=i.y,r[2]=i.z,r[3]=e.x,r[4]=i.y,r[5]=i.z,r[6]=e.x,r[7]=e.y,r[8]=i.z,r[9]=i.x,r[10]=e.y,r[11]=i.z,r[12]=i.x,r[13]=i.y,r[14]=e.z,r[15]=e.x,r[16]=i.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=i.x,r[22]=e.y,r[23]=e.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Sm extends rr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tu);const Jf={type:"change"},Vu={type:"start"},Mm={type:"end"},sl=new tc,tp=new is,xM=Math.cos(70*ei.DEG2RAD),Ze=new R,bn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yc=1e-6;class SM extends Sm{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:Dr.ROTATE,TWO:Dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Qe,this._lastTargetPosition=new R,this._quat=new Qe().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qf,this._sphericalDelta=new Qf,this._scale=1,this._panOffset=new R,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new R,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=EM.bind(this),this._onPointerDown=MM.bind(this),this._onPointerUp=wM.bind(this),this._onContextMenu=DM.bind(this),this._onMouseWheel=AM.bind(this),this._onKeyDown=CM.bind(this),this._onTouchStart=RM.bind(this),this._onTouchMove=PM.bind(this),this._onMouseDown=bM.bind(this),this._onMouseMove=TM.bind(this),this._interceptControlDown=IM.bind(this),this._interceptControlUp=LM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jf),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ze.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(sl.origin.copy(this.object.position),sl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sl.direction))<xM?this.object.lookAt(this.target):(tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),sl.intersectPlane(tp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yc||this._lastTargetPosition.distanceToSquared(this.target)>Yc?(this.dispatchEvent(Jf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-bn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function MM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function EM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function wM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mm),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case ls.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case ls.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Vu)}function TM(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function AM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(Vu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Mm))}function CM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function RM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Dr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case Dr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case Dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Vu)}function PM(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function DM(n){this.enabled!==!1&&n.preventDefault()}function IM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function LM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const bs=new xm,pn=new R,Ji=new R,Fe=new Qe,ep={X:new R(1,0,0),Y:new R(0,1,0),Z:new R(0,0,1)},jc={type:"change"},np={type:"mouseDown",mode:null},ip={type:"mouseUp",mode:null},sp={type:"objectChange"};class UM extends Sm{constructor(t,e=null){super(void 0,e);const i=new zM(this);this._root=i;const s=new HM;this._gizmo=s,i.add(s);const r=new VM;this._plane=r,i.add(r);const a=this;function o(y,v){let P=v;Object.defineProperty(a,y,{get:function(){return P!==void 0?P:v},set:function(T){P!==T&&(P=T,r[y]=T,s[y]=T,a.dispatchEvent({type:y+"-changed",value:T}),a.dispatchEvent(jc))}}),a[y]=v,r[y]=v,s[y]=v}o("camera",t),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0),o("minX",-1/0),o("maxX",1/0),o("minY",-1/0),o("maxY",1/0),o("minZ",-1/0),o("maxZ",1/0);const l=new R,c=new R,h=new Qe,u=new Qe,f=new R,p=new Qe,g=new R,_=new R,m=new R,d=0,x=new R;o("worldPosition",l),o("worldPositionStart",c),o("worldQuaternion",h),o("worldQuaternionStart",u),o("cameraPosition",f),o("cameraQuaternion",p),o("pointStart",g),o("pointEnd",_),o("rotationAxis",m),o("rotationAngle",d),o("eye",x),this._offset=new R,this._startNorm=new R,this._endNorm=new R,this._cameraScale=new R,this._parentPosition=new R,this._parentQuaternion=new Qe,this._parentQuaternionInv=new Qe,this._parentScale=new R,this._worldScaleStart=new R,this._worldQuaternionInv=new Qe,this._worldScale=new R,this._positionStart=new R,this._quaternionStart=new Qe,this._scaleStart=new R,this._getPointer=NM.bind(this),this._onPointerDown=BM.bind(this),this._onPointerHover=FM.bind(this),this._onPointerMove=kM.bind(this),this._onPointerUp=OM.bind(this),e!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&bs.setFromCamera(t,this.camera);const e=Zc(this._gizmo.picker[this.mode],bs);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&bs.setFromCamera(t,this.camera);const e=Zc(this._plane,bs,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,np.mode=this.mode,this.dispatchEvent(np)}}pointerMove(t){const e=this.axis,i=this.mode,s=this.object;let r=this.space;if(i==="scale"?r="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(r="world"),s===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&bs.setFromCamera(t,this.camera);const a=Zc(this._plane,bs,!0);if(a){if(this.pointEnd.copy(a.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),s.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(s.position.applyQuaternion(Fe.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.position.applyQuaternion(this._quaternionStart)),r==="world"&&(s.parent&&s.position.add(pn.setFromMatrixPosition(s.parent.matrixWorld)),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.parent&&s.position.sub(pn.setFromMatrixPosition(s.parent.matrixWorld)))),s.position.x=Math.max(this.minX,Math.min(this.maxX,s.position.x)),s.position.y=Math.max(this.minY,Math.min(this.maxY,s.position.y)),s.position.z=Math.max(this.minZ,Math.min(this.maxZ,s.position.z));else if(i==="scale"){if(e.search("XYZ")!==-1){let o=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(o*=-1),Ji.set(o,o,o)}else pn.copy(this.pointStart),Ji.copy(this.pointEnd),pn.applyQuaternion(this._worldQuaternionInv),Ji.applyQuaternion(this._worldQuaternionInv),Ji.divide(pn),e.search("X")===-1&&(Ji.x=1),e.search("Y")===-1&&(Ji.y=1),e.search("Z")===-1&&(Ji.z=1);s.scale.copy(this._scaleStart).multiply(Ji),this.scaleSnap&&(e.search("X")!==-1&&(s.scale.x=Math.round(s.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(s.scale.y=Math.round(s.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(s.scale.z=Math.round(s.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const o=20/this.worldPosition.distanceTo(pn.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(pn.copy(this.rotationAxis).cross(this.eye))*o):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(ep[e]),pn.copy(ep[e]),r==="local"&&pn.applyQuaternion(this.worldQuaternion),pn.cross(this.eye),pn.length()===0?l=!0:this.rotationAngle=this._offset.dot(pn.normalize())*o),(e==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&e!=="E"&&e!=="XYZE"?(s.quaternion.copy(this._quaternionStart),s.quaternion.multiply(Fe.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),s.quaternion.copy(Fe.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),s.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(jc),this.dispatchEvent(sp)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(ip.mode=this.mode,this.dispatchEvent(ip)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(jc),this.dispatchEvent(sp),this.pointStart.copy(this.pointEnd))}getRaycaster(){return bs}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}}function NM(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{const t=this.domElement.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width*2-1,y:-(n.clientY-t.top)/t.height*2+1,button:n.button}}}function FM(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function BM(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function kM(n){this.enabled&&this.pointerMove(this._getPointer(n))}function OM(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function Zc(n,t,e){const i=t.intersectObject(n,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||e)return i[s];return!1}const rl=new ri,Te=new R(0,1,0),rp=new R(0,0,0),ap=new we,al=new Qe,gl=new Qe,oi=new R,op=new we,Da=new R(1,0,0),As=new R(0,1,0),Ia=new R(0,0,1),ol=new R,wa=new R,ba=new R;class zM extends ze{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}}class HM extends ze{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new lr({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new nc({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=t.clone();i.opacity=.15;const s=e.clone();s.opacity=.5;const r=t.clone();r.color.setHex(16711680);const a=t.clone();a.color.setHex(65280);const o=t.clone();o.color.setHex(255);const l=t.clone();l.color.setHex(16711680),l.opacity=.5;const c=t.clone();c.color.setHex(65280),c.opacity=.5;const h=t.clone();h.color.setHex(255),h.opacity=.5;const u=t.clone();u.opacity=.25;const f=t.clone();f.color.setHex(16776960),f.opacity=.25,t.clone().color.setHex(16776960);const g=t.clone();g.color.setHex(7895160);const _=new sn(0,.04,.1,12);_.translate(0,.05,0);const m=new ce(.08,.08,.08);m.translate(0,.04,0);const d=new Ye;d.setAttribute("position",new be([0,0,0,1,0,0],3));const x=new sn(.0075,.0075,.5,3);x.translate(0,.25,0);function y(Y,q){const K=new Fs(Y,.0075,3,64,q*Math.PI*2);return K.rotateY(Math.PI/2),K.rotateX(Math.PI/2),K}function v(){const Y=new Ye;return Y.setAttribute("position",new be([0,0,0,1,1,1],3)),Y}const P={X:[[new et(_,r),[.5,0,0],[0,0,-Math.PI/2]],[new et(_,r),[-.5,0,0],[0,0,Math.PI/2]],[new et(x,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new et(_,a),[0,.5,0]],[new et(_,a),[0,-.5,0],[Math.PI,0,0]],[new et(x,a)]],Z:[[new et(_,o),[0,0,.5],[Math.PI/2,0,0]],[new et(_,o),[0,0,-.5],[-Math.PI/2,0,0]],[new et(x,o),null,[Math.PI/2,0,0]]],XYZ:[[new et(new Lr(.1,0),u.clone()),[0,0,0]]],XY:[[new et(new ce(.15,.15,.01),h.clone()),[.15,.15,0]]],YZ:[[new et(new ce(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new et(new ce(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},T={X:[[new et(new sn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new et(new sn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new et(new sn(.2,0,.6,4),i),[0,.3,0]],[new et(new sn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new et(new sn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new et(new sn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new et(new Lr(.2,0),i)]],XY:[[new et(new ce(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new et(new ce(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new et(new ce(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},C={START:[[new et(new Lr(.01,2),s),null,null,null,"helper"]],END:[[new et(new Lr(.01,2),s),null,null,null,"helper"]],DELTA:[[new Pi(v(),s),null,null,null,"helper"]],X:[[new Pi(d,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Pi(d,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Pi(d,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},D={XYZE:[[new et(y(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new et(y(.5,.5),r)]],Y:[[new et(y(.5,.5),a),null,[0,0,-Math.PI/2]]],Z:[[new et(y(.5,.5),o),null,[0,Math.PI/2,0]]],E:[[new et(y(.75,1),f),null,[0,Math.PI/2,0]]]},E={AXIS:[[new Pi(d,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},S={XYZE:[[new et(new xo(.25,10,8),i)]],X:[[new et(new Fs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new et(new Fs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new et(new Fs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new et(new Fs(.75,.1,2,24),i)]]},I={X:[[new et(m,r),[.5,0,0],[0,0,-Math.PI/2]],[new et(x,r),[0,0,0],[0,0,-Math.PI/2]],[new et(m,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new et(m,a),[0,.5,0]],[new et(x,a)],[new et(m,a),[0,-.5,0],[0,0,Math.PI]]],Z:[[new et(m,o),[0,0,.5],[Math.PI/2,0,0]],[new et(x,o),[0,0,0],[Math.PI/2,0,0]],[new et(m,o),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new et(new ce(.15,.15,.01),h),[.15,.15,0]]],YZ:[[new et(new ce(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new et(new ce(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new et(new ce(.1,.1,.1),u.clone())]]},z={X:[[new et(new sn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new et(new sn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new et(new sn(.2,0,.6,4),i),[0,.3,0]],[new et(new sn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new et(new sn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new et(new sn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new et(new ce(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new et(new ce(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new et(new ce(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new et(new ce(.2,.2,.2),i),[0,0,0]]]},O={X:[[new Pi(d,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Pi(d,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Pi(d,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function $(Y){const q=new ze;for(const K in Y)for(let W=Y[K].length;W--;){const nt=Y[K][W][0].clone(),gt=Y[K][W][1],Tt=Y[K][W][2],Xt=Y[K][W][3],_e=Y[K][W][4];nt.name=K,nt.tag=_e,gt&&nt.position.set(gt[0],gt[1],gt[2]),Tt&&nt.rotation.set(Tt[0],Tt[1],Tt[2]),Xt&&nt.scale.set(Xt[0],Xt[1],Xt[2]),nt.updateMatrix();const j=nt.geometry.clone();j.applyMatrix4(nt.matrix),nt.geometry=j,nt.renderOrder=1/0,nt.position.set(0,0,0),nt.rotation.set(0,0,0),nt.scale.set(1,1,1),q.add(nt)}return q}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=$(P)),this.add(this.gizmo.rotate=$(D)),this.add(this.gizmo.scale=$(I)),this.add(this.picker.translate=$(T)),this.add(this.picker.rotate=$(S)),this.add(this.picker.scale=$(z)),this.add(this.helper.translate=$(C)),this.add(this.helper.rotate=$(E)),this.add(this.helper.scale=$(O)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:gl;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let s=[];s=s.concat(this.picker[this.mode].children),s=s.concat(this.gizmo[this.mode].children),s=s.concat(this.helper[this.mode].children);for(let r=0;r<s.length;r++){const a=s[r];a.visible=!0,a.rotation.set(0,0,0),a.position.copy(this.worldPosition);let o;if(this.camera.isOrthographicCamera?o=(this.camera.top-this.camera.bottom)/this.camera.zoom:o=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),a.scale.set(1,1,1).multiplyScalar(o*this.size/4),a.tag==="helper"){a.visible=!1,a.name==="AXIS"?(a.visible=!!this.axis,this.axis==="X"&&(Fe.setFromEuler(rl.set(0,0,0)),a.quaternion.copy(i).multiply(Fe),Math.abs(Te.copy(Da).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Y"&&(Fe.setFromEuler(rl.set(0,0,Math.PI/2)),a.quaternion.copy(i).multiply(Fe),Math.abs(Te.copy(As).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Z"&&(Fe.setFromEuler(rl.set(0,Math.PI/2,0)),a.quaternion.copy(i).multiply(Fe),Math.abs(Te.copy(Ia).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="XYZE"&&(Fe.setFromEuler(rl.set(0,Math.PI/2,0)),Te.copy(this.rotationAxis),a.quaternion.setFromRotationMatrix(ap.lookAt(rp,Te,As)),a.quaternion.multiply(Fe),a.visible=this.dragging),this.axis==="E"&&(a.visible=!1)):a.name==="START"?(a.position.copy(this.worldPositionStart),a.visible=this.dragging):a.name==="END"?(a.position.copy(this.worldPosition),a.visible=this.dragging):a.name==="DELTA"?(a.position.copy(this.worldPositionStart),a.quaternion.copy(this.worldQuaternionStart),pn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),pn.applyQuaternion(this.worldQuaternionStart.clone().invert()),a.scale.copy(pn),a.visible=this.dragging):(a.quaternion.copy(i),this.dragging?a.position.copy(this.worldPositionStart):a.position.copy(this.worldPosition),this.axis&&(a.visible=this.axis.search(a.name)!==-1));continue}a.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(a.name==="X"&&Math.abs(Te.copy(Da).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Y"&&Math.abs(Te.copy(As).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Z"&&Math.abs(Te.copy(Ia).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XY"&&Math.abs(Te.copy(Ia).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="YZ"&&Math.abs(Te.copy(Da).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XZ"&&Math.abs(Te.copy(As).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1)):this.mode==="rotate"&&(al.copy(i),Te.copy(this.eye).applyQuaternion(Fe.copy(i).invert()),a.name.search("E")!==-1&&a.quaternion.setFromRotationMatrix(ap.lookAt(this.eye,rp,As)),a.name==="X"&&(Fe.setFromAxisAngle(Da,Math.atan2(-Te.y,Te.z)),Fe.multiplyQuaternions(al,Fe),a.quaternion.copy(Fe)),a.name==="Y"&&(Fe.setFromAxisAngle(As,Math.atan2(Te.x,Te.z)),Fe.multiplyQuaternions(al,Fe),a.quaternion.copy(Fe)),a.name==="Z"&&(Fe.setFromAxisAngle(Ia,Math.atan2(Te.y,Te.x)),Fe.multiplyQuaternions(al,Fe),a.quaternion.copy(Fe))),a.visible=a.visible&&(a.name.indexOf("X")===-1||this.showX),a.visible=a.visible&&(a.name.indexOf("Y")===-1||this.showY),a.visible=a.visible&&(a.name.indexOf("Z")===-1||this.showZ),a.visible=a.visible&&(a.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),a.material._color=a.material._color||a.material.color.clone(),a.material._opacity=a.material._opacity||a.material.opacity,a.material.color.copy(a.material._color),a.material.opacity=a.material._opacity,this.enabled&&this.axis&&(a.name===this.axis||this.axis.split("").some(function(l){return a.name===l}))&&(a.material.color.setHex(16776960),a.material.opacity=1)}super.updateMatrixWorld(t)}}class VM extends et{constructor(){super(new yi(1e5,1e5,2,2),new lr({visible:!1,wireframe:!0,side:mi,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),ol.copy(Da).applyQuaternion(e==="local"?this.worldQuaternion:gl),wa.copy(As).applyQuaternion(e==="local"?this.worldQuaternion:gl),ba.copy(Ia).applyQuaternion(e==="local"?this.worldQuaternion:gl),Te.copy(wa),this.mode){case"translate":case"scale":switch(this.axis){case"X":Te.copy(this.eye).cross(ol),oi.copy(ol).cross(Te);break;case"Y":Te.copy(this.eye).cross(wa),oi.copy(wa).cross(Te);break;case"Z":Te.copy(this.eye).cross(ba),oi.copy(ba).cross(Te);break;case"XY":oi.copy(ba);break;case"YZ":oi.copy(ol);break;case"XZ":Te.copy(ba),oi.copy(wa);break;case"XYZ":case"E":oi.set(0,0,0);break}break;case"rotate":default:oi.set(0,0,0)}oi.length()===0?this.quaternion.copy(this.cameraQuaternion):(op.lookAt(pn.set(0,0,0),oi,Te),this.quaternion.setFromRotationMatrix(op)),super.updateMatrixWorld(t)}}const GM=[{name:"Institutional white",hex:"#F8F8F8"},{name:"Medium stone grey",hex:"#A3A2A5"},{name:"Dark stone grey",hex:"#635F62"},{name:"Really black",hex:"#111111"},{name:"Bright red",hex:"#C4281C"},{name:"Bright orange",hex:"#DA8541"},{name:"Bright yellow",hex:"#F5CD30"},{name:"Bright green",hex:"#4B974B"},{name:"Lime green",hex:"#00FF00"},{name:"Bright blue",hex:"#0D69AC"},{name:"Electric blue",hex:"#0989CF"},{name:"Toothpaste",hex:"#00FFFF"},{name:"Hot pink",hex:"#FF00BF"},{name:"Royal purple",hex:"#6225D1"},{name:"Reddish brown",hex:"#694028"},{name:"Brick yellow",hex:"#D7C59A"},{name:"Light orange",hex:"#EAB892"},{name:"Neon orange",hex:"#D5733D"}];function Em(n=1,t=1,e=!1){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d");r.fillStyle=e?"#c8c8c8":"#efefef",r.fillRect(0,0,128,128),r.strokeStyle="rgba(0,0,0,0.12)",r.lineWidth=3,r.strokeRect(1.5,1.5,125,125);const a=128/2,o=128/2,l=128*.28;r.beginPath(),r.arc(a+2,o+3,l+2,0,Math.PI*2),r.fillStyle="rgba(0,0,0,0.18)",r.fill(),r.beginPath(),r.arc(a,o,l,0,Math.PI*2),r.fillStyle=e?"#d6d6d6":"#ffffff",r.fill(),r.lineWidth=2,r.strokeStyle="rgba(255,255,255,0.6)",r.stroke();const c=new gs(s);return c.wrapS=ro,c.wrapT=ro,c.repeat.set(n,t),c.colorSpace=Ve,c.anisotropy=4,c}function wm(n="#F5CD30",t="smile"){const s=document.createElement("canvas");s.width=512,s.height=256;const r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,256);const a=256,o=128;t==="smile"?(r.fillStyle="#111111",r.beginPath(),r.ellipse(a-28,o-16,7,13,0,0,Math.PI*2),r.ellipse(a+28,o-16,7,13,0,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(a-30,o-22,2.5,0,Math.PI*2),r.arc(a+26,o-22,2.5,0,Math.PI*2),r.fill(),r.strokeStyle="#111111",r.lineWidth=7,r.lineCap="round",r.beginPath(),r.arc(a,o+4,30,.22*Math.PI,.78*Math.PI),r.stroke()):t==="shocked"?(r.fillStyle="#ffffff",r.strokeStyle="#111111",r.lineWidth=4,r.beginPath(),r.arc(a-28,o-18,15,0,Math.PI*2),r.fill(),r.stroke(),r.beginPath(),r.arc(a+28,o-18,15,0,Math.PI*2),r.fill(),r.stroke(),r.fillStyle="#111111",r.beginPath(),r.arc(a-28,o-18,5,0,Math.PI*2),r.arc(a+28,o-18,5,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(a,o+26,13,18,0,0,Math.PI*2),r.fill()):t==="angry"?(r.fillStyle="#111111",r.beginPath(),r.ellipse(a-26,o-10,7,11,0,0,Math.PI*2),r.ellipse(a+26,o-10,7,11,0,0,Math.PI*2),r.fill(),r.strokeStyle="#111111",r.lineWidth=7,r.lineCap="round",r.beginPath(),r.moveTo(a-42,o-34),r.lineTo(a-12,o-22),r.moveTo(a+42,o-34),r.lineTo(a+12,o-22),r.stroke(),r.beginPath(),r.arc(a,o+40,26,1.2*Math.PI,1.8*Math.PI),r.stroke()):t==="cool"&&(r.fillStyle="#111111",r.fillRect(a-52,o-30,44,24),r.fillRect(a+8,o-30,44,24),r.fillRect(a-10,o-24,20,6),r.fillStyle="rgba(255,255,255,0.4)",r.fillRect(a-46,o-26,12,5),r.fillRect(a+14,o-26,12,5),r.strokeStyle="#111111",r.lineWidth=6,r.lineCap="round",r.beginPath(),r.arc(a,o+8,24,.15*Math.PI,.72*Math.PI),r.stroke());const l=new gs(s);return l.colorSpace=Ve,l}function WM(){const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d");t.fillStyle="#1E293B",t.fillRect(0,0,256,256),t.fillStyle="#94A3B8",t.beginPath(),t.moveTo(92,0),t.lineTo(164,0),t.lineTo(128,70),t.closePath(),t.fill(),t.fillStyle="#CBD5E1",t.fillRect(124,65,8,191),t.fillStyle="#0F172A",t.fillRect(36,150,56,10),t.fillRect(164,150,56,10),t.strokeStyle="#E2E8F0",t.lineWidth=4,t.strokeRect(156,48,26,26);const e=new gs(n);return e.colorSpace=Ve,e}function XM(n="#2E4057"){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle=n,e.fillRect(0,0,128,212),e.fillStyle="rgba(0,0,0,0.18)",e.fillRect(62,0,4,212),e.fillStyle="#111827",e.fillRect(0,212,128,28),e.fillStyle="#F8FAFC",e.fillRect(0,240,128,16);const i=new gs(t);return i.colorSpace=Ve,i}function bm(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#A3A2A5",e.fillRect(0,0,256,256),e.strokeStyle="#FFFFFF",e.lineWidth=14,e.beginPath(),e.arc(128,128,86,0,Math.PI*2),e.stroke(),e.fillStyle="#FFFFFF",e.beginPath();for(let s=0;s<8;s++){const r=s*Math.PI/4,a=s%2===0?60:24,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;s===0?e.moveTo(o,l):e.lineTo(o,l)}e.closePath(),e.fill();const i=new gs(t);return i.colorSpace=Ve,i}function Tm(n="Subscribe!"){const t=document.createElement("canvas");t.width=512,t.height=160;const e=t.getContext("2d");e.clearRect(0,0,512,160);const i=16,s=16,r=480,a=104,o=24;e.fillStyle="#ffffff",e.strokeStyle="#1f2937",e.lineWidth=6,e.beginPath(),e.moveTo(i+o,s),e.lineTo(i+r-o,s),e.quadraticCurveTo(i+r,s,i+r,s+o),e.lineTo(i+r,s+a-o),e.quadraticCurveTo(i+r,s+a,i+r-o,s+a),e.lineTo(280,s+a),e.lineTo(256,s+a+28),e.lineTo(232,s+a),e.lineTo(i+o,s+a),e.quadraticCurveTo(i,s+a,i,s+a-o),e.lineTo(i,s+o),e.quadraticCurveTo(i,s,i+o,s),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#111827",e.font='bold 40px "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n.slice(0,24),256,s+a/2);const l=new gs(t);return l.colorSpace=Ve,l}function Gu(n="BLOX BURGERS",t="#C4281C",e="#F5CD30"){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,512,128),s.strokeStyle=e,s.lineWidth=8,s.strokeRect(6,6,500,116),s.fillStyle=e,s.font='900 54px "Segoe UI", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,256,66);const r=new gs(i);return r.colorSpace=Ve,r}const lp={Block:{size:[4,1,2],color:"#A3A2A5"},Sphere:{size:[4,4,4],color:"#A3A2A5"},Wedge:{size:[4,2,4],color:"#A3A2A5"},Cylinder:{size:[2,4,2],color:"#A3A2A5"},CornerWedge:{size:[2,2,2],color:"#A3A2A5"}};function $M(){const n=new Ye,t=new Float32Array([-.5,-.5,-.5,.5,-.5,-.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,-.5,-.5,.5,-.5,.5,.5,-.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5,-.5,.5,-.5,.5,.5,.5,-.5,-.5,-.5,-.5,-.5,-.5,.5,-.5,.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5]);return n.setAttribute("position",new Mn(t,3)),n.computeVertexNormals(),n}function qM(){const n=new Ye,t=new Float32Array([-.5,-.5,-.5,.5,-.5,-.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,-.5,-.5,-.5,-.5,-.5,-.5,.5,.5,.5,-.5]);return n.setAttribute("position",new Mn(t,3)),n.computeVertexNormals(),n}function Am(n="#A3A2A5",t="Plastic",e=0,i=[2,2]){const s=new pt(n),r=Math.max(.05,1-e),a=e>0||t==="Glass";if(t==="Neon")return new An({color:s,emissive:s,emissiveIntensity:1.6,roughness:.25,metalness:0,transparent:!1,opacity:1});if(t==="Glass")return new lM({color:s,roughness:.1,metalness:0,transparent:!0,opacity:.35});if(t==="Metal")return new An({color:s,roughness:.35,metalness:.85,transparent:a,opacity:r});if(t==="SmoothPlastic")return new An({color:s,roughness:.28,metalness:0,transparent:a,opacity:r});const o=Em(i[0],i[1],!1);return new An({color:s,map:o,roughness:.55,metalness:0,transparent:a,opacity:r})}let Cm=1;function k(n="Block",t={}){const e=lp[n]||lp.Block,i=t.size||[...e.size],s=t.color||e.color,r=t.material||"Plastic",a=t.transparency??0;let o;n==="Sphere"?o=new xo(.5,28,20):n==="Cylinder"?o=new sn(.5,.5,1,28):n==="Wedge"?o=$M():n==="CornerWedge"?o=qM():o=new ce(1,1,1);const l=Am(s,r,a,[Math.max(1,i[0]),Math.max(1,i[2])]),c=new et(o,l);c.scale.set(i[0],i[1],i[2]),c.castShadow=!0,c.receiveShadow=!0;const h=t.name||`${n}${Cm++}`;return c.name=h,c.userData={isRobloxObject:!0,className:n==="Wedge"?"WedgePart":n==="CornerWedge"?"CornerWedgePart":"Part",shape:n,brickColor:s,materialType:r,transparency:a,anchored:t.anchored??!0,studSize:[...i]},t.position?c.position.set(t.position[0],t.position[1],t.position[2]):c.position.set(0,i[1]/2,0),c}function ic(n="Subscribe!",t=[0,6.5,0]){const e=Tm(n),i=new gm({map:e,transparent:!0}),s=new oM(i);return s.scale.set(4.5,1.4,1),s.position.set(t[0],t[1],t[2]),s.name=`TextBubble_${Cm++}`,s.userData={isRobloxObject:!0,className:"BillboardGui",shape:"TextBubble",bubbleText:n,brickColor:"#FFFFFF",materialType:"SmoothPlastic",transparency:0},s}let YM=1;const cp={Default:{name:"Character",head:"#E8E6E0",torso:"#D97B3B",leftArm:"#F0F0EB",rightArm:"#F0F0EB",leftLeg:"#2D4D75",rightLeg:"#2D4D75",hair:null,clothing:"classic",face:"smile"},Noob:{name:"Noob",head:"#F5CD30",torso:"#0D69AC",leftArm:"#F5CD30",rightArm:"#F5CD30",leftLeg:"#A4BD47",rightLeg:"#A4BD47",hair:null,clothing:"classic",face:"smile"},Bacon:{name:"BaconHair",head:"#EAB892",torso:"#1E293B",leftArm:"#1E293B",rightArm:"#1E293B",leftLeg:"#2E4057",rightLeg:"#2E4057",hair:"#694028",clothing:"bacon",face:"smile"},Dummy:{name:"Dummy",head:"#A3A2A5",torso:"#A3A2A5",leftArm:"#A3A2A5",rightArm:"#A3A2A5",leftLeg:"#A3A2A5",rightLeg:"#A3A2A5",hair:null,clothing:"classic",face:"smile"}};function jM(){const n=[new vt(0,-.6),new vt(.42,-.6),new vt(.55,-.52),new vt(.6,-.36),new vt(.6,.36),new vt(.55,.52),new vt(.42,.6),new vt(0,.6)],t=new Bu(n,28);return t.rotateY(Math.PI),t}function ZM(n="#694028"){const t=new Jt;t.name="PalHair";const e=new An({color:new pt(n),roughness:.35,metalness:0}),i=new et(new ce(1.28,.42,1.28),e);i.position.set(0,.48,-.04),i.castShadow=!0,t.add(i);const s=new et(new ce(1.26,.75,.32),e);s.position.set(0,.14,-.54),s.castShadow=!0,t.add(s);const r=new et(new ce(.22,.55,.75),e);r.position.set(-.58,.25,-.15);const a=new et(new ce(.22,.55,.75),e);return a.position.set(.58,.25,-.15),t.add(r,a),[{pos:[-.36,.74,.35],rot:[.35,0,.2],scale:[.36,.34,.48]},{pos:[0,.78,.38],rot:[.4,0,-.05],scale:[.38,.38,.52]},{pos:[.36,.73,.32],rot:[.3,0,-.22],scale:[.34,.32,.46]},{pos:[-.22,.76,-.15],rot:[-.2,0,.15],scale:[.42,.36,.48]},{pos:[.24,.75,-.18],rot:[-.25,0,-.15],scale:[.42,.34,.48]}].forEach(l=>{const c=new et(new ku(.5,1,4),e);c.position.set(...l.pos),c.rotation.set(...l.rot),c.scale.set(...l.scale),c.castShadow=!0,t.add(c)}),t}function Ci(n,t=null){return new An({color:t?16777215:new pt(n),map:t||null,roughness:.28,metalness:0})}function Rm(n,t="smile"){var s;if(!((s=n==null?void 0:n.userData)!=null&&s.isR6Rig))return;n.userData.faceType=t;const e=n.userData.limbs.Head,i=e.userData.brickColor||"#F5CD30";e.material.map=wm(i,t),e.material.needsUpdate=!0}function Gi(n="Noob",t=[0,0,0]){const e=cp[n]||cp.Noob,i=new Jt;i.name=`${e.name}_${YM++}`,i.position.set(t[0],t[1],t[2]),i.userData={isRobloxObject:!0,isR6Rig:!0,className:"Model",rigPreset:n,faceType:e.face||"smile",activeAnim:"idle",animSpeed:1,limbs:{}};let s;if(e.clothing==="bacon"){const y=WM(),v=Ci(e.torso),P=Ci("#ffffff",y);s=[v,v,v,v,P,v]}else s=Ci(e.torso);const r=new et(new ce(2,2,1),s);r.position.set(0,3,0),r.name="Torso",r.castShadow=!0,r.receiveShadow=!0,r.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.torso,materialType:"SmoothPlastic"},i.add(r),i.userData.limbs.Torso=r;const a=wm(e.head,e.face||"smile"),o=new An({map:a,roughness:.38,metalness:.04}),l=new et(jM(),o);l.position.set(0,4.6,0),l.name="Head",l.castShadow=!0,l.receiveShadow=!0,l.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.head,materialType:"SmoothPlastic"},i.add(l),i.userData.limbs.Head=l,e.hair&&l.add(ZM(e.hair));const c=y=>(e.clothing==="bacon",Ci(y)),h=new Jt;h.position.set(-1.5,3.85,0),h.name="LeftArm",h.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.leftArm,materialType:"SmoothPlastic"};const u=new et(new ce(1,2,1),c(e.leftArm));if(u.position.set(0,-.85,0),u.castShadow=!0,u.receiveShadow=!0,u.userData={redirectSelect:h},h.add(u),e.clothing==="bacon"){const y=new et(new ce(1.01,.45,1.01),Ci(e.head));y.position.set(0,-1.65,0),y.userData={redirectSelect:h},h.add(y)}i.add(h),i.userData.limbs.LeftArm=h;const f=new Jt;f.position.set(1.5,3.85,0),f.name="RightArm",f.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.rightArm,materialType:"SmoothPlastic"};const p=new et(new ce(1,2,1),c(e.rightArm));if(p.position.set(0,-.85,0),p.castShadow=!0,p.receiveShadow=!0,p.userData={redirectSelect:f},f.add(p),e.clothing==="bacon"){const y=new et(new ce(1.01,.45,1.01),Ci(e.head));y.position.set(0,-1.65,0),y.userData={redirectSelect:f},f.add(y)}i.add(f),i.userData.limbs.RightArm=f;const g=e.clothing==="bacon"?XM(e.leftLeg):null,_=new Jt;_.position.set(-.5,2,0),_.name="LeftLeg",_.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.leftLeg,materialType:"SmoothPlastic"};const m=new et(new ce(1,2,1),Ci(e.leftLeg,g));m.position.set(0,-1,0),m.castShadow=!0,m.receiveShadow=!0,m.userData={redirectSelect:_},_.add(m),i.add(_),i.userData.limbs.LeftLeg=_;const d=new Jt;d.position.set(.5,2,0),d.name="RightLeg",d.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.rightLeg,materialType:"SmoothPlastic"};const x=new et(new ce(1,2,1),Ci(e.rightLeg,g));return x.position.set(0,-1,0),x.castShadow=!0,x.receiveShadow=!0,x.userData={redirectSelect:d},d.add(x),i.add(d),i.userData.limbs.RightLeg=d,i}function Wu(n,t,e=null){var f;if(!((f=n==null?void 0:n.userData)!=null&&f.isR6Rig))return;const i=n.userData.activeAnim||"idle",{Head:s,Torso:r,LeftArm:a,RightArm:o,LeftLeg:l,RightLeg:c}=n.userData.limbs,h=p=>!e||!e.has(p.uuid);h(s)&&s.rotation.set(0,0,0),h(r)&&(r.rotation.set(0,0,0),r.position.y=3),h(a)&&a.rotation.set(0,0,0),h(o)&&o.rotation.set(0,0,0),h(l)&&l.rotation.set(0,0,0),h(c)&&c.rotation.set(0,0,0);const u=Math.PI/180;if(i==="idle"){const p=t/2*Math.PI*2;h(a)&&(a.rotation.x=Math.sin(p)*(3*u)),h(o)&&(o.rotation.x=-Math.sin(p)*(3*u)),h(s)&&(s.rotation.y=Math.sin(p)*(10*u))}else if(i==="walk"){const p=Math.sin(t/.8*Math.PI*2);h(l)&&(l.rotation.x=p*(30*u)),h(c)&&(c.rotation.x=-p*(30*u)),h(a)&&(a.rotation.x=-p*(25*u)),h(o)&&(o.rotation.x=p*(25*u))}else if(i==="run"){const p=Math.sin(t/.5*Math.PI*2);h(l)&&(l.rotation.x=p*(45*u)),h(c)&&(c.rotation.x=-p*(45*u)),h(a)&&(a.rotation.x=-p*(45*u)),h(o)&&(o.rotation.x=p*(45*u)),h(r)&&(r.rotation.x=12*u)}else if(i==="hold")h(o)&&(o.rotation.x=-88*u),h(a)&&(a.rotation.x=-12*u),h(s)&&(s.rotation.x=4*u);else if(i==="jump"){const p=Math.abs(Math.sin(t*4));h(r)&&(r.position.y=3+p*1.2),h(s)&&(s.position.y=4.6+p*1.2),h(a)&&(a.rotation.x=-2.4*p),h(o)&&(o.rotation.x=-2.4*p),h(l)&&(l.rotation.x=.35*p),h(c)&&(c.rotation.x=-.25*p)}else if(i==="wave")h(o)&&(o.rotation.z=2.6,o.rotation.x=Math.sin(t*8)*.35),h(s)&&(s.rotation.z=.12);else if(i==="dance"){const p=Math.sin(t*8);h(r)&&(r.rotation.y=p*.35,r.position.y=3+Math.abs(p)*.25),h(a)&&(a.rotation.z=-1.2+p*.6),h(o)&&(o.rotation.z=1.2+p*.6),h(l)&&(l.rotation.x=p*.4),h(c)&&(c.rotation.x=-p*.4)}else i==="ragdoll"&&(h(r)&&(r.rotation.x=1.45,r.position.y=.8),h(s)&&(s.position.y=1.2),h(a)&&(a.rotation.z=-1.2),h(o)&&(o.rotation.z=1.1),h(l)&&(l.rotation.x=1.3),h(c)&&(c.rotation.x=1.5));i!=="jump"&&i!=="ragdoll"&&h(s)&&(s.position.y=4.6+(r.position.y-3))}let Kn=1;function Di(n,t=[0,0,0]){const[e,i,s]=t;if(n==="kill-brick")return k("Block",{name:`KillBrick_${Kn++}`,size:[8,1,4],color:"#FF0000",material:"Neon",position:[e,i+.5,s]});if(n==="spawn-pad"){const a=k("Block",{name:`SpawnLocation_${Kn++}`,size:[12,1,12],color:"#A3A2A5",material:"SmoothPlastic",position:[e,i+.5,s]}),o=new An({map:bm(),roughness:.4}),l=new et(new yi(.92,.92),o);return l.rotation.x=-Math.PI/2,l.position.y=.505,a.add(l),a.userData.className="SpawnLocation",a}if(n==="obby-stage"){const a=new Jt;a.name=`ObbyStage_${Kn++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=["#00A2FF","#F5CD30","#4B974B","#FF00BF"];for(let l=0;l<4;l++){const c=k("Block",{name:`Platform_${l+1}`,size:[6,1,6],color:o[l%o.length],material:"Plastic",position:[0,.5+l*1.5,-l*8]});a.add(c)}return a}if(n==="stairs"){const a=new Jt;a.name=`StudStairs_${Kn++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};for(let o=0;o<6;o++){const l=k("Block",{name:`Step_${o+1}`,size:[6,1,2],color:"#A3A2A5",material:"Plastic",position:[0,.5+o*1,-o*2]});a.add(l)}return a}if(n==="tree-prop"){const a=new Jt;a.name=`ClassicTree_${Kn++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=k("Block",{name:"Trunk",size:[2,6,2],color:"#694028",material:"Plastic",position:[0,3,0]}),l=k("Block",{name:"Leaves",size:[6,5,6],color:"#4B974B",material:"Plastic",position:[0,8.5,0]});return a.add(o,l),a}if(n==="house-prop"){const a=new Jt;a.name=`MiniHouse_${Kn++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=k("Block",{name:"Floor",size:[14,1,12],color:"#A3A2A5",position:[0,.5,0]}),l=k("Block",{name:"BackWall",size:[14,8,1],color:"#F8F8F8",material:"SmoothPlastic",position:[0,5,-5.5]}),c=k("Block",{name:"LeftWall",size:[1,8,12],color:"#F8F8F8",material:"SmoothPlastic",position:[-6.5,5,0]}),h=k("Block",{name:"RightWall",size:[1,8,12],color:"#F8F8F8",material:"SmoothPlastic",position:[6.5,5,0]}),u=k("Wedge",{name:"Roof",size:[15,4,13],color:"#C4281C",material:"Plastic",position:[0,11,0]});return a.add(o,l,c,h,u),a}if(n==="car-prop"){const a=new Jt;a.name=`BlockyCar_${Kn++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=k("Block",{name:"Chassis",size:[5,1.5,9],color:"#0D69AC",material:"SmoothPlastic",position:[0,1.5,0]}),l=k("Block",{name:"Cabin",size:[4.4,2,4.5],color:"#A3A2A5",material:"Glass",position:[0,3.25,-.5]});return a.add(o,l),[[-2.6,1,2.8],[2.6,1,2.8],[-2.6,1,-2.8],[2.6,1,-2.8]].forEach((h,u)=>{const f=k("Cylinder",{name:`Wheel_${u+1}`,size:[2,.8,2],color:"#111111",material:"SmoothPlastic",position:h});f.rotation.z=Math.PI/2,a.add(f)}),a}const r=a=>{const o=new Jt;return o.name=`${a}_${Kn++}`,o.position.set(e,i,s),o.userData={isRobloxObject:!0,className:"Model"},o};if(n==="prop-door"){const a=r("Door");a.add(k("Block",{name:"FrameL",size:[.35,5.7,.5],color:"#5E5349",material:"SmoothPlastic",position:[-1.675,2.85,0]})),a.add(k("Block",{name:"FrameR",size:[.35,5.7,.5],color:"#5E5349",material:"SmoothPlastic",position:[1.675,2.85,0]})),a.add(k("Block",{name:"FrameTop",size:[3.7,.35,.5],color:"#5E5349",material:"SmoothPlastic",position:[0,5.675,0]}));const o=k("Block",{name:"DoorPanel",size:[3,5.5,.3],color:"#8A5C3B",material:"SmoothPlastic",position:[0,2.75,0]}),l=k("Block",{name:"Handle",size:[.35,.16,.45],color:"#D4A857",material:"Metal",position:[1.05,2.6,.25]});return a.add(o,l),a}if(n==="prop-window"){const a=r("Window");a.add(k("Block",{name:"Frame",size:[3.4,3.4,.4],color:"#787169",material:"SmoothPlastic",position:[0,1.7,0]}));const o=k("Block",{name:"WindowGlass",size:[3,3,.2],color:"#9CB8D4",material:"Glass",transparency:.65,position:[0,1.7,0]});return o.userData.isPractical=!0,o.userData.practicalGroup="BUILDING",o.userData.isWindowPractical=!0,o.userData.practicalColor="#FFE29E",a.add(o),a}if(n==="prop-lamp"){const a=r("StreetLamp");a.add(k("Cylinder",{name:"Pole",size:[.5,16,.5],color:"#4A4D52",material:"Metal",position:[0,8,0]})),a.add(k("Block",{name:"Arm",size:[.4,.4,3],color:"#4A4D52",material:"Metal",position:[0,15.8,1.3]}));const o=k("Block",{name:"Bulb",size:[.9,.4,1.3],color:"#B8BDC4",material:"SmoothPlastic",position:[0,15.4,2.5]});return o.userData.isPractical=!0,o.userData.practicalGroup="STREET",o.userData.practicalColor="#FFE4A1",a.add(o),a}if(n==="prop-bin"){const a=r("Bin");return a.add(k("Block",{name:"Body",size:[1.8,2.8,1.8],color:"#4F5A4E",material:"SmoothPlastic",position:[0,1.4,0]})),a.add(k("Block",{name:"Lid",size:[1.95,.35,1.95],color:"#3E473D",material:"SmoothPlastic",position:[0,2.95,0]})),a}if(n==="prop-bench"){const a=r("Bench");return a.add(k("Block",{name:"Seat",size:[5.5,.35,1.8],color:"#8A6B4F",material:"SmoothPlastic",position:[0,1.4,0]})),a.add(k("Block",{name:"Back",size:[5.5,1.4,.3],color:"#785D45",material:"SmoothPlastic",position:[0,2.25,-.75]})),a.add(k("Block",{name:"LegL",size:[.35,1.4,1.6],color:"#383A40",material:"Metal",position:[-2.2,.7,0]})),a.add(k("Block",{name:"LegR",size:[.35,1.4,1.6],color:"#383A40",material:"Metal",position:[2.2,.7,0]})),a}if(n==="prop-hydrant"){const a=r("Hydrant");return a.add(k("Cylinder",{name:"Body",size:[1,2.4,1],color:"#B54A42",material:"SmoothPlastic",position:[0,1.2,0]})),a.add(k("Cylinder",{name:"Cap",size:[1.2,.45,1.2],color:"#9E3E37",material:"SmoothPlastic",position:[0,2.55,0]})),a}if(n==="prop-parking-sign"){const a=r("ParkingSign");return a.add(k("Cylinder",{name:"Pole",size:[.22,7.5,.22],color:"#5A5E63",material:"Metal",position:[0,3.75,0]})),a.add(k("Block",{name:"Plate",size:[1.6,2.1,.16],color:"#4A76A8",material:"SmoothPlastic",position:[0,7.5,0]})),a}if(n==="prop-bus-stop"){const a=r("BusStop");return a.add(k("Block",{name:"Roof",size:[10,.45,5],color:"#4674B8",material:"SmoothPlastic",position:[0,8.2,0]})),a.add(k("Block",{name:"BackGlass",size:[9.4,7.6,.25],color:"#9CB8D4",material:"Glass",transparency:.65,position:[0,4,-2.2]})),a.add(k("Block",{name:"PostL",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[-4.6,4,-2.2]})),a.add(k("Block",{name:"PostR",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[4.6,4,-2.2]})),a.add(k("Block",{name:"Seat",size:[6.4,.35,1.3],color:"#8A7E70",material:"SmoothPlastic",position:[0,1.6,-1.2]})),a}if(n==="prop-brick-wall")return k("Block",{name:`BrickWall_${Kn++}`,size:[12,4.3,1],color:"#734233",material:"SmoothPlastic",position:[e,i+2.15,s]});if(n==="prop-fence"){const a=r("Fence");for(let o=-2;o<=2;o++)a.add(k("Block",{name:`Picket_${o+3}`,size:[.3,3.2,.2],color:"#B5AEA3",material:"SmoothPlastic",position:[o*1.6,1.6,0]}));return a.add(k("Block",{name:"RailTop",size:[7.6,.3,.22],color:"#9C9488",material:"SmoothPlastic",position:[0,2.5,0]})),a.add(k("Block",{name:"RailBot",size:[7.6,.3,.22],color:"#9C9488",material:"SmoothPlastic",position:[0,.9,0]})),a}if(n==="prop-ladder"){const a=r("Ladder");a.add(k("Block",{name:"RailL",size:[.25,8,.25],color:"#8A6B4F",material:"SmoothPlastic",position:[-.9,4,0]})),a.add(k("Block",{name:"RailR",size:[.25,8,.25],color:"#8A6B4F",material:"SmoothPlastic",position:[.9,4,0]}));for(let o=0;o<6;o++)a.add(k("Block",{name:`Rung_${o+1}`,size:[1.8,.2,.2],color:"#785D45",material:"SmoothPlastic",position:[0,1+o*1.2,0]}));return a}if(n==="prop-table"){const a=r("Table");return a.add(k("Block",{name:"Top",size:[6,.35,3.5],color:"#8A6B4F",material:"SmoothPlastic",position:[0,2.5,0]})),[[-2.6,-1.4],[2.6,-1.4],[-2.6,1.4],[2.6,1.4]].forEach(([o,l],c)=>{a.add(k("Block",{name:`Leg_${c+1}`,size:[.35,2.4,.35],color:"#6E553F",material:"SmoothPlastic",position:[o,1.2,l]}))}),a}if(n==="prop-chair"){const a=r("Chair");return a.add(k("Block",{name:"Seat",size:[1.8,.25,1.8],color:"#785D45",material:"SmoothPlastic",position:[0,1.4,0]})),a.add(k("Block",{name:"Back",size:[1.8,1.8,.25],color:"#6E553F",material:"SmoothPlastic",position:[0,2.4,-.78]})),[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]].forEach(([o,l],c)=>{a.add(k("Block",{name:`Leg_${c+1}`,size:[.22,1.35,.22],color:"#5E4835",material:"SmoothPlastic",position:[o,.675,l]}))}),a}if(n==="prop-bed"){const a=r("Bed");return a.add(k("Block",{name:"Frame",size:[3.2,.8,6.8],color:"#6E553F",material:"SmoothPlastic",position:[0,.4,0]})),a.add(k("Block",{name:"Mattress",size:[3,.7,6.5],color:"#E8E6E0",material:"SmoothPlastic",position:[0,1.15,0]})),a.add(k("Block",{name:"Pillow",size:[2.4,.45,1.3],color:"#D4D2CC",material:"SmoothPlastic",position:[0,1.72,-2.3]})),a.add(k("Block",{name:"Blanket",size:[3.08,.25,4.4],color:"#4674B8",material:"SmoothPlastic",position:[0,1.62,1]})),a}if(n==="prop-cabinet"){const a=r("Cabinet");return a.add(k("Block",{name:"Body",size:[3.6,5.2,1.8],color:"#7D6F63",material:"SmoothPlastic",position:[0,2.6,0]})),a.add(k("Block",{name:"DoorL",size:[1.65,4.8,.16],color:"#6B5F54",material:"SmoothPlastic",position:[-.88,2.6,.94]})),a.add(k("Block",{name:"DoorR",size:[1.65,4.8,.16],color:"#6B5F54",material:"SmoothPlastic",position:[.88,2.6,.94]})),a}if(n==="prop-tv"){const a=r("TV");return a.add(k("Block",{name:"Stand",size:[4.2,1.4,1.5],color:"#424247",material:"SmoothPlastic",position:[0,.7,0]})),a.add(k("Block",{name:"Screen",size:[4.6,2.8,.28],color:"#1A1A1F",material:"SmoothPlastic",position:[0,2.9,0]})),a}return n==="prop-box"?k("Block",{name:`Crate_${Kn++}`,size:[2.2,2.2,2.2],color:"#A3835D",material:"SmoothPlastic",position:[e,i+1.1,s]}):n==="prop-barrel"?k("Cylinder",{name:`Barrel_${Kn++}`,size:[2,3,2],color:"#5A6978",material:"Metal",position:[e,i+1.5,s]}):k("Block",{position:[e,i+.5,s]})}function Xu(n,t,e,i=[10,2.5,.5],s=[0,8,0]){const r=k("Block",{name:`Sign_${n}`,size:i,color:t,material:"SmoothPlastic",position:s}),a=new et(new yi(1,1),new lr({map:Gu(n,t,e)}));return a.position.z=.51,r.add(a),r}function ll(n,t,e=0){const i=new Jt;i.name="StreetLight",i.position.set(n,0,t),i.rotation.y=e,i.userData={isRobloxObject:!0,className:"Model"};const s=k("Cylinder",{name:"Pole",size:[.6,12,.6],color:"#33363A",material:"Metal",position:[0,6,0]}),r=k("Block",{name:"Arm",size:[.5,.5,3],color:"#33363A",material:"Metal",position:[0,11.8,1.2]}),a=k("Block",{name:"Bulb",size:[.9,.4,1.2],color:"#FFF3B0",material:"Neon",position:[0,11.4,2.3]});return i.add(s,r,a),i}function hp(n,t,e=0){const i=new Jt;i.name="TrafficLight",i.position.set(n,0,t),i.rotation.y=e,i.userData={isRobloxObject:!0,className:"Model"};const s=k("Cylinder",{name:"Pole",size:[.6,11,.6],color:"#222222",material:"Metal",position:[0,5.5,0]}),r=k("Block",{name:"Housing",size:[1.4,3.6,1.2],color:"#1A1A1A",material:"SmoothPlastic",position:[0,9.5,.8]}),a=k("Sphere",{name:"Red",size:[.7,.7,.4],color:"#FF0000",material:"Neon",position:[0,10.5,1.35]}),o=k("Sphere",{name:"Yellow",size:[.7,.7,.4],color:"#FFCC00",material:"Neon",position:[0,9.5,1.35]}),l=k("Sphere",{name:"Green",size:[.7,.7,.4],color:"#00FF44",material:"Neon",position:[0,8.5,1.35]});return i.add(s,r,a,o,l),i}function KM(n,t){const e=new Jt;e.name="BloxBurgers",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=k("Block",{name:"Foundation",size:[22,1,16],color:"#A3A2A5",position:[0,.5,0]}),s=k("Block",{name:"BackWall",size:[22,10,1],color:"#F5CD30",material:"SmoothPlastic",position:[0,6,-7.5]}),r=k("Block",{name:"LeftWall",size:[1,10,16],color:"#C4281C",material:"SmoothPlastic",position:[-10.5,6,0]}),a=k("Block",{name:"RightWall",size:[1,10,16],color:"#C4281C",material:"SmoothPlastic",position:[10.5,6,0]}),o=k("Block",{name:"Roof",size:[23,1.5,17],color:"#C4281C",material:"Plastic",position:[0,11.75,0]}),l=k("Block",{name:"GlassFront",size:[14,7,.4],color:"#93C5FD",material:"Glass",position:[-2.5,4.5,7.6]}),c=k("Block",{name:"Door",size:[4,7,.6],color:"#3B82F6",material:"Glass",position:[7,4.5,7.6]}),h=k("Block",{name:"Counter",size:[14,2.5,2],color:"#F8F8F8",material:"SmoothPlastic",position:[-2,2.25,-2]}),u=Xu("BLOX BURGERS","#C4281C","#F5CD30",[14,3,.6],[0,14,8.2]);return e.add(i,s,r,a,o,l,c,h,u),e}function QM(n,t){const e=new Jt;e.name="RobloxBank",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=k("Block",{name:"TowerBody",size:[20,26,18],color:"#E2E8F0",material:"SmoothPlastic",position:[0,13,0]}),s=k("Block",{name:"RoofTrim",size:[21,1.5,19],color:"#F5CD30",material:"Metal",position:[0,26.5,0]}),r=k("Block",{name:"EntranceGlass",size:[8,7,1],color:"#38BDF8",material:"Glass",position:[0,3.5,9.1]}),a=Xu("ROBLOX BANK","#1E293B","#F5CD30",[14,3,.6],[0,23,9.3]);e.add(i,s,r,a);for(let o=1;o<=3;o++)for(let l=-1;l<=1;l++){const c=k("Block",{name:`Window_${o}_${l}`,size:[4,3.2,.4],color:"#60A5FA",material:"Glass",position:[l*6,6+o*4.5,9.1]});e.add(c)}return e}function JM(n,t){const e=new Jt;e.name="PoliceStation",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=k("Block",{name:"Building",size:[20,12,16],color:"#F8FAFC",material:"SmoothPlastic",position:[0,6,0]}),s=k("Block",{name:"BlueStripe",size:[20.4,2,16.4],color:"#0D69AC",material:"SmoothPlastic",position:[0,10,0]}),r=k("Block",{name:"Door",size:[5,6.5,.5],color:"#38BDF8",material:"Glass",position:[0,3.25,8.1]}),a=Xu("POLICE","#0D69AC","#FFFFFF",[10,2.5,.6],[0,13.5,7.5]),o=k("Block",{name:"SirenBlue",size:[1.5,1,1.5],color:"#0066FF",material:"Neon",position:[-2,12.5,6]}),l=k("Block",{name:"SirenRed",size:[1.5,1,1.5],color:"#FF0000",material:"Neon",position:[2,12.5,6]});return e.add(i,s,r,a,o,l),e}function tE(n,t){const e=new Jt;e.name="CityFountain",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=k("Cylinder",{name:"Basin",size:[10,1.5,10],color:"#CBD5E1",material:"SmoothPlastic",position:[0,.75,0]}),s=k("Cylinder",{name:"Water",size:[8.8,1.2,8.8],color:"#00A2FF",material:"Glass",position:[0,1,0]}),r=k("Cylinder",{name:"Pillar",size:[2,5,2],color:"#E2E8F0",material:"SmoothPlastic",position:[0,2.5,0]}),a=k("Sphere",{name:"WaterOrb",size:[2.2,2.2,2.2],color:"#00FFFF",material:"Neon",position:[0,5.5,0]});return e.add(i,s,r,a),e}function Pm(){const n=new Jt;n.name="RobloxCity",n.userData={isRobloxObject:!0,className:"Model"};const t=k("Block",{name:"Road_NS",size:[16,.2,160],color:"#2B2D30",material:"SmoothPlastic",position:[0,.1,0]}),e=k("Block",{name:"Road_EW",size:[160,.2,16],color:"#2B2D30",material:"SmoothPlastic",position:[0,.11,0]});n.add(t,e);for(let l=-72;l<=72;l+=12)Math.abs(l)<12||(n.add(k("Block",{name:`LineNS_${l}`,size:[.5,.05,5],color:"#F8F8F8",material:"SmoothPlastic",position:[0,.23,l]})),n.add(k("Block",{name:`LineEW_${l}`,size:[5,.05,.5],color:"#F8F8F8",material:"SmoothPlastic",position:[l,.23,0]})));[{name:"Sidewalk_NW",x:-44,z:-44},{name:"Sidewalk_NE",x:44,z:-44},{name:"Sidewalk_SW",x:-44,z:44},{name:"Sidewalk_SE",x:44,z:44}].forEach(l=>{n.add(k("Block",{name:l.name,size:[70,.4,70],color:"#9CA3AF",material:"Plastic",position:[l.x,.2,l.z]}))}),n.add(KM(-26,-24)),n.add(QM(26,-26));const s=JM(-26,26);s.rotation.y=Math.PI,n.add(s);const r=Di("house-prop",[26,.4,24]);r.rotation.y=Math.PI,n.add(r),n.add(tE(42,18)),n.add(Di("spawn-pad",[0,.2,14])),n.add(ll(-10,-14,Math.PI/2)),n.add(ll(10,-14,-Math.PI/2)),n.add(ll(-10,14,Math.PI/2)),n.add(ll(10,14,-Math.PI/2)),n.add(hp(-9.5,-9.5,0)),n.add(hp(9.5,9.5,Math.PI));const a=Di("car-prop",[5,.2,-22]);n.add(a);const o=Di("car-prop",[-22,.2,-4.5]);return o.rotation.y=Math.PI/2,n.add(o),n.add(Di("tree-prop",[-42,.4,-20])),n.add(Di("tree-prop",[44,.4,-18])),n.add(Di("tree-prop",[-42,.4,22])),n.add(Di("tree-prop",[18,.4,40])),n}const Kc=["linear","ease-in","ease-out","hold"];function eE(n,t="linear"){const e=Math.max(0,Math.min(1,n));return t==="hold"?0:t==="ease-in"?e*e:t==="ease-out"?1-(1-e)*(1-e):e}class nE{constructor(){this.tracks=new Map,this.objectMap=new Map,this.duration=30}setDuration(t){const e=Math.max(1,Math.min(600,Number(t)||30));return this.duration=Number(e.toFixed(2)),this.duration}hasTrack(t){if(!t)return!1;const e=this.tracks.get(t.uuid);return!!(e&&e.length>0)}addKeyframe(t,e,i={}){var p;if(!t)return null;this.objectMap.set(t.uuid,t);const s=this.tracks.get(t.uuid)||[],r=Number(Math.max(0,Math.min(this.duration,e)).toFixed(2)),a=s.findIndex(g=>Math.abs(g.time-r)<.03),o=a>=0?s[a].easing:"linear",l=Kc.includes(i.easing)?i.easing:o,c=(p=t.userData)!=null&&p.isR6Rig?i.animState??t.userData.activeAnim??"idle":i.animState??null,h=i.visible!==void 0?!!i.visible:!!t.visible,u={time:r,pos:t.position.clone(),quat:t.quaternion.clone(),scale:t.scale.clone(),easing:l,animState:c,visible:h};let f;return a>=0?(s[a]=u,f=a):(s.push(u),s.sort((g,_)=>g.time-_.time),f=s.indexOf(u)),this.tracks.set(t.uuid,s),{key:u,index:f}}updateKeyframe(t,e,i={}){var a;if(!t)return null;const s=this.tracks.get(t.uuid);if(!s||!s[e])return null;const r=s[e];return i.easing&&Kc.includes(i.easing)&&(r.easing=i.easing),i.visible!==void 0&&(r.visible=!!i.visible),i.animState!==void 0&&((a=t.userData)!=null&&a.isR6Rig)&&(r.animState=i.animState),i.time!==void 0?(r.time=Number(Math.max(0,Math.min(this.duration,Number(i.time)||0)).toFixed(2)),s.sort((o,l)=>o.time-l.time),s.indexOf(r)):e}deleteKeyframe(t,e){if(!t)return!1;const i=this.tracks.get(t.uuid);return!i||e<0||e>=i.length?!1:(i.splice(e,1),i.length===0&&this.tracks.delete(t.uuid),!0)}deleteKeyframeAt(t,e){if(!t)return!1;const i=this.tracks.get(t.uuid);if(!i)return!1;const s=i.findIndex(r=>Math.abs(r.time-e)<.03);return s<0?!1:this.deleteKeyframe(t,s)}getKeyframesFor(t){return t?this.tracks.get(t.uuid)||[]:[]}clearFor(t){t&&this.tracks.delete(t.uuid)}clearAll(){this.tracks.clear(),this.objectMap.clear()}removeObject(t){t&&(this.tracks.delete(t.uuid),this.objectMap.delete(t.uuid))}copyTrack(t,e,i=null){if(!t||!e)return 0;const s=this.tracks.get(t.uuid);if(!s||s.length===0)return 0;this.objectMap.set(e.uuid,e);const r=s.map(a=>{const o=a.pos.clone();return i&&o.add(i),{time:a.time,pos:o,quat:a.quat.clone(),scale:a.scale.clone(),easing:a.easing||"linear",animState:a.animState??null,visible:a.visible!==void 0?a.visible:!0}});return this.tracks.set(e.uuid,r),r.length}evaluate(t){var e,i,s;for(const[r,a]of this.tracks.entries()){const o=this.objectMap.get(r);if(!o||a.length===0)continue;if(a.length===1||t<=a[0].time){const c=a[0];o.position.copy(c.pos),o.quaternion.copy(c.quat),o.scale.copy(c.scale),o.visible=c.visible!==void 0?c.visible:!0,(e=o.userData)!=null&&e.isR6Rig&&c.animState&&(o.userData.activeAnim=c.animState);continue}const l=a[a.length-1];if(t>=l.time){o.position.copy(l.pos),o.quaternion.copy(l.quat),o.scale.copy(l.scale),o.visible=l.visible!==void 0?l.visible:!0,(i=o.userData)!=null&&i.isR6Rig&&l.animState&&(o.userData.activeAnim=l.animState);continue}for(let c=0;c<a.length-1;c++){const h=a[c],u=a[c+1];if(t>=h.time&&t<=u.time){const f=Math.max(1e-4,u.time-h.time),p=(t-h.time)/f,g=h.easing||"linear";if(g==="hold")t>=u.time-1e-4?(o.position.copy(u.pos),o.quaternion.copy(u.quat),o.scale.copy(u.scale)):(o.position.copy(h.pos),o.quaternion.copy(h.quat),o.scale.copy(h.scale));else{const m=eE(p,g);o.position.lerpVectors(h.pos,u.pos,m),o.quaternion.slerpQuaternions(h.quat,u.quat,m),o.scale.lerpVectors(h.scale,u.scale,m)}const _=t>=u.time-1e-4?u:h;o.visible=_.visible!==void 0?_.visible:!0,(s=o.userData)!=null&&s.isR6Rig&&_.animState&&(o.userData.activeAnim=_.animState);break}}}}serialize(t){const e=[];for(const[i,s]of this.tracks.entries()){const r=this.objectMap.get(i);if(!r||s.length===0)continue;const a=t(r);a&&e.push({target:a,keys:s.map(o=>({time:o.time,pos:o.pos.toArray(),quat:o.quat.toArray(),scale:o.scale.toArray(),easing:o.easing||"linear",animState:o.animState??null,visible:o.visible!==void 0?o.visible:!0}))})}return{duration:this.duration,tracks:e}}deserialize(t,e){if(this.clearAll(),!t)return;t.duration!==void 0&&this.setDuration(t.duration);const i=t.tracks||[];for(const s of i){const r=e(s.target);if(!r||!Array.isArray(s.keys))continue;this.objectMap.set(r.uuid,r);const a=s.keys.map(o=>({time:Number(o.time)||0,pos:new R().fromArray(o.pos||[0,0,0]),quat:new Qe().fromArray(o.quat||[0,0,0,1]),scale:new R().fromArray(o.scale||[1,1,1]),easing:Kc.includes(o.easing)?o.easing:"linear",animState:o.animState??null,visible:o.visible!==void 0?!!o.visible:!0}));a.sort((o,l)=>o.time-l.time),this.tracks.set(r.uuid,a)}}}let up=1;const Qc=["cut","linear","ease-in","ease-out","ease-in-out"];function iE(n,t){const e=Math.max(0,Math.min(1,n));return t==="ease-in"?e*e:t==="ease-out"?1-(1-e)*(1-e):t==="ease-in-out"?e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2:e}class sc{constructor(){this.shots=[],this.followShots=!0}getAll(){return this.shots}getSorted(){return[...this.shots].sort((t,e)=>t.inTime-e.inTime)}addShot(t){const e=t.id||`shot_${Date.now()}_${up++}`,i=Qc.includes(t.transition)?t.transition:"cut",s={id:e,name:t.name||`Shot ${this.shots.length+1}`,inTime:Number(Math.max(0,t.inTime??0).toFixed(2)),outTime:Number(Math.max(.1,t.outTime??(t.inTime??0)+3).toFixed(2)),type:t.type==="attached"?"attached":"free",position:t.position?[...t.position]:[16,12,20],target:t.target?[...t.target]:[0,3,0],attachedRef:t.attachedRef||null,attachedLabel:t.attachedLabel||"",localOffset:t.localOffset?[...t.localOffset]:[0,.15,.65],localLookAt:t.localLookAt?[...t.localLookAt]:[0,.15,10],fov:Number(t.fov??60),roll:Number(t.roll??0),transition:i,transitionFrames:Math.max(0,Math.round(Number(t.transitionFrames??0)||0))};return s.outTime<=s.inTime&&(s.outTime=Number((s.inTime+.5).toFixed(2))),this.shots.push(s),s}updateShot(t,e={}){const i=this.shots.find(s=>s.id===t);return i?(e.name!==void 0&&(i.name=e.name),e.inTime!==void 0&&(i.inTime=Number(Math.max(0,Number(e.inTime)||0).toFixed(2))),e.outTime!==void 0&&(i.outTime=Number(Math.max(.1,Number(e.outTime)||.1).toFixed(2))),e.type!==void 0&&(i.type=e.type==="attached"?"attached":"free"),e.position&&(i.position=[...e.position]),e.target&&(i.target=[...e.target]),e.attachedRef!==void 0&&(i.attachedRef=e.attachedRef),e.attachedLabel!==void 0&&(i.attachedLabel=e.attachedLabel),e.localOffset&&(i.localOffset=[...e.localOffset]),e.localLookAt&&(i.localLookAt=[...e.localLookAt]),e.fov!==void 0&&(i.fov=Number(e.fov)),e.roll!==void 0&&(i.roll=Number(e.roll)),e.transition!==void 0&&Qc.includes(e.transition)&&(i.transition=e.transition),e.transitionFrames!==void 0&&(i.transitionFrames=Math.max(0,Math.min(300,Math.round(Number(e.transitionFrames)||0)))),i):null}deleteShot(t){const e=this.shots.findIndex(i=>i.id===t);return e<0?!1:(this.shots.splice(e,1),!0)}moveShot(t,e){const i=this.shots.findIndex(a=>a.id===t);if(i<0)return!1;const s=i+e;if(s<0||s>=this.shots.length)return!1;const[r]=this.shots.splice(i,1);return this.shots.splice(s,0,r),!0}getShotAtTime(t){const e=this.getSorted();let i=null;for(const s of e)t>=s.inTime&&t<s.outTime&&(i=s);if(!i&&e.length>0){const s=e[e.length-1];Math.abs(t-s.outTime)<.03&&(i=s)}return i}getShotContextAtTime(t){const e=this.getSorted();let i=-1;for(let s=0;s<e.length;s++){const r=e[s];t>=r.inTime&&t<r.outTime&&(i=s)}if(i<0&&e.length>0){const s=e.length-1;Math.abs(t-e[s].outTime)<.03&&(i=s)}return i<0?{shot:null,prevShot:null}:{shot:e[i],prevShot:i>0?e[i-1]:null}}getNextDefaultWindow(t){if(this.shots.length===0)return{inTime:0,outTime:Math.min(3,t)};const e=Math.max(...this.shots.map(r=>r.outTime)),i=Math.min(e,Math.max(0,t-1)),s=Math.min(t,i+3);return{inTime:Number(i.toFixed(2)),outTime:Number(Math.max(i+.5,s).toFixed(2))}}static computeAttachedPose(t,e,i){if(!t)return null;t.updateWorldMatrix(!0,!1);const s=new R,r=new Qe;t.getWorldPosition(s),t.getWorldQuaternion(r);const a=new R(...e||[0,.15,.65]).applyQuaternion(r),o=new R(...i||[0,.15,10]).applyQuaternion(r),l=new R(0,1,0).applyQuaternion(r);return{position:s.clone().add(a),lookAt:s.clone().add(o),up:l}}computeShotPose(t,e){const i=new Tn(t.fov||60,.5625,.2,1e3);if(t.type==="attached"&&t.attachedRef&&e){const o=e(t.attachedRef);if(o){const l=sc.computeAttachedPose(o,t.localOffset,t.localLookAt);if(l)return i.position.copy(l.position),i.up.copy(l.up),i.lookAt(l.lookAt),t.roll&&i.rotateZ(t.roll),{position:i.position.clone(),quaternion:i.quaternion.clone(),lookAt:l.lookAt.clone(),up:l.up.clone(),fov:t.fov||60}}}const s=new R(t.position[0],t.position[1],t.position[2]),r=new R(t.target[0],t.target[1],t.target[2]),a=new R(0,1,0);return i.position.copy(s),i.up.copy(a),i.lookAt(r),t.roll&&i.rotateZ(t.roll),{position:s,quaternion:i.quaternion.clone(),lookAt:r,up:a,fov:t.fov||60}}applyShotToCamera(t,e,i,s,r=null,a=null,o=30){if(!t)return!1;if(r&&a!==null&&t.transition&&t.transition!=="cut"&&t.transitionFrames>0){const c=Math.min(t.transitionFrames/o,Math.max(.01,t.outTime-t.inTime)),h=a-t.inTime;if(h>=0&&h<c){const u=h/c,f=iE(u,t.transition),p=this.computeShotPose(r,s),g=this.computeShotPose(t,s);return e.position.lerpVectors(p.position,g.position,f),e.quaternion.slerpQuaternions(p.quaternion,g.quaternion,f),e.fov=ei.lerp(p.fov,g.fov,f),e.updateProjectionMatrix(),i&&i.lerpVectors(p.lookAt,g.lookAt,f),!0}}const l=this.computeShotPose(t,s);return e.fov=l.fov,e.updateProjectionMatrix(),e.position.copy(l.position),e.quaternion.copy(l.quaternion),i&&i.copy(l.lookAt),!0}serialize(){return{followShots:this.followShots,shots:this.shots.map(t=>({...t,position:[...t.position],target:[...t.target],localOffset:[...t.localOffset],localLookAt:[...t.localLookAt],attachedRef:t.attachedRef?{...t.attachedRef}:null,transition:t.transition||"cut",transitionFrames:t.transitionFrames||0}))}}deserialize(t){if(!t){this.shots=[];return}this.followShots=t.followShots!==void 0?!!t.followShots:!0,this.shots=(t.shots||[]).map(e=>({id:e.id||`shot_${Date.now()}_${up++}`,name:e.name||"Shot",inTime:Number(e.inTime)||0,outTime:Number(e.outTime)||3,type:e.type==="attached"?"attached":"free",position:Array.isArray(e.position)?[...e.position]:[16,12,20],target:Array.isArray(e.target)?[...e.target]:[0,3,0],attachedRef:e.attachedRef?{...e.attachedRef}:null,attachedLabel:e.attachedLabel||"",localOffset:Array.isArray(e.localOffset)?[...e.localOffset]:[0,.15,.65],localLookAt:Array.isArray(e.localLookAt)?[...e.localLookAt]:[0,.15,10],fov:Number(e.fov??60),roll:Number(e.roll??0),transition:Qc.includes(e.transition)?e.transition:"cut",transitionFrames:Math.max(0,Math.round(Number(e.transitionFrames??0)||0))}))}}let Jc=1;const Hn=["voice","effects","music"];function sE(n){const t=new Uint8Array(n),e=32768;let i="";for(let s=0;s<t.length;s+=e)i+=String.fromCharCode.apply(null,t.subarray(s,s+e));return btoa(i)}function rE(n){const t=atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i.buffer}class aE{constructor(){this.ctx=null,this.masterGain=null,this.mediaStreamDest=null,this.trackGains={},this.trackVolumes={voice:1,effects:1,music:.7},this.trackMuted={voice:!1,effects:!1,music:!1},this.duckingEnabled=!0,this.duckLevel=.25,this.clips=[],this.buffers=new Map,this.rawBase64=new Map,this.waveformPeaks=new Map,this.activeSources=[],this.isPlaying=!1}ensureContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1,this.mediaStreamDest=this.ctx.createMediaStreamDestination(),this.masterGain.connect(this.ctx.destination),this.masterGain.connect(this.mediaStreamDest),Hn.forEach(e=>{const i=this.ctx.createGain();i.gain.value=this.trackMuted[e]?0:this.trackVolumes[e],i.connect(this.masterGain),this.trackGains[e]=i})}return this.ctx}async resume(){const t=this.ensureContext();t.state==="suspended"&&await t.resume()}getAudioStream(){return this.ensureContext(),this.mediaStreamDest.stream}computePeaks(t,e=48){const i=t.getChannelData(0),s=Math.max(1,Math.floor(i.length/e)),r=[];for(let a=0;a<e;a++){let o=0;const l=a*s,c=Math.min(i.length,l+s);for(let h=l;h<c;h++){const u=Math.abs(i[h]);u>o&&(o=u)}r.push(Number(Math.min(1,o).toFixed(2)))}return r}async importFile(t,e="voice",i=0){const s=Hn.includes(e)?e:"voice",r=this.ensureContext();await this.resume();const a=await t.arrayBuffer(),o=sE(a),l=await r.decodeAudioData(a.slice(0)),c=`aud_${Date.now()}_${Jc++}`,h=Number(l.duration.toFixed(2)),u={id:c,name:t.name||`clip-${Jc}`,track:s,mimeType:t.type||"audio/mpeg",duration:h,startTime:Number(Math.max(0,i).toFixed(2)),volume:1,trimStart:0,trimEnd:h};return this.clips.push(u),this.buffers.set(c,l),this.rawBase64.set(c,o),this.waveformPeaks.set(c,this.computePeaks(l)),u}getClipsForTrack(t){return this.clips.filter(e=>e.track===t).sort((e,i)=>e.startTime-i.startTime)}getEffectiveDuration(t){const e=Math.min(t.duration,Math.max(t.trimStart+.05,t.trimEnd));return Math.max(0,e-t.trimStart)}updateClip(t,e={}){const i=this.clips.find(s=>s.id===t);return i?(e.name!==void 0&&(i.name=String(e.name)),e.track&&Hn.includes(e.track)&&(i.track=e.track),e.startTime!==void 0&&(i.startTime=Number(Math.max(0,Number(e.startTime)||0).toFixed(2))),e.volume!==void 0&&(i.volume=Number(Math.max(0,Math.min(2,Number(e.volume)||0)).toFixed(2))),e.trimStart!==void 0&&(i.trimStart=Number(Math.max(0,Math.min(i.duration-.05,Number(e.trimStart)||0)).toFixed(2)),i.trimEnd<=i.trimStart+.05&&(i.trimEnd=Number(Math.min(i.duration,i.trimStart+.05).toFixed(2)))),e.trimEnd!==void 0&&(i.trimEnd=Number(Math.max(i.trimStart+.05,Math.min(i.duration,Number(e.trimEnd)||i.duration)).toFixed(2))),i):null}deleteClip(t){const e=this.clips.findIndex(i=>i.id===t);return e<0?!1:(this.clips.splice(e,1),!0)}setTrackVolume(t,e){Hn.includes(t)&&(this.trackVolumes[t]=Math.max(0,Math.min(1.5,Number(e)||0)),this.trackGains[t]&&this.ctx&&!this.isPlaying&&this.trackGains[t].gain.setValueAtTime(this.trackMuted[t]?0:this.trackVolumes[t],this.ctx.currentTime))}setTrackMuted(t,e){Hn.includes(t)&&(this.trackMuted[t]=!!e,this.trackGains[t]&&this.ctx&&this.trackGains[t].gain.setValueAtTime(this.trackMuted[t]?0:this.trackVolumes[t],this.ctx.currentTime))}getMergedVoiceIntervals(t=0,e=600){if(this.trackMuted.voice)return[];const i=[];for(const r of this.clips){if(r.track!=="voice"||r.volume<=0)continue;const a=this.getEffectiveDuration(r);if(a<=0)continue;const o=Math.max(t,r.startTime),l=Math.min(e,r.startTime+a);l>o&&i.push([o,l])}if(i.length===0)return[];i.sort((r,a)=>r[0]-a[0]);const s=[i[0]];for(let r=1;r<i.length;r++){const a=s[s.length-1],o=i[r];o[0]<=a[1]+.12?a[1]=Math.max(a[1],o[1]):s.push(o)}return s}async playFrom(t=0,e=300){this.stop();const i=this.ensureContext();await this.resume();const s=i.currentTime+.02;if(this.isPlaying=!0,Hn.forEach(r=>{const a=this.trackGains[r].gain;a.cancelScheduledValues(i.currentTime);const o=this.trackMuted[r]?0:this.trackVolumes[r];a.setValueAtTime(o,i.currentTime)}),this.duckingEnabled&&!this.trackMuted.music){const r=this.trackGains.music.gain,a=this.trackVolumes.music,o=a*Math.max(.02,Math.min(1,this.duckLevel)),l=this.getMergedVoiceIntervals(t,e),c=.08,h=.25;r.cancelScheduledValues(i.currentTime);let u=l.length>0&&l[0][0]<=t+.01;r.setValueAtTime(u?o:a,i.currentTime);for(const[f,p]of l){const g=f-t,_=p-t;if(_<=0)continue;const m=s+Math.max(0,g-c),d=s+Math.max(0,g),x=s+Math.max(0,_),y=s+Math.max(0,_+h);g>.01&&(r.setValueAtTime(a,m),r.linearRampToValueAtTime(o,d)),r.setValueAtTime(o,x),r.linearRampToValueAtTime(a,y)}}for(const r of this.clips){const a=this.buffers.get(r.id);if(!a)continue;const o=this.getEffectiveDuration(r);if(o<=0||r.startTime+o<=t||r.startTime>=e)continue;const c=i.createBufferSource();c.buffer=a;const h=i.createGain();h.gain.value=r.volume,c.connect(h),h.connect(this.trackGains[r.track]);let u=s,f=r.trimStart,p=o;if(r.startTime>=t)u=s+(r.startTime-t),p=Math.min(o,e-r.startTime);else{const g=t-r.startTime;f=r.trimStart+g,p=Math.min(o-g,e-t)}p>.01&&f<a.duration&&(c.start(u,f,Math.min(p,a.duration-f)),this.activeSources.push({source:c,clipGain:h}))}}async renderOffline(t,e=48e3){if(!this.clips.some(l=>this.buffers.has(l.id)&&!this.trackMuted[l.track]&&l.volume>0)||t<=0)return null;const s=Math.max(1,Math.ceil(t*e)),r=new OfflineAudioContext(2,s,e),a=r.createGain();a.gain.value=1,a.connect(r.destination);const o={};if(Hn.forEach(l=>{const c=r.createGain();c.gain.value=this.trackMuted[l]?0:this.trackVolumes[l],c.connect(a),o[l]=c}),this.duckingEnabled&&!this.trackMuted.music){const l=o.music.gain,c=this.trackVolumes.music,h=c*Math.max(.02,Math.min(1,this.duckLevel)),u=this.getMergedVoiceIntervals(0,t),f=.08,p=.25,g=u.length>0&&u[0][0]<=.01;l.setValueAtTime(g?h:c,0);for(const[_,m]of u)m<=0||(_>.01&&(l.setValueAtTime(c,Math.max(0,_-f)),l.linearRampToValueAtTime(h,Math.max(0,_))),l.setValueAtTime(h,Math.min(t,m)),l.linearRampToValueAtTime(c,Math.min(t,m+p)))}for(const l of this.clips){const c=this.buffers.get(l.id);if(!c||this.trackMuted[l.track])continue;const h=this.getEffectiveDuration(l);if(h<=0||l.startTime>=t)continue;const u=r.createBufferSource();u.buffer=c;const f=r.createGain();f.gain.value=l.volume,u.connect(f),f.connect(o[l.track]);const p=Math.min(h,t-l.startTime,c.duration-l.trimStart);p>.005&&u.start(l.startTime,l.trimStart,p)}return r.startRendering()}stop(){this.isPlaying=!1;for(const t of this.activeSources)try{t.source.stop(),t.source.disconnect(),t.clipGain.disconnect()}catch{}this.activeSources=[],this.ctx&&Hn.forEach(t=>{var i;const e=(i=this.trackGains[t])==null?void 0:i.gain;e&&(e.cancelScheduledValues(this.ctx.currentTime),e.setValueAtTime(this.trackMuted[t]?0:this.trackVolumes[t],this.ctx.currentTime))})}serialize({includeData:t=!1}={}){return{duckingEnabled:this.duckingEnabled,duckLevel:this.duckLevel,trackVolumes:{...this.trackVolumes},trackMuted:{...this.trackMuted},clips:this.clips.map(e=>{const i={...e};return t&&this.rawBase64.has(e.id)&&(i.dataBase64=this.rawBase64.get(e.id)),i})}}async deserialize(t){if(this.stop(),!t){this.clips=[];return}this.duckingEnabled=t.duckingEnabled!==void 0?!!t.duckingEnabled:!0,this.duckLevel=t.duckLevel!==void 0?Number(t.duckLevel):.25,t.trackVolumes&&Hn.forEach(i=>{t.trackVolumes[i]!==void 0&&(this.trackVolumes[i]=Number(t.trackVolumes[i]))}),t.trackMuted&&Hn.forEach(i=>{t.trackMuted[i]!==void 0&&(this.trackMuted[i]=!!t.trackMuted[i])});const e=[];for(const i of t.clips||[]){const s=i.id||`aud_${Date.now()}_${Jc++}`,r={id:s,name:i.name||"Audio Clip",track:Hn.includes(i.track)?i.track:"voice",mimeType:i.mimeType||"audio/mpeg",duration:Number(i.duration)||1,startTime:Number(i.startTime)||0,volume:i.volume!==void 0?Number(i.volume):1,trimStart:Number(i.trimStart)||0,trimEnd:i.trimEnd!==void 0?Number(i.trimEnd):Number(i.duration)||1};if(i.dataBase64&&!this.buffers.has(s))try{const a=this.ensureContext(),o=rE(i.dataBase64),l=await a.decodeAudioData(o.slice(0));r.duration=Number(l.duration.toFixed(2)),r.trimEnd>r.duration&&(r.trimEnd=r.duration),this.buffers.set(s,l),this.rawBase64.set(s,i.dataBase64),this.waveformPeaks.set(s,this.computePeaks(l))}catch(a){console.warn("Failed to decode saved audio clip:",r.name,a)}e.push(r)}this.clips=e}restoreMetadata(t){this.stop(),t&&(this.duckingEnabled=t.duckingEnabled!==void 0?!!t.duckingEnabled:!0,this.duckLevel=t.duckLevel!==void 0?Number(t.duckLevel):.25,t.trackVolumes&&(this.trackVolumes={...t.trackVolumes}),t.trackMuted&&(this.trackMuted={...t.trackMuted}),this.clips=(t.clips||[]).map(e=>({...e})))}}let dp=1;class Dm{constructor(){this.captions=[]}getAll(){return this.captions}getSorted(){return[...this.captions].sort((t,e)=>t.inTime-e.inTime)}addCaption(t,e,i){const s=String(t||"").trim().split(/\s+/)[0]||"WORD",r=Number(Math.max(0,Number(e)||0).toFixed(2)),a=Number(Math.max(r+.05,Number(i)||r+.45).toFixed(2)),o={id:`cap_${Date.now()}_${dp++}`,word:s,inTime:r,outTime:a};return this.captions.push(o),this.captions.sort((l,c)=>l.inTime-c.inTime),o}updateCaption(t,e={}){const i=this.captions.find(s=>s.id===t);if(!i)return null;if(e.word!==void 0){const s=String(e.word).trim().split(/\s+/)[0];s!==void 0&&(i.word=s)}return e.inTime!==void 0&&(i.inTime=Number(Math.max(0,Number(e.inTime)||0).toFixed(2))),e.outTime!==void 0&&(i.outTime=Number(Math.max(i.inTime+.05,Number(e.outTime)||.1).toFixed(2))),this.captions.sort((s,r)=>s.inTime-r.inTime),i}deleteCaption(t){const e=this.captions.findIndex(i=>i.id===t);return e<0?!1:(this.captions.splice(e,1),!0)}getActiveWord(t){let e="";for(const i of this.captions)t>=i.inTime&&t<i.outTime&&(e=i.word);return e}static drawOnCanvas(t,e,i,s){if(!s)return;const r=Math.round(i*.058),a=Math.max(4,Math.round(r*.17)),o=Math.round(i*.67),l=Math.round(e/2);t.save(),t.font=`900 ${r}px "Arial Black", "Impact", "Segoe UI", system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.miterLimit=2,t.shadowColor="rgba(0, 0, 0, 0.55)",t.shadowBlur=Math.round(r*.18),t.shadowOffsetX=0,t.shadowOffsetY=Math.round(r*.06),t.strokeStyle="#000000",t.lineWidth=a,t.strokeText(s.toUpperCase(),l,o),t.shadowColor="transparent",t.fillStyle="#FFFFFF",t.fillText(s.toUpperCase(),l,o),t.restore()}serialize(){return this.captions.map(t=>({...t}))}deserialize(t){this.captions=Array.isArray(t)?t.map(e=>({id:e.id||`cap_${Date.now()}_${dp++}`,word:String(e.word||"").trim().split(/\s+/)[0]||"",inTime:Number(e.inTime)||0,outTime:Number(e.outTime)||.45})):[],this.captions.sort((e,i)=>e.inTime-i.inTime)}}class oE{constructor(t=50){this.maxDepth=t,this.undoStack=[],this.redoStack=[]}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}push(t){if(!t)return;const e=typeof t=="string"?t:JSON.stringify(t);this.undoStack[this.undoStack.length-1]!==e&&(this.undoStack.push(e),this.undoStack.length>this.maxDepth&&this.undoStack.shift(),this.redoStack.length=0)}undo(t){if(!this.canUndo)return null;const e=typeof t=="string"?t:JSON.stringify(t);this.redoStack.push(e);const i=this.undoStack.pop();return JSON.parse(i)}redo(t){if(!this.canRedo)return null;const e=typeof t=="string"?t:JSON.stringify(t);this.undoStack.push(e);const i=this.redoStack.pop();return JSON.parse(i)}clear(){this.undoStack.length=0,this.redoStack.length=0}}var $u=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},L=(n,t,e)=>($u(n,t,"read from private field"),e?e.call(n):t.get(n)),Qt=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},on=(n,t,e,i)=>($u(n,t,"write to private field"),t.set(n,e),e),lE=(n,t,e,i)=>({set _(s){on(n,t,s)},get _(){return L(n,t,i)}}),ne=(n,t,e)=>($u(n,t,"access private method"),e),ae=new Uint8Array(8),xi=new DataView(ae.buffer),Ke=n=>[(n%256+256)%256],fe=n=>(xi.setUint16(0,n,!1),[ae[0],ae[1]]),cE=n=>(xi.setInt16(0,n,!1),[ae[0],ae[1]]),Im=n=>(xi.setUint32(0,n,!1),[ae[1],ae[2],ae[3]]),yt=n=>(xi.setUint32(0,n,!1),[ae[0],ae[1],ae[2],ae[3]]),hE=n=>(xi.setInt32(0,n,!1),[ae[0],ae[1],ae[2],ae[3]]),nr=n=>(xi.setUint32(0,Math.floor(n/2**32),!1),xi.setUint32(4,n,!1),[ae[0],ae[1],ae[2],ae[3],ae[4],ae[5],ae[6],ae[7]]),qu=n=>(xi.setInt16(0,2**8*n,!1),[ae[0],ae[1]]),pi=n=>(xi.setInt32(0,2**16*n,!1),[ae[0],ae[1],ae[2],ae[3]]),th=n=>(xi.setInt32(0,2**30*n,!1),[ae[0],ae[1],ae[2],ae[3]]),Vn=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},Fl=n=>n&&n[n.length-1],Yu=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},vi=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},Lm=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},Um=Lm(0),Nm=n=>[pi(n[0]),pi(n[1]),th(n[2]),pi(n[3]),pi(n[4]),th(n[5]),pi(n[6]),pi(n[7]),th(n[8])],Va=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Va):Object.fromEntries(Object.entries(n).map(([t,e])=>[t,Va(e)])),ra=n=>n>=0&&n<2**32,je=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),Ne=(n,t,e,i,s)=>je(n,[Ke(t),Im(e),i??[]],s),uE=n=>{let t=512;return n.fragmented?je("ftyp",[Vn("iso5"),yt(t),Vn("iso5"),Vn("iso6"),Vn("mp41")]):je("ftyp",[Vn("isom"),yt(t),Vn("isom"),n.holdsAvc?Vn("avc1"):[],Vn("mp41")])},Yh=n=>({type:"mdat",largeSize:n}),dE=n=>({type:"free",size:n}),_l=(n,t,e=!1)=>je("moov",null,[fE(t,n),...n.map(i=>pE(i,t)),e?XE(n):null]),fE=(n,t)=>{let e=vi(Math.max(0,...t.filter(a=>a.samples.length>0).map(a=>{const o=Yu(a.samples);return o.presentationTimestamp+o.duration})),Kh),i=Math.max(...t.map(a=>a.id))+1,s=!ra(n)||!ra(e),r=s?nr:yt;return Ne("mvhd",+s,0,[r(n),r(n),yt(Kh),r(e),pi(1),qu(1),Array(10).fill(0),Nm(Um),Array(24).fill(0),yt(i)])},pE=(n,t)=>je("trak",null,[mE(n,t),gE(n,t)]),mE=(n,t)=>{let e=Yu(n.samples),i=vi(e?e.presentationTimestamp+e.duration:0,Kh),s=!ra(t)||!ra(i),r=s?nr:yt,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?Lm(n.info.rotation):n.info.rotation:a=Um,Ne("tkhd",+s,3,[r(t),r(t),yt(n.id),yt(0),r(i),Array(8).fill(0),fe(0),fe(0),qu(n.info.type==="audio"?1:0),fe(0),Nm(a),pi(n.info.type==="video"?n.info.width:0),pi(n.info.type==="video"?n.info.height:0)])},gE=(n,t)=>je("mdia",null,[_E(n,t),vE(n.info.type==="video"?"vide":"soun"),yE(n)]),_E=(n,t)=>{let e=Yu(n.samples),i=vi(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!ra(t)||!ra(i),r=s?nr:yt;return Ne("mdhd",+s,0,[r(t),r(t),yt(n.timescale),r(i),fe(21956),fe(0)])},vE=n=>Ne("hdlr",0,0,[Vn("mhlr"),Vn(n),yt(0),yt(0),yt(0),Vn("mp4-muxer-hdlr",!0)]),yE=n=>je("minf",null,[n.info.type==="video"?xE():SE(),ME(),bE(n)]),xE=()=>Ne("vmhd",0,1,[fe(0),fe(0),fe(0),fe(0)]),SE=()=>Ne("smhd",0,0,[fe(0),fe(0)]),ME=()=>je("dinf",null,[EE()]),EE=()=>Ne("dref",0,0,[yt(1)],[wE()]),wE=()=>Ne("url ",0,1),bE=n=>{const t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return je("stbl",null,[TE(n),OE(n),zE(n),HE(n),VE(n),GE(n),t?WE(n):null])},TE=n=>Ne("stsd",0,0,[yt(1)],[n.info.type==="video"?AE(ew[n.info.codec],n):FE(iw[n.info.codec],n)]),AE=(n,t)=>je(n,[Array(6).fill(0),fe(1),fe(0),fe(0),Array(12).fill(0),fe(t.info.width),fe(t.info.height),yt(4718592),yt(4718592),yt(0),fe(1),Array(32).fill(0),fe(24),cE(65535)],[nw[t.info.codec](t),t.info.decoderConfig.colorSpace?DE(t):null]),CE={bt709:1,bt470bg:5,smpte170m:6},RE={bt709:1,smpte170m:6,"iec61966-2-1":13},PE={rgb:0,bt709:1,bt470bg:5,smpte170m:6},DE=n=>je("colr",[Vn("nclx"),fe(CE[n.info.decoderConfig.colorSpace.primaries]),fe(RE[n.info.decoderConfig.colorSpace.transfer]),fe(PE[n.info.decoderConfig.colorSpace.matrix]),Ke((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),IE=n=>n.info.decoderConfig&&je("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),LE=n=>n.info.decoderConfig&&je("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),UE=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),o=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return Ne("vpcC",1,0,[Ke(i),Ke(s),Ke(o),Ke(2),Ke(2),Ke(2),fe(0)])},NE=()=>{let e=(1<<7)+1;return je("av1C",[e,0,0,0])},FE=(n,t)=>je(n,[Array(6).fill(0),fe(1),fe(0),fe(0),yt(0),fe(t.info.numberOfChannels),fe(16),fe(0),fe(0),pi(t.info.sampleRate)],[sw[t.info.codec](t)]),BE=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return Ne("esds",0,0,[yt(58753152),Ke(32+t.byteLength),fe(1),Ke(0),yt(75530368),Ke(18+t.byteLength),Ke(64),Ke(21),Im(0),yt(130071),yt(130071),yt(92307584),Ke(t.byteLength),...t,yt(109084800),Ke(1),Ke(2)])},kE=n=>{var s;let t=3840,e=0;const i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");const r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=r.getUint16(10,!0),e=r.getInt16(14,!0)}return je("dOps",[Ke(0),Ke(n.info.numberOfChannels),fe(t),yt(n.info.sampleRate),qu(e),Ke(0)])},OE=n=>Ne("stts",0,0,[yt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[yt(t.sampleCount),yt(t.sampleDelta)])]),zE=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return Ne("stss",0,0,[yt(t.length),t.map(([e])=>yt(e+1))])},HE=n=>Ne("stsc",0,0,[yt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[yt(t.firstChunk),yt(t.samplesPerChunk),yt(1)])]),VE=n=>Ne("stsz",0,0,[yt(0),yt(n.samples.length),n.samples.map(t=>yt(t.size))]),GE=n=>n.finalizedChunks.length>0&&Fl(n.finalizedChunks).offset>=2**32?Ne("co64",0,0,[yt(n.finalizedChunks.length),n.finalizedChunks.map(t=>nr(t.offset))]):Ne("stco",0,0,[yt(n.finalizedChunks.length),n.finalizedChunks.map(t=>yt(t.offset))]),WE=n=>Ne("ctts",0,0,[yt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[yt(t.sampleCount),yt(t.sampleCompositionTimeOffset)])]),XE=n=>je("mvex",null,n.map($E)),$E=n=>Ne("trex",0,0,[yt(n.id),yt(1),yt(0),yt(0),yt(0)]),fp=(n,t)=>je("moof",null,[qE(n),...t.map(YE)]),qE=n=>Ne("mfhd",0,0,[yt(n)]),Fm=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},YE=n=>je("traf",null,[jE(n),ZE(n),KE(n)]),jE=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:Fm(e)};return Ne("tfhd",0,t,[yt(n.id),yt(i.duration),yt(i.size),yt(i.flags)])},ZE=n=>Ne("tfdt",1,0,[nr(vi(n.currentChunk.startTimestamp,n.timescale))]),KE=n=>{let t=n.currentChunk.samples.map(_=>_.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(_=>_.size),i=n.currentChunk.samples.map(Fm),s=n.currentChunk.samples.map(_=>vi(_.presentationTimestamp-_.decodeTimestamp,n.timescale)),r=new Set(t),a=new Set(e),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],h=r.size>1,u=a.size>1,f=!c&&o.size>1,p=l.size>1||[...l].some(_=>_!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+u,g|=1024*+f,g|=2048*+p,Ne("trun",1,g,[yt(n.currentChunk.samples.length),yt(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?yt(i[0]):[],n.currentChunk.samples.map((_,m)=>[h?yt(t[m]):[],u?yt(e[m]):[],f?yt(i[m]):[],p?hE(s[m]):[]])])},QE=n=>je("mfra",null,[...n.map(JE),tw()]),JE=(n,t)=>Ne("tfra",1,0,[yt(n.id),yt(63),yt(n.finalizedChunks.length),n.finalizedChunks.map(i=>[nr(vi(i.startTimestamp,n.timescale)),nr(i.moofOffset),yt(t+1),yt(1),yt(1)])]),tw=()=>Ne("mfro",0,0,[yt(0)]),ew={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},nw={avc:IE,hevc:LE,vp9:UE,av1:NE},iw={aac:"mp4a",opus:"Opus"},sw={aac:BE,opus:kE},rc=class{},Bm=class extends rc{constructor(){super(...arguments),this.buffer=null}},km=class extends rc{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},rw=class extends rc{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Cs,Rr,Om=class{constructor(){this.pos=0,Qt(this,Cs,new Uint8Array(8)),Qt(this,Rr,new DataView(L(this,Cs).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){L(this,Rr).setUint32(0,t,!1),this.write(L(this,Cs).subarray(0,4))}writeU64(t){L(this,Rr).setUint32(0,Math.floor(t/2**32),!1),L(this,Rr).setUint32(4,t,!1),this.write(L(this,Cs).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)L(this,Rr).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(L(this,Cs));t.length%8!==0&&this.write(L(this,Cs).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let i=this.pos,s=t.size??i-e;this.seek(e),this.writeBoxHeader(t,s),this.seek(i)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let i of t.children)i&&(e+=this.measureBox(i));return e}}};Cs=new WeakMap;Rr=new WeakMap;var vl,qs,co,La,yl,jh,aw=class extends Om{constructor(t){super(),Qt(this,yl),Qt(this,vl,void 0),Qt(this,qs,new ArrayBuffer(2**16)),Qt(this,co,new Uint8Array(L(this,qs))),Qt(this,La,0),on(this,vl,t)}write(t){ne(this,yl,jh).call(this,this.pos+t.byteLength),L(this,co).set(t,this.pos),this.pos+=t.byteLength,on(this,La,Math.max(L(this,La),this.pos))}finalize(){ne(this,yl,jh).call(this,this.pos),L(this,vl).buffer=L(this,qs).slice(0,Math.max(L(this,La),this.pos))}};vl=new WeakMap;qs=new WeakMap;co=new WeakMap;La=new WeakMap;yl=new WeakSet;jh=function(n){let t=L(this,qs).byteLength;for(;t<n;)t*=2;if(t===L(this,qs).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(L(this,co),0),on(this,qs,e),on(this,co,i)};var ow=2**24,lw=2,Ga,Rs,Ua,Oi,Un,Bl,Zh,ju,zm,Zu,Hm,Wa,kl,Ku=class extends Om{constructor(t){var e,i;super(),Qt(this,Bl),Qt(this,ju),Qt(this,Zu),Qt(this,Wa),Qt(this,Ga,void 0),Qt(this,Rs,[]),Qt(this,Ua,void 0),Qt(this,Oi,void 0),Qt(this,Un,[]),on(this,Ga,t),on(this,Ua,((e=t.options)==null?void 0:e.chunked)??!1),on(this,Oi,((i=t.options)==null?void 0:i.chunkSize)??ow)}write(t){L(this,Rs).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){var i,s;if(L(this,Rs).length===0)return;let t=[],e=[...L(this,Rs)].sort((r,a)=>r.start-a.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let r=1;r<e.length;r++){let a=t[t.length-1],o=e[r];o.start<=a.start+a.size?a.size=Math.max(a.size,o.start+o.data.byteLength-a.start):t.push({start:o.start,size:o.data.byteLength})}for(let r of t){r.data=new Uint8Array(r.size);for(let a of L(this,Rs))r.start<=a.start&&a.start<r.start+r.size&&r.data.set(a.data,a.start-r.start);L(this,Ua)?(ne(this,Bl,Zh).call(this,r.data,r.start),ne(this,Wa,kl).call(this)):(s=(i=L(this,Ga).options).onData)==null||s.call(i,r.data,r.start)}L(this,Rs).length=0}finalize(){L(this,Ua)&&ne(this,Wa,kl).call(this,!0)}};Ga=new WeakMap;Rs=new WeakMap;Ua=new WeakMap;Oi=new WeakMap;Un=new WeakMap;Bl=new WeakSet;Zh=function(n,t){let e=L(this,Un).findIndex(o=>o.start<=t&&t<o.start+L(this,Oi));e===-1&&(e=ne(this,Zu,Hm).call(this,t));let i=L(this,Un)[e],s=t-i.start,r=n.subarray(0,Math.min(L(this,Oi)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ne(this,ju,zm).call(this,i,a),i.written[0].start===0&&i.written[0].end===L(this,Oi)&&(i.shouldFlush=!0),L(this,Un).length>lw){for(let o=0;o<L(this,Un).length-1;o++)L(this,Un)[o].shouldFlush=!0;ne(this,Wa,kl).call(this)}r.byteLength<n.byteLength&&ne(this,Bl,Zh).call(this,n.subarray(r.byteLength),t+r.byteLength)};ju=new WeakSet;zm=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Zu=new WeakSet;Hm=function(n){let e={start:Math.floor(n/L(this,Oi))*L(this,Oi),data:new Uint8Array(L(this,Oi)),written:[],shouldFlush:!1};return L(this,Un).push(e),L(this,Un).sort((i,s)=>i.start-s.start),L(this,Un).indexOf(e)};Wa=new WeakSet;kl=function(n=!1){var t,e;for(let i=0;i<L(this,Un).length;i++){let s=L(this,Un)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(e=(t=L(this,Ga).options).onData)==null||e.call(t,s.data.subarray(r.start,r.end),s.start+r.start);L(this,Un).splice(i--,1)}}};var cw=class extends Ku{constructor(t){var e;super(new km({onData:(i,s)=>t.stream.write({type:"write",data:i,position:s}),chunked:!0,chunkSize:(e=t.options)==null?void 0:e.chunkSize}))}},Kh=1e3,hw=["avc","hevc","vp9","av1"],uw=["aac","opus"],dw=2082844800,fw=["strict","offset","cross-track-offset"],Ut,Ot,Ol,In,ln,rn,Ur,Wr,Qu,Ps,Ds,Xa,Qh,Vm,Jh,Gm,Ju,Wm,tu,Xm,td,$m,xl,eu,li,Ii,ed,qm,$a,zl,Hl,nd,aa,So,Sl,nu,pw=class{constructor(t){if(Qt(this,Qh),Qt(this,Jh),Qt(this,Ju),Qt(this,tu),Qt(this,td),Qt(this,xl),Qt(this,li),Qt(this,ed),Qt(this,$a),Qt(this,Hl),Qt(this,aa),Qt(this,Sl),Qt(this,Ut,void 0),Qt(this,Ot,void 0),Qt(this,Ol,void 0),Qt(this,In,void 0),Qt(this,ln,null),Qt(this,rn,null),Qt(this,Ur,Math.floor(Date.now()/1e3)+dw),Qt(this,Wr,[]),Qt(this,Qu,1),Qt(this,Ps,[]),Qt(this,Ds,[]),Qt(this,Xa,!1),ne(this,Qh,Vm).call(this,t),t.video=Va(t.video),t.audio=Va(t.audio),t.fastStart=Va(t.fastStart),this.target=t.target,on(this,Ut,{firstTimestampBehavior:"strict",...t}),t.target instanceof Bm)on(this,Ot,new aw(t.target));else if(t.target instanceof km)on(this,Ot,new Ku(t.target));else if(t.target instanceof rw)on(this,Ot,new cw(t.target));else throw new Error(`Invalid target: ${t.target}`);ne(this,tu,Xm).call(this),ne(this,Jh,Gm).call(this)}addVideoChunk(t,e,i,s){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(i!==void 0&&(!Number.isFinite(i)||i<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,i??t.timestamp,t.duration,e,s)}addVideoChunkRaw(t,e,i,s,r,a){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(s)||s<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(a!==void 0&&!Number.isFinite(a))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ne(this,Sl,nu).call(this),!L(this,Ut).video)throw new Error("No video track declared.");if(typeof L(this,Ut).fastStart=="object"&&L(this,ln).samples.length===L(this,Ut).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${L(this,Ut).fastStart.expectedVideoChunks}).`);let o=ne(this,xl,eu).call(this,L(this,ln),t,e,i,s,r,a);if(L(this,Ut).fastStart==="fragmented"&&L(this,rn)){for(;L(this,Ds).length>0&&L(this,Ds)[0].decodeTimestamp<=o.decodeTimestamp;){let l=L(this,Ds).shift();ne(this,li,Ii).call(this,L(this,rn),l)}o.decodeTimestamp<=L(this,rn).lastDecodeTimestamp?ne(this,li,Ii).call(this,L(this,ln),o):L(this,Ps).push(o)}else ne(this,li,Ii).call(this,L(this,ln),o)}addAudioChunk(t,e,i){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(i!==void 0&&(!Number.isFinite(i)||i<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addAudioChunkRaw(s,t.type,i??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(s)||s<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ne(this,Sl,nu).call(this),!L(this,Ut).audio)throw new Error("No audio track declared.");if(typeof L(this,Ut).fastStart=="object"&&L(this,rn).samples.length===L(this,Ut).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${L(this,Ut).fastStart.expectedAudioChunks}).`);let a=ne(this,xl,eu).call(this,L(this,rn),t,e,i,s,r);if(L(this,Ut).fastStart==="fragmented"&&L(this,ln)){for(;L(this,Ps).length>0&&L(this,Ps)[0].decodeTimestamp<=a.decodeTimestamp;){let o=L(this,Ps).shift();ne(this,li,Ii).call(this,L(this,ln),o)}a.decodeTimestamp<=L(this,ln).lastDecodeTimestamp?ne(this,li,Ii).call(this,L(this,rn),a):L(this,Ds).push(a)}else ne(this,li,Ii).call(this,L(this,rn),a)}finalize(){if(L(this,Xa))throw new Error("Cannot finalize a muxer more than once.");if(L(this,Ut).fastStart==="fragmented"){for(let e of L(this,Ps))ne(this,li,Ii).call(this,L(this,ln),e);for(let e of L(this,Ds))ne(this,li,Ii).call(this,L(this,rn),e);ne(this,Hl,nd).call(this,!1)}else L(this,ln)&&ne(this,$a,zl).call(this,L(this,ln)),L(this,rn)&&ne(this,$a,zl).call(this,L(this,rn));let t=[L(this,ln),L(this,rn)].filter(Boolean);if(L(this,Ut).fastStart==="in-memory"){let e;for(let s=0;s<2;s++){let r=_l(t,L(this,Ur)),a=L(this,Ot).measureBox(r);e=L(this,Ot).measureBox(L(this,In));let o=L(this,Ot).pos+a+e;for(let l of L(this,Wr)){l.offset=o;for(let{data:c}of l.samples)o+=c.byteLength,e+=c.byteLength}if(o<2**32)break;e>=2**32&&(L(this,In).largeSize=!0)}let i=_l(t,L(this,Ur));L(this,Ot).writeBox(i),L(this,In).size=e,L(this,Ot).writeBox(L(this,In));for(let s of L(this,Wr))for(let r of s.samples)L(this,Ot).write(r.data),r.data=null}else if(L(this,Ut).fastStart==="fragmented"){let e=L(this,Ot).pos,i=QE(t);L(this,Ot).writeBox(i);let s=L(this,Ot).pos-e;L(this,Ot).seek(L(this,Ot).pos-4),L(this,Ot).writeU32(s)}else{let e=L(this,Ot).offsets.get(L(this,In)),i=L(this,Ot).pos-e;L(this,In).size=i,L(this,In).largeSize=i>=2**32,L(this,Ot).patchBox(L(this,In));let s=_l(t,L(this,Ur));if(typeof L(this,Ut).fastStart=="object"){L(this,Ot).seek(L(this,Ol)),L(this,Ot).writeBox(s);let r=e-L(this,Ot).pos;L(this,Ot).writeBox(dE(r))}else L(this,Ot).writeBox(s)}ne(this,aa,So).call(this),L(this,Ot).finalize(),on(this,Xa,!0)}};Ut=new WeakMap;Ot=new WeakMap;Ol=new WeakMap;In=new WeakMap;ln=new WeakMap;rn=new WeakMap;Ur=new WeakMap;Wr=new WeakMap;Qu=new WeakMap;Ps=new WeakMap;Ds=new WeakMap;Xa=new WeakMap;Qh=new WeakSet;Vm=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof rc))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!hw.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);const t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!uw.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!fw.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Jh=new WeakSet;Gm=function(){var n;if(L(this,Ot).writeBox(uE({holdsAvc:((n=L(this,Ut).video)==null?void 0:n.codec)==="avc",fragmented:L(this,Ut).fastStart==="fragmented"})),on(this,Ol,L(this,Ot).pos),L(this,Ut).fastStart==="in-memory")on(this,In,Yh(!1));else if(L(this,Ut).fastStart!=="fragmented"){if(typeof L(this,Ut).fastStart=="object"){let t=ne(this,Ju,Wm).call(this);L(this,Ot).seek(L(this,Ot).pos+t)}on(this,In,Yh(!0)),L(this,Ot).writeBox(L(this,In))}ne(this,aa,So).call(this)};Ju=new WeakSet;Wm=function(){if(typeof L(this,Ut).fastStart!="object")return;let n=0,t=[L(this,Ut).fastStart.expectedVideoChunks,L(this,Ut).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};tu=new WeakSet;Xm=function(){if(L(this,Ut).video&&on(this,ln,{id:1,info:{type:"video",codec:L(this,Ut).video.codec,width:L(this,Ut).video.width,height:L(this,Ut).video.height,rotation:L(this,Ut).video.rotation??0,decoderConfig:null},timescale:L(this,Ut).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),L(this,Ut).audio&&(on(this,rn,{id:L(this,Ut).video?2:1,info:{type:"audio",codec:L(this,Ut).audio.codec,numberOfChannels:L(this,Ut).audio.numberOfChannels,sampleRate:L(this,Ut).audio.sampleRate,decoderConfig:null},timescale:L(this,Ut).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),L(this,Ut).audio.codec==="aac")){let n=ne(this,td,$m).call(this,2,L(this,Ut).audio.sampleRate,L(this,Ut).audio.numberOfChannels);L(this,rn).info.decoderConfig={codec:L(this,Ut).audio.codec,description:n,numberOfChannels:L(this,Ut).audio.numberOfChannels,sampleRate:L(this,Ut).audio.sampleRate}}};td=new WeakSet;$m=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=t.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};xl=new WeakSet;eu=function(n,t,e,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,h=ne(this,ed,qm).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:vi(c,n.timescale)}};li=new WeakSet;Ii=function(n,t){L(this,Ut).fastStart!=="fragmented"&&n.samples.push(t);const e=vi(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=vi(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,L(this,Ut).fastStart!=="fragmented"){let a=Fl(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));const o=Fl(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===e?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,L(this,Ut).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:vi(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(L(this,Ut).fastStart==="fragmented"){let r=L(this,ln)??L(this,rn);const a=L(this,Ut).minFragmentDuration??1;n===r&&t.type==="key"&&s>=a&&(i=!0,ne(this,Hl,nd).call(this))}else i=s>=.5}i&&(n.currentChunk&&ne(this,$a,zl).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};ed=new WeakSet;qm=function(n,t,e){var a,o;const i=L(this,Ut).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(L(this,Ut).firstTimestampBehavior==="offset"||L(this,Ut).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let l;L(this,Ut).firstTimestampBehavior==="offset"?l=e.firstDecodeTimestamp:l=Math.min(((a=L(this,ln))==null?void 0:a.firstDecodeTimestamp)??1/0,((o=L(this,rn))==null?void 0:o.firstDecodeTimestamp)??1/0),t-=l,n-=l}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};$a=new WeakSet;zl=function(n){if(L(this,Ut).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),L(this,Wr).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Fl(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),L(this,Ut).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=L(this,Ot).pos;for(let t of n.currentChunk.samples)L(this,Ot).write(t.data),t.data=null;ne(this,aa,So).call(this)}};Hl=new WeakSet;nd=function(n=!0){if(L(this,Ut).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[L(this,ln),L(this,rn)].filter(o=>o&&o.currentChunk);if(t.length===0)return;let e=lE(this,Qu)._++;if(e===1){let o=_l(t,L(this,Ur),!0);L(this,Ot).writeBox(o)}let i=L(this,Ot).pos,s=fp(e,t);L(this,Ot).writeBox(s);{let o=Yh(!1),l=0;for(let h of t)for(let u of h.currentChunk.samples)l+=u.size;let c=L(this,Ot).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=L(this,Ot).measureBox(o)+l),o.size=c,L(this,Ot).writeBox(o)}for(let o of t){o.currentChunk.offset=L(this,Ot).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)L(this,Ot).write(l.data),l.data=null}let r=L(this,Ot).pos;L(this,Ot).seek(L(this,Ot).offsets.get(s));let a=fp(e,t);L(this,Ot).writeBox(a),L(this,Ot).seek(r);for(let o of t)o.finalizedChunks.push(o.currentChunk),L(this,Wr).push(o.currentChunk),o.currentChunk=null;n&&ne(this,aa,So).call(this)};aa=new WeakSet;So=function(){L(this,Ot)instanceof Ku&&L(this,Ot).flush()};Sl=new WeakSet;nu=function(){if(L(this,Xa))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var id=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},b=(n,t,e)=>(id(n,t,"read from private field"),e?e.call(n):t.get(n)),lt=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},Gt=(n,t,e,i)=>(id(n,t,"write to private field"),t.set(n,e),e),wt=(n,t,e)=>(id(n,t,"access private method"),e),Ym=class{constructor(n){this.value=n}},sd=class{constructor(n){this.value=n}},jm=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,mw=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},Cr=(n,t,e)=>{let i=0;for(let s=t;s<e;s++){let r=Math.floor(s/8),a=n[r],o=7-(s&7),l=(a&1<<o)>>o;i<<=1,i|=l}return i},gw=(n,t,e,i)=>{for(let s=t;s<e;s++){let r=Math.floor(s/8),a=n[r],o=7-(s&7);a&=~(1<<o),a|=(i&1<<e-s-1)>>e-s-1<<o,n[r]=a}},ac=class{},Zm=class extends ac{constructor(){super(...arguments),this.buffer=null}},Km=class extends ac{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},_w=class extends ac{constructor(n,t){if(super(),this.stream=n,this.options=t,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},us,de,iu,Qm,su,Jm,ru,t0,Ml,au,ou,e0,n0=class{constructor(){lt(this,iu),lt(this,su),lt(this,ru),lt(this,Ml),lt(this,ou),this.pos=0,lt(this,us,new Uint8Array(8)),lt(this,de,new DataView(b(this,us).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,t=mw(n)){let e=0;switch(t){case 1:b(this,de).setUint8(e++,128|n);break;case 2:b(this,de).setUint8(e++,64|n>>8),b(this,de).setUint8(e++,n);break;case 3:b(this,de).setUint8(e++,32|n>>16),b(this,de).setUint8(e++,n>>8),b(this,de).setUint8(e++,n);break;case 4:b(this,de).setUint8(e++,16|n>>24),b(this,de).setUint8(e++,n>>16),b(this,de).setUint8(e++,n>>8),b(this,de).setUint8(e++,n);break;case 5:b(this,de).setUint8(e++,8|n/2**32&7),b(this,de).setUint8(e++,n>>24),b(this,de).setUint8(e++,n>>16),b(this,de).setUint8(e++,n>>8),b(this,de).setUint8(e++,n);break;case 6:b(this,de).setUint8(e++,4|n/2**40&3),b(this,de).setUint8(e++,n/2**32|0),b(this,de).setUint8(e++,n>>24),b(this,de).setUint8(e++,n>>16),b(this,de).setUint8(e++,n>>8),b(this,de).setUint8(e++,n);break;default:throw new Error("Bad EBML VINT size "+t)}this.write(b(this,us).subarray(0,e))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let t of n)this.writeEBML(t);else if(this.offsets.set(n,this.pos),wt(this,Ml,au).call(this,n.id),Array.isArray(n.data)){let t=this.pos,e=n.size===-1?1:n.size??4;n.size===-1?wt(this,iu,Qm).call(this,255):this.seek(this.pos+e);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let s=this.pos-i,r=this.pos;this.seek(t),this.writeEBMLVarInt(s,e),this.seek(r)}}else if(typeof n.data=="number"){let t=n.size??jm(n.data);this.writeEBMLVarInt(t),wt(this,Ml,au).call(this,n.data,t)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),wt(this,ou,e0).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof Ym?(this.writeEBMLVarInt(4),wt(this,su,Jm).call(this,n.data.value)):n.data instanceof sd&&(this.writeEBMLVarInt(8),wt(this,ru,t0).call(this,n.data.value))}};us=new WeakMap;de=new WeakMap;iu=new WeakSet;Qm=function(n){b(this,de).setUint8(0,n),this.write(b(this,us).subarray(0,1))};su=new WeakSet;Jm=function(n){b(this,de).setFloat32(0,n,!1),this.write(b(this,us).subarray(0,4))};ru=new WeakSet;t0=function(n){b(this,de).setFloat64(0,n,!1),this.write(b(this,us))};Ml=new WeakSet;au=function(n,t=jm(n)){let e=0;switch(t){case 6:b(this,de).setUint8(e++,n/2**40|0);case 5:b(this,de).setUint8(e++,n/2**32|0);case 4:b(this,de).setUint8(e++,n>>24);case 3:b(this,de).setUint8(e++,n>>16);case 2:b(this,de).setUint8(e++,n>>8);case 1:b(this,de).setUint8(e++,n);break;default:throw new Error("Bad UINT size "+t)}this.write(b(this,us).subarray(0,e))};ou=new WeakSet;e0=function(n){this.write(new Uint8Array(n.split("").map(t=>t.charCodeAt(0))))};var El,Ys,ho,wl,lu,vw=class extends n0{constructor(n){super(),lt(this,wl),lt(this,El,void 0),lt(this,Ys,new ArrayBuffer(2**16)),lt(this,ho,new Uint8Array(b(this,Ys))),Gt(this,El,n)}write(n){wt(this,wl,lu).call(this,this.pos+n.byteLength),b(this,ho).set(n,this.pos),this.pos+=n.byteLength}finalize(){wt(this,wl,lu).call(this,this.pos),b(this,El).buffer=b(this,Ys).slice(0,this.pos)}};El=new WeakMap;Ys=new WeakMap;ho=new WeakMap;wl=new WeakSet;lu=function(n){let t=b(this,Ys).byteLength;for(;t<n;)t*=2;if(t===b(this,Ys).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(b(this,ho),0),Gt(this,Ys,e),Gt(this,ho,i)};var Pr,ci,hi,Is,Mo=class extends n0{constructor(n){super(),this.target=n,lt(this,Pr,!1),lt(this,ci,void 0),lt(this,hi,void 0),lt(this,Is,void 0)}write(n){if(!b(this,Pr))return;let t=this.pos;if(t<b(this,hi)){if(t+n.byteLength<=b(this,hi))return;n=n.subarray(b(this,hi)-t),t=0}let e=t+n.byteLength-b(this,hi),i=b(this,ci).byteLength;for(;i<e;)i*=2;if(i!==b(this,ci).byteLength){let s=new Uint8Array(i);s.set(b(this,ci),0),Gt(this,ci,s)}b(this,ci).set(n,t-b(this,hi)),Gt(this,Is,Math.max(b(this,Is),t+n.byteLength))}startTrackingWrites(){Gt(this,Pr,!0),Gt(this,ci,new Uint8Array(2**10)),Gt(this,hi,this.pos),Gt(this,Is,this.pos)}getTrackedWrites(){if(!b(this,Pr))throw new Error("Can't get tracked writes since nothing was tracked.");let t={data:b(this,ci).subarray(0,b(this,Is)-b(this,hi)),start:b(this,hi),end:b(this,Is)};return Gt(this,ci,void 0),Gt(this,Pr,!1),t}};Pr=new WeakMap;ci=new WeakMap;hi=new WeakMap;Is=new WeakMap;var yw=2**24,xw=2,Ls,Xr,qa,Na,zi,Nn,Vl,cu,rd,i0,ad,s0,Ya,Gl,od=class extends Mo{constructor(n,t){var e,i;super(n),lt(this,Vl),lt(this,rd),lt(this,ad),lt(this,Ya),lt(this,Ls,[]),lt(this,Xr,0),lt(this,qa,void 0),lt(this,Na,void 0),lt(this,zi,void 0),lt(this,Nn,[]),Gt(this,qa,t),Gt(this,Na,((e=n.options)==null?void 0:e.chunked)??!1),Gt(this,zi,((i=n.options)==null?void 0:i.chunkSize)??yw)}write(n){super.write(n),b(this,Ls).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var e,i;if(b(this,Ls).length===0)return;let n=[],t=[...b(this,Ls)].sort((s,r)=>s.start-r.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let s=1;s<t.length;s++){let r=n[n.length-1],a=t[s];a.start<=r.start+r.size?r.size=Math.max(r.size,a.start+a.data.byteLength-r.start):n.push({start:a.start,size:a.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of b(this,Ls))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);if(b(this,Na))wt(this,Vl,cu).call(this,s.data,s.start),wt(this,Ya,Gl).call(this);else{if(b(this,qa)&&s.start<b(this,Xr))throw new Error("Internal error: Monotonicity violation.");(i=(e=this.target.options).onData)==null||i.call(e,s.data,s.start),Gt(this,Xr,s.start+s.data.byteLength)}}b(this,Ls).length=0}finalize(){b(this,Na)&&wt(this,Ya,Gl).call(this,!0)}};Ls=new WeakMap;Xr=new WeakMap;qa=new WeakMap;Na=new WeakMap;zi=new WeakMap;Nn=new WeakMap;Vl=new WeakSet;cu=function(n,t){let e=b(this,Nn).findIndex(o=>o.start<=t&&t<o.start+b(this,zi));e===-1&&(e=wt(this,ad,s0).call(this,t));let i=b(this,Nn)[e],s=t-i.start,r=n.subarray(0,Math.min(b(this,zi)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(wt(this,rd,i0).call(this,i,a),i.written[0].start===0&&i.written[0].end===b(this,zi)&&(i.shouldFlush=!0),b(this,Nn).length>xw){for(let o=0;o<b(this,Nn).length-1;o++)b(this,Nn)[o].shouldFlush=!0;wt(this,Ya,Gl).call(this)}r.byteLength<n.byteLength&&wt(this,Vl,cu).call(this,n.subarray(r.byteLength),t+r.byteLength)};rd=new WeakSet;i0=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};ad=new WeakSet;s0=function(n){let e={start:Math.floor(n/b(this,zi))*b(this,zi),data:new Uint8Array(b(this,zi)),written:[],shouldFlush:!1};return b(this,Nn).push(e),b(this,Nn).sort((i,s)=>i.start-s.start),b(this,Nn).indexOf(e)};Ya=new WeakSet;Gl=function(n=!1){var t,e;for(let i=0;i<b(this,Nn).length;i++){let s=b(this,Nn)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written){if(b(this,qa)&&s.start+r.start<b(this,Xr))throw new Error("Internal error: Monotonicity violation.");(e=(t=this.target.options).onData)==null||e.call(t,s.data.subarray(r.start,r.end),s.start+r.start),Gt(this,Xr,s.start+r.end)}b(this,Nn).splice(i--,1)}}};var Sw=class extends od{constructor(n,t){var e;super(new Km({onData:(i,s)=>n.stream.write({type:"write",data:i,position:s}),chunked:!0,chunkSize:(e=n.options)==null?void 0:e.chunkSize}),t)}},oa=1,uo=2,Wl=3,Mw=1,Ew=2,ww=17,bw=2**15,ja=2**13,pp="https://github.com/Vanilagy/webm-muxer",r0=6,a0=5,Tw=["strict","offset","permissive"],Bt,bt,fo,po,Ui,la,Nr,js,ca,ds,$r,qr,_i,Eo,Yr,es,ns,Bs,Za,Ka,jr,Zr,Xl,mo,Qa,hu,o0,uu,l0,ld,c0,cd,h0,hd,u0,ud,d0,dd,f0,oc,fd,lc,pd,md,p0,ks,Fr,Os,Br,du,m0,fu,g0,Fa,bl,Ba,Tl,gd,_0,ui,Li,Kr,go,Ja,$l,_d,v0,ql,vd,ka,Al,Aw=class{constructor(n){lt(this,hu),lt(this,uu),lt(this,ld),lt(this,cd),lt(this,hd),lt(this,ud),lt(this,dd),lt(this,oc),lt(this,lc),lt(this,md),lt(this,ks),lt(this,Os),lt(this,du),lt(this,fu),lt(this,Fa),lt(this,Ba),lt(this,gd),lt(this,ui),lt(this,Kr),lt(this,Ja),lt(this,_d),lt(this,ql),lt(this,ka),lt(this,Bt,void 0),lt(this,bt,void 0),lt(this,fo,void 0),lt(this,po,void 0),lt(this,Ui,void 0),lt(this,la,void 0),lt(this,Nr,void 0),lt(this,js,void 0),lt(this,ca,void 0),lt(this,ds,void 0),lt(this,$r,void 0),lt(this,qr,void 0),lt(this,_i,void 0),lt(this,Eo,void 0),lt(this,Yr,0),lt(this,es,[]),lt(this,ns,[]),lt(this,Bs,[]),lt(this,Za,void 0),lt(this,Ka,void 0),lt(this,jr,-1),lt(this,Zr,-1),lt(this,Xl,-1),lt(this,mo,void 0),lt(this,Qa,!1),wt(this,hu,o0).call(this,n),Gt(this,Bt,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let t=!!b(this,Bt).streaming;if(n.target instanceof Zm)Gt(this,bt,new vw(n.target));else if(n.target instanceof Km)Gt(this,bt,new od(n.target,t));else if(n.target instanceof _w)Gt(this,bt,new Sw(n.target,t));else throw new Error(`Invalid target: ${n.target}`);wt(this,uu,l0).call(this)}addVideoChunk(n,t,e){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,e??n.timestamp,t)}addVideoChunkRaw(n,t,e,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(wt(this,ka,Al).call(this),!b(this,Bt).video)throw new Error("No video track declared.");b(this,Za)===void 0&&Gt(this,Za,e),i&&wt(this,du,m0).call(this,i);let s=wt(this,Ba,Tl).call(this,n,t,e,oa);for(b(this,Bt).video.codec==="V_VP9"&&wt(this,fu,g0).call(this,s),Gt(this,jr,s.timestamp);b(this,ns).length>0&&b(this,ns)[0].timestamp<=s.timestamp;){let r=b(this,ns).shift();wt(this,ui,Li).call(this,r,!1)}!b(this,Bt).audio||s.timestamp<=b(this,Zr)?wt(this,ui,Li).call(this,s,!0):b(this,es).push(s),wt(this,Fa,bl).call(this),wt(this,ks,Fr).call(this)}addAudioChunk(n,t,e){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,e??n.timestamp,t)}addAudioChunkRaw(n,t,e,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(wt(this,ka,Al).call(this),!b(this,Bt).audio)throw new Error("No audio track declared.");b(this,Ka)===void 0&&Gt(this,Ka,e),i!=null&&i.decoderConfig&&(b(this,Bt).streaming?Gt(this,ds,wt(this,Kr,go).call(this,i.decoderConfig.description)):wt(this,Ja,$l).call(this,b(this,ds),i.decoderConfig.description));let s=wt(this,Ba,Tl).call(this,n,t,e,uo);for(Gt(this,Zr,s.timestamp);b(this,es).length>0&&b(this,es)[0].timestamp<=s.timestamp;){let r=b(this,es).shift();wt(this,ui,Li).call(this,r,!0)}!b(this,Bt).video||s.timestamp<=b(this,jr)?wt(this,ui,Li).call(this,s,!b(this,Bt).video):b(this,ns).push(s),wt(this,Fa,bl).call(this),wt(this,ks,Fr).call(this)}addSubtitleChunk(n,t,e){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof t!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(wt(this,ka,Al).call(this),!b(this,Bt).subtitles)throw new Error("No subtitle track declared.");t!=null&&t.decoderConfig&&(b(this,Bt).streaming?Gt(this,$r,wt(this,Kr,go).call(this,t.decoderConfig.description)):wt(this,Ja,$l).call(this,b(this,$r),t.decoderConfig.description));let i=wt(this,Ba,Tl).call(this,n.body,"key",e??n.timestamp,Wl,n.duration,n.additions);Gt(this,Xl,i.timestamp),b(this,Bs).push(i),wt(this,Fa,bl).call(this),wt(this,ks,Fr).call(this)}finalize(){if(b(this,Qa))throw new Error("Cannot finalize a muxer more than once.");for(;b(this,es).length>0;)wt(this,ui,Li).call(this,b(this,es).shift(),!0);for(;b(this,ns).length>0;)wt(this,ui,Li).call(this,b(this,ns).shift(),!0);for(;b(this,Bs).length>0&&b(this,Bs)[0].timestamp<=b(this,Yr);)wt(this,ui,Li).call(this,b(this,Bs).shift(),!1);if(b(this,_i)&&wt(this,ql,vd).call(this),b(this,bt).writeEBML(b(this,qr)),!b(this,Bt).streaming){let n=b(this,bt).pos,t=b(this,bt).pos-b(this,Os,Br);b(this,bt).seek(b(this,bt).offsets.get(b(this,fo))+4),b(this,bt).writeEBMLVarInt(t,r0),b(this,Nr).data=new sd(b(this,Yr)),b(this,bt).seek(b(this,bt).offsets.get(b(this,Nr))),b(this,bt).writeEBML(b(this,Nr)),b(this,Ui).data[0].data[1].data=b(this,bt).offsets.get(b(this,qr))-b(this,Os,Br),b(this,Ui).data[1].data[1].data=b(this,bt).offsets.get(b(this,po))-b(this,Os,Br),b(this,Ui).data[2].data[1].data=b(this,bt).offsets.get(b(this,la))-b(this,Os,Br),b(this,bt).seek(b(this,bt).offsets.get(b(this,Ui))),b(this,bt).writeEBML(b(this,Ui)),b(this,bt).seek(n)}wt(this,ks,Fr).call(this),b(this,bt).finalize(),Gt(this,Qa,!0)}};Bt=new WeakMap;bt=new WeakMap;fo=new WeakMap;po=new WeakMap;Ui=new WeakMap;la=new WeakMap;Nr=new WeakMap;js=new WeakMap;ca=new WeakMap;ds=new WeakMap;$r=new WeakMap;qr=new WeakMap;_i=new WeakMap;Eo=new WeakMap;Yr=new WeakMap;es=new WeakMap;ns=new WeakMap;Bs=new WeakMap;Za=new WeakMap;Ka=new WeakMap;jr=new WeakMap;Zr=new WeakMap;Xl=new WeakMap;mo=new WeakMap;Qa=new WeakMap;hu=new WeakSet;o0=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof ac))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!Tw.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};uu=new WeakSet;l0=function(){b(this,bt)instanceof Mo&&b(this,bt).target.options.onHeader&&b(this,bt).startTrackingWrites(),wt(this,ld,c0).call(this),b(this,Bt).streaming||wt(this,ud,d0).call(this),wt(this,dd,f0).call(this),wt(this,cd,h0).call(this),wt(this,hd,u0).call(this),b(this,Bt).streaming||(wt(this,oc,fd).call(this),wt(this,lc,pd).call(this)),wt(this,md,p0).call(this),wt(this,ks,Fr).call(this)};ld=new WeakSet;c0=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:b(this,Bt).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};b(this,bt).writeEBML(n)};cd=new WeakSet;h0=function(){Gt(this,ca,{id:236,size:4,data:new Uint8Array(ja)}),Gt(this,ds,{id:236,size:4,data:new Uint8Array(ja)}),Gt(this,$r,{id:236,size:4,data:new Uint8Array(ja)})};hd=new WeakSet;u0=function(){Gt(this,js,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};ud=new WeakSet;d0=function(){const n=new Uint8Array([28,83,187,107]),t=new Uint8Array([21,73,169,102]),e=new Uint8Array([22,84,174,107]);Gt(this,Ui,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]}]})};dd=new WeakSet;f0=function(){let n={id:17545,data:new sd(0)};Gt(this,Nr,n);let t={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:pp},{id:22337,data:pp},b(this,Bt).streaming?null:n]};Gt(this,po,t)};oc=new WeakSet;fd=function(){let n={id:374648427,data:[]};Gt(this,la,n),b(this,Bt).video&&n.data.push({id:174,data:[{id:215,data:oa},{id:29637,data:oa},{id:131,data:Mw},{id:134,data:b(this,Bt).video.codec},b(this,ca),b(this,Bt).video.frameRate?{id:2352003,data:1e9/b(this,Bt).video.frameRate}:null,{id:224,data:[{id:176,data:b(this,Bt).video.width},{id:186,data:b(this,Bt).video.height},b(this,Bt).video.alpha?{id:21440,data:1}:null,b(this,js)]}]}),b(this,Bt).audio&&(Gt(this,ds,b(this,Bt).streaming?b(this,ds)||null:{id:236,size:4,data:new Uint8Array(ja)}),n.data.push({id:174,data:[{id:215,data:uo},{id:29637,data:uo},{id:131,data:Ew},{id:134,data:b(this,Bt).audio.codec},b(this,ds),{id:225,data:[{id:181,data:new Ym(b(this,Bt).audio.sampleRate)},{id:159,data:b(this,Bt).audio.numberOfChannels},b(this,Bt).audio.bitDepth?{id:25188,data:b(this,Bt).audio.bitDepth}:null]}]})),b(this,Bt).subtitles&&n.data.push({id:174,data:[{id:215,data:Wl},{id:29637,data:Wl},{id:131,data:ww},{id:134,data:b(this,Bt).subtitles.codec},b(this,$r)]})};lc=new WeakSet;pd=function(){let n={id:408125543,size:b(this,Bt).streaming?-1:r0,data:[b(this,Bt).streaming?null:b(this,Ui),b(this,po),b(this,la)]};if(Gt(this,fo,n),b(this,bt).writeEBML(n),b(this,bt)instanceof Mo&&b(this,bt).target.options.onHeader){let{data:t,start:e}=b(this,bt).getTrackedWrites();b(this,bt).target.options.onHeader(t,e)}};md=new WeakSet;p0=function(){Gt(this,qr,{id:475249515,data:[]})};ks=new WeakSet;Fr=function(){b(this,bt)instanceof od&&b(this,bt).flush()};Os=new WeakSet;Br=function(){return b(this,bt).dataOffsets.get(b(this,fo))};du=new WeakSet;m0=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let t=n.decoderConfig.colorSpace;if(Gt(this,mo,t),b(this,js).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[t.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[t.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[t.primaries]},{id:21945,data:[1,2][Number(t.fullRange)]}],!b(this,Bt).streaming){let e=b(this,bt).pos;b(this,bt).seek(b(this,bt).offsets.get(b(this,js))),b(this,bt).writeEBML(b(this,js)),b(this,bt).seek(e)}}n.decoderConfig.description&&(b(this,Bt).streaming?Gt(this,ca,wt(this,Kr,go).call(this,n.decoderConfig.description)):wt(this,Ja,$l).call(this,b(this,ca),n.decoderConfig.description))}};fu=new WeakSet;g0=function(n){if(n.type!=="key"||!b(this,mo))return;let t=0;if(Cr(n.data,0,2)!==2)return;t+=2;let e=(Cr(n.data,t+1,t+2)<<1)+Cr(n.data,t+0,t+1);t+=2,e===3&&t++;let i=Cr(n.data,t+0,t+1);if(t++,i)return;let s=Cr(n.data,t+0,t+1);if(t++,s!==0)return;t+=2;let r=Cr(n.data,t+0,t+24);if(t+=24,r!==4817730)return;e>=2&&t++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[b(this,mo).matrix];gw(n.data,t+0,t+3,a)};Fa=new WeakSet;bl=function(){let n=Math.min(b(this,Bt).video?b(this,jr):1/0,b(this,Bt).audio?b(this,Zr):1/0),t=b(this,Bs);for(;t.length>0&&t[0].timestamp<=n;)wt(this,ui,Li).call(this,t.shift(),!b(this,Bt).video&&!b(this,Bt).audio)};Ba=new WeakSet;Tl=function(n,t,e,i,s,r){let a=wt(this,gd,_0).call(this,e,i);return{data:n,additions:r,type:t,timestamp:a,duration:s,trackNumber:i}};gd=new WeakSet;_0=function(n,t){let e=t===oa?b(this,jr):t===uo?b(this,Zr):b(this,Xl);if(t!==Wl){let i=t===oa?b(this,Za):b(this,Ka);if(b(this,Bt).firstTimestampBehavior==="strict"&&e===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);b(this,Bt).firstTimestampBehavior==="offset"&&(n-=i)}if(n<e)throw new Error(`Timestamps must be monotonically increasing (went from ${e} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};ui=new WeakSet;Li=function(n,t){b(this,Bt).streaming&&!b(this,la)&&(wt(this,oc,fd).call(this),wt(this,lc,pd).call(this));let e=Math.floor(n.timestamp/1e3),i=e-b(this,Eo),s=t&&n.type==="key"&&i>=1e3,r=i>=bw;if((!b(this,_i)||s||r)&&(wt(this,_d,v0).call(this,e),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let l={id:163,data:[a,n.data]};b(this,bt).writeEBML(l)}else{let l=Math.floor(n.duration/1e3),c={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:l}:null,n.additions?{id:30113,data:n.additions}:null]};b(this,bt).writeEBML(c)}Gt(this,Yr,Math.max(b(this,Yr),e))};Kr=new WeakSet;go=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};Ja=new WeakSet;$l=function(n,t){let e=b(this,bt).pos;b(this,bt).seek(b(this,bt).offsets.get(n));let i=6+t.byteLength,s=ja-i;if(s<0){let r=t.byteLength+s;t instanceof ArrayBuffer?t=t.slice(0,r):t=t.buffer.slice(0,r),s=0}n=[wt(this,Kr,go).call(this,t),{id:236,size:4,data:new Uint8Array(s)}],b(this,bt).writeEBML(n),b(this,bt).seek(e)};_d=new WeakSet;v0=function(n){b(this,_i)&&wt(this,ql,vd).call(this),b(this,bt)instanceof Mo&&b(this,bt).target.options.onCluster&&b(this,bt).startTrackingWrites(),Gt(this,_i,{id:524531317,size:b(this,Bt).streaming?-1:a0,data:[{id:231,data:n}]}),b(this,bt).writeEBML(b(this,_i)),Gt(this,Eo,n);let t=b(this,bt).offsets.get(b(this,_i))-b(this,Os,Br);b(this,qr).data.push({id:187,data:[{id:179,data:n},b(this,Bt).video?{id:183,data:[{id:247,data:oa},{id:241,data:t}]}:null,b(this,Bt).audio?{id:183,data:[{id:247,data:uo},{id:241,data:t}]}:null]})};ql=new WeakSet;vd=function(){if(!b(this,Bt).streaming){let n=b(this,bt).pos-b(this,bt).dataOffsets.get(b(this,_i)),t=b(this,bt).pos;b(this,bt).seek(b(this,bt).offsets.get(b(this,_i))+4),b(this,bt).writeEBMLVarInt(n,a0),b(this,bt).seek(t)}if(b(this,bt)instanceof Mo&&b(this,bt).target.options.onCluster){let{data:n,start:t}=b(this,bt).getTrackedWrites();b(this,bt).target.options.onCluster(n,t,b(this,Eo))}};ka=new WeakSet;Al=function(){if(b(this,Qa))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};new TextEncoder;const Qn=1080,Jn=1920,di=30,pu=12e6,mu=192e3,to=48e3;async function Cw(){if(typeof VideoEncoder<"u"&&typeof VideoFrame<"u"){const n=["avc1.64002a","avc1.4d002a","avc1.42002a","avc1.640028","avc1.4d0028","avc1.420028","avc1.42E01E"];for(const t of n)try{if((await VideoEncoder.isConfigSupported({codec:t,width:Qn,height:Jn,bitrate:pu,framerate:di})).supported){let i=null;if(typeof AudioEncoder<"u")for(const s of["mp4a.40.2","opus"])try{if((await AudioEncoder.isConfigSupported({codec:s,sampleRate:to,numberOfChannels:2,bitrate:mu})).supported){i=s;break}}catch{}return{container:"mp4",ext:"mp4",mime:"video/mp4",videoCodec:t,muxerVideoCodec:"avc",audioCodec:i,muxerAudioCodec:i==="mp4a.40.2"?"aac":i==="opus"?"opus":null,label:`MP4 (H.264${i?i==="mp4a.40.2"?" + AAC":" + Opus":""})`}}}catch{}for(const t of["vp09.00.40.08","vp09.00.10.08","vp8"])try{if((await VideoEncoder.isConfigSupported({codec:t,width:Qn,height:Jn,bitrate:pu,framerate:di})).supported){let i=null;if(typeof AudioEncoder<"u")try{(await AudioEncoder.isConfigSupported({codec:"opus",sampleRate:to,numberOfChannels:2,bitrate:mu})).supported&&(i="opus")}catch{}return{container:"webm",ext:"webm",mime:"video/webm",videoCodec:t,muxerVideoCodec:t.startsWith("vp09")?"V_VP9":"V_VP8",audioCodec:i,muxerAudioCodec:i?"A_OPUS":null,label:`WebM (${t.startsWith("vp09")?"VP9":"VP8"}${i?" + Opus":""})`}}}catch{}}return{container:"unsupported",ext:"mp4",mime:"video/mp4",label:"WebCodecs Unavailable"}}function Rw(){const n=typeof VideoEncoder<"u"&&typeof VideoFrame<"u";return{mime:n?"video/mp4":"video/webm",ext:n?"mp4":"webm",label:n?"MP4 (H.264 fixed-step 30fps)":"WebM"}}async function Pw(n,t,e){const i=Math.min(2,n.numberOfChannels),s=n.sampleRate,r=n.length,a=1024,o=n.getChannelData(0),l=i>1?n.getChannelData(1):o;for(let c=0;c<r;c+=a){const h=Math.min(a,r-c),u=new Float32Array(h*2);u.set(o.subarray(c,c+h),0),u.set(l.subarray(c,c+h),h);const f=new AudioData({format:"f32-planar",sampleRate:s,numberOfFrames:h,numberOfChannels:2,timestamp:Math.round(c/s*1e6),data:u});e.encode(f),f.close(),e.encodeQueueSize>16&&await new Promise(p=>setTimeout(p,0))}}class Dw{constructor(t,e){this.renderer=t,this.scene=e,this.isRecording=!1,this.cancelRequested=!1,this.offscreen=document.createElement("canvas"),this.offscreen.width=Qn,this.offscreen.height=Jn,this.ctx=this.offscreen.getContext("2d"),this.lastResult=null}async start({duration:t=30,audioBuffer:e=null,prepareFrame:i=null,onTick:s=null,onStop:r=null,beforeRender:a=null,afterRender:o=null,cameraSource:l=null,autoDownload:c=!0}){if(this.isRecording)return null;const h=await Cw();if(h.container==="unsupported")return alert("This browser does not support WebCodecs fixed-step MP4 encoding. Please use Chrome, Edge, or Safari."),null;this.isRecording=!0,this.cancelRequested=!1,this.offscreen.width=Qn,this.offscreen.height=Jn;const u=this.renderer.getPixelRatio(),f=Math.max(1,Math.round(t*di)),p=f/di,g=1e6/di,_=!!(e&&h.audioCodec&&h.muxerAudioCodec);let m,d;h.container==="mp4"?(d=new Bm,m=new pw({target:d,video:{codec:h.muxerVideoCodec,width:Qn,height:Jn},audio:_?{codec:h.muxerAudioCodec,sampleRate:to,numberOfChannels:2}:void 0,fastStart:"in-memory"})):(d=new Zm,m=new Aw({target:d,video:{codec:h.muxerVideoCodec,width:Qn,height:Jn},audio:_?{codec:h.muxerAudioCodec,sampleRate:to,numberOfChannels:2}:void 0}));let x=null;const y=new VideoEncoder({output:(C,D)=>m.addVideoChunk(C,D),error:C=>{x=C,console.error("VideoEncoder error:",C)}});y.configure({codec:h.videoCodec,width:Qn,height:Jn,bitrate:pu,framerate:di,latencyMode:"quality"});let v=null;_&&(v=new AudioEncoder({output:(C,D)=>m.addAudioChunk(C,D),error:C=>{x=C,console.error("AudioEncoder error:",C)}}),v.configure({codec:h.audioCodec,sampleRate:to,numberOfChannels:2,bitrate:mu})),a&&a(),this.renderer.setPixelRatio(1),this.renderer.setSize(Qn,Jn,!1);const P=l.clone();P.aspect=Qn/Jn,P.updateProjectionMatrix();let T=0;try{for(let C=0;C<f&&!(this.cancelRequested||x);C++){const D=C/di;let E="";if(i){const O=i(D,P);O&&O.captionWord&&(E=O.captionWord)}this.renderer.render(this.scene,P),this.ctx.drawImage(this.renderer.domElement,0,0,Qn,Jn),E&&Dm.drawOnCanvas(this.ctx,Qn,Jn,E);const S=Math.round(C*g),I=Math.round((C+1)*g)-S,z=new VideoFrame(this.offscreen,{timestamp:S,duration:I});for(y.encode(z,{keyFrame:C%di===0}),z.close(),T++;y.encodeQueueSize>8&&!x&&!this.cancelRequested;)await new Promise(O=>setTimeout(O,4));s&&s(D,p,T,f),await new Promise(O=>setTimeout(O,0))}if(x)throw x;if(await y.flush(),y.close(),_&&v&&!this.cancelRequested)await Pw(e,h.audioCodec,v),await v.flush(),v.close();else if(v)try{v.close()}catch{}if(!this.cancelRequested){m.finalize();const C=new Blob([d.buffer],{type:h.mime}),D=T/di,E=D>0?C.size*8/(D*1e6):0;if(this.lastResult={blob:C,ext:h.ext,mime:h.mime,label:h.label,sizeBytes:C.size,frameCount:T,duration:D,fps:di,measuredMbps:E},c){const S=URL.createObjectURL(C),I=document.createElement("a");I.href=S,I.download=`roblox-short-1080x1920-${Date.now()}.${h.ext}`,I.click(),setTimeout(()=>URL.revokeObjectURL(S),1e4)}return r&&r(this.lastResult),this.lastResult}return null}finally{this.isRecording=!1,this.cancelRequested=!1;try{y.state!=="closed"&&y.close()}catch{}try{v&&v.state!=="closed"&&v.close()}catch{}this.renderer.setPixelRatio(u),o&&o()}}stop(){this.isRecording&&(this.cancelRequested=!0)}}const Iw="roblox-studio-web-autosave",ps="scratch",yd="latest",Zs="roblox-studio-web:autosave-meta";function xd(){return new Promise((n,t)=>{const e=indexedDB.open(Iw,1);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(ps)||i.createObjectStore(ps)},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function y0(n){const t=new Date().toISOString(),e={savedAt:t,snapshot:n};try{const i=await xd();return await new Promise((s,r)=>{const a=i.transaction(ps,"readwrite");a.objectStore(ps).put(e,yd),a.oncomplete=()=>s(),a.onerror=()=>r(a.error)}),i.close(),localStorage.setItem(Zs,JSON.stringify({savedAt:t})),t}catch(i){try{return localStorage.setItem(`${Zs}:fallback`,JSON.stringify(e)),localStorage.setItem(Zs,JSON.stringify({savedAt:t})),t}catch{return console.warn("Autosave failed:",i),null}}}function Lw(){try{const n=localStorage.getItem(Zs);return n?JSON.parse(n):null}catch{return null}}async function Uw(){try{const n=await xd(),t=await new Promise((e,i)=>{const r=n.transaction(ps,"readonly").objectStore(ps).get(yd);r.onsuccess=()=>e(r.result||null),r.onerror=()=>i(r.error)});if(n.close(),t)return t}catch{}try{const n=localStorage.getItem(`${Zs}:fallback`);return n?JSON.parse(n):null}catch{return null}}async function Sd(){try{localStorage.removeItem(Zs),localStorage.removeItem(`${Zs}:fallback`);const n=await xd();await new Promise((t,e)=>{const i=n.transaction(ps,"readwrite");i.objectStore(ps).delete(yd),i.oncomplete=()=>t(),i.onerror=()=>e(i.error)}),n.close()}catch{}}function mp(n,t,e){return new pt().copy(n).lerp(t,Math.max(0,Math.min(1,e)))}const nn={sunIntensity:2.2,sunColor:[1,.97,.9],sunElevationDeg:55,skyHorizon:[.55,.72,.92],skyTop:[.32,.55,.88],ambientIntensity:.45,fogDensity:.01,exposure:1},$e={moonIntensity:.5,moonColor:[.62,.72,.95],moonElevationDeg:35,skyHorizon:[.06,.08,.16],skyTop:[.03,.04,.1],ambientIntensity:.25,fogDensity:.014,exposure:1.35,windowEmissive:.8,neonEmissive:1.6},x0=["STREET","BUILDING","VEHICLE"];function Nw(){const n=new xo(460,24,16),t=new Vi({side:Sn,depthWrite:!1,uniforms:{uHorizon:{value:new pt(...nn.skyHorizon)},uTop:{value:new pt(...nn.skyTop)}},vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uHorizon;
      uniform vec3 uTop;
      varying vec3 vWorldPos;
      void main() {
        float h = clamp(normalize(vWorldPos).y, 0.0, 1.0);
        float t = pow(h, 0.65);
        gl_FragColor = vec4(mix(uHorizon, uTop, t), 1.0);
      }
    `}),e=new et(n,t);return e.name="SkyGradientDome",e.userData={isSkyDome:!0},e}class Fw{constructor({scene:t,renderer:e,sunLight:i,hemiLight:s,skyDome:r,workspace:a}){this.scene=t,this.renderer=e,this.sunLight=i,this.hemiLight=s,this.skyDome=r,this.workspace=a,this.mode="day",this.hour=14,this.fogEnabled=!0,this.groupOverrides={STREET:null,BUILDING:null,VEHICLE:null},this.lightOverrides=new Map,this.events=[],this.practicals=[],this.activePointLights=[],this._currentSunElevDeg=55,this._currentWindowEmissive=0,this._currentNeonEmissive=0,this._currentPracticalsDefaultOn=!1,this._eventCounter=1}get sunElevationDeg(){return this._currentSunElevDeg}computeAutoState(t){const e=(t%24+24)%24,i=(e-6)/12*Math.PI,r=Math.sin(i)*55,a=r<4,o=Math.max(0,Math.min(1,(r+4)/22)),l=Math.max(0,1-Math.abs(r-4)/14)*(r>-8?1:0),c=new pt(...nn.skyHorizon),h=new pt(...nn.skyTop),u=new pt(...$e.skyHorizon),f=new pt(...$e.skyTop),p=new pt(.86,.56,.36),g=mp(u,c,o).lerp(p,l*.65),_=mp(f,h,o),m=new pt(...nn.sunColor).lerp(new pt(1,.66,.38),l*.7),d=new pt(...$e.moonColor),x=r>=2,y=x?ei.lerp(.6,nn.sunIntensity,o):$e.moonIntensity,v=x?m:d,P=x?Math.max(6,r):$e.moonElevationDeg,T=(e-6)/12*Math.PI*.8-.6;return{sunElevDeg:r,isDayLight:x,lightIntensity:y,lightColor:v,lightElevDeg:P,azimuthRad:T,skyHorizon:g,skyTop:_,ambientIntensity:ei.lerp($e.ambientIntensity,nn.ambientIntensity,o),fogDensity:ei.lerp($e.fogDensity,nn.fogDensity,o),exposure:ei.lerp($e.exposure,nn.exposure,o),practicalsOn:a,windowEmissive:a?$e.windowEmissive:0,neonEmissive:a?$e.neonEmissive:0}}applyDay(){this.mode="day",this.hour=13,this.groupOverrides={STREET:null,BUILDING:null,VEHICLE:null},this._applyPresetValues({sunElevDeg:nn.sunElevationDeg,isDayLight:!0,lightIntensity:nn.sunIntensity,lightColor:new pt(...nn.sunColor),lightElevDeg:nn.sunElevationDeg,azimuthRad:.68,skyHorizon:new pt(...nn.skyHorizon),skyTop:new pt(...nn.skyTop),ambientIntensity:nn.ambientIntensity,fogDensity:nn.fogDensity,exposure:nn.exposure,practicalsOn:!1,windowEmissive:0,neonEmissive:0})}applyNight(){this.mode="night",this.hour=22,this.groupOverrides={STREET:null,BUILDING:null,VEHICLE:null},this._applyPresetValues({sunElevDeg:-35,isDayLight:!1,lightIntensity:$e.moonIntensity,lightColor:new pt(...$e.moonColor),lightElevDeg:$e.moonElevationDeg,azimuthRad:-.9,skyHorizon:new pt(...$e.skyHorizon),skyTop:new pt(...$e.skyTop),ambientIntensity:$e.ambientIntensity,fogDensity:$e.fogDensity,exposure:$e.exposure,practicalsOn:!0,windowEmissive:$e.windowEmissive,neonEmissive:$e.neonEmissive})}applyHour(t){this.mode="auto",this.hour=Math.max(0,Math.min(24,Number(t)||0));const e=this.computeAutoState(this.hour);return this._applyPresetValues(e),e}_applyPresetValues(t){var s,r;this._currentSunElevDeg=t.sunElevDeg,this._currentPracticalsDefaultOn=t.practicalsOn,this._currentWindowEmissive=t.windowEmissive,this._currentNeonEmissive=t.neonEmissive,(r=(s=this.skyDome)==null?void 0:s.material)!=null&&r.uniforms&&(this.skyDome.material.uniforms.uHorizon.value.copy(t.skyHorizon),this.skyDome.material.uniforms.uTop.value.copy(t.skyTop)),this.scene.background=t.skyHorizon.clone(),this.fogEnabled?this.scene.fog=new yo(t.skyHorizon.getHex(),t.fogDensity):this.scene.fog=null;const e=95,i=ei.degToRad(t.lightElevDeg);this.sunLight.position.set(Math.cos(i)*Math.sin(t.azimuthRad)*e,Math.sin(i)*e,Math.cos(i)*Math.cos(t.azimuthRad)*e),this.sunLight.intensity=t.lightIntensity,this.sunLight.color.copy(t.lightColor),this.sunLight.castShadow=!0,this.hemiLight.color.copy(t.skyHorizon),this.hemiLight.groundColor.copy(t.skyHorizon).multiplyScalar(.55),this.hemiLight.intensity=t.ambientIntensity,this.renderer.toneMappingExposure=t.exposure,this.applyPracticalStates()}scanPracticals(){const t=[];let e=1;return this.workspace.traverse(i=>{var _,m,d,x,y,v,P,T;if(!i.isMesh)return;const s=(i.name||"").toLowerCase(),r=(((_=i.parent)==null?void 0:_.name)||"").toLowerCase(),a=((m=i.userData)==null?void 0:m.materialType)||"";let o=((d=i.userData)==null?void 0:d.practicalGroup)||null,l=!1,c=a==="Neon",h=!!((x=i.userData)!=null&&x.isPractical);if(h?l=!!((y=i.userData)!=null&&y.isWindowPractical)||s.includes("window")||s.includes("glass"):r.includes("streetlight")&&s.includes("bulb")||r.includes("lamp")&&s.includes("bulb")||r.includes("trafficlight")&&(s==="red"||s==="yellow"||s==="green")?(h=!0,o="STREET"):s.includes("headlight")||s.includes("taillight")||(r.includes("car")||r.includes("bus"))&&c?(h=!0,o="VEHICLE"):(s.includes("window")||s.includes("glassfront")||s.includes("entranceglass")||s.includes("siren")||s.includes("bulb")||c)&&(h=!0,o="BUILDING",l=s.includes("window")||s.includes("glass")),!h)return;const u=((v=i.userData)==null?void 0:v.practicalColor)||((P=i.userData)==null?void 0:P.brickColor)||"#FFF3B0",f=((T=i.userData)==null?void 0:T.practicalId)||`${o.toLowerCase()}_${r||"root"}_${i.name}_${e++}`;i.userData.practicalId=f,i.userData.isPractical=!0,i.userData.practicalGroup=o,i.userData.practicalColor=u,i.userData.isWindowPractical=l;let p=i.userData._pointLightRef||null;!l&&!p&&(p=new mM(new pt(u),0,12,2),p.castShadow=!1,p.visible=!1,i.add(p),i.userData._pointLightRef=p);const g=i.parent&&i.parent!==this.workspace?`${i.parent.name} · ${i.name}`:i.name;t.push({id:f,label:g,group:o,mesh:i,baseColor:u,isWindow:l,isNeon:c,pointLight:p})}),this.practicals=t,this.applyPracticalStates(),this.practicals}getEffectiveState(t,e=null){let i=this._currentPracticalsDefaultOn;this.groupOverrides[t.group]!==null&&this.groupOverrides[t.group]!==void 0&&(i=this.groupOverrides[t.group]);const s=this.lightOverrides.get(t.id);if(s&&s.on!==null&&s.on!==void 0&&(i=s.on),e!==null&&this.events.length>0){const a=[...this.events].sort((o,l)=>o.time-l.time);for(const o of a)o.time<=e+.001&&(o.targetType==="group"&&o.targetId===t.group||o.targetType==="light"&&o.targetId===t.id)&&(i=o.state)}const r=(s==null?void 0:s.intensity)!==void 0?s.intensity:1.2;return{on:i,intensity:r}}applyPracticalStates(t=null){var e;for(const i of this.practicals){const{on:s,intensity:r}=this.getEffectiveState(i,t),a=i.mesh.material;if(a)if(s){const o=new pt(i.baseColor);if(i.isWindow){const l=new pt(1,.88,.62);a.emissive=l,a.emissiveIntensity=Math.max(.2,Math.min(1.6,this._currentWindowEmissive||.8)),a.roughness=.1,a.opacity=.72}else a.emissive=o,a.emissiveIntensity=1.6,a.roughness=.25;a.needsUpdate=!0,i.pointLight&&(i.pointLight.color.copy(o),i.pointLight.intensity=r,i.pointLight.distance=12,i.pointLight.decay=2,i.pointLight.visible=r>.01)}else a.emissive&&(a.emissive.setHex(0),a.emissiveIntensity=0),i.isWindow?(a.roughness=.1,a.opacity=((e=i.mesh.userData)==null?void 0:e.transparency)!==void 0?Math.max(.1,1-i.mesh.userData.transparency):.35):(a.color.set("#B8BDC4"),a.roughness=.4),a.needsUpdate=!0,i.pointLight&&(i.pointLight.intensity=0,i.pointLight.visible=!1)}}setGroupOverride(t,e){x0.includes(t)&&(this.groupOverrides[t]=e,this.applyPracticalStates())}setLightOverride(t,e={}){const i=this.lightOverrides.get(t)||{on:null,intensity:1.2};e.on!==void 0&&(i.on=e.on),e.intensity!==void 0&&(i.intensity=Math.max(0,Math.min(4,Number(e.intensity)||0))),this.lightOverrides.set(t,i),this.applyPracticalStates()}addEvent(t,e,i,s){const r=Number(Math.max(0,i).toFixed(2)),a=this.events.findIndex(l=>l.targetType===t&&l.targetId===e&&Math.abs(l.time-r)<.05),o={id:`lev_${Date.now()}_${this._eventCounter++}`,targetType:t,targetId:e,time:r,state:!!s};return a>=0?this.events[a]=o:(this.events.push(o),this.events.sort((l,c)=>l.time-c.time)),this.applyPracticalStates(r),o}deleteEvent(t){const e=this.events.findIndex(i=>i.id===t);return e>=0?(this.events.splice(e,1),this.applyPracticalStates(),!0):!1}serialize(){const t={};for(const[e,i]of this.lightOverrides.entries())t[e]={...i};return{mode:this.mode,hour:this.hour,fogEnabled:this.fogEnabled,groupOverrides:{...this.groupOverrides},lightOverrides:t,events:this.events.map(e=>({...e}))}}deserialize(t){t&&(this.fogEnabled=t.fogEnabled!==void 0?!!t.fogEnabled:!0,this.groupOverrides=t.groupOverrides?{...t.groupOverrides}:{STREET:null,BUILDING:null,VEHICLE:null},this.lightOverrides=new Map,t.lightOverrides&&Object.entries(t.lightOverrides).forEach(([e,i])=>{this.lightOverrides.set(e,{...i})}),this.events=Array.isArray(t.events)?t.events.map(e=>({...e})):[],t.mode==="night"?this.applyNight():t.mode==="auto"?this.applyHour(t.hour??14):this.applyDay())}}function Bw(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d");t.fillStyle="#E8E8E4",t.fillRect(0,0,512,512);const e=(i,s,r,a,o,l)=>{t.fillStyle=o,t.fillRect(i,s,r,a),t.strokeStyle="#141417",t.lineWidth=3,t.strokeRect(i,s,r,a),t.fillStyle="#141417",t.font="bold 16px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(l,i+r/2,s+a/2)};return e(196,64,120,120,"#D98245","TORSO FRONT"),e(380,64,120,120,"#C9753C","TORSO BACK"),e(132,64,60,120,"#B96B35","L"),e(318,64,60,120,"#B96B35","R"),e(196,12,120,48,"#D98245","TOP"),e(196,188,120,48,"#B96B35","BOT"),e(24,280,108,160,"#E6E4DE","LEFT ARM F"),e(140,280,108,160,"#DAD8D2","LEFT ARM B"),e(264,280,108,160,"#E6E4DE","RIGHT ARM F"),e(380,280,108,160,"#DAD8D2","RIGHT ARM B"),n.toDataURL("image/png")}function kw(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d");t.fillStyle="#E8E8E4",t.fillRect(0,0,512,512);const e=(i,s,r,a,o,l)=>{t.fillStyle=o,t.fillRect(i,s,r,a),t.strokeStyle="#141417",t.lineWidth=3,t.strokeRect(i,s,r,a),t.fillStyle="#F0F0EB",t.font="bold 16px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(l,i+r/2,s+a/2)};return e(24,64,108,180,"#2E4F7C","LEFT LEG F"),e(140,64,108,180,"#264268","LEFT LEG B"),e(264,64,108,180,"#2E4F7C","RIGHT LEG F"),e(380,64,108,180,"#264268","RIGHT LEG B"),e(24,260,224,60,"#264268","WAIST FRONT"),e(264,260,224,60,"#1F3656","WAIST BACK"),n.toDataURL("image/png")}function Ow(n="#E6E4DE"){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");return e.fillStyle=n,e.fillRect(0,0,256,256),e.fillStyle="#141417",e.fillRect(72,74,22,42),e.fillRect(162,74,22,42),e.strokeStyle="#141417",e.lineWidth=10,e.lineCap="square",e.beginPath(),e.moveTo(82,162),e.lineTo(128,186),e.lineTo(174,162),e.stroke(),t.toDataURL("image/png")}function zw(n,t){const e=document.createElement("a");e.href=n,e.download=t,e.click()}function S0(n,t){new dM().load(n,i=>{i.colorSpace=Ve,i.magFilter=Wn,t(i)})}function Hw(n,t){var e;!((e=n==null?void 0:n.userData)!=null&&e.isR6Rig)||!t||(n.userData.customShirtDataUrl=t,S0(t,i=>{const{Torso:s,LeftArm:r,RightArm:a}=n.userData.limbs;s&&(s.material=new An({map:i,roughness:.28,metalness:0})),[r,a].forEach(o=>{o&&o.children.forEach(l=>{l.isMesh&&(l.material=new An({map:i,roughness:.28,metalness:0}))})})}))}function Vw(n,t){var e;!((e=n==null?void 0:n.userData)!=null&&e.isR6Rig)||!t||(n.userData.customPantsDataUrl=t,S0(t,i=>{const{LeftLeg:s,RightLeg:r}=n.userData.limbs;[s,r].forEach(a=>{a&&a.children.forEach(o=>{o.isMesh&&(o.material=new An({map:i,roughness:.28,metalness:0}))})})}))}function Gw(n,t){var i;if(!((i=n==null?void 0:n.userData)!=null&&i.isR6Rig)||!t)return;n.userData.customFaceDataUrl=t;const e=new Image;e.onload=()=>{var c;const s=n.userData.limbs.Head;if(!s)return;const r=((c=s.userData)==null?void 0:c.brickColor)||"#E6E4DE",a=document.createElement("canvas");a.width=512,a.height=256;const o=a.getContext("2d");o.fillStyle=r,o.fillRect(0,0,512,256),o.drawImage(e,128,0,256,256);const l=new gs(a);l.colorSpace=Ve,s.material.map=l,s.material.roughness=.28,s.material.metalness=0,s.material.needsUpdate=!0},e.src=t}const Pe=3.57;function gp(n,t,e,i,s){const r=k("Block",{name:`Sign_${n}`,size:i,color:t,material:"SmoothPlastic",position:s}),a=new et(new yi(1,1),new lr({map:Gu(n,t,e)}));return a.position.z=.52,r.add(a),r.userData.isPractical=!0,r.userData.practicalGroup="BUILDING",r.userData.practicalColor=e,r}function Ta(n,t,e,i,s="#9CB8D4"){const r=k("Block",{name:n,size:[.3,e,t],color:s,material:"Glass",transparency:.65,position:i});return r.userData.isPractical=!0,r.userData.practicalGroup="BUILDING",r.userData.isWindowPractical=!0,r.userData.practicalColor="#FFE29E",r}function Ww(n,t,e=0,i=1){const s=new Jt;s.name=`StreetLamp_${i}`,s.position.set(n,0,t),s.rotation.y=e,s.userData={isRobloxObject:!0,className:"Model"};const r=5*Pe,a=k("Cylinder",{name:"Pole",size:[.5,r,.5],color:"#4A4D52",material:"Metal",position:[0,r/2,0]}),o=k("Block",{name:"Arm",size:[.4,.4,3.2],color:"#4A4D52",material:"Metal",position:[0,r-.3,1.4]}),l=k("Block",{name:"Bulb",size:[1,.4,1.4],color:"#B8BDC4",material:"SmoothPlastic",position:[0,r-.7,2.7]});return l.userData.isPractical=!0,l.userData.practicalGroup="STREET",l.userData.practicalColor="#FFE4A1",s.add(a,o,l),s}function _p(n,t,e=1){const i=new Jt;i.name=`Hydrant_${e}`,i.position.set(n,.25,t),i.userData={isRobloxObject:!0,className:"Model"};const s=k("Cylinder",{name:"Body",size:[1,2.4,1],color:"#B54A42",material:"SmoothPlastic",position:[0,1.2,0]}),r=k("Cylinder",{name:"Cap",size:[1.2,.45,1.2],color:"#9E3E37",material:"SmoothPlastic",position:[0,2.55,0]});return i.add(s,r),i}function Xw(n,t,e=1){const i=new Jt;i.name=`ParkingSign_${e}`,i.position.set(n,.25,t),i.userData={isRobloxObject:!0,className:"Model"};const s=k("Cylinder",{name:"Pole",size:[.22,7.5,.22],color:"#5A5E63",material:"Metal",position:[0,3.75,0]}),r=k("Block",{name:"Plate",size:[1.6,2.1,.16],color:"#4A76A8",material:"SmoothPlastic",position:[0,7.5,0]});return i.add(s,r),i}function eh(n,t,e=1){const i=new Jt;i.name=`StreetBin_${e}`,i.position.set(n,.25,t),i.userData={isRobloxObject:!0,className:"Model"};const s=k("Block",{name:"Body",size:[1.8,2.8,1.8],color:"#4F5A4E",material:"SmoothPlastic",position:[0,1.4,0]}),r=k("Block",{name:"Lid",size:[1.95,.35,1.95],color:"#3E473D",material:"SmoothPlastic",position:[0,2.95,0]});return i.add(s,r),i}function $w(n,t,e,i=1){const s=new Jt;s.name=`ParkedCar_${i}`,s.position.set(n,0,t),s.userData={isRobloxObject:!0,className:"Model"};const r=4.2*Pe,a=1.9*Pe,o=k("Block",{name:"Chassis",size:[a,2,r],color:e,material:"Metal",position:[0,1.9,0]}),l=k("Block",{name:"Cabin",size:[a*.88,2.1,r*.5],color:"#9CB8D4",material:"Glass",transparency:.65,position:[0,3.9,-.5]}),c=k("Block",{name:"Headlight_L",size:[1.1,.6,.25],color:"#B8BDC4",material:"SmoothPlastic",position:[-a*.3,2,r/2+.05]}),h=k("Block",{name:"Headlight_R",size:[1.1,.6,.25],color:"#B8BDC4",material:"SmoothPlastic",position:[a*.3,2,r/2+.05]});return[c,h].forEach(u=>{u.userData.isPractical=!0,u.userData.practicalGroup="VEHICLE",u.userData.practicalColor="#FFF2C2"}),s.add(o,l,c,h),[[-a*.48,1,r*.3],[a*.48,1,r*.3],[-a*.48,1,-r*.3],[a*.48,1,-r*.3]].forEach((u,f)=>{const p=k("Cylinder",{name:`Wheel_${f+1}`,size:[2,.8,2],color:"#141417",material:"SmoothPlastic",position:u});p.rotation.z=Math.PI/2,s.add(p)}),s}function qw(){const n=new Jt;n.name="StoryStreet",n.userData={isRobloxObject:!0,className:"Model"};const t=43,e=11,i=214;n.add(k("Block",{name:"Road_Main",size:[t,.3,i],color:"#38383D",material:"SmoothPlastic",position:[0,0,0]})),n.add(k("Block",{name:"Road_TJunc_Far",size:[120,.3,t],color:"#38383D",material:"SmoothPlastic",position:[0,0,-i/2-t/2+1]})),n.add(k("Block",{name:"Road_TJunc_Near",size:[120,.3,t],color:"#38383D",material:"SmoothPlastic",position:[0,0,i/2+t/2-1]}));const s=-t/2-e/2,r=t/2+e/2;n.add(k("Block",{name:"Sidewalk_Left",size:[e,.5,i],color:"#8C8A85",material:"SmoothPlastic",position:[s,.05,0]})),n.add(k("Block",{name:"Sidewalk_Right",size:[e,.5,i],color:"#8C8A85",material:"SmoothPlastic",position:[r,.05,0]}));for(let c=0;c<8;c++){const h=-t/2+3.2+c*5.2;n.add(k("Block",{name:`ZebraBar_${c+1}`,size:[3.2,.06,8],color:"#F0F0EB",material:"SmoothPlastic",position:[h,.18,-i/2+14]}))}const a=-t/2-e;{const c=6*Pe,h=8*Pe,u=6*Pe,f=new Jt;f.name="CornerShop",f.position.set(a-c/2,.25,18),f.userData={isRobloxObject:!0,className:"Model"},f.add(k("Block",{name:"Body",size:[c,u,h],color:"#8F8173",material:"SmoothPlastic",position:[0,u/2,0]})),f.add(k("Block",{name:"Door_Accent",size:[.4,5.5,4],color:"#4674B8",material:"SmoothPlastic",position:[c/2+.15,2.75,0]})),[-8.5,0,8.5].forEach((g,_)=>{f.add(Ta(`ShopPane_${_+1}`,6.2,6.4,[c/2+.08,4.8,g]))});const p=gp("SHOP","#4674B8","#F0F0EB",[10,2.6,.5],[c/2+.4,11.5,0]);p.rotation.y=Math.PI/2,f.add(p),n.add(f)}{const c=5*Pe,h=7*Pe,u=5.6*Pe,f=new Jt;f.name="RowHouse",f.position.set(a-c/2,.25,-16),f.userData={isRobloxObject:!0,className:"Model"},f.add(k("Block",{name:"Body",size:[c,u,h],color:"#7D6F63",material:"SmoothPlastic",position:[0,u/2,0]})),f.add(k("Block",{name:"Door_Accent",size:[.4,5.5,3.6],color:"#9E463F",material:"SmoothPlastic",position:[c/2+.15,2.75,-6.5]})),[[-5.5,13.5],[5.5,13.5],[-.2,5.5],[6.8,5.5]].forEach(([p,g],_)=>{f.add(Ta(`Window_${_+1}`,4.4,4.5,[c/2+.08,g,p]))}),n.add(f)}{const h=6*Pe,u=new Jt;u.name="EmptyLot",u.position.set(a-16/2,.25,-45),u.userData={isRobloxObject:!0,className:"Model"},u.add(k("Block",{name:"Ground",size:[16,.2,h],color:"#6E6659",material:"SmoothPlastic",position:[0,.1,0]})),u.add(k("Block",{name:"BackBrickWall",size:[.8,1.2*Pe,h],color:"#734233",material:"SmoothPlastic",position:[-16/2+.4,.6*Pe,0]}));for(let f=0;f<6;f++)u.add(k("Block",{name:`WeedCard_${f+1}`,size:[.12,1.6,1.3],color:"#5A754E",material:"SmoothPlastic",position:[-2+f%3*3.5,.9,-6+Math.floor(f/3)*10]}));n.add(u)}{const c=6*Pe,h=9*Pe,u=6.4*Pe,f=new Jt;f.name="PitchedHouse",f.position.set(a-c/2,.25,-80),f.userData={isRobloxObject:!0,className:"Model"},f.add(k("Block",{name:"Body",size:[c,u,h],color:"#948678",material:"SmoothPlastic",position:[0,u/2,0]})),f.add(k("Block",{name:"Door_Accent",size:[.4,5.5,3.8],color:"#4B7A58",material:"SmoothPlastic",position:[c/2+.15,2.75,0]}));const p=c/2+.7,g=Math.tan(Math.PI/6)*p,_=k("Wedge",{name:"Roof_Front_30deg",size:[h+1.4,g,p],color:"#5E5349",material:"SmoothPlastic",position:[p/2,u+g/2,0]});_.rotation.y=Math.PI/2;const m=k("Wedge",{name:"Roof_Back_30deg",size:[h+1.4,g,p],color:"#5E5349",material:"SmoothPlastic",position:[-p/2,u+g/2,0]});m.rotation.y=-Math.PI/2,f.add(_,m),[-9,9].forEach((d,x)=>{f.add(Ta(`Window_${x+1}`,4.8,4.6,[c/2+.08,6.5,d]))}),n.add(f)}const o=t/2+e;{const c=7*Pe,h=10*Pe,u=4.2*Pe,f=new Jt;f.name="Grocery",f.position.set(o+c/2,.25,24),f.userData={isRobloxObject:!0,className:"Model"},f.add(k("Block",{name:"Body",size:[c,u,h],color:"#877B6F",material:"SmoothPlastic",position:[0,u/2,0]}));const p=1.5*Pe;f.add(k("Block",{name:"Awning_Accent",size:[p,.7,h-2],color:"#548C62",material:"SmoothPlastic",position:[-c/2-p/2,9.2,0]})),f.add(Ta("GroceryGlass",14,6.2,[-c/2-.08,4.6,0]));const g=gp("MARKET","#548C62","#F0F0EB",[12,2.6,.5],[-c/2-.4,12.6,0]);g.rotation.y=-Math.PI/2,f.add(g),n.add(f)}const l=["#4B688A","#8C524B","#5E7561"];for(let c=0;c<3;c++){const h=-12-c*(4.2*Pe+5*Pe*.45);n.add($w(t/2-4.4,h,l[c],c+1))}{const c=8*Pe,h=12*Pe,u=9*Pe,f=new Jt;f.name="ApartmentBlock",f.position.set(o+c/2,.25,-72),f.userData={isRobloxObject:!0,className:"Model"},f.add(k("Block",{name:"Body",size:[c,u,h],color:"#787169",material:"SmoothPlastic",position:[0,u/2,0]})),f.add(k("Block",{name:"Door_Accent",size:[.4,5.5,4.2],color:"#B57B42",material:"SmoothPlastic",position:[-c/2-.15,2.75,0]}));for(let p=0;p<3;p++)for(let g=0;g<4;g++){const _=9.5+p*8.2,m=-h/2+5.5+g*((h-11)/3);f.add(Ta(`AptWin_${p+1}_${g+1}`,4.6,4.6,[-c/2-.08,_,m]))}n.add(f)}{const c=new Jt;c.name="BusStopShelter",c.position.set(o-4,.25,58),c.userData={isRobloxObject:!0,className:"Model"};const h=1.5*Pe,u=3*Pe;c.add(k("Block",{name:"Roof_Accent",size:[h,.45,u],color:"#4674B8",material:"SmoothPlastic",position:[0,8.2,0]})),c.add(k("Block",{name:"BackGlass",size:[.25,7.6,u-.5],color:"#9CB8D4",material:"Glass",transparency:.65,position:[h/2-.2,4,0]})),c.add(k("Block",{name:"Post_1",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[h/2-.2,4,-u/2+.3]})),c.add(k("Block",{name:"Post_2",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[h/2-.2,4,u/2-.3]})),c.add(k("Block",{name:"Seat",size:[1.3,.35,u-2.2],color:"#8A7E70",material:"SmoothPlastic",position:[h/2-1.1,1.6,0]})),n.add(c)}for(let c=0;c<6;c++){const h=-90+c*36,u=c%2===0,f=u?-t/2-1.5:t/2+1.5;n.add(Ww(f,h,u?Math.PI/2:-Math.PI/2,c+1))}[-60,-18,22,66].forEach((c,h)=>{n.add(k("Cylinder",{name:`Manhole_${h+1}`,size:[3.2,.08,3.2],color:"#52555E",material:"SmoothPlastic",position:[h%2===0?-6:6,.16,c]}))}),n.add(_p(-t/2-2,38,1)),n.add(_p(t/2+2,-34,2));for(let c=0;c<9;c++){const h=c<4,u=h?-70+c*44:-82+(c-4)*38,f=h?-t/2-2.2:t/2+2.2;n.add(Xw(f,u,c+1))}{const c=new Jt;c.name="StreetBench_1",c.position.set(-t/2-6,.25,2),c.userData={isRobloxObject:!0,className:"Model"},c.add(k("Block",{name:"Seat",size:[1.8,.35,6],color:"#8A6B4F",material:"SmoothPlastic",position:[0,1.5,0]})),c.add(k("Block",{name:"Back",size:[.3,1.5,6],color:"#785D45",material:"SmoothPlastic",position:[-.8,2.3,0]})),c.add(k("Block",{name:"Leg_1",size:[1.6,1.5,.35],color:"#383A40",material:"Metal",position:[0,.75,-2.4]})),c.add(k("Block",{name:"Leg_2",size:[1.6,1.5,.35],color:"#383A40",material:"Metal",position:[0,.75,2.4]})),n.add(c)}return n.add(eh(-t/2-2.6,10,1)),n.add(eh(t/2+2.6,48,2)),n.add(eh(-t/2-2.6,-54,3)),n}let eo=1;function Ks(n){return n?(n.userData||(n.userData={}),n.userData.placeId||(n.userData.placeId=`obj_${eo++}`),n.userData.placeId):null}function Yl(n){var i,s,r,a;if(!n)return null;if((i=n.userData)!=null&&i.isRobloxLimb&&((s=n.userData)!=null&&s.parentRig))return{rootId:Ks(n.userData.parentRig),limbName:n.name,childPath:null};const t=[];let e=n;for(;e&&e.parent&&e.parent!==Oe;){if((r=e.userData)!=null&&r.isRobloxLimb&&((a=e.userData)!=null&&a.parentRig))return{rootId:Ks(e.userData.parentRig),limbName:e.name,childPath:t.length>0?t:null};t.unshift(e.name),e=e.parent}return!e||e.parent!==Oe?null:{rootId:Ks(e),limbName:null,childPath:t.length>0?t:null}}function ir(n){var i,s;if(!n)return null;const t=Oe.children.find(r=>{var a;return((a=r.userData)==null?void 0:a.placeId)===n.rootId})||Oe.children.find(r=>r.name===n.rootId);if(!t)return null;let e=t;if(n.limbName&&((s=(i=t.userData)==null?void 0:i.limbs)!=null&&s[n.limbName])&&(e=t.userData.limbs[n.limbName]),Array.isArray(n.childPath)&&n.childPath.length>0)for(const r of n.childPath){const a=e.children.find(o=>o.name===r);if(!a)return null;e=a}return e}const jl=document.getElementById("studio-canvas"),gu=document.getElementById("viewport-wrapper"),Bn=new sM({canvas:jl,antialias:!0,preserveDrawingBuffer:!0});Bn.setPixelRatio(Math.min(window.devicePixelRatio,2));Bn.outputColorSpace=Ve;Bn.toneMapping=zp;Bn.toneMappingExposure=1;Bn.shadowMap.enabled=!0;Bn.shadowMap.type=kp;const En=new rM;En.background=new pt(.55,.72,.92);En.fog=new yo(new pt(.55,.72,.92).getHex(),.01);const zs=Nw();En.add(zs);const Wt=new Tn(60,16/9,.2,1e3);Wt.position.set(16,12,20);const Md=new fM(new pt(.55,.72,.92),new pt(.32,.36,.42),.45);En.add(Md);const gn=new _M(new pt(1,.97,.9),2.2);gn.position.set(45,75,35);gn.castShadow=!0;gn.shadow.mapSize.set(2048,2048);gn.shadow.bias=-5e-4;gn.shadow.normalBias=.02;gn.shadow.radius=1.2;gn.shadow.camera.near=5;gn.shadow.camera.far=260;const cc=90;gn.shadow.camera.left=-cc;gn.shadow.camera.right=cc;gn.shadow.camera.top=cc;gn.shadow.camera.bottom=-cc;En.add(gn);const Yw=Em(256,256,!0),jw=new An({color:"#635F62",map:Yw,roughness:.72,metalness:.05}),wo=new et(new ce(256,20,256),jw);wo.position.set(0,-10,0);wo.receiveShadow=!0;wo.name="Baseplate";wo.userData={isBaseplate:!0};En.add(wo);const ms=new vM(256,256,0,0);ms.position.y=.01;ms.material.opacity=.14;ms.material.transparent=!0;En.add(ms);const Oe=new Jt;Oe.name="Workspace";En.add(Oe);const De=new SM(Wt,Bn.domElement);De.enableDamping=!0;De.dampingFactor=.12;De.target.set(0,2.5,0);De.mouseButtons={LEFT:null,MIDDLE:ls.PAN,RIGHT:ls.ROTATE};const cn=new UM(Wt,Bn.domElement);cn.setSpace("world");En.add(cn.getHelper());const te=new nE,ge=new sc,Ae=new aE,ni=new Dm,Ln=new oE(50),Qs=new Dw(Bn,En),Lt=new Fw({scene:En,renderer:Bn,sunLight:gn,hemiLight:Md,skyDome:zs,workspace:Oe});let _o=!1,at=null,xe=-1,bo="viewport",M0="select",ts=1,kr=!1,as=!1,mt=0,Js="day",yn=null,Be=null,Or=null,E0="voice",os=null,To=!1,vp="";function Ed(){To=!0;const n=document.getElementById("btn-export-json");n&&n.classList.add("dirty")}function wd(){To=!1;const n=document.getElementById("btn-export-json");n&&n.classList.remove("dirty")}window.addEventListener("beforeunload",n=>{if(To)return n.preventDefault(),n.returnValue="",""});const yp=Rw(),Ws=document.getElementById("rec-format-badge");Ws&&(Ws.textContent=`1080×1920 · 30fps · ${yp.ext.toUpperCase()}`,Ws.title=`Recording Format: ${yp.label}`);const xn=new yM(new ze,41727);xn.visible=!1;En.add(xn);cn.addEventListener("dragging-changed",n=>{n.value?(os=_s(!1),De.enabled=!1):(Be||(De.enabled=!0),os&&(Ln.push(os),os=null,Ed(),Ao()))});cn.addEventListener("objectChange",()=>{var n;at&&((n=at.userData)!=null&&n.studSize&&(at.userData.studSize=[Number(at.scale.x.toFixed(2)),Number(at.scale.y.toFixed(2)),Number(at.scale.z.toFixed(2))]),Co())});function bd(){const n=document.getElementById("hud-mount");n&&(Be?(n.textContent=`📷 Mounted: ${Be.label}`,n.classList.remove("hidden")):n.classList.add("hidden"))}function no(n){const t=document.getElementById("hud-shot");t&&(n?(t.textContent=`🎬 ${n.name}`,t.classList.remove("hidden")):t.classList.add("hidden"))}function w0(){var r,a,o,l;if(!at){alert("Select a character (R6 Rig) or any part first, then press Camera From Here.");return}let n=at,t=at.name,e=[0,.25,.55],i=[0,.25,10];(r=at.userData)!=null&&r.isR6Rig&&((a=at.userData.limbs)!=null&&a.Head)?(n=at.userData.limbs.Head,t=`${at.name}.Head`,e=[0,.15,.65],i=[0,.15,12]):at.name==="Head"&&((o=at.userData)!=null&&o.isRobloxLimb)?(t=`${((l=at.userData.parentRig)==null?void 0:l.name)||"Rig"}.Head`,e=[0,.15,.65],i=[0,.15,12]):at.isMesh&&(e=[0,.35,.65],i=[0,.35,12]);const s=Yl(n);s&&(yn=null,Be={targetRef:s,label:t,localOffset:e,localLookAt:i},De.enabled=!1,ha(Wt,De.target),bd())}function b0(){Be=null,Wt.up.set(0,1,0),De.enabled=!0,bd()}function ha(n,t=null){if(!Be)return!1;const e=ir(Be.targetRef);if(!e)return b0(),!1;const i=sc.computeAttachedPose(e,Be.localOffset,Be.localLookAt);return i?(n.position.copy(i.position),n.up.copy(i.up),n.lookAt(i.lookAt),t&&t.copy(i.lookAt),!0):!1}function zr(n){var e,i,s,r,a,o,l,c,h,u,f,p,g,_,m,d;Ks(n);const t={placeId:n.userData.placeId,name:n.name,className:((e=n.userData)==null?void 0:e.className)||"Part",shape:((i=n.userData)==null?void 0:i.shape)||null,isR6Rig:!!((s=n.userData)!=null&&s.isR6Rig),rigPreset:((r=n.userData)==null?void 0:r.rigPreset)||null,faceType:((a=n.userData)==null?void 0:a.faceType)||"smile",activeAnim:((o=n.userData)==null?void 0:o.activeAnim)||"idle",customShirtDataUrl:((l=n.userData)==null?void 0:l.customShirtDataUrl)||null,customPantsDataUrl:((c=n.userData)==null?void 0:c.customPantsDataUrl)||null,customFaceDataUrl:((h=n.userData)==null?void 0:h.customFaceDataUrl)||null,bubbleText:((u=n.userData)==null?void 0:u.bubbleText)||null,brickColor:((f=n.userData)==null?void 0:f.brickColor)||"#A3A2A5",materialType:((p=n.userData)==null?void 0:p.materialType)||"Plastic",transparency:((g=n.userData)==null?void 0:g.transparency)??0,visible:n.visible,position:n.position.toArray(),rotation:[n.rotation.x,n.rotation.y,n.rotation.z],scale:n.scale.toArray()};if(!t.isR6Rig&&((_=n.userData)==null?void 0:_.className)==="Model"&&n.children.length>0&&(t.children=n.children.filter(x=>{var y,v;return((y=x.userData)==null?void 0:y.isRobloxObject)||((v=x.userData)==null?void 0:v.className)}).map(x=>zr(x))),t.isR6Rig&&((m=n.userData)!=null&&m.limbs)){const x=[];n.children.forEach(y=>{var v,P;!((v=y.userData)!=null&&v.isRobloxLimb)&&((P=y.userData)!=null&&P.isRobloxObject)&&x.push({limbName:null,node:zr(y)})}),Object.entries(n.userData.limbs).forEach(([y,v])=>{v.children.forEach(P=>{var T;(T=P.userData)!=null&&T.isRobloxObject&&x.push({limbName:y,node:zr(P)})})}),x.length>0&&(t.attachedProps=x)}if(!t.isR6Rig&&n.isMesh&&n.children.length>0){const x=n.children.filter(y=>{var v;return(v=y.userData)==null?void 0:v.isRobloxObject}).map(y=>zr(y));x.length>0&&(t.children=x)}return n.name.startsWith("Sign_")&&(t.isSign=!0,t.signText=n.name.replace(/^Sign_/,"")),((d=n.userData)==null?void 0:d.className)==="SpawnLocation"&&(t.isSpawnLocation=!0),t}function io(n){let t;if(n.isR6Rig)t=Gi(n.rigPreset||"Noob",n.position||[0,0,0]),t.userData.activeAnim=n.activeAnim||"idle",n.faceType&&Rm(t,n.faceType),Array.isArray(n.attachedProps)&&n.attachedProps.forEach(i=>{var r;const s=io(i.node);s&&(s.userData.isAttachedProp=!0,i.limbName&&((r=t.userData.limbs)!=null&&r[i.limbName])?t.userData.limbs[i.limbName].add(s):t.add(s))});else if(n.shape==="TextBubble")t=ic(n.bubbleText||"Hello!",n.position||[0,6,0]);else if(n.className==="Model"&&Array.isArray(n.children))t=new Jt,t.name=n.name||"Model",t.position.set(...n.position||[0,0,0]),t.userData={isRobloxObject:!0,className:"Model"},n.children.forEach(i=>{const s=io(i);s&&t.add(s)});else{if(t=k(n.shape||"Block",{name:n.name,size:n.scale||[4,1,2],color:n.brickColor||"#A3A2A5",material:n.materialType||"Plastic",transparency:n.transparency??0,position:n.position||[0,.5,0]}),n.isSpawnLocation||n.className==="SpawnLocation"){const i=new An({map:bm(),roughness:.4}),s=new et(new yi(.92,.92),i);s.rotation.x=-Math.PI/2,s.position.y=.505,t.add(s),t.userData.className="SpawnLocation"}if(n.isSign&&n.signText){const i=new et(new yi(1,1),new lr({map:Gu(n.signText,n.brickColor||"#C4281C","#F5CD30")}));i.position.z=.51,t.add(i)}Array.isArray(n.children)&&n.children.forEach(i=>{const s=io(i);s&&(s.userData.isAttachedProp=!0,t.add(s))})}t.name=n.name||t.name,n.rotation&&t.rotation.set(n.rotation[0],n.rotation[1],n.rotation[2]),n.scale&&t.scale.set(n.scale[0],n.scale[1],n.scale[2]),n.visible!==void 0&&(t.visible=!!n.visible),t.userData.placeId=n.placeId||`obj_${eo++}`;const e=/^obj_(\d+)$/.exec(t.userData.placeId);if(e){const i=Number(e[1]);i>=eo&&(eo=i+1)}return t}function _s(n=!1){return{version:2,sky:Js,gridVisible:ms.visible,loop:document.getElementById("tl-loop-chk").checked,stepped15Fps:_o,lighting:Lt.serialize(),items:Oe.children.map(t=>zr(t)),timeline:te.serialize(Yl),shots:ge.serialize(),audio:Ae.serialize({includeData:n}),captions:ni.serialize(),camera:{position:Wt.position.toArray(),target:De.target.toArray(),fov:Wt.fov,mount:Be?{...Be}:null},selectedRef:at?Yl(at):null}}function xt(){Ln.push(_s(!1)),Ed(),Ao()}function Ao(){const n=document.getElementById("btn-undo"),t=document.getElementById("btn-redo");n&&(n.disabled=!Ln.canUndo,n.title=Ln.canUndo?`Undo (${Ln.undoStack.length}) — Ctrl+Z`:"Nothing to undo"),t&&(t.disabled=!Ln.canRedo,t.title=Ln.canRedo?`Redo (${Ln.redoStack.length}) — Ctrl+Y`:"Nothing to redo")}async function hc(n,{decodeAudio:t=!1}={}){if(n){for(Wi(null);Oe.children.length>0;)Oe.remove(Oe.children[0]);if((n.items||[]).forEach(e=>{const i=io(e);i&&Oe.add(i)}),n.timeline?te.deserialize(n.timeline,ir):te.clearAll(),ge.deserialize(n.shots),ni.deserialize(n.captions),t?await Ae.deserialize(n.audio):Ae.restoreMetadata(n.audio),n.loop!==void 0&&(document.getElementById("tl-loop-chk").checked=!!n.loop),n.stepped15Fps!==void 0){_o=!!n.stepped15Fps;const e=document.getElementById("tl-stepped-15-chk");e&&(e.checked=_o)}if(Lt.scanPracticals(),n.lighting?(Lt.deserialize(n.lighting),sr()):n.sky&&z0(n.sky),n.gridVisible!==void 0&&(ms.visible=!!n.gridVisible),n.camera&&(n.camera.mount?(Be={...n.camera.mount},De.enabled=!1):(Be=null,De.enabled=!0,Array.isArray(n.camera.position)&&Wt.position.fromArray(n.camera.position),Array.isArray(n.camera.target)&&De.target.fromArray(n.camera.target)),n.camera.fov)){Wt.fov=Number(n.camera.fov),Wt.updateProjectionMatrix();const e=document.getElementById("cam-fov-slider"),i=document.getElementById("cam-fov-val");e&&i&&(e.value=String(Wt.fov),i.textContent=`${Math.round(Wt.fov)}°`)}if(Rd(),bd(),document.getElementById("tl-follow-shots-chk").checked=ge.followShots,document.getElementById("shots-follow-chk").checked=ge.followShots,document.getElementById("audio-duck-chk").checked=Ae.duckingEnabled,document.getElementById("audio-duck-level").value=String(Ae.duckLevel),document.getElementById("audio-duck-val").textContent=`${Math.round(Ae.duckLevel*100)}%`,mt>te.duration&&(mt=te.duration),xe=-1,si(),rs(),qe(),Qr(),$s(),Xn(),hn(),n.selectedRef){const e=ir(n.selectedRef);e&&Wi(e)}Ao()}}function T0(){if(!Ln.canUndo)return;const n=Ln.undo(_s(!1));n&&hc(n,{decodeAudio:!1})}function A0(){if(!Ln.canRedo)return;const n=Ln.redo(_s(!1));n&&hc(n,{decodeAudio:!1})}document.getElementById("btn-undo").onclick=T0;document.getElementById("btn-redo").onclick=A0;function Wi(n){at=n||null,xe=-1,at?(xn.setFromObject(at),xn.visible=!0,M0!=="select"?cn.attach(at):cn.detach()):(xn.visible=!1,cn.detach()),si(),Co(),Cn()}function Oa(n){if(M0=n,document.querySelectorAll(".tool-btn").forEach(t=>{t.classList.toggle("active",t.dataset.tool===n)}),document.getElementById("hud-tool").textContent=`Tool: ${n.charAt(0).toUpperCase()+n.slice(1)}`,n==="select")cn.detach();else{const t={move:"translate",rotate:"rotate",scale:"scale"};cn.setMode(t[n]||"translate"),at&&cn.attach(at)}}function C0(n){ts=Number(n),cn.setTranslationSnap(ts>0?ts:null),cn.setScaleSnap(ts>0?ts:null),cn.setRotationSnap(ts>0?ei.degToRad(15):null),document.getElementById("hud-snap").textContent=ts>0?`Snap: ${ts} Stud`:"Snap: Off"}C0(1);const xp=new xm,nh=new vt;let _u={x:0,y:0};jl.addEventListener("pointerdown",n=>{bo="viewport",_u={x:n.clientX,y:n.clientY}});jl.addEventListener("pointerup",n=>{var r;if(n.button!==0||Math.hypot(n.clientX-_u.x,n.clientY-_u.y)>5||cn.dragging)return;const e=jl.getBoundingClientRect();nh.x=(n.clientX-e.left)/e.width*2-1,nh.y=-((n.clientY-e.top)/e.height)*2+1,xp.setFromCamera(nh,Wt);const i=xp.intersectObjects(Oe.children,!0);if(i.length===0){Wi(null);return}let s=i[0].object;if((r=s.userData)!=null&&r.redirectSelect&&(s=s.userData.redirectSelect),!n.shiftKey){let a=s;for(;a.parent&&a.parent!==Oe;)a=a.parent;s=a}Wi(s)});function Zw(n){var t,e,i,s,r,a,o;return(t=n.userData)!=null&&t.isR6Rig?"🧑":((e=n.userData)==null?void 0:e.shape)==="TextBubble"?"💬":((i=n.userData)==null?void 0:i.className)==="SpawnLocation"?"🌀":((s=n.userData)==null?void 0:s.className)==="Model"?"📦":((r=n.userData)==null?void 0:r.shape)==="Sphere"?"⚪":((a=n.userData)==null?void 0:a.shape)==="Wedge"?"◢":((o=n.userData)==null?void 0:o.shape)==="Cylinder"?"⬭":"🟦"}function si(){const n=document.getElementById("explorer-list");n.innerHTML="";const t=(e,i=0)=>{var u,f;const s=i>0,r=document.createElement("div");r.className=`exp-item${s?" child":""}${at===e?" selected":""}`,i>1&&(r.style.paddingLeft=`${10+i*12}px`);const a=document.createElement("div");a.className="exp-left";const o=te.hasTrack(e)?" ◆":"",l=(u=e.userData)!=null&&u.isAttachedProp?"🔗 ":"";a.innerHTML=`<span>${Zw(e)}</span><span>${l}${e.name}${o}</span>`,r.appendChild(a);const c=document.createElement("div");c.className="exp-actions";const h=document.createElement("button");if(h.textContent=e.visible?"👁":"🚫",h.title="Toggle Visibility",h.onclick=p=>{p.stopPropagation(),xt(),e.visible=!e.visible,si(),at===e&&Co()},c.appendChild(h),!((f=e.userData)!=null&&f.isRobloxLimb)){const p=document.createElement("button");p.textContent="✕",p.title="Delete",p.onclick=g=>{g.stopPropagation(),Td(e)},c.appendChild(p)}r.appendChild(c),r.onclick=()=>Wi(e),n.appendChild(r),e.children.forEach(p=>{var g,_;((g=p.userData)!=null&&g.isRobloxLimb||(_=p.userData)!=null&&_.isRobloxObject)&&t(p,i+1)})};Oe.children.forEach(e=>t(e,0))}function Co(){var u,f,p,g,_;const n=document.getElementById("properties-body"),t=document.getElementById("prop-type");if(!at){t.textContent="No Selection",n.innerHTML='<div class="empty-props">Click any Part, Rig, or Limb in the 3D Viewport or Explorer to edit its exact Stud dimensions &amp; properties.</div>';return}const e=at;t.textContent=((u=e.userData)==null?void 0:u.className)||"Instance",n.innerHTML="";const i=(m,d)=>{const x=document.createElement("div");x.className="prop-row";const y=document.createElement("div");y.className="prop-label",y.textContent=m,x.appendChild(y),x.appendChild(d),n.appendChild(x)},s=document.createElement("input");s.className="prop-input",s.value=e.name,s.onchange=()=>{xt(),e.name=s.value||"Part",si(),Cn()},i("Name",s);const r=document.createElement("label");r.className="tl-loop";const a=document.createElement("input");a.type="checkbox",a.checked=e.visible,a.onchange=()=>{xt(),e.visible=a.checked,si()};const o=document.createElement("span");if(o.textContent=e.visible?"Shown":"Hidden",a.addEventListener("change",()=>{o.textContent=a.checked?"Shown":"Hidden"}),r.appendChild(a),r.appendChild(o),i("Visible",r),!((f=e.userData)!=null&&f.isRobloxLimb)){const m=document.createElement("select");m.className="prop-select",m.id="prop-attach-select";const d=document.createElement("option");d.value="",d.textContent="None (Workspace)",m.appendChild(d);const x=(P,T)=>{let C=P;for(;C;){if(C===T)return!0;C=C.parent}return!1},y=e.parent&&e.parent!==Oe?Yl(e.parent):null,v=y?JSON.stringify(y):"";Oe.children.forEach(P=>{var T,C;if(!(P===e||x(P,e))){if(Ks(P),(T=P.userData)!=null&&T.isR6Rig&&P.userData.limbs){const D=JSON.stringify({rootId:P.userData.placeId,limbName:null,childPath:null}),E=document.createElement("option");E.value=D,E.textContent=`${P.name} (Rig Root)`,v===D&&(E.selected=!0),m.appendChild(E),["Head","Torso","LeftArm","RightArm","LeftLeg","RightLeg"].forEach(S=>{if(!P.userData.limbs[S])return;const I=JSON.stringify({rootId:P.userData.placeId,limbName:S,childPath:null}),z=document.createElement("option");z.value=I,z.textContent=`${P.name} → ${S}`,v===I&&(z.selected=!0),m.appendChild(z)})}else if((C=P.userData)!=null&&C.isRobloxObject){const D=JSON.stringify({rootId:P.userData.placeId,limbName:null,childPath:null}),E=document.createElement("option");E.value=D,E.textContent=P.name,v===D&&(E.selected=!0),m.appendChild(E)}}}),m.onchange=()=>{if(xt(),!m.value)Oe.attach(e),e.userData.isAttachedProp=!1;else{const P=JSON.parse(m.value),T=ir(P);T&&!x(T,e)&&(T.attach(e),e.userData.isAttachedProp=!0)}xn.update(),si(),Co()},i("Attach To",m)}const l=document.createElement("div");l.className="prop-vec3",["x","y","z"].forEach(m=>{const d=document.createElement("input");d.type="number",d.step="0.5",d.value=e.position[m].toFixed(2),d.onchange=()=>{xt(),e.position[m]=parseFloat(d.value)||0,xn.update()},l.appendChild(d)}),i("Position (Studs)",l);const c=document.createElement("div");c.className="prop-vec3",["x","y","z"].forEach(m=>{const d=document.createElement("input");d.type="number",d.step="0.5",d.min="0.1",d.value=e.scale[m].toFixed(2),d.onchange=()=>{xt(),e.scale[m]=Math.max(.1,parseFloat(d.value)||1),xn.update()},c.appendChild(d)}),i("Size (Studs)",c);const h=document.createElement("div");if(h.className="prop-vec3",["x","y","z"].forEach(m=>{const d=document.createElement("input");d.type="number",d.step="15",d.value=ei.radToDeg(e.rotation[m]).toFixed(0),d.onchange=()=>{xt(),e.rotation[m]=ei.degToRad(parseFloat(d.value)||0),xn.update()},h.appendChild(d)}),i("Orientation",h),(p=e.userData)!=null&&p.isR6Rig){const m=document.createElement("select");m.className="prop-select",["idle","walk","run","hold","jump","wave","dance","ragdoll"].forEach(y=>{const v=document.createElement("option");v.value=y,v.textContent=y.charAt(0).toUpperCase()+y.slice(1),e.userData.activeAnim===y&&(v.selected=!0),m.appendChild(v)}),m.onchange=()=>{xt(),e.userData.activeAnim=m.value,Wu(e,mt,Ad(e))},i("R6 Animation",m);const d=document.createElement("select");d.className="prop-select",["smile","shocked","angry","cool"].forEach(y=>{const v=document.createElement("option");v.value=y,v.textContent=y.charAt(0).toUpperCase()+y.slice(1),e.userData.faceType===y&&(v.selected=!0),d.appendChild(v)}),d.onchange=()=>{xt(),Rm(e,d.value)},i("Face",d);const x=(y,v,P,T)=>{const C=document.createElement("div");C.className="clothing-slot-row";const D=document.createElement("button");D.type="button",D.className="tl-btn mini",D.textContent="UV Template",D.onclick=()=>zw(v(),P);const E=document.createElement("button");E.type="button",E.className="tl-btn mini accent",E.textContent="Upload";const S=document.createElement("input");S.type="file",S.accept="image/*",S.style.display="none",S.onchange=()=>{var O;const I=(O=S.files)==null?void 0:O[0];if(!I)return;const z=new FileReader;z.onload=()=>{typeof z.result=="string"&&(xt(),T(e,z.result))},z.readAsDataURL(I),S.value=""},E.onclick=()=>S.click(),C.append(D,E,S),i(y,C)};x("Shirt (512)",Bw,"r6_shirt_uv_512.png",Hw),x("Pants (512)",kw,"r6_pants_uv_512.png",Vw),x("Face (256)",()=>{var y,v,P;return Ow(((P=(v=(y=e.userData.limbs)==null?void 0:y.Head)==null?void 0:v.userData)==null?void 0:P.brickColor)||"#E6E4DE")},"r6_face_256.png",Gw)}if(((g=e.userData)==null?void 0:g.shape)==="TextBubble"){const m=document.createElement("input");m.className="prop-input",m.value=e.userData.bubbleText||"Subscribe!",m.onfocus=()=>{os=_s(!1)},m.oninput=()=>{e.userData.bubbleText=m.value,e.material.map=Tm(m.value),e.material.needsUpdate=!0},m.onblur=()=>{os&&(Ln.push(os),os=null,Ao())},i("Bubble Text",m)}if(e.isMesh&&((_=e.userData)==null?void 0:_.shape)!=="TextBubble"){const m=document.createElement("select");m.className="prop-select",["Plastic","SmoothPlastic","Neon","Metal","Glass"].forEach(y=>{const v=document.createElement("option");v.value=y,v.textContent=y,e.userData.materialType===y&&(v.selected=!0),m.appendChild(v)}),m.onchange=()=>{xt(),e.userData.materialType=m.value,ih(e)},i("Material",m);const d=document.createElement("input");d.type="range",d.min="0",d.max="0.95",d.step="0.05",d.value=e.userData.transparency??0,d.oninput=()=>{e.userData.transparency=parseFloat(d.value),ih(e)},d.onchange=()=>xt(),i("Transparency",d);const x=document.createElement("div");x.className="brick-palette",GM.forEach(y=>{const v=document.createElement("div");v.className="brick-swatch",v.style.background=y.hex,v.title=y.name,v.onclick=()=>{xt(),e.userData.brickColor=y.hex,ih(e)},x.appendChild(v)}),i("BrickColor",x)}}function ih(n){const t=n.userData.brickColor||"#A3A2A5",e=n.userData.materialType||"Plastic",i=n.userData.transparency??0;n.material=Am(t,e,i,[Math.max(1,n.scale.x),Math.max(1,n.scale.z)])}function We(n){xt(),Ks(n),Oe.add(n),Lt.scanPracticals(),Lt.applyPracticalStates(mt),qe(),Xn(),Wi(n)}function Td(n){var t,e;n&&(xt(),te.removeObject(n),(t=n.userData)!=null&&t.isR6Rig&&n.userData.limbs&&Object.values(n.userData.limbs).forEach(i=>te.removeObject(i)),n===at&&Wi(null),(e=n.parent)==null||e.remove(n),Lt.scanPracticals(),Lt.applyPracticalStates(mt),si(),Cn(),qe(),Xn())}function vu(n){n.placeId=`obj_${eo++}`,Array.isArray(n.children)&&n.children.forEach(t=>vu(t)),Array.isArray(n.attachedProps)&&n.attachedProps.forEach(t=>{t.node&&vu(t.node)})}function yu(n,t,e=!1){var s,r;if(!n||!t)return;const i=e?new R(2,0,0):null;te.copyTrack(n,t,i),(s=n.userData)!=null&&s.isR6Rig&&((r=t.userData)!=null&&r.limbs)?Object.entries(n.userData.limbs).forEach(([a,o])=>{const l=t.userData.limbs[a];l&&yu(o,l,!1)}):n.children.forEach(a=>{var l;if(!((l=a.userData)!=null&&l.isRobloxObject))return;const o=t.children.find(c=>c.name===a.name);o&&yu(a,o,!1)})}function R0(){if(!at||at.parent!==Oe)return;xt();const n=zr(at);vu(n),n.name=`${at.name}_Copy`,n.position[0]+=2;const t=io(n);yu(at,t,!0),Oe.add(t),Lt.scanPracticals(),Lt.applyPracticalStates(mt),qe(),Xn(),Wi(t)}function Ad(n){var e;if(!((e=n==null?void 0:n.userData)!=null&&e.limbs))return null;let t=null;for(const i of Object.values(n.userData.limbs))te.hasTrack(i)&&(t||(t=new Set),t.add(i.uuid));return t}document.querySelectorAll(".dock-tab").forEach(n=>{n.onclick=()=>{document.querySelectorAll(".dock-tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),document.querySelectorAll(".dock-pane").forEach(t=>t.classList.remove("active")),document.getElementById(`dock-${n.dataset.dock}`).classList.add("active"),bo="timeline"}});document.getElementById("studio-dock").addEventListener("pointerdown",()=>{bo="timeline"});function Xn(){document.getElementById("badge-shots").textContent=String(ge.getAll().length);const n=document.getElementById("badge-lights");n&&(n.textContent=String(Lt.practicals.length)),document.getElementById("badge-audio").textContent=String(Ae.clips.length),document.getElementById("badge-captions").textContent=String(ni.getAll().length)}const Fn=document.getElementById("tl-scrubber"),Cd=document.getElementById("tl-time-readout"),xu=document.getElementById("tl-duration-input"),sh=document.getElementById("tl-ruler"),Sp=document.getElementById("tl-keyframes-bar"),Mp=document.getElementById("tl-shots-strip"),Ep=document.getElementById("tl-selected-info"),so=document.getElementById("tl-easing-select"),Cl=document.getElementById("ribbon-easing-select"),rh=document.getElementById("kf-inspector"),Kw=document.getElementById("kf-insp-label"),Zl=document.getElementById("kf-insp-time"),Rl=document.getElementById("kf-insp-easing"),Su=document.getElementById("kf-insp-visible"),wp=document.getElementById("kf-insp-anim-wrap"),Mu=document.getElementById("kf-insp-anim"),Pl=document.getElementById("tl-del-key");function uc(n){so.value=n,Cl.value=n}so.onchange=()=>{uc(so.value),at&&xe>=0&&(xt(),te.updateKeyframe(at,xe,{easing:so.value}),Cn(),hn())};Cl.onchange=()=>{uc(Cl.value),at&&xe>=0&&(xt(),te.updateKeyframe(at,xe,{easing:Cl.value}),Cn(),hn())};function Qw(){sh.innerHTML="";const n=te.duration;let t=5;n<=10?t=1:n<=20?t=2:n<=45?t=5:n<=90?t=10:n<=180?t=20:t=30;for(let e=0;e<=n+.001;e+=t){const i=Math.min(n,e),s=document.createElement("span");s.className="tl-ruler-tick",s.style.left=`${i/n*100}%`,s.textContent=`${Math.round(i)}s`,sh.appendChild(s)}if(Math.floor(n)%t!==0){const e=document.createElement("span");e.className="tl-ruler-tick",e.style.left="100%",e.textContent=`${Math.round(n)}s`,sh.appendChild(e)}}function Rd(){Fn.max=String(te.duration),xu.value=String(te.duration),Zl.max=String(te.duration),Cd.textContent=`${mt.toFixed(2)}s / ${te.duration.toFixed(2)}s`,Qw(),Cn(),Hs()}function P0(n){xt();const t=te.setDuration(n);mt>t&&(mt=t,Fn.value=String(mt)),Rd(),hn()}xu.onchange=()=>P0(xu.value);document.querySelectorAll(".dur-chip").forEach(n=>{n.onclick=()=>P0(Number(n.dataset.dur))});function Hs(){Mp.innerHTML="";const n=te.duration;ge.getSorted().forEach(t=>{const e=Math.max(0,Math.min(100,t.inTime/n*100)),i=Math.max(1,Math.min(100-e,(t.outTime-t.inTime)/n*100)),s=document.createElement("div");s.className=`shot-strip-block${t.type==="attached"?" attached":""}`,s.style.left=`${e}%`,s.style.width=`${i}%`,s.textContent=t.name,s.title=`${t.name} (${t.inTime}s – ${t.outTime}s) · ${t.type==="attached"?"Head-Cam":"Free Cam"}`,s.onclick=()=>{mt=t.inTime,Fn.value=String(mt),hn()},Mp.appendChild(s)})}function Cn(){var e;Sp.innerHTML="";const n=te.duration;if(!at){Ep.textContent="Select a Part or R6 Rig limb to keyframe",xe=-1,rh.classList.add("hidden"),Pl.disabled=!0;return}const t=te.getKeyframesFor(at);if(Ep.textContent=`Keyframing: ${at.name} (${t.length} key${t.length===1?"":"s"})`,xe>=t.length&&(xe=t.length-1),t.forEach((i,s)=>{const r=document.createElement("div"),a=i.easing||"linear";r.className=`kf-diamond easing-${a}${s===xe?" selected":""}`,r.style.left=`${Math.max(0,Math.min(100,i.time/n*100))}%`;const o=i.animState?` · ${i.animState}`:"",l=i.visible===!1?" · HIDDEN":"";r.title=`Key @ ${i.time.toFixed(2)}s · ${a}${o}${l}`,r.onclick=c=>{c.stopPropagation(),bo="timeline",xe=s,mt=i.time,Fn.value=String(mt),uc(a),Cn(),hn()},Sp.appendChild(r)}),xe>=0&&t[xe]){const i=t[xe];rh.classList.remove("hidden"),Pl.disabled=!1,Kw.textContent=`${at.name} Key @ ${i.time.toFixed(2)}s`,Zl.value=String(i.time),Rl.value=i.easing||"linear",Su.checked=i.visible!==void 0?i.visible:!0,(e=at.userData)!=null&&e.isR6Rig?(wp.classList.remove("hidden"),Mu.value=i.animState||at.userData.activeAnim||"idle"):wp.classList.add("hidden")}else rh.classList.add("hidden"),Pl.disabled=!0}Zl.onchange=()=>{if(!at||xe<0)return;xt();const n=te.updateKeyframe(at,xe,{time:parseFloat(Zl.value)||0});n!==null&&(xe=n),Cn(),hn()};Rl.onchange=()=>{!at||xe<0||(xt(),te.updateKeyframe(at,xe,{easing:Rl.value}),uc(Rl.value),Cn(),hn())};Su.onchange=()=>{!at||xe<0||(xt(),te.updateKeyframe(at,xe,{visible:Su.checked}),Cn(),hn())};Mu.onchange=()=>{!at||xe<0||(xt(),te.updateKeyframe(at,xe,{animState:Mu.value}),Cn(),hn())};const dc=()=>{!at||xe<0||(xt(),te.deleteKeyframe(at,xe),xe=-1,Cn(),si(),hn())};Pl.onclick=dc;document.getElementById("kf-insp-delete").onclick=dc;document.getElementById("btn-delete-keyframe").onclick=dc;const D0=()=>{var t;if(!at)return;xt();const n=te.addKeyframe(at,mt,{easing:so.value,visible:at.visible,animState:(t=at.userData)!=null&&t.isR6Rig?at.userData.activeAnim||"idle":null});n&&(xe=n.index),Cn(),si()};document.getElementById("tl-add-key").onclick=D0;document.getElementById("btn-add-keyframe").onclick=D0;document.getElementById("btn-clear-keyframes").onclick=()=>{at&&(xt(),te.clearFor(at),xe=-1,Cn(),si())};const Jw=document.getElementById("caption-preview-box"),tb=document.getElementById("caption-preview-word");function Xs(n){const t=ni.getActiveWord(n);tb.textContent=t?t.toUpperCase():"",Jw.classList.toggle("shorts-bounded",kr),document.getElementById("caption-preview-layer").classList.toggle("shorts-active",kr)}function Pd(n){const t=_o?Math.floor(n*15)/15:n;te.evaluate(t),Oe.children.forEach(e=>{var i;(i=e.userData)!=null&&i.isR6Rig&&Wu(e,t,Ad(e))}),Lt.applyPracticalStates(t)}function hn({forceFollowShots:n=!1}={}){if(Cd.textContent=`${mt.toFixed(2)}s / ${te.duration.toFixed(2)}s`,Pd(mt),n||ge.followShots&&as&&ge.getAll().length>0){const{shot:e,prevShot:i}=ge.getShotContextAtTime(mt);e?(e.id!==Or&&(Or=e.id),ge.applyShotToCamera(e,Wt,De.target,ir,i,mt,30),no(e)):(Or=null,no(null),Be&&ha(Wt,De.target))}else Or=null,no(null),Be&&ha(Wt,De.target);Xs(mt),at&&xn.update()}Fn.addEventListener("input",()=>{mt=parseFloat(Fn.value),as&&Ae.playFrom(mt,te.duration),hn({forceFollowShots:ge.followShots&&ge.getAll().length>0})});function fc(n){as=n;const t=document.getElementById("btn-play-anim"),e=document.getElementById("tl-play");t.innerHTML=as?'<span class="icon">⏸</span><span>Pause</span>':'<span class="icon">▶</span><span>Play</span>',e.textContent=as?"⏸ Pause":"▶ Play",as?(mt>=te.duration&&(mt=0),Ae.playFrom(mt,te.duration)):Ae.stop()}function Dd(){fc(!as)}document.getElementById("btn-play-anim").onclick=Dd;document.getElementById("tl-play").onclick=Dd;document.getElementById("tl-stop").onclick=()=>{fc(!1),mt=0,Fn.value="0",hn()};const Eu=document.getElementById("tl-follow-shots-chk"),wu=document.getElementById("shots-follow-chk");function I0(n){ge.followShots=n,Eu.checked=n,wu.checked=n}Eu.onchange=()=>I0(Eu.checked);wu.onchange=()=>I0(wu.checked);function L0(n=null){const t=ge.getNextDefaultWindow(te.duration),e=n||`Shot ${ge.getAll().length+1}`;return Be?{name:e,inTime:t.inTime,outTime:t.outTime,type:"attached",attachedRef:{...Be.targetRef},attachedLabel:Be.label,localOffset:[...Be.localOffset],localLookAt:[...Be.localLookAt],fov:Wt.fov,roll:Wt.rotation.z}:{name:e,inTime:t.inTime,outTime:t.outTime,type:"free",position:Wt.position.toArray().map(i=>Number(i.toFixed(2))),target:De.target.toArray().map(i=>Number(i.toFixed(2))),fov:Wt.fov,roll:Wt.rotation.z}}document.getElementById("btn-save-shot").onclick=()=>{xt();const n=document.getElementById("shot-new-name"),t=L0(n.value.trim()||null);n.value="",ge.addShot(t),rs(),Hs(),Xn()};function rs(){const n=document.getElementById("shots-list"),t=ge.getAll();if(n.innerHTML="",t.length===0){n.innerHTML=`<div class="dock-empty">No shots saved yet. Frame an angle (or press Camera From Here on a character's Head), then click Save Current Cam as Shot.</div>`;return}t.forEach((e,i)=>{const s=document.createElement("div");s.className=`shot-row${Or===e.id?" active":""}`;const r=document.createElement("span");r.className=`shot-type-badge${e.type==="attached"?" attached":""}`,r.textContent=e.type==="attached"?`Head-Cam: ${e.attachedLabel||"Part"}`:"Free Cam",s.appendChild(r);const a=document.createElement("input");a.className="tl-text-input",a.value=e.name,a.onchange=()=>{xt(),ge.updateShot(e.id,{name:a.value.trim()||`Shot ${i+1}`}),Hs()},s.appendChild(a);const o=document.createElement("label");o.className="tl-inline-label",o.textContent="In ";const l=document.createElement("input");l.type="number",l.className="tl-num-input",l.min="0",l.step="0.1",l.value=String(e.inTime),l.onchange=()=>{xt(),ge.updateShot(e.id,{inTime:parseFloat(l.value)||0}),Hs()},o.appendChild(l),s.appendChild(o);const c=document.createElement("label");c.className="tl-inline-label",c.textContent="Out ";const h=document.createElement("input");h.type="number",h.className="tl-num-input",h.min="0.1",h.step="0.1",h.value=String(e.outTime),h.onchange=()=>{xt(),ge.updateShot(e.id,{outTime:parseFloat(h.value)||1}),Hs()},c.appendChild(h),s.appendChild(c);const u=document.createElement("label");u.className="tl-inline-label",u.title="Transition from previous shot into this shot";const f=document.createElement("select");f.className="tl-select",[{v:"cut",l:"Cut"},{v:"linear",l:"Linear"},{v:"ease-in",l:"Ease In"},{v:"ease-out",l:"Ease Out"},{v:"ease-in-out",l:"Ease In-Out"}].forEach(({v:y,l:v})=>{const P=document.createElement("option");P.value=y,P.textContent=v,(e.transition||"cut")===y&&(P.selected=!0),f.appendChild(P)});const p=document.createElement("input");p.type="number",p.className="tl-num-input",p.style.width="44px",p.min="0",p.max="300",p.step="1",p.value=String(e.transitionFrames||0),p.title="Transition duration in frames (at 30 fps)",p.disabled=(e.transition||"cut")==="cut",f.onchange=()=>{xt();const y=f.value,v=y==="cut"?0:e.transitionFrames>0?e.transitionFrames:15;ge.updateShot(e.id,{transition:y,transitionFrames:v}),p.value=String(v),p.disabled=y==="cut"},p.onchange=()=>{xt(),ge.updateShot(e.id,{transitionFrames:parseInt(p.value,10)||0})},u.appendChild(f),u.appendChild(p),s.appendChild(u);const g=document.createElement("button");g.className="tl-btn mini",g.textContent="👁 View",g.title="Jump playhead & preview this shot",g.onclick=()=>{mt=e.inTime,Fn.value=String(mt),Pd(mt),ge.applyShotToCamera(e,Wt,De.target,ir),Or=e.id,no(e),rs()},s.appendChild(g);const _=document.createElement("button");_.className="tl-btn mini",_.textContent="↻ Update",_.title="Overwrite this shot with the current camera",_.onclick=()=>{xt();const y=L0(e.name);ge.updateShot(e.id,{...y,inTime:e.inTime,outTime:e.outTime}),rs(),Hs()},s.appendChild(_);const m=document.createElement("button");m.className="tl-btn mini",m.textContent="↑",m.disabled=i===0,m.onclick=()=>{xt(),ge.moveShot(e.id,-1),rs()},s.appendChild(m);const d=document.createElement("button");d.className="tl-btn mini",d.textContent="↓",d.disabled=i===t.length-1,d.onclick=()=>{xt(),ge.moveShot(e.id,1),rs()},s.appendChild(d);const x=document.createElement("button");x.className="tl-btn mini danger",x.textContent="✕",x.onclick=()=>{xt(),ge.deleteShot(e.id),rs(),Hs(),Xn()},s.appendChild(x),n.appendChild(s)})}const U0=document.getElementById("file-import-audio"),bp=document.getElementById("audio-duck-chk"),bu=document.getElementById("audio-duck-level"),eb=document.getElementById("audio-duck-val");bp.onchange=()=>{xt(),Ae.duckingEnabled=bp.checked};bu.oninput=()=>{const n=parseFloat(bu.value);Ae.duckLevel=n,eb.textContent=`${Math.round(n*100)}%`};bu.onchange=()=>xt();U0.onchange=async n=>{var e;const t=(e=n.target.files)==null?void 0:e[0];if(n.target.value="",!!t)try{xt(),await Ae.importFile(t,E0,mt),Qr(),Xn()}catch(i){alert(`Could not import audio file: ${i.message||i}`)}};function Qr(){const n=document.getElementById("audio-tracks-container");n.innerHTML="";const t={voice:"Voice",effects:"Effects",music:"Music"};Hn.forEach(e=>{const i=document.createElement("div");i.className=`audio-track-lane track-${e}`;const s=document.createElement("div");s.className="audio-track-head";const r=document.createElement("span");r.className="audio-track-name",r.textContent=t[e],s.appendChild(r);const a=document.createElement("button");a.className="tl-btn mini",a.textContent=Ae.trackMuted[e]?"🔇":"🔊",a.title=`Mute/Unmute ${t[e]}`,a.onclick=()=>{xt(),Ae.setTrackMuted(e,!Ae.trackMuted[e]),Qr()},s.appendChild(a);const o=document.createElement("input");o.type="range",o.className="mini-range",o.min="0",o.max="1.5",o.step="0.05",o.value=String(Ae.trackVolumes[e]),o.title=`${t[e]} track volume`,o.oninput=()=>Ae.setTrackVolume(e,o.value),o.onchange=()=>xt(),s.appendChild(o);const l=document.createElement("button");l.className="tl-btn mini accent",l.textContent="+",l.title=`Import mp3/wav/ogg to ${t[e]}`,l.onclick=()=>{E0=e,U0.click()},s.appendChild(l),i.appendChild(s);const c=document.createElement("div");c.className="audio-clips-row";const h=Ae.getClipsForTrack(e);if(h.length===0){const u=document.createElement("span");u.style.color="#777",u.style.fontSize="10px",u.textContent=`No ${t[e].toLowerCase()} clips — click + to import .mp3 / .wav / .ogg`,c.appendChild(u)}else h.forEach(u=>{const f=document.createElement("div");f.className="audio-clip-card";const p=Ae.waveformPeaks.get(u.id);if(p&&p.length>0){const d=document.createElement("div");d.className="clip-waveform",p.slice(0,16).forEach(x=>{const y=document.createElement("span");y.style.height=`${Math.max(2,Math.round(x*14))}px`,d.appendChild(y)}),f.appendChild(d)}const g=document.createElement("span");g.className="clip-name",g.textContent=u.name,g.title=`${u.name} (${u.duration.toFixed(2)}s)`,f.appendChild(g);const _=(d,x,y,v)=>{const P=document.createElement("label");P.className="tl-inline-label",P.style.fontSize="9px",P.title=v,P.textContent=d;const T=document.createElement("input");return T.type="number",T.className="clip-num",T.step="0.1",T.value=String(x),T.onchange=()=>{xt(),y(parseFloat(T.value)||0),Qr()},P.appendChild(T),P};f.appendChild(_("Start ",u.startTime,d=>Ae.updateClip(u.id,{startTime:d}),"Clip start time on timeline (s)")),f.appendChild(_("Vol ",u.volume,d=>Ae.updateClip(u.id,{volume:d}),"Clip volume multiplier (0–2)")),f.appendChild(_("In ",u.trimStart,d=>Ae.updateClip(u.id,{trimStart:d}),"Trim start offset into clip (s)")),f.appendChild(_("Out ",u.trimEnd,d=>Ae.updateClip(u.id,{trimEnd:d}),"Trim end point in clip (s)"));const m=document.createElement("button");m.className="tl-btn mini danger",m.textContent="✕",m.onclick=()=>{xt(),Ae.deleteClip(u.id),Qr(),Xn()},f.appendChild(m),c.appendChild(f)});i.appendChild(c),n.appendChild(i)})}const Dl=document.getElementById("cap-word-input"),Tp=document.getElementById("cap-in-input"),Ap=document.getElementById("cap-out-input"),N0=()=>{const n=Dl.value.trim();if(!n)return;xt();const t=parseFloat(Tp.value),e=parseFloat(Ap.value),i=ni.addCaption(n,isNaN(t)?mt:t,isNaN(e)?mt+.45:e);Dl.value="",Tp.value=String(i.outTime.toFixed(2)),Ap.value=String((i.outTime+.45).toFixed(2)),Dl.focus(),$s(),Xn(),Xs(mt)};document.getElementById("btn-add-caption").onclick=N0;Dl.addEventListener("keydown",n=>{n.key==="Enter"&&N0()});function $s(){const n=document.getElementById("captions-list"),t=ni.getSorted();if(n.innerHTML="",t.length===0){n.innerHTML='<div class="dock-empty" style="grid-column:1/-1">No captions yet. Type a word, set its In and Out time, and press + Add Word.</div>';return}t.forEach(e=>{const i=document.createElement("div"),s=mt>=e.inTime&&mt<e.outTime;i.className=`cap-row${s?" active":""}`;const r=document.createElement("input");r.className="cap-word-edit",r.value=e.word,r.onchange=()=>{xt(),ni.updateCaption(e.id,{word:r.value}),Xs(mt)},i.appendChild(r);const a=document.createElement("input");a.type="number",a.className="clip-num",a.step="0.05",a.min="0",a.value=String(e.inTime),a.title="In time (s)",a.onchange=()=>{xt(),ni.updateCaption(e.id,{inTime:parseFloat(a.value)||0}),$s(),Xs(mt)},i.appendChild(a);const o=document.createElement("input");o.type="number",o.className="clip-num",o.step="0.05",o.min="0.05",o.value=String(e.outTime),o.title="Out time (s)",o.onchange=()=>{xt(),ni.updateCaption(e.id,{outTime:parseFloat(o.value)||.45}),$s(),Xs(mt)},i.appendChild(o);const l=document.createElement("button");l.className="tl-btn mini",l.textContent="→",l.title="Jump playhead to this caption",l.onclick=()=>{mt=e.inTime,Fn.value=String(mt),hn(),$s()},i.appendChild(l);const c=document.createElement("button");c.className="tl-btn mini danger",c.textContent="✕",c.onclick=()=>{xt(),ni.deleteCaption(e.id),$s(),Xn(),Xs(mt)},i.appendChild(c),n.appendChild(i)})}document.querySelectorAll(".ribbon-tab").forEach(n=>{n.onclick=()=>{document.querySelectorAll(".ribbon-tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),document.querySelectorAll(".ribbon-bar").forEach(t=>t.classList.add("hidden")),document.getElementById(`ribbon-${n.dataset.tab}`).classList.remove("hidden")}});document.querySelectorAll(".tool-btn").forEach(n=>{n.onclick=()=>Oa(n.dataset.tool)});document.getElementById("select-snap").onchange=n=>C0(n.target.value);document.getElementById("btn-add-block").onclick=()=>We(k("Block"));document.getElementById("tb-block").onclick=()=>We(k("Block"));document.getElementById("btn-add-sphere").onclick=()=>We(k("Sphere"));document.getElementById("tb-sphere").onclick=()=>We(k("Sphere"));document.getElementById("btn-add-wedge").onclick=()=>We(k("Wedge"));document.getElementById("tb-wedge").onclick=()=>We(k("Wedge"));document.getElementById("btn-add-cylinder").onclick=()=>We(k("Cylinder"));document.getElementById("tb-cylinder").onclick=()=>We(k("Cylinder"));document.getElementById("btn-add-cornerwedge").onclick=()=>We(k("CornerWedge"));document.getElementById("tb-cornerwedge").onclick=()=>We(k("CornerWedge"));document.getElementById("btn-add-noob").onclick=()=>We(Gi("Noob",[0,0,0]));document.getElementById("tb-noob").onclick=()=>We(Gi("Noob",[0,0,0]));document.getElementById("btn-add-dummy").onclick=()=>We(Gi("Dummy",[3,0,0]));document.getElementById("tb-dummy").onclick=()=>We(Gi("Dummy",[3,0,0]));document.getElementById("tb-bacon").onclick=()=>We(Gi("Bacon",[-3,0,0]));const Cp=document.getElementById("tb-default");Cp&&(Cp.onclick=()=>We(Gi("Default",[0,0,0])));document.getElementById("btn-add-bubble").onclick=()=>We(ic("Wait what?!",[0,6.2,0]));document.getElementById("tb-bubble").onclick=()=>We(ic("Subscribe!",[0,6.2,0]));const F0=()=>We(Pm());document.getElementById("btn-load-city").onclick=F0;document.getElementById("tb-city").onclick=F0;const B0=()=>{const n=qw();We(n),Wt.position.set(14,7.5,42),De.target.set(0,3.5,0),De.update()},Rp=document.getElementById("btn-load-story-street");Rp&&(Rp.onclick=B0);const Pp=document.getElementById("tb-story-street");Pp&&(Pp.onclick=B0);const ah=document.getElementById("tl-stepped-15-chk");ah&&(ah.onchange=()=>{xt(),_o=ah.checked,hn()});document.querySelectorAll("[data-preset]").forEach(n=>{n.onclick=()=>We(Di(n.dataset.preset,[0,0,-6]))});document.querySelectorAll("[data-rig-anim]").forEach(n=>{n.onclick=()=>{var t;(t=at==null?void 0:at.userData)!=null&&t.isR6Rig&&(xt(),at.userData.activeAnim=n.dataset.rigAnim,Wu(at,mt,Ad(at)),Co())}});function nb(n){const t=(Number(n)%24+24)%24,e=Math.floor(t),i=Math.round((t-e)*60)%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function sr(){const n=document.getElementById("light-hour-slider"),t=document.getElementById("light-hour-readout");if(n&&(n.value=String(Lt.hour)),t){const e=Math.round(Lt.sunElevationDeg),i=Lt.mode==="day"?"DAY":Lt.mode==="night"?"NIGHT":e<4?"DUSK/NIGHT":"AUTO",s=e<4||Lt.mode==="night"?"Lights ON":"Lights OFF";t.textContent=`${nb(Lt.hour)} · ${i} (${e}°) · ${s}`}}function qe(){const n=document.getElementById("lights-panel-body");if(!n)return;n.innerHTML="";const t=document.createElement("div");t.className="light-events-strip";const e=document.createElement("span");if(e.className="light-group-title",e.textContent=`Events (${Lt.events.length})`,t.appendChild(e),Lt.events.length===0){const i=document.createElement("span");i.className="tl-time",i.textContent='Click "ON @" or "OFF @" on a group or light to add a single switch event at playhead.',t.appendChild(i)}else Lt.events.forEach(i=>{const s=document.createElement("span");s.className="light-event-chip";const r=i.targetType==="light"?Lt.practicals.find(c=>c.id===i.targetId):null,a=i.targetType==="group"?i.targetId:(r==null?void 0:r.label)||i.targetId,o=document.createElement("button");o.type="button",o.className="tl-btn mini",o.textContent=`${i.time.toFixed(2)}s ${a}: ${i.state?"ON":"OFF"}`,o.onclick=()=>{mt=Math.min(te.duration,Math.max(0,i.time)),Fn.value=String(mt),hn()};const l=document.createElement("button");l.type="button",l.className="tl-btn mini danger",l.textContent="×",l.title="Delete light event",l.onclick=()=>{xt(),Lt.deleteEvent(i.id),Lt.applyPracticalStates(mt),qe()},s.append(o,l),t.appendChild(s)});n.appendChild(t),x0.forEach(i=>{const s=Lt.practicals.filter(u=>u.group===i),r=document.createElement("div");r.className="light-group-card";const a=document.createElement("div");a.className="light-group-head";const o=document.createElement("span");o.className="light-group-title",o.textContent=`${i} (${s.length})`,a.appendChild(o);const l=Lt.groupOverrides[i],c=(u,f,p,g)=>{const _=document.createElement("button");return _.type="button",_.className=`tl-btn mini ${p||""} ${f?"active":""}`.trim(),_.textContent=u,_.onclick=g,_},h=document.createElement("div");if(h.style.display="flex",h.style.gap="3px",h.style.flexWrap="wrap",h.append(c("ON",l===!0,"accent",()=>{xt(),Lt.setGroupOverride(i,!0),Lt.applyPracticalStates(mt),qe()}),c("OFF",l===!1,"",()=>{xt(),Lt.setGroupOverride(i,!1),Lt.applyPracticalStates(mt),qe()}),c("Auto",l===null,"",()=>{xt(),Lt.setGroupOverride(i,null),Lt.applyPracticalStates(mt),qe()}),c("ON @",!1,"",()=>{xt(),Lt.addEvent("group",i,mt,!0),Lt.applyPracticalStates(mt),qe()}),c("OFF @",!1,"",()=>{xt(),Lt.addEvent("group",i,mt,!1),Lt.applyPracticalStates(mt),qe()})),a.appendChild(h),r.appendChild(a),s.length===0){const u=document.createElement("div");u.className="tl-time",u.textContent="No fixtures in workspace.",r.appendChild(u)}else if(s.slice(0,24).forEach(u=>{const f=document.createElement("div");f.className="light-row";const p=document.createElement("span");p.className="light-row-name",p.title=u.label,p.textContent=u.label;const g=Lt.lightOverrides.get(u.id)||{on:null,intensity:1.2},_=c(g.on===!0?"ON":g.on===!1?"OFF":"Auto",g.on!==null,g.on===!0?"accent":"",()=>{xt();const y=g.on===null?!0:g.on===!0?!1:null;Lt.setLightOverride(u.id,{on:y}),Lt.applyPracticalStates(mt),qe()}),m=document.createElement("input");m.type="range",m.min="0",m.max="4",m.step="0.1",m.value=String(g.intensity),m.className="mini-range",m.style.width="56px",m.title=`Intensity: ${g.intensity.toFixed(1)}`,m.oninput=()=>{const y=parseFloat(m.value)||0;Lt.setLightOverride(u.id,{intensity:y}),Lt.applyPracticalStates(mt),m.title=`Intensity: ${y.toFixed(1)}`},m.onchange=()=>xt();const d=c("ON@",!1,"",()=>{xt(),Lt.addEvent("light",u.id,mt,!0),Lt.applyPracticalStates(mt),qe()}),x=c("OFF@",!1,"",()=>{xt(),Lt.addEvent("light",u.id,mt,!1),Lt.applyPracticalStates(mt),qe()});f.append(p,_,m,d,x),r.appendChild(f)}),s.length>24){const u=document.createElement("div");u.className="tl-time",u.textContent=`+${s.length-24} more fixtures (controlled via group switch)`,r.appendChild(u)}n.appendChild(r)})}const k0=()=>{xt(),Js="day",Lt.applyDay(),Lt.applyPracticalStates(mt),sr(),qe()},O0=()=>{xt(),Js="night",Lt.applyNight(),Lt.applyPracticalStates(mt),sr(),qe()};var Ip;(Ip=document.getElementById("btn-preset-day"))==null||Ip.addEventListener("click",k0);var Lp;(Lp=document.getElementById("dock-btn-day"))==null||Lp.addEventListener("click",k0);var Up;(Up=document.getElementById("btn-preset-night"))==null||Up.addEventListener("click",O0);var Np;(Np=document.getElementById("dock-btn-night"))==null||Np.addEventListener("click",O0);const cl=document.getElementById("light-hour-slider");cl&&(cl.oninput=()=>{Js="auto",Lt.applyHour(parseFloat(cl.value)),Lt.applyPracticalStates(mt),sr()},cl.onchange=()=>{xt(),qe()});var Fp;(Fp=document.getElementById("btn-rescan-lights"))==null||Fp.addEventListener("click",()=>{Lt.scanPracticals(),Lt.applyPracticalStates(mt),qe(),Xn()});const ib={sunset:{hor:"#e08952",top:"#4a5588",hemi:"#fed7aa",sun:"#fb923c",intensity:1.5,fog:.011,exp:1.05},neon:{hor:"#16092a",top:"#070210",hemi:"#4c1d95",sun:"#c084fc",intensity:.85,fog:.014,exp:1.25}};function z0(n){var e;if(n==="day"){Js="day",Lt.applyDay(),sr(),qe();return}if(n==="night"){Js="night",Lt.applyNight(),sr(),qe();return}const t=ib[n];t&&(Js=n,(e=zs==null?void 0:zs.material)!=null&&e.uniforms&&(zs.material.uniforms.uHorizon.value.set(t.hor),zs.material.uniforms.uTop.value.set(t.top)),En.background=new pt(t.hor),En.fog=new yo(new pt(t.hor).getHex(),t.fog),Md.color.set(t.hemi),gn.color.set(t.sun),gn.intensity=t.intensity,Bn.toneMappingExposure=t.exp)}document.querySelectorAll("[data-sky]").forEach(n=>{n.onclick=()=>{xt(),z0(n.dataset.sky)}});function sb(){if(at){const n=new ar().setFromObject(at),t=new R;return n.getCenter(t),t}return new R(0,3,2)}function Id(n){b0();const t=sb(),e={hero:{offset:[12,8,16],fov:60,roll:0},closeup:{offset:[0,1.4,5.5],fov:45,roll:0},low:{offset:[4,-1.2,8],fov:70,roll:0},ots:{offset:[3.2,2.2,-5.5],fov:55,roll:0},side:{offset:[14,1.5,0],fov:55,roll:0},top:{offset:[0,26,.05],fov:60,roll:0},citywide:{offset:[38,28,48],fov:65,roll:0},dutch:{offset:[7,2.5,9],fov:75,roll:.22}},i=e[n]||e.hero,s=n==="citywide"?new R(0,4,0):t.clone(),r=s.clone().add(new R(...i.offset));r.y<.8&&(r.y=.8),yn={startPos:Wt.position.clone(),endPos:r,startTarget:De.target.clone(),endTarget:s,startFov:Wt.fov,endFov:i.fov,startRoll:Wt.rotation.z,endRoll:i.roll,progress:0},document.querySelectorAll(".cam-pill[data-cam]").forEach(l=>{l.classList.toggle("active",l.dataset.cam===n)});const a=document.getElementById("cam-fov-slider"),o=document.getElementById("cam-fov-val");a&&o&&(a.value=String(i.fov),o.textContent=`${i.fov}°`)}document.querySelectorAll("[data-cam]").forEach(n=>{n.onclick=()=>Id(n.dataset.cam)});document.getElementById("cam-fov-slider").oninput=n=>{const t=Number(n.target.value);Wt.fov=t,Wt.updateProjectionMatrix(),document.getElementById("cam-fov-val").textContent=`${t}°`};document.getElementById("btn-toggle-grid").onclick=()=>{ms.visible=!ms.visible};document.getElementById("btn-cam-from-here").onclick=w0;document.getElementById("btn-quick-cam-from-here").onclick=w0;document.getElementById("btn-reset-cam").onclick=()=>Id("hero");document.getElementById("btn-duplicate").onclick=R0;document.getElementById("btn-delete").onclick=()=>Td(at);document.getElementById("btn-shorts-mode").onclick=n=>{kr=!kr,n.currentTarget.classList.toggle("active",kr),document.getElementById("shorts-overlay").classList.toggle("hidden",!kr),Xs(mt)};const Aa=document.getElementById("btn-record-video"),Ca=document.getElementById("hud-rec");Aa.onclick=async()=>{var n;if(Qs.isRecording)Qs.stop();else{fc(!1);const t=te.duration,e=ge.getAll().length>0,i=xn.visible,s=cn.getHelper().visible,r=document.getElementById("caption-preview-layer").style.display,a=Math.max(1,Math.round(t*30));Aa.classList.add("recording"),Aa.textContent="⏹ Cancel Export",Ca.classList.remove("hidden"),Ca.textContent="● Preparing audio...",Ws.textContent=`Rendering 0/${a}f @ 30fps`;const o=((n=document.getElementById("rec-include-audio-chk"))==null?void 0:n.checked)!==!1;let l=null;if(o)try{l=await Ae.renderOffline(t,48e3)}catch(c){console.warn("Offline audio render skipped:",c)}else Ca.textContent="● Preparing silent H.264 MP4...";mt=0,Fn.value="0",await Qs.start({duration:t,audioBuffer:l,cameraSource:Wt,beforeRender:()=>{xn.visible=!1,cn.getHelper().visible=!1,document.getElementById("caption-preview-layer").style.display="none"},afterRender:()=>{xn.visible=i&&!!at,cn.getHelper().visible=s,document.getElementById("caption-preview-layer").style.display=r,pc(),Aa.classList.remove("recording"),Aa.textContent="⏺ Record Video",Ca.classList.add("hidden")},prepareFrame:(c,h)=>{if(mt=c,Fn.value=String(c),Cd.textContent=`${c.toFixed(2)}s / ${t.toFixed(2)}s`,Pd(c),e){const{shot:u,prevShot:f}=ge.getShotContextAtTime(c);u?(ge.applyShotToCamera(u,h,null,ir,f,c,30),h.aspect=1080/1920,h.updateProjectionMatrix(),no(u)):Be?ha(h,null):(h.position.copy(Wt.position),h.quaternion.copy(Wt.quaternion),h.fov=Wt.fov,h.aspect=1080/1920,h.updateProjectionMatrix())}else Be?ha(h,null):(h.position.copy(Wt.position),h.quaternion.copy(Wt.quaternion),h.fov=Wt.fov,h.aspect=1080/1920,h.updateProjectionMatrix());return{captionWord:ni.getActiveWord(c)}},onTick:(c,h,u,f)=>{const p=Math.round(u/f*100);Ca.textContent=`● RENDER 1080×1920 · ${u}/${f}f (${p}%)`,Ws.textContent=`Exporting ${c.toFixed(1)}s / ${h.toFixed(1)}s · 30fps`},onStop:({ext:c,sizeBytes:h,frameCount:u,fps:f,measuredMbps:p})=>{const g=(h/1048576).toFixed(2),_=p.toFixed(2);vp=`Saved .${c} · ${g} MB · ${_} Mbps · ${u}f @ ${f}fps`,Ws.textContent=vp,Ws.title=`Measured output: ${g} MB, ${u} frames, ${(u/f).toFixed(2)}s, ${_} Mbps`}})}};document.getElementById("btn-export-json").onclick=async()=>{const n=_s(!0),t=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),e=URL.createObjectURL(t),i=document.createElement("a");i.href=e,i.download="roblox-place.json",i.click(),setTimeout(()=>URL.revokeObjectURL(e),3e3),wd(),await Sd()};document.getElementById("btn-import-json").onclick=()=>document.getElementById("file-import-json").click();document.getElementById("file-import-json").onchange=async n=>{var e;const t=(e=n.target.files)==null?void 0:e[0];if(n.target.value="",!!t)try{const i=JSON.parse(await t.text());xt(),await hc(i,{decodeAudio:!0}),wd(),await Sd()}catch(i){alert(`Failed to load place file: ${i.message||i}`)}};setInterval(()=>{To&&!Qs.isRecording&&y0(_s(!0))},3e4);window.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&To&&!Qs.isRecording&&y0(_s(!0))});(function(){const t=Lw();if(!t||!t.savedAt)return;const e=document.getElementById("autosave-banner"),i=document.getElementById("autosave-banner-text"),s=document.getElementById("btn-autosave-restore"),r=document.getElementById("btn-autosave-dismiss");if(!e||!i||!s||!r)return;const a=new Date(t.savedAt).toLocaleString();i.textContent=`Recovered unsaved autosave from ${a}.`,e.classList.remove("hidden"),s.onclick=async()=>{const o=await Uw();o&&o.snapshot&&(await hc(o.snapshot,{decodeAudio:!0}),Ed()),e.classList.add("hidden")},r.onclick=async()=>{await Sd(),e.classList.add("hidden")}})();window.addEventListener("keydown",n=>{const t=n.target.tagName,e=n.key.toLowerCase(),i=(n.ctrlKey||n.metaKey)&&(e==="z"||e==="y");if(!(t==="INPUT"&&!(i&&n.target.type==="checkbox")||t==="SELECT"||t==="TEXTAREA"))if((n.ctrlKey||n.metaKey)&&e==="z"&&!n.shiftKey)n.preventDefault(),T0();else if((n.ctrlKey||n.metaKey)&&(e==="y"||e==="z"&&n.shiftKey))n.preventDefault(),A0();else if((n.ctrlKey||n.metaKey)&&e==="d")n.preventDefault(),R0();else if(e==="q")Oa("select");else if(e==="w")Oa("move");else if(e==="e")Oa("rotate");else if(e==="r")Oa("scale");else if(e==="delete"||e==="backspace")xe>=0&&(n.shiftKey||bo==="timeline")?dc():Td(at);else if(e===" ")n.preventDefault(),Dd();else{const s={1:"hero",2:"closeup",3:"low",4:"ots",5:"side",6:"top",7:"citywide",8:"dutch"};s[e]&&Id(s[e])}});function rb(){const n=Pm(),t=Gi("Noob",[-2.5,1.2,12]);t.userData.activeAnim="wave";const e=Gi("Bacon",[2.5,1.2,12]);e.userData.activeAnim="dance";const i=ic("WAIT FOR THE END! 😱",[-2.5,7.5,12]);[n,t,e,i].forEach(s=>{Ks(s),Oe.add(s)}),Wt.position.set(16,13,28),De.target.set(0,3,2),Rd(),Lt.scanPracticals(),Lt.applyDay(),sr(),si(),rs(),qe(),Qr(),$s(),Xn(),Wi(e),Ao(),wd()}rb();function pc(){if(Qs.isRecording)return;const n=gu.clientWidth,t=gu.clientHeight;n>0&&t>0&&(Wt.aspect=n/t,Wt.updateProjectionMatrix(),Bn.setSize(n,t,!1))}window.addEventListener("resize",pc);new ResizeObserver(pc).observe(gu);pc();let Dp=performance.now();function H0(n){requestAnimationFrame(H0);const t=Math.min(.05,(n-Dp)/1e3);if(Dp=n,!Qs.isRecording){if(as?(mt+=t,mt>te.duration&&(document.getElementById("tl-loop-chk").checked?(mt=0,Ae.playFrom(0,te.duration)):(mt=te.duration,fc(!1))),Fn.value=String(mt),hn()):(Be&&ha(Wt,De.target),at&&xn.update()),yn){yn.progress=Math.min(1,yn.progress+t*3.5);const e=yn.progress,i=e*e*(3-2*e);Wt.position.lerpVectors(yn.startPos,yn.endPos,i),De.target.lerpVectors(yn.startTarget,yn.endTarget,i),Wt.fov=ei.lerp(yn.startFov,yn.endFov,i),Wt.updateProjectionMatrix(),De.update(),yn.endRoll!==0&&Wt.rotateZ(yn.endRoll*i),e>=1&&(yn=null)}else Be||De.update();Bn.render(En,Wt)}}requestAnimationFrame(H0);
