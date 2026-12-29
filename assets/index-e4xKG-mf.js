(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uu="170",Ki={ROTATE:0,DOLLY:1,PAN:2},Mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},h0=0,Sd=1,u0=2,sp=1,rp=2,xi=3,ns=0,vn=1,ai=2,Qi=0,Ir=1,Md=2,Ed=3,bd=4,d0=5,As=100,f0=101,p0=102,m0=103,g0=104,_0=200,v0=201,x0=202,y0=203,qc=204,Yc=205,S0=206,M0=207,E0=208,b0=209,w0=210,T0=211,A0=212,C0=213,R0=214,$c=0,jc=1,Zc=2,Wr=3,Kc=4,Qc=5,Jc=6,eh=7,ap=0,P0=1,D0=2,Ji=0,I0=1,L0=2,U0=3,N0=4,F0=5,O0=6,B0=7,op=300,Xr=301,qr=302,th=303,nh=304,Ol=306,$a=1e3,Us=1001,ih=1002,$n=1003,k0=1004,go=1005,oi=1006,sc=1007,Ns=1008,Di=1009,lp=1010,cp=1011,ja=1012,du=1013,Xs=1014,wi=1015,so=1016,fu=1017,pu=1018,Yr=1020,hp=35902,up=1021,dp=1022,qn=1023,fp=1024,pp=1025,Lr=1026,$r=1027,mp=1028,mu=1029,gp=1030,gu=1031,_u=1033,jo=33776,Zo=33777,Ko=33778,Qo=33779,sh=35840,rh=35841,ah=35842,oh=35843,lh=36196,ch=37492,hh=37496,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,_h=37814,vh=37815,xh=37816,yh=37817,Sh=37818,Mh=37819,Eh=37820,bh=37821,Jo=36492,wh=36494,Th=36495,_p=36283,Ah=36284,Ch=36285,Rh=36286,z0=3200,H0=3201,vp=0,V0=1,Yi="",qt="srgb",na="srgb-linear",Bl="linear",xt="srgb",tr=7680,wd=519,G0=512,W0=513,X0=514,xp=515,q0=516,Y0=517,$0=518,j0=519,Ph=35044,Td="300 es",Ti=2e3,_l=2001;class Zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ad=1234567;const Ra=Math.PI/180,Za=180/Math.PI;function Ai(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function vu(n,e){return(n%e+e)%e}function Z0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function K0(n,e,t){return n!==e?(t-n)/(e-n):0}function Pa(n,e,t){return(1-t)*n+t*e}function Q0(n,e,t,i){return Pa(n,e,1-Math.exp(-t*i))}function J0(n,e=1){return e-Math.abs(vu(n,e*2)-e)}function eg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ng(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ig(n,e){return n+Math.random()*(e-n)}function sg(n){return n*(.5-Math.random())}function rg(n){n!==void 0&&(Ad=n);let e=Ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ag(n){return n*Ra}function og(n){return n*Za}function lg(n){return(n&n-1)===0&&n!==0}function cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ug(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const qs={DEG2RAD:Ra,RAD2DEG:Za,generateUUID:Ai,clamp:en,euclideanModulo:vu,mapLinear:Z0,inverseLerp:K0,lerp:Pa,damp:Q0,pingpong:J0,smoothstep:eg,smootherstep:tg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:ag,radToDeg:og,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:hg,setQuaternionFromProperEuler:ug,normalize:_t,denormalize:Wn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,i,s,r,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],m=i[5],g=i[8],_=s[0],p=s[3],u=s[6],y=s[1],x=s[4],v=s[7],I=s[2],A=s[5],C=s[8];return r[0]=a*_+o*y+l*I,r[3]=a*p+o*x+l*A,r[6]=a*u+o*v+l*C,r[1]=c*_+h*y+f*I,r[4]=c*p+h*x+f*A,r[7]=c*u+h*v+f*C,r[2]=d*_+m*y+g*I,r[5]=d*p+m*x+g*A,r[8]=d*u+m*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=t*f+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rc=new $e;function yp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dg(){const n=vl("canvas");return n.style.display="block",n}const Cd={};function va(n){n in Cd||(Cd[n]=!0,console.warn(n))}function fg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function pg(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mg(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lt={enabled:!0,workingColorSpace:na,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===xt&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(n.r=Ur(n.r),n.g=Ur(n.g),n.b=Ur(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?Bl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Rd=[.64,.33,.3,.6,.15,.06],Pd=[.2126,.7152,.0722],Dd=[.3127,.329],Id=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[na]:{primaries:Rd,whitePoint:Dd,transfer:Bl,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:Pd,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:Rd,whitePoint:Dd,transfer:xt,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:Pd,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}});let nr;class gg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=vl("canvas")),nr.width=e.width,nr.height=e.height;const i=nr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _g=0;class Sp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vg=0;class fn extends Zs{constructor(e=fn.DEFAULT_IMAGE,t=fn.DEFAULT_MAPPING,i=Us,s=Us,r=oi,a=Ns,o=qn,l=Di,c=fn.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ai(),this.name="",this.source=new Sp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==op)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $a:e.x=e.x-Math.floor(e.x);break;case Us:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $a:e.y=e.y-Math.floor(e.y);break;case Us:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=op;fn.DEFAULT_ANISOTROPY=1;class Bt{constructor(e=0,t=0,i=0,s=1){Bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(m+1)/2,I=(u+1)/2,A=(h+d)/4,C=(f+_)/4,P=(g+p)/4;return x>v&&x>I?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=C/i):v>I?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=P/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=C/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xg extends Zs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Sp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ys extends xg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Mp extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yg extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yt{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3];const d=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||l!==d||c!==m||h!==g){let p=1-o;const u=l*d+c*m+h*g+f*_,y=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const I=Math.sqrt(x),A=Math.atan2(I,u*y);p=Math.sin(p*A)/I,o=Math.sin(o*A)/I}const v=o*y;if(l=l*p+d*v,c=c*p+m*v,h=h*p+g*v,f=f*p+_*v,p===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*m-c*d,e[t+1]=l*g+h*d+c*f-o*m,e[t+2]=c*g+h*m+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"YXZ":this._x=d*h*f+c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"ZXY":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f-d*m*g;break;case"ZYX":this._x=d*h*f-c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f+d*m*g;break;case"YZX":this._x=d*h*f+c*m*g,this._y=c*m*f+d*h*g,this._z=c*h*g-d*m*f,this._w=c*h*f-d*m*g;break;case"XZY":this._x=d*h*f-c*m*g,this._y=c*m*f-d*h*g,this._z=c*h*g+d*m*f,this._w=c*h*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>f){const m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,i=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oc.copy(this).projectOnVector(e),this.sub(oc)}reflect(e){return this.sub(oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oc=new R,Ud=new Yt;class Ks{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),vo.subVectors(this.max,oa),ir.subVectors(e.a,oa),sr.subVectors(e.b,oa),rr.subVectors(e.c,oa),Fi.subVectors(sr,ir),Oi.subVectors(rr,sr),us.subVectors(ir,rr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-us.z,us.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,us.z,0,-us.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-us.y,us.x,0];return!lc(t,ir,sr,rr,vo)||(t=[1,0,0,0,1,0,0,0,1],!lc(t,ir,sr,rr,vo))?!1:(xo.crossVectors(Fi,Oi),t=[xo.x,xo.y,xo.z],lc(t,ir,sr,rr,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fi=[new R,new R,new R,new R,new R,new R,new R,new R],kn=new R,_o=new Ks,ir=new R,sr=new R,rr=new R,Fi=new R,Oi=new R,us=new R,oa=new R,vo=new R,xo=new R,ds=new R;function lc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ds.fromArray(n,r);const o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Sg=new Ks,la=new R,cc=new R;class kl{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);const t=la.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(cc)),this.expandByPoint(la.copy(e.center).sub(cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new R,hc=new R,yo=new R,Bi=new R,uc=new R,So=new R,dc=new R;class zl{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){hc.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),Bi.copy(this.origin).sub(hc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(yo),o=Bi.dot(this.direction),l=-Bi.dot(yo),c=Bi.lengthSq(),h=Math.abs(1-a*a);let f,d,m,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){const _=1/h;f*=_,d*=_,m=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(hc).addScaledVector(yo,d),m}intersectSphere(e,t){pi.subVectors(e.center,this.origin);const i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,i,s,r){uc.subVectors(t,e),So.subVectors(i,e),dc.crossVectors(uc,So);let a=this.direction.dot(dc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bi.subVectors(this.origin,e);const l=o*this.direction.dot(So.crossVectors(Bi,So));if(l<0)return null;const c=o*this.direction.dot(uc.cross(Bi));if(c<0||l+c>a)return null;const h=-o*Bi.dot(dc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,i,s,r,a,o,l,c,h,f,d,m,g,_,p){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,d,m,g,_,p)}set(e,t,i,s,r,a,o,l,c,h,f,d,m,g,_,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*h,m=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,m=l*f,g=c*h,_=c*f;t[0]=d+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,m=l*f,g=c*h,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,m=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*f,t[8]=g*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=a*h,t[9]=m*f-g,t[2]=g*f-m,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,Eg)}lookAt(e,t,i){const s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ki.crossVectors(i,Sn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ki.crossVectors(i,Sn)),ki.normalize(),Mo.crossVectors(Sn,ki),s[0]=ki.x,s[4]=Mo.x,s[8]=Sn.x,s[1]=ki.y,s[5]=Mo.y,s[9]=Sn.y,s[2]=ki.z,s[6]=Mo.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],u=i[14],y=i[3],x=i[7],v=i[11],I=i[15],A=s[0],C=s[4],P=s[8],b=s[12],M=s[1],D=s[5],z=s[9],B=s[13],X=s[2],Y=s[6],q=s[10],Z=s[14],G=s[3],te=s[7],fe=s[11],Ee=s[15];return r[0]=a*A+o*M+l*X+c*G,r[4]=a*C+o*D+l*Y+c*te,r[8]=a*P+o*z+l*q+c*fe,r[12]=a*b+o*B+l*Z+c*Ee,r[1]=h*A+f*M+d*X+m*G,r[5]=h*C+f*D+d*Y+m*te,r[9]=h*P+f*z+d*q+m*fe,r[13]=h*b+f*B+d*Z+m*Ee,r[2]=g*A+_*M+p*X+u*G,r[6]=g*C+_*D+p*Y+u*te,r[10]=g*P+_*z+p*q+u*fe,r[14]=g*b+_*B+p*Z+u*Ee,r[3]=y*A+x*M+v*X+I*G,r[7]=y*C+x*D+v*Y+I*te,r[11]=y*P+x*z+v*q+I*fe,r[15]=y*b+x*B+v*Z+I*Ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+r*l*f-s*c*f-r*o*d+i*c*d+s*o*m-i*l*m)+_*(+t*l*m-t*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+t*c*f-t*o*m-r*a*f+i*a*m+r*o*h-i*c*h)+u*(-s*o*h-t*l*f+t*o*d+s*a*f-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],y=f*p*c-_*d*c+_*l*m-o*p*m-f*l*u+o*d*u,x=g*d*c-h*p*c-g*l*m+a*p*m+h*l*u-a*d*u,v=h*_*c-g*f*c+g*o*m-a*_*m-h*o*u+a*f*u,I=g*f*l-h*_*l-g*o*d+a*_*d+h*o*p-a*f*p,A=t*y+i*x+s*v+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=y*C,e[1]=(_*d*r-f*p*r-_*s*m+i*p*m+f*s*u-i*d*u)*C,e[2]=(o*p*r-_*l*r+_*s*c-i*p*c-o*s*u+i*l*u)*C,e[3]=(f*l*r-o*d*r-f*s*c+i*d*c+o*s*m-i*l*m)*C,e[4]=x*C,e[5]=(h*p*r-g*d*r+g*s*m-t*p*m-h*s*u+t*d*u)*C,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*u-t*l*u)*C,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*m+t*l*m)*C,e[8]=v*C,e[9]=(g*f*r-h*_*r-g*i*m+t*_*m+h*i*u-t*f*u)*C,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*u+t*o*u)*C,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*m-t*o*m)*C,e[12]=I*C,e[13]=(h*_*s-g*f*s+g*i*d-t*_*d-h*i*p+t*f*p)*C,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*p-t*o*p)*C,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*d+t*o*d)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,m=r*h,g=r*f,_=a*h,p=a*f,u=o*f,y=l*c,x=l*h,v=l*f,I=i.x,A=i.y,C=i.z;return s[0]=(1-(_+u))*I,s[1]=(m+v)*I,s[2]=(g-x)*I,s[3]=0,s[4]=(m-v)*A,s[5]=(1-(d+u))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(g+x)*C,s[9]=(p-y)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ar.set(s[0],s[1],s[2]).length();const a=ar.set(s[4],s[5],s[6]).length(),o=ar.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);const c=1/r,h=1/a,f=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,t.setFromRotationMatrix(zn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ti){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let m,g;if(o===Ti)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_l)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ti){const l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),d=(t+e)*c,m=(i+s)*h;let g,_;if(o===Ti)g=(a+r)*f,_=-2*f;else if(o===_l)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ar=new R,zn=new bt,Mg=new R(0,0,0),Eg=new R(1,1,1),ki=new R,Mo=new R,Sn=new R,Nd=new bt,Fd=new Yt;class Zn{constructor(e=0,t=0,i=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class xu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bg=0;const Od=new R,or=new Yt,mi=new bt,Eo=new R,ca=new R,wg=new R,Tg=new Yt,Bd=new R(1,0,0),kd=new R(0,1,0),zd=new R(0,0,1),Hd={type:"added"},Ag={type:"removed"},lr={type:"childadded",child:null},fc={type:"childremoved",child:null};class Ft extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new R,t=new Zn,i=new Yt,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new $e}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(kd,e)}rotateZ(e){return this.rotateOnAxis(zd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(kd,e)}translateZ(e){return this.translateOnAxis(zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(ca,Eo,this.up):mi.lookAt(Eo,ca,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(mi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hd),lr.child=e,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hd),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ft.DEFAULT_UP=new R(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new R,gi=new R,pc=new R,_i=new R,cr=new R,hr=new R,Vd=new R,mc=new R,gc=new R,_c=new R,vc=new Bt,xc=new Bt,yc=new Bt;class Un{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),gi.subVectors(i,t),pc.subVectors(e,t);const a=Hn.dot(Hn),o=Hn.dot(gi),l=Hn.dot(pc),c=gi.dot(gi),h=gi.dot(pc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return vc.setScalar(0),xc.setScalar(0),yc.setScalar(0),vc.fromBufferAttribute(e,t),xc.fromBufferAttribute(e,i),yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vc,r.x),a.addScaledVector(xc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),gi.subVectors(e,t),Hn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Hn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;cr.subVectors(s,i),hr.subVectors(r,i),mc.subVectors(e,i);const l=cr.dot(mc),c=hr.dot(mc);if(l<=0&&c<=0)return t.copy(i);gc.subVectors(e,s);const h=cr.dot(gc),f=hr.dot(gc);if(h>=0&&f<=h)return t.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(cr,a);_c.subVectors(e,r);const m=cr.dot(_c),g=hr.dot(_c);if(g>=0&&m<=g)return t.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(hr,o);const p=h*g-m*f;if(p<=0&&f-h>=0&&m-g>=0)return Vd.subVectors(r,s),o=(f-h)/(f-h+(m-g)),t.copy(s).addScaledVector(Vd,o);const u=1/(p+_+d);return a=_*u,o=d*u,t.copy(i).addScaledVector(cr,a).addScaledVector(hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function Sc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=vu(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sc(a,r,e+1/3),this.g=Sc(a,r,e),this.b=Sc(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const i=Ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return lt.fromWorkingColorSpace(ln.copy(this),e),Math.round(en(ln.r*255,0,255))*65536+Math.round(en(ln.g*255,0,255))*256+Math.round(en(ln.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(ln.copy(this),t);const i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=qt){lt.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,s=ln.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(bo);const i=Pa(zi.h,bo.h,t),s=Pa(zi.s,bo.s,t),r=Pa(zi.l,bo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new ze;ze.NAMES=Ep;let Cg=0;class Qs extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ai(),this.name="",this.blending=Ir,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==Yc&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ia extends Qs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=ap,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new R,wo=new ge;class pn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ph,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ph&&(e.usage=this.usage),e}}class bp extends pn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wp extends pn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends pn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Rg=0;const Dn=new bt,Mc=new Ft,ur=new R,Mn=new Ks,ha=new Ks,Kt=new R;class Vt extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yp(e)?wp:bp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Mn.min,ha.min),Mn.expandByPoint(Kt),Kt.addVectors(Mn.max,ha.max),Mn.expandByPoint(Kt)):(Mn.expandByPoint(ha.min),Mn.expandByPoint(ha.max))}Mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(ur.fromBufferAttribute(e,c),Kt.add(ur)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new R,l[P]=new R;const c=new R,h=new R,f=new R,d=new ge,m=new ge,g=new ge,_=new R,p=new R;function u(P,b,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),f.sub(c),m.sub(d),g.sub(d);const D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(D),o[P].add(_),o[b].add(_),o[M].add(_),l[P].add(p),l[b].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,b=y.length;P<b;++P){const M=y[P],D=M.start,z=M.count;for(let B=D,X=D+z;B<X;B+=3)u(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const x=new R,v=new R,I=new R,A=new R;function C(P){I.fromBufferAttribute(s,P),A.copy(I);const b=o[P];x.copy(b),x.sub(I.multiplyScalar(I.dot(b))).normalize(),v.crossVectors(A,b);const D=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,b=y.length;P<b;++P){const M=y[P],D=M.start,z=M.count;for(let B=D,X=D+z;B<X;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,f=new R;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let u=0;u<h;u++)d[g++]=c[m++]}return new pn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gd=new bt,fs=new zl,To=new kl,Wd=new R,Ao=new R,Co=new R,Ro=new R,Ec=new R,Po=new R,Xd=new R,Do=new R;class ee extends Ft{constructor(e=new Vt,t=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Ec.fromBufferAttribute(f,e),a?Po.addScaledVector(Ec,h):Po.addScaledVector(Ec.sub(t),h))}t.add(Po)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(To.containsPoint(fs.origin)===!1&&(fs.intersectSphere(To,Wd)===null||fs.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Gd.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Gd),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],u=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,I=x;v<I;v+=3){const A=o.getX(v),C=o.getX(v+1),P=o.getX(v+2);s=Io(this,u,e,i,c,h,f,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const y=o.getX(p),x=o.getX(p+1),v=o.getX(p+2);s=Io(this,a,e,i,c,h,f,y,x,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],u=a[p.materialIndex],y=Math.max(p.start,m.start),x=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,I=x;v<I;v+=3){const A=v,C=v+1,P=v+2;s=Io(this,u,e,i,c,h,f,A,C,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const y=p,x=p+1,v=p+2;s=Io(this,a,e,i,c,h,f,y,x,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Pg(n,e,t,i,s,r,a,o){let l;if(e.side===vn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ns,o),l===null)return null;Do.copy(o),Do.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:n}}function Io(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ao),n.getVertexPosition(l,Co),n.getVertexPosition(c,Ro);const h=Pg(n,e,t,i,Ao,Co,Ro,Xd);if(h){const f=new R;Un.getBarycoord(Xd,Ao,Co,Ro,f),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,f,new ge)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,f,new ge)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,f,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};Un.getNormal(Ao,Co,Ro,d.normal),h.face=d,h.barycoord=f}return h}class ot extends Vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(f,2));function g(_,p,u,y,x,v,I,A,C,P,b){const M=v/C,D=I/P,z=v/2,B=I/2,X=A/2,Y=C+1,q=P+1;let Z=0,G=0;const te=new R;for(let fe=0;fe<q;fe++){const Ee=fe*D-B;for(let We=0;We<Y;We++){const mt=We*M-z;te[_]=mt*y,te[p]=Ee*x,te[u]=X,c.push(te.x,te.y,te.z),te[_]=0,te[p]=0,te[u]=A>0?1:-1,h.push(te.x,te.y,te.z),f.push(We/C),f.push(1-fe/P),Z+=1}}for(let fe=0;fe<P;fe++)for(let Ee=0;Ee<C;Ee++){const We=d+Ee+Y*fe,mt=d+Ee+Y*(fe+1),$=d+(Ee+1)+Y*(fe+1),se=d+(Ee+1)+Y*fe;l.push(We,mt,se),l.push(mt,$,se),G+=6}o.addGroup(m,G,b),m+=G,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function jr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function un(n){const e={};for(let t=0;t<n.length;t++){const i=jr(n[t]);for(const s in i)e[s]=i[s]}return e}function Dg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Ig={clone:jr,merge:un};var Lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends Qs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=jr(e.uniforms),this.uniformsGroups=Dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ap extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new R,qd=new ge,Yd=new ge;class bn extends Ap{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Yd),t.subVectors(Yd,qd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const dr=-90,fr=1;class Ng extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(dr,fr,e,t);s.layers=this.layers,this.add(s);const r=new bn(dr,fr,e,t);r.layers=this.layers,this.add(r);const a=new bn(dr,fr,e,t);a.layers=this.layers,this.add(a);const o=new bn(dr,fr,e,t);o.layers=this.layers,this.add(o);const l=new bn(dr,fr,e,t);l.layers=this.layers,this.add(l);const c=new bn(dr,fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_l)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Cp extends fn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Xr,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fg extends Ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Cp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:oi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Qi});r.uniforms.tEquirect.value=t;const a=new ee(s,r),o=t.minFilter;return t.minFilter===Ns&&(t.minFilter=oi),new Ng(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const bc=new R,Og=new R,Bg=new $e;class qi{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=bc.subVectors(i,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(bc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bg.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new kl,Lo=new R;class yu{constructor(e=new qi,t=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],d=s[7],m=s[8],g=s[9],_=s[10],p=s[11],u=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,p-m,v-u).normalize(),i[1].setComponents(l+r,d+c,p+m,v+u).normalize(),i[2].setComponents(l+a,d+h,p+g,v+y).normalize(),i[3].setComponents(l-a,d-h,p-g,v-y).normalize(),i[4].setComponents(l-o,d-f,p-_,v-x).normalize(),t===Ti)i[5].setComponents(l+o,d+f,p+_,v+x).normalize();else if(t===_l)i[5].setComponents(o,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Lo.x=s.normal.x>0?e.max.x:e.min.x,Lo.y=s.normal.y>0?e.max.y:e.min.y,Lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Rp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function kg(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ii extends Vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,m=[],g=[],_=[],p=[];for(let u=0;u<h;u++){const y=u*d-a;for(let x=0;x<c;x++){const v=x*f-r;g.push(v,-y,0),_.push(0,0,1),p.push(x/o),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){const x=y+c*u,v=y+c*(u+1),I=y+1+c*(u+1),A=y+1+c*u;m.push(x,v,A),m.push(v,I,A)}this.setIndex(m),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}var zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hg=`#ifdef USE_ALPHAHASH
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
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qg=`#ifdef USE_AOMAP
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
#endif`,Yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$g=`#ifdef USE_BATCHING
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
#endif`,jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c_=`#define PI 3.141592653589793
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
} // validated`,h_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u_=`vec3 transformedNormal = objectNormal;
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
#endif`,d_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A_=`#ifdef USE_GRADIENTMAP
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
}`,C_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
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
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O_=`PhysicalMaterial material;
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
#endif`,B_=`struct PhysicalMaterial {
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
}`,k_=`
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,Z_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tv=`#ifdef USE_MORPHTARGETS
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
#endif`,nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,cv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bv=`float getShadowMask() {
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
}`,wv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Rv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lv=`#ifdef USE_TRANSMISSION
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
#endif`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xv=`#include <common>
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
}`,qv=`#if DEPTH_PACKING == 3200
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
}`,Yv=`#define DISTANCE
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
}`,$v=`#define DISTANCE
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
}`,jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`uniform float scale;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,Jv=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,sx=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,dx=`#define TOON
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
}`,fx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,_x=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:zg,alphahash_pars_fragment:Hg,alphamap_fragment:Vg,alphamap_pars_fragment:Gg,alphatest_fragment:Wg,alphatest_pars_fragment:Xg,aomap_fragment:qg,aomap_pars_fragment:Yg,batching_pars_vertex:$g,batching_vertex:jg,begin_vertex:Zg,beginnormal_vertex:Kg,bsdfs:Qg,iridescence_fragment:Jg,bumpmap_pars_fragment:e_,clipping_planes_fragment:t_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:i_,clipping_planes_vertex:s_,color_fragment:r_,color_pars_fragment:a_,color_pars_vertex:o_,color_vertex:l_,common:c_,cube_uv_reflection_fragment:h_,defaultnormal_vertex:u_,displacementmap_pars_vertex:d_,displacementmap_vertex:f_,emissivemap_fragment:p_,emissivemap_pars_fragment:m_,colorspace_fragment:g_,colorspace_pars_fragment:__,envmap_fragment:v_,envmap_common_pars_fragment:x_,envmap_pars_fragment:y_,envmap_pars_vertex:S_,envmap_physical_pars_fragment:I_,envmap_vertex:M_,fog_vertex:E_,fog_pars_vertex:b_,fog_fragment:w_,fog_pars_fragment:T_,gradientmap_pars_fragment:A_,lightmap_pars_fragment:C_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:P_,lights_pars_begin:D_,lights_toon_fragment:L_,lights_toon_pars_fragment:U_,lights_phong_fragment:N_,lights_phong_pars_fragment:F_,lights_physical_fragment:O_,lights_physical_pars_fragment:B_,lights_fragment_begin:k_,lights_fragment_maps:z_,lights_fragment_end:H_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:G_,logdepthbuf_pars_vertex:W_,logdepthbuf_vertex:X_,map_fragment:q_,map_pars_fragment:Y_,map_particle_fragment:$_,map_particle_pars_fragment:j_,metalnessmap_fragment:Z_,metalnessmap_pars_fragment:K_,morphinstance_vertex:Q_,morphcolor_vertex:J_,morphnormal_vertex:ev,morphtarget_pars_vertex:tv,morphtarget_vertex:nv,normal_fragment_begin:iv,normal_fragment_maps:sv,normal_pars_fragment:rv,normal_pars_vertex:av,normal_vertex:ov,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:cv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:dv,opaque_fragment:fv,packing:pv,premultiplied_alpha_fragment:mv,project_vertex:gv,dithering_fragment:_v,dithering_pars_fragment:vv,roughnessmap_fragment:xv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:Sv,shadowmap_pars_vertex:Mv,shadowmap_vertex:Ev,shadowmask_pars_fragment:bv,skinbase_vertex:wv,skinning_pars_vertex:Tv,skinning_vertex:Av,skinnormal_vertex:Cv,specularmap_fragment:Rv,specularmap_pars_fragment:Pv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Iv,transmission_fragment:Lv,transmission_pars_fragment:Uv,uv_pars_fragment:Nv,uv_pars_vertex:Fv,uv_vertex:Ov,worldpos_vertex:Bv,background_vert:kv,background_frag:zv,backgroundCube_vert:Hv,backgroundCube_frag:Vv,cube_vert:Gv,cube_frag:Wv,depth_vert:Xv,depth_frag:qv,distanceRGBA_vert:Yv,distanceRGBA_frag:$v,equirect_vert:jv,equirect_frag:Zv,linedashed_vert:Kv,linedashed_frag:Qv,meshbasic_vert:Jv,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:sx,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:ox,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:dx,points_vert:fx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:_x,sprite_frag:vx},ae={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},si={basic:{uniforms:un([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:un([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:un([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:un([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:un([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:un([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:un([ae.points,ae.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:un([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:un([ae.common,ae.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:un([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:un([ae.sprite,ae.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:un([ae.common,ae.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:un([ae.lights,ae.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};si.physical={uniforms:un([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Uo={r:0,b:0,g:0},ms=new Zn,xx=new bt;function yx(n,e,t,i,s,r,a){const o=new ze(0);let l=r===!0?0:1,c,h,f=null,d=0,m=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1;const v=g(y);v===null?u(o,l):v&&v.isColor&&(u(v,1),x=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===Ol)?(h===void 0&&(h=new ee(new ot(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:jr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(x.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(ms)),h.material.toneMapped=lt.getTransfer(v.colorSpace)!==xt,(f!==v||d!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,m=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ee(new Ii(2,2),new is({name:"BackgroundMaterial",uniforms:jr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(v.colorSpace)!==xt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,m=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,x){y.getRGB(Uo,Tp(n)),i.buffers.color.setClear(Uo.r,Uo.g,Uo.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(o,l)},render:_,addToRenderList:p}}function Sx(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(M,D,z,B,X){let Y=!1;const q=f(B,z,D);r!==q&&(r=q,c(r.object)),Y=m(M,B,z,X),Y&&g(M,B,z,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(M,D,z,B),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,D,z){const B=z.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let Y=X[D.id];Y===void 0&&(Y={},X[D.id]=Y);let q=Y[B];return q===void 0&&(q=d(l()),Y[B]=q),q}function d(M){const D=[],z=[],B=[];for(let X=0;X<t;X++)D[X]=0,z[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,D,z,B){const X=r.attributes,Y=D.attributes;let q=0;const Z=z.getAttributes();for(const G in Z)if(Z[G].location>=0){const fe=X[G];let Ee=Y[G];if(Ee===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),fe===void 0||fe.attribute!==Ee||Ee&&fe.data!==Ee.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(M,D,z,B){const X={},Y=D.attributes;let q=0;const Z=z.getAttributes();for(const G in Z)if(Z[G].location>=0){let fe=Y[G];fe===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));const Ee={};Ee.attribute=fe,fe&&fe.data&&(Ee.data=fe.data),X[G]=Ee,q++}r.attributes=X,r.attributesNum=q,r.index=B}function _(){const M=r.newAttributes;for(let D=0,z=M.length;D<z;D++)M[D]=0}function p(M){u(M,0)}function u(M,D){const z=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;z[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),X[M]!==D&&(n.vertexAttribDivisor(M,D),X[M]=D)}function y(){const M=r.newAttributes,D=r.enabledAttributes;for(let z=0,B=D.length;z<B;z++)D[z]!==M[z]&&(n.disableVertexAttribArray(z),D[z]=0)}function x(M,D,z,B,X,Y,q){q===!0?n.vertexAttribIPointer(M,D,z,X,Y):n.vertexAttribPointer(M,D,z,B,X,Y)}function v(M,D,z,B){_();const X=B.attributes,Y=z.getAttributes(),q=D.defaultAttributeValues;for(const Z in Y){const G=Y[Z];if(G.location>=0){let te=X[Z];if(te===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){const fe=te.normalized,Ee=te.itemSize,We=e.get(te);if(We===void 0)continue;const mt=We.buffer,$=We.type,se=We.bytesPerElement,Ae=$===n.INT||$===n.UNSIGNED_INT||te.gpuType===du;if(te.isInterleavedBufferAttribute){const ce=te.data,Oe=ce.stride,Xe=te.offset;if(ce.isInstancedInterleavedBuffer){for(let Je=0;Je<G.locationSize;Je++)u(G.location+Je,ce.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Je=0;Je<G.locationSize;Je++)p(G.location+Je);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Je=0;Je<G.locationSize;Je++)x(G.location+Je,Ee/G.locationSize,$,fe,Oe*se,(Xe+Ee/G.locationSize*Je)*se,Ae)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)u(G.location+ce,te.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let ce=0;ce<G.locationSize;ce++)x(G.location+ce,Ee/G.locationSize,$,fe,Ee*se,Ee/G.locationSize*ce*se,Ae)}}else if(q!==void 0){const fe=q[Z];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(G.location,fe);break;case 3:n.vertexAttrib3fv(G.location,fe);break;case 4:n.vertexAttrib4fv(G.location,fe);break;default:n.vertexAttrib1fv(G.location,fe)}}}}y()}function I(){P();for(const M in i){const D=i[M];for(const z in D){const B=D[z];for(const X in B)h(B[X].object),delete B[X];delete D[z]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const z in D){const B=D[z];for(const X in B)h(B[X].object),delete B[X];delete D[z]}delete i[M.id]}function C(M){for(const D in i){const z=i[D];if(z[M.id]===void 0)continue;const B=z[M.id];for(const X in B)h(B[X].object),delete B[X];delete z[M.id]}}function P(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Mx(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let g=0;g<f;g++)m+=h[g];t.update(m,i,1)}function l(c,h,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=h[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ex(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==qn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===so&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Di&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wi&&!P)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:I,maxSamples:A}}function bx(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new qi,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||i!==0||s;return s=d,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,u=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:i,x=y*4;let v=u.clippingState||null;l.value=v,v=h(g,d,x,m);for(let I=0;I!==x;++I)v[I]=t[I];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const u=m+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,v=m;x!==_;++x,v+=4)a.copy(f[x]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function wx(n){let e=new WeakMap;function t(a,o){return o===th?a.mapping=Xr:o===nh&&(a.mapping=qr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===th||o===nh)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Fg(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Pp extends Ap{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Er=4,$d=[.125,.215,.35,.446,.526,.582],Cs=20,wc=new Pp,jd=new ze;let Tc=null,Ac=0,Cc=0,Rc=!1;const xs=(1+Math.sqrt(5))/2,pr=1/xs,Zd=[new R(-xs,pr,0),new R(xs,pr,0),new R(-pr,0,xs),new R(pr,0,xs),new R(0,xs,-pr),new R(0,xs,pr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Kd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ac,Cc),this._renderer.xr.enabled=Rc,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ac=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:so,format:qn,colorSpace:na,depthBuffer:!1},s=Qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qd(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tx(r)),this._blurMaterial=Ax(r,e,t)}return s}_compileMaterial(e){const t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,wc)}_sceneToCubeUV(e,t,i,s){const o=new bn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(jd),h.toneMapping=Ji,h.autoClear=!1;const m=new ia({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new ee(new ot,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(jd),_=!0);for(let u=0;u<6;u++){const y=u%3;y===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):y===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const x=this._cubeSize;No(s,y*x,u>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Xr||e.mapping===qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;No(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,wc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zd[(s-r-1)%Zd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ee(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Cs-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Cs;p>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Cs}`);const u=[];let y=0;for(let C=0;C<Cs;++C){const P=C/_,b=Math.exp(-P*P/2);u.push(b),C===0?y+=b:C<p&&(y+=2*b)}for(let C=0;C<u.length;C++)u[C]=u[C]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const v=this._sizeLods[s],I=3*v*(s>x-Er?s-x+Er:0),A=4*(this._cubeSize-v);No(t,I,A,3*v,2*v),l.setRenderTarget(t),l.render(f,wc)}}function Tx(n){const e=[],t=[],i=[];let s=n;const r=n-Er+1+$d.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Er?l=$d[a-n+Er-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,g=6,_=3,p=2,u=1,y=new Float32Array(_*g*m),x=new Float32Array(p*g*m),v=new Float32Array(u*g*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,P=A>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];y.set(b,_*g*A),x.set(d,p*g*A);const M=[A,A,A,A,A,A];v.set(M,u*g*A)}const I=new Vt;I.setAttribute("position",new pn(y,_)),I.setAttribute("uv",new pn(x,p)),I.setAttribute("faceIndex",new pn(v,u)),e.push(I),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qd(n,e,t){const i=new Ys(n,e,t);return i.texture.mapping=Ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function No(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Ax(n,e,t){const i=new Float32Array(Cs),s=new R(0,1,0);return new is({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Jd(){return new is({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function ef(){return new is({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function Cx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===th||l===nh,h=l===Xr||l===qr;if(c||h){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Kd(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Kd(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Rx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&va("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Px(n,e,t,i){const s={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],n.ARRAY_BUFFER)}}function c(f){const d=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let x=0,v=y.length;x<v;x+=3){const I=y[x+0],A=y[x+1],C=y[x+2];d.push(I,A,A,C,C,I)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const I=x+0,A=x+1,C=x+2;d.push(I,A,A,C,C,I)}}else return;const p=new(yp(d)?wp:bp)(d,1);p.version=_;const u=r.get(f);u&&e.remove(u),r.set(f,p)}function h(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Dx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*a),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,d*a,g),t.update(m,i,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let p=0;for(let u=0;u<g;u++)p+=m[u];t.update(p,i,1)}function f(d,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)c(d[u]/a,m[u],_[u]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,_,0,g);let u=0;for(let y=0;y<g;y++)u+=m[y]*_[y];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ix(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Lx(n,e,t){const i=new WeakMap,s=new Bt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==f){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var m=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let I=o.attributes.position.count*v,A=1;I>e.maxTextureSize&&(A=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const C=new Float32Array(I*A*4*f),P=new Mp(C,I,A,f);P.type=wi,P.needsUpdate=!0;const b=v*4;for(let D=0;D<f;D++){const z=u[D],B=y[D],X=x[D],Y=I*A*4*D;for(let q=0;q<z.count;q++){const Z=q*b;g===!0&&(s.fromBufferAttribute(z,q),C[Y+Z+0]=s.x,C[Y+Z+1]=s.y,C[Y+Z+2]=s.z,C[Y+Z+3]=0),_===!0&&(s.fromBufferAttribute(B,q),C[Y+Z+4]=s.x,C[Y+Z+5]=s.y,C[Y+Z+6]=s.z,C[Y+Z+7]=0),p===!0&&(s.fromBufferAttribute(X,q),C[Y+Z+8]=s.x,C[Y+Z+9]=s.y,C[Y+Z+10]=s.z,C[Y+Z+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new ge(I,A)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ux(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Dp extends fn{constructor(e,t,i,s,r,a,o,l,c,h=Lr){if(h!==Lr&&h!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Lr&&(i=Xs),i===void 0&&h===$r&&(i=Yr),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$n,this.minFilter=l!==void 0?l:$n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Ip=new fn,tf=new Dp(1,1),Lp=new Mp,Up=new yg,Np=new Cp,nf=[],sf=[],rf=new Float32Array(16),af=new Float32Array(9),of=new Float32Array(4);function sa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hl(n,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Nx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Fx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function Ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function Bx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function kx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;of.set(i),n.uniformMatrix2fv(this.addr,!1,of),jt(t,i)}}function zx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;af.set(i),n.uniformMatrix3fv(this.addr,!1,af),jt(t,i)}}function Hx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),jt(t,i)}}function Vx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Wx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function qx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Yx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Zx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(tf.compareFunction=xp,r=tf):r=Ip,t.setTexture2D(e||r,s)}function Kx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Up,s)}function Qx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Np,s)}function Jx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lp,s)}function ey(n){switch(n){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return $x;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return Jx}}function ty(n,e){n.uniform1fv(this.addr,e)}function ny(n,e){const t=sa(e,this.size,2);n.uniform2fv(this.addr,t)}function iy(n,e){const t=sa(e,this.size,3);n.uniform3fv(this.addr,t)}function sy(n,e){const t=sa(e,this.size,4);n.uniform4fv(this.addr,t)}function ry(n,e){const t=sa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ay(n,e){const t=sa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oy(n,e){const t=sa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ly(n,e){n.uniform1iv(this.addr,e)}function cy(n,e){n.uniform2iv(this.addr,e)}function hy(n,e){n.uniform3iv(this.addr,e)}function uy(n,e){n.uniform4iv(this.addr,e)}function dy(n,e){n.uniform1uiv(this.addr,e)}function fy(n,e){n.uniform2uiv(this.addr,e)}function py(n,e){n.uniform3uiv(this.addr,e)}function my(n,e){n.uniform4uiv(this.addr,e)}function gy(n,e,t){const i=this.cache,s=e.length,r=Hl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ip,r[a])}function _y(n,e,t){const i=this.cache,s=e.length,r=Hl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Up,r[a])}function vy(n,e,t){const i=this.cache,s=e.length,r=Hl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Np,r[a])}function xy(n,e,t){const i=this.cache,s=e.length,r=Hl(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lp,r[a])}function yy(n){switch(n){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return fy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return xy}}class Sy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ey(t.type)}}class My{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yy(t.type)}}class Ey{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Pc=/(\w+)(\])?(\[|\.)?/g;function lf(n,e){n.seq.push(e),n.map[e.id]=e}function by(n,e,t){const i=n.name,s=i.length;for(Pc.lastIndex=0;;){const r=Pc.exec(i),a=Pc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){lf(t,c===void 0?new Sy(o,n,e):new My(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Ey(o),lf(t,f)),t=f}}}class el{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);by(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function cf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const wy=37297;let Ty=0;function Ay(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const hf=new $e;function Cy(n){lt._getMatrix(hf,lt.workingColorSpace,n);const e=`mat3( ${hf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Bl:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function uf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ay(n.getShaderSource(e),a)}else return s}function Ry(n,e){const t=Cy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Py(n,e){let t;switch(e){case I0:t="Linear";break;case L0:t="Reinhard";break;case U0:t="Cineon";break;case N0:t="ACESFilmic";break;case O0:t="AgX";break;case B0:t="Neutral";break;case F0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Fo=new R;function Dy(){lt.getLuminanceCoefficients(Fo);const n=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Ly(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Uy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xa(n){return n!==""}function df(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(Ny,Oy)}const Fy=new Map;function Oy(n,e){let t=Ze[e];if(t===void 0){const i=Fy.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}const By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(n){return n.replace(By,ky)}function ky(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mf(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Hy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xr:case qr:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Vy(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qr:e="ENVMAP_MODE_REFRACTION";break}return e}function Gy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ap:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case D0:e="ENVMAP_BLENDING_ADD";break}return e}function Wy(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xy(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=zy(t),c=Hy(t),h=Vy(t),f=Gy(t),d=Wy(t),m=Iy(t),g=Ly(r),_=s.createProgram();let p,u,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),u.length>0&&(u+=`
`)):(p=[mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),u=[mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ji?Py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=Dh(a),a=df(a,t),a=ff(a,t),o=Dh(o),o=df(o,t),o=ff(o,t),a=pf(a),o=pf(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=y+p+a,v=y+u+o,I=cf(s,s.VERTEX_SHADER,x),A=cf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,I),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(D){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),B=s.getShaderInfoLog(I).trim(),X=s.getShaderInfoLog(A).trim();let Y=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,A);else{const Z=uf(s,I,"vertex"),G=uf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+Z+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||X==="")&&(q=!1);q&&(D.diagnostics={runnable:Y,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:X,prefix:u}})}s.deleteShader(I),s.deleteShader(A),P=new el(s,_),b=Uy(s,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,wy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ty++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=A,this}let qy=0;class Yy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $y(e),t.set(e,i)),i}}class $y{constructor(e){this.id=qy++,this.code=e,this.usedTimes=0}}function jy(n,e,t,i,s,r,a){const o=new xu,l=new Yy,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,D,z,B){const X=z.fog,Y=B.geometry,q=b.isMeshStandardMaterial?z.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),G=Z&&Z.mapping===Ol?Z.image.height:null,te=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=fe!==void 0?fe.length:0;let We=0;Y.morphAttributes.position!==void 0&&(We=1),Y.morphAttributes.normal!==void 0&&(We=2),Y.morphAttributes.color!==void 0&&(We=3);let mt,$,se,Ae;if(te){const gt=si[te];mt=gt.vertexShader,$=gt.fragmentShader}else mt=b.vertexShader,$=b.fragmentShader,l.update(b),se=l.getVertexShaderID(b),Ae=l.getFragmentShaderID(b);const ce=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),Xe=B.isInstancedMesh===!0,Je=B.isBatchedMesh===!0,Nt=!!b.map,rt=!!b.matcap,zt=!!Z,O=!!b.aoMap,Rn=!!b.lightMap,tt=!!b.bumpMap,nt=!!b.normalMap,Le=!!b.displacementMap,At=!!b.emissiveMap,De=!!b.metalnessMap,T=!!b.roughnessMap,S=b.anisotropy>0,k=b.clearcoat>0,K=b.dispersion>0,J=b.iridescence>0,j=b.sheen>0,Ce=b.transmission>0,he=S&&!!b.anisotropyMap,_e=k&&!!b.clearcoatMap,at=k&&!!b.clearcoatNormalMap,ne=k&&!!b.clearcoatRoughnessMap,ve=J&&!!b.iridescenceMap,Ne=J&&!!b.iridescenceThicknessMap,ke=j&&!!b.sheenColorMap,xe=j&&!!b.sheenRoughnessMap,it=!!b.specularMap,je=!!b.specularColorMap,wt=!!b.specularIntensityMap,U=Ce&&!!b.transmissionMap,le=Ce&&!!b.thicknessMap,W=!!b.gradientMap,Q=!!b.alphaMap,pe=b.alphaTest>0,ue=!!b.alphaHash,qe=!!b.extensions;let Ot=Ji;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ot=n.toneMapping);const an={shaderID:te,shaderType:b.type,shaderName:b.name,vertexShader:mt,fragmentShader:$,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:Ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Je,batchingColor:Je&&B._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&B.instanceColor!==null,instancingMorph:Xe&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:na,alphaToCoverage:!!b.alphaToCoverage,map:Nt,matcap:rt,envMap:zt,envMapMode:zt&&Z.mapping,envMapCubeUVHeight:G,aoMap:O,lightMap:Rn,bumpMap:tt,normalMap:nt,displacementMap:d&&Le,emissiveMap:At,normalMapObjectSpace:nt&&b.normalMapType===V0,normalMapTangentSpace:nt&&b.normalMapType===vp,metalnessMap:De,roughnessMap:T,anisotropy:S,anisotropyMap:he,clearcoat:k,clearcoatMap:_e,clearcoatNormalMap:at,clearcoatRoughnessMap:ne,dispersion:K,iridescence:J,iridescenceMap:ve,iridescenceThicknessMap:Ne,sheen:j,sheenColorMap:ke,sheenRoughnessMap:xe,specularMap:it,specularColorMap:je,specularIntensityMap:wt,transmission:Ce,transmissionMap:U,thicknessMap:le,gradientMap:W,opaque:b.transparent===!1&&b.blending===Ir&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:pe,alphaHash:ue,combine:b.combine,mapUv:Nt&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:Rn&&_(b.lightMap.channel),bumpMapUv:tt&&_(b.bumpMap.channel),normalMapUv:nt&&_(b.normalMap.channel),displacementMapUv:Le&&_(b.displacementMap.channel),emissiveMapUv:At&&_(b.emissiveMap.channel),metalnessMapUv:De&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:he&&_(b.anisotropyMap.channel),clearcoatMapUv:_e&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(b.sheenRoughnessMap.channel),specularMapUv:it&&_(b.specularMap.channel),specularColorMapUv:je&&_(b.specularColorMap.channel),specularIntensityMapUv:wt&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:le&&_(b.thicknessMap.channel),alphaMapUv:Q&&_(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(nt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(Nt||Q),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Oe,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:We,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Nt&&b.map.isVideoTexture===!0&&lt.getTransfer(b.map.colorSpace)===xt,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&lt.getTransfer(b.emissiveMap.colorSpace)===xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ai,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return an.vertexUv1s=c.has(1),an.vertexUv2s=c.has(2),an.vertexUv3s=c.has(3),c.clear(),an}function u(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const M=g[b.type];let D;if(M){const z=si[M];D=Ig.clone(z.uniforms)}else D=b.uniforms;return D}function I(b,M){let D;for(let z=0,B=h.length;z<B;z++){const X=h[z];if(X.cacheKey===M){D=X,++D.usedTimes;break}}return D===void 0&&(D=new Xy(n,M,b,r),h.push(D)),D}function A(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:v,acquireProgram:I,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function Zy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ky(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function gf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _f(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,d,m,g,_,p){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=_,u.group=p),e++,u}function o(f,d,m,g,_,p){const u=a(f,d,m,g,_,p);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(f,d,m,g,_,p){const u=a(f,d,m,g,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||Ky),i.length>1&&i.sort(d||gf),s.length>1&&s.sort(d||gf)}function h(){for(let f=e,d=n.length;f<d;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Qy(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new _f,n.set(i,[a])):s>=r.length?(a=new _f,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new ze};break;case"SpotLight":t={position:new R,direction:new R,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function eS(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let tS=0;function nS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function iS(n){const e=new Jy,t=eS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const s=new R,r=new bt,a=new bt;function o(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,_=0,p=0,u=0,y=0,x=0,v=0,I=0,A=0,C=0;c.sort(nS);for(let b=0,M=c.length;b<M;b++){const D=c[b],z=D.color,B=D.intensity,X=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*B,f+=z.g*B,d+=z.b*B;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],B);C++}else if(D.isDirectionalLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Z=D.shadow,G=t.get(D);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.directionalShadow[m]=G,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=D.shadow.matrix,y++}i.directional[m]=q,m++}else if(D.isSpotLight){const q=e.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(z).multiplyScalar(B),q.distance=X,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[_]=q;const Z=D.shadow;if(D.map&&(i.spotLightMap[I]=D.map,I++,Z.updateMatrices(D),D.castShadow&&A++),i.spotLightMatrix[_]=Z.matrix,D.castShadow){const G=t.get(D);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=Y,v++}_++}else if(D.isRectAreaLight){const q=e.get(D);q.color.copy(z).multiplyScalar(B),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[p]=q,p++}else if(D.isPointLight){const q=e.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){const Z=D.shadow,G=t.get(D);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=D.shadow.matrix,x++}i.point[g]=q,g++}else if(D.isHemisphereLight){const q=e.get(D);q.skyColor.copy(D.color).multiplyScalar(B),q.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[u]=q,u++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==u||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==I||P.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=u,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=I,P.numLightProbes=C,i.version=tS++)}function l(c,h){let f=0,d=0,m=0,g=0,_=0;const p=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){const x=c[u];if(x.isDirectionalLight){const v=i.directional[f];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),f++}else if(x.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function vf(n){const e=new iS(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function sS(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new vf(n),e.set(s,[o])):r>=a.length?(o=new vf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class rS extends Qs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class aS extends Qs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const oS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lS=`uniform sampler2D shadow_pass;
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
}`;function cS(n,e,t){let i=new yu;const s=new ge,r=new ge,a=new Bt,o=new rS({depthPacking:H0}),l=new aS,c={},h=t.maxTextureSize,f={[ns]:vn,[vn]:ns,[ai]:ai},d=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:oS,fragmentShader:lS}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Vt;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ee(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sp;let u=this.type;this.render=function(A,C,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Qi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=u!==xi&&this.type===xi,X=u===xi&&this.type!==xi;for(let Y=0,q=A.length;Y<q;Y++){const Z=A[Y],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const te=G.getFrameExtents();if(s.multiply(te),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,G.mapSize.y=r.y)),G.map===null||B===!0||X===!0){const Ee=this.type!==xi?{minFilter:$n,magFilter:$n}:{};G.map!==null&&G.map.dispose(),G.map=new Ys(s.x,s.y,Ee),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const fe=G.getViewportCount();for(let Ee=0;Ee<fe;Ee++){const We=G.getViewport(Ee);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),z.viewport(a),G.updateMatrices(Z,Ee),i=G.getFrustum(),v(C,P,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===xi&&y(G,P),G.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(b,M,D)};function y(A,C){const P=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ys(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,P,d,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,P,m,_,null)}function x(A,C,P,b){let M=null;const D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)M=D;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const z=M.uuid,B=C.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let Y=X[B];Y===void 0&&(Y=M.clone(),X[B]=Y,C.addEventListener("dispose",I)),M=Y}if(M.visible=C.visible,M.wireframe=C.wireframe,b===xi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const z=n.properties.get(M);z.light=P}return M}function v(A,C,P,b,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===xi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const B=e.update(A),X=A.material;if(Array.isArray(X)){const Y=B.groups;for(let q=0,Z=Y.length;q<Z;q++){const G=Y[q],te=X[G.materialIndex];if(te&&te.visible){const fe=x(A,te,b,M);A.onBeforeShadow(n,A,C,P,B,fe,G),n.renderBufferDirect(P,null,B,fe,A,G),A.onAfterShadow(n,A,C,P,B,fe,G)}}}else if(X.visible){const Y=x(A,X,b,M);A.onBeforeShadow(n,A,C,P,B,Y,null),n.renderBufferDirect(P,null,B,Y,A,null),A.onAfterShadow(n,A,C,P,B,Y,null)}}const z=A.children;for(let B=0,X=z.length;B<X;B++)v(z[B],C,P,b,M)}function I(A){A.target.removeEventListener("dispose",I);for(const P in c){const b=c[P],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const hS={[$c]:jc,[Zc]:Jc,[Kc]:eh,[Wr]:Qc,[jc]:$c,[Jc]:Zc,[eh]:Kc,[Qc]:Wr};function uS(n,e){function t(){let U=!1;const le=new Bt;let W=null;const Q=new Bt(0,0,0,0);return{setMask:function(pe){W!==pe&&!U&&(n.colorMask(pe,pe,pe,pe),W=pe)},setLocked:function(pe){U=pe},setClear:function(pe,ue,qe,Ot,an){an===!0&&(pe*=Ot,ue*=Ot,qe*=Ot),le.set(pe,ue,qe,Ot),Q.equals(le)===!1&&(n.clearColor(pe,ue,qe,Ot),Q.copy(le))},reset:function(){U=!1,W=null,Q.set(-1,0,0,0)}}}function i(){let U=!1,le=!1,W=null,Q=null,pe=null;return{setReversed:function(ue){if(le!==ue){const qe=e.get("EXT_clip_control");le?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const Ot=pe;pe=null,this.setClear(Ot)}le=ue},getReversed:function(){return le},setTest:function(ue){ue?ce(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(ue){W!==ue&&!U&&(n.depthMask(ue),W=ue)},setFunc:function(ue){if(le&&(ue=hS[ue]),Q!==ue){switch(ue){case $c:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case Zc:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case Qc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case eh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ue}},setLocked:function(ue){U=ue},setClear:function(ue){pe!==ue&&(le&&(ue=1-ue),n.clearDepth(ue),pe=ue)},reset:function(){U=!1,W=null,Q=null,pe=null,le=!1}}}function s(){let U=!1,le=null,W=null,Q=null,pe=null,ue=null,qe=null,Ot=null,an=null;return{setTest:function(gt){U||(gt?ce(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(gt){le!==gt&&!U&&(n.stencilMask(gt),le=gt)},setFunc:function(gt,On,ui){(W!==gt||Q!==On||pe!==ui)&&(n.stencilFunc(gt,On,ui),W=gt,Q=On,pe=ui)},setOp:function(gt,On,ui){(ue!==gt||qe!==On||Ot!==ui)&&(n.stencilOp(gt,On,ui),ue=gt,qe=On,Ot=ui)},setLocked:function(gt){U=gt},setClear:function(gt){an!==gt&&(n.clearStencil(gt),an=gt)},reset:function(){U=!1,le=null,W=null,Q=null,pe=null,ue=null,qe=null,Ot=null,an=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,u=null,y=null,x=null,v=null,I=null,A=null,C=new ze(0,0,0),P=0,b=!1,M=null,D=null,z=null,B=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Z>=2);let te=null,fe={};const Ee=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),mt=new Bt().fromArray(Ee),$=new Bt().fromArray(We);function se(U,le,W,Q){const pe=new Uint8Array(4),ue=n.createTexture();n.bindTexture(U,ue),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<W;qe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(le+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ue}const Ae={};Ae[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ae[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ae[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Wr),tt(!1),nt(Sd),ce(n.CULL_FACE),O(Qi);function ce(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Xe(U,le){return f[U]!==le?(n.bindFramebuffer(U,le),f[U]=le,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=le),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Je(U,le){let W=m,Q=!1;if(U){W=d.get(le),W===void 0&&(W=[],d.set(le,W));const pe=U.textures;if(W.length!==pe.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,qe=pe.length;ue<qe;ue++)W[ue]=n.COLOR_ATTACHMENT0+ue;W.length=pe.length,Q=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Q=!0);Q&&n.drawBuffers(W)}function Nt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const rt={[As]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[p0]:n.FUNC_REVERSE_SUBTRACT};rt[m0]=n.MIN,rt[g0]=n.MAX;const zt={[_0]:n.ZERO,[v0]:n.ONE,[x0]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[w0]:n.SRC_ALPHA_SATURATE,[E0]:n.DST_COLOR,[S0]:n.DST_ALPHA,[y0]:n.ONE_MINUS_SRC_COLOR,[Yc]:n.ONE_MINUS_SRC_ALPHA,[b0]:n.ONE_MINUS_DST_COLOR,[M0]:n.ONE_MINUS_DST_ALPHA,[T0]:n.CONSTANT_COLOR,[A0]:n.ONE_MINUS_CONSTANT_COLOR,[C0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function O(U,le,W,Q,pe,ue,qe,Ot,an,gt){if(U===Qi){_===!0&&(Oe(n.BLEND),_=!1);return}if(_===!1&&(ce(n.BLEND),_=!0),U!==d0){if(U!==p||gt!==b){if((u!==As||v!==As)&&(n.blendEquation(n.FUNC_ADD),u=As,v=As),gt)switch(U){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Md:n.blendFunc(n.ONE,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Md:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,I=null,A=null,C.set(0,0,0),P=0,p=U,b=gt}return}pe=pe||le,ue=ue||W,qe=qe||Q,(le!==u||pe!==v)&&(n.blendEquationSeparate(rt[le],rt[pe]),u=le,v=pe),(W!==y||Q!==x||ue!==I||qe!==A)&&(n.blendFuncSeparate(zt[W],zt[Q],zt[ue],zt[qe]),y=W,x=Q,I=ue,A=qe),(Ot.equals(C)===!1||an!==P)&&(n.blendColor(Ot.r,Ot.g,Ot.b,an),C.copy(Ot),P=an),p=U,b=!1}function Rn(U,le){U.side===ai?Oe(n.CULL_FACE):ce(n.CULL_FACE);let W=U.side===vn;le&&(W=!W),tt(W),U.blending===Ir&&U.transparent===!1?O(Qi):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),At(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){M!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),M=U)}function nt(U){U!==h0?(ce(n.CULL_FACE),U!==D&&(U===Sd?n.cullFace(n.BACK):U===u0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),D=U}function Le(U){U!==z&&(q&&n.lineWidth(U),z=U)}function At(U,le,W){U?(ce(n.POLYGON_OFFSET_FILL),(B!==le||X!==W)&&(n.polygonOffset(le,W),B=le,X=W)):Oe(n.POLYGON_OFFSET_FILL)}function De(U){U?ce(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function T(U){U===void 0&&(U=n.TEXTURE0+Y-1),te!==U&&(n.activeTexture(U),te=U)}function S(U,le,W){W===void 0&&(te===null?W=n.TEXTURE0+Y-1:W=te);let Q=fe[W];Q===void 0&&(Q={type:void 0,texture:void 0},fe[W]=Q),(Q.type!==U||Q.texture!==le)&&(te!==W&&(n.activeTexture(W),te=W),n.bindTexture(U,le||Ae[U]),Q.type=U,Q.texture=le)}function k(){const U=fe[te];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(U){mt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),mt.copy(U))}function xe(U){$.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function it(U,le){let W=c.get(le);W===void 0&&(W=new WeakMap,c.set(le,W));let Q=W.get(U);Q===void 0&&(Q=n.getUniformBlockIndex(le,U.name),W.set(U,Q))}function je(U,le){const Q=c.get(le).get(U);l.get(le)!==Q&&(n.uniformBlockBinding(le,Q,U.__bindingPointIndex),l.set(le,Q))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},te=null,fe={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,u=null,y=null,x=null,v=null,I=null,A=null,C=new ze(0,0,0),P=0,b=!1,M=null,D=null,z=null,B=null,X=null,mt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Oe,bindFramebuffer:Xe,drawBuffers:Je,useProgram:Nt,setBlending:O,setMaterial:Rn,setFlipSided:tt,setCullFace:nt,setLineWidth:Le,setPolygonOffset:At,setScissorTest:De,activeTexture:T,bindTexture:S,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:ve,texImage3D:Ne,updateUBOMapping:it,uniformBlockBinding:je,texStorage2D:at,texStorage3D:ne,texSubImage2D:j,texSubImage3D:Ce,compressedTexSubImage2D:he,compressedTexSubImage3D:_e,scissor:ke,viewport:xe,reset:wt}}function xf(n,e,t,i){const s=dS(i);switch(t){case up:return n*e;case fp:return n*e;case pp:return n*e*2;case mp:return n*e/s.components*s.byteLength;case mu:return n*e/s.components*s.byteLength;case gp:return n*e*2/s.components*s.byteLength;case gu:return n*e*2/s.components*s.byteLength;case dp:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case _u:return n*e*4/s.components*s.byteLength;case jo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ko:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(n,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(n,8)*Math.max(e,8)/2;case lh:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Jo:case wh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _p:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ch:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dS(n){switch(n){case Di:case lp:return{byteLength:1,components:1};case ja:case cp:case so:return{byteLength:2,components:1};case fu:case pu:return{byteLength:2,components:4};case Xs:case du:case wi:return{byteLength:4,components:1};case hp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function fS(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return m?new OffscreenCanvas(T,S):vl("canvas")}function _(T,S,k){let K=1;const J=De(T);if((J.width>k||J.height>k)&&(K=k/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(K*J.width),Ce=Math.floor(K*J.height);f===void 0&&(f=g(j,Ce));const he=S?g(j,Ce):f;return he.width=j,he.height=Ce,he.getContext("2d").drawImage(T,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+Ce+")."),he}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function p(T){return T.generateMipmaps}function u(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,S,k,K,J=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=S;if(S===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),S===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),S===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),S===n.RGBA){const Ce=J?Bl:lt.getTransfer(K);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=Ce===xt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(T,S){let k;return T?S===null||S===Xs||S===Yr?k=n.DEPTH24_STENCIL8:S===wi?k=n.DEPTH32F_STENCIL8:S===ja&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xs||S===Yr?k=n.DEPTH_COMPONENT24:S===wi?k=n.DEPTH_COMPONENT32F:S===ja&&(k=n.DEPTH_COMPONENT16),k}function I(T,S){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==$n&&T.minFilter!==oi?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function A(T){const S=T.target;S.removeEventListener("dispose",A),P(S),S.isVideoTexture&&h.delete(S)}function C(T){const S=T.target;S.removeEventListener("dispose",C),M(S)}function P(T){const S=i.get(T);if(S.__webglInit===void 0)return;const k=T.source,K=d.get(k);if(K){const J=K[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(T),Object.keys(K).length===0&&d.delete(k)}i.remove(T)}function b(T){const S=i.get(T);n.deleteTexture(S.__webglTexture);const k=T.source,K=d.get(k);delete K[S.__cacheKey],a.memory.textures--}function M(T){const S=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let J=0;J<S.__webglFramebuffer[K].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[K][J]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const k=T.textures;for(let K=0,J=k.length;K<J;K++){const j=i.get(k[K]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(k[K])}i.remove(T)}let D=0;function z(){D=0}function B(){const T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function X(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Y(T,S){const k=i.get(T);if(T.isVideoTexture&&Le(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,T,S);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function q(T,S){const k=i.get(T);if(T.version>0&&k.__version!==T.version){$(k,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function Z(T,S){const k=i.get(T);if(T.version>0&&k.__version!==T.version){$(k,T,S);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function G(T,S){const k=i.get(T);if(T.version>0&&k.__version!==T.version){se(k,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}const te={[$a]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[ih]:n.MIRRORED_REPEAT},fe={[$n]:n.NEAREST,[k0]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},Ee={[G0]:n.NEVER,[j0]:n.ALWAYS,[W0]:n.LESS,[xp]:n.LEQUAL,[X0]:n.EQUAL,[$0]:n.GEQUAL,[q0]:n.GREATER,[Y0]:n.NOTEQUAL};function We(T,S){if(S.type===wi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===oi||S.magFilter===sc||S.magFilter===go||S.magFilter===Ns||S.minFilter===oi||S.minFilter===sc||S.minFilter===go||S.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,te[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,te[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,te[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,fe[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,fe[S.minFilter]),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$n||S.minFilter!==go&&S.minFilter!==Ns||S.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function mt(T,S){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",A));const K=S.source;let J=d.get(K);J===void 0&&(J={},d.set(K,J));const j=X(S);if(j!==T.__cacheKey){J[j]===void 0&&(J[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[j].usedTimes++;const Ce=J[T.__cacheKey];Ce!==void 0&&(J[T.__cacheKey].usedTimes--,Ce.usedTimes===0&&b(S)),T.__cacheKey=j,T.__webglTexture=J[j].texture}return k}function $(T,S,k){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);const J=mt(T,S),j=S.source;t.bindTexture(K,T.__webglTexture,n.TEXTURE0+k);const Ce=i.get(j);if(j.version!==Ce.__version||J===!0){t.activeTexture(n.TEXTURE0+k);const he=lt.getPrimaries(lt.workingColorSpace),_e=S.colorSpace===Yi?null:lt.getPrimaries(S.colorSpace),at=S.colorSpace===Yi||he===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ne=_(S.image,!1,s.maxTextureSize);ne=At(S,ne);const ve=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type);let ke=x(S.internalFormat,ve,Ne,S.colorSpace,S.isVideoTexture);We(K,S);let xe;const it=S.mipmaps,je=S.isVideoTexture!==!0,wt=Ce.__version===void 0||J===!0,U=j.dataReady,le=I(S,ne);if(S.isDepthTexture)ke=v(S.format===$r,S.type),wt&&(je?t.texStorage2D(n.TEXTURE_2D,1,ke,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ke,ne.width,ne.height,0,ve,Ne,null));else if(S.isDataTexture)if(it.length>0){je&&wt&&t.texStorage2D(n.TEXTURE_2D,le,ke,it[0].width,it[0].height);for(let W=0,Q=it.length;W<Q;W++)xe=it[W],je?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,xe.width,xe.height,ve,Ne,xe.data):t.texImage2D(n.TEXTURE_2D,W,ke,xe.width,xe.height,0,ve,Ne,xe.data);S.generateMipmaps=!1}else je?(wt&&t.texStorage2D(n.TEXTURE_2D,le,ke,ne.width,ne.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,Ne,ne.data)):t.texImage2D(n.TEXTURE_2D,0,ke,ne.width,ne.height,0,ve,Ne,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){je&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,ke,it[0].width,it[0].height,ne.depth);for(let W=0,Q=it.length;W<Q;W++)if(xe=it[W],S.format!==qn)if(ve!==null)if(je){if(U)if(S.layerUpdates.size>0){const pe=xf(xe.width,xe.height,S.format,S.type);for(const ue of S.layerUpdates){const qe=xe.data.subarray(ue*pe/xe.data.BYTES_PER_ELEMENT,(ue+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,ue,xe.width,xe.height,1,ve,qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,ne.depth,ve,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,ke,xe.width,xe.height,ne.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,xe.width,xe.height,ne.depth,ve,Ne,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,W,ke,xe.width,xe.height,ne.depth,0,ve,Ne,xe.data)}else{je&&wt&&t.texStorage2D(n.TEXTURE_2D,le,ke,it[0].width,it[0].height);for(let W=0,Q=it.length;W<Q;W++)xe=it[W],S.format!==qn?ve!==null?je?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,xe.width,xe.height,ve,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,W,ke,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,xe.width,xe.height,ve,Ne,xe.data):t.texImage2D(n.TEXTURE_2D,W,ke,xe.width,xe.height,0,ve,Ne,xe.data)}else if(S.isDataArrayTexture)if(je){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,ke,ne.width,ne.height,ne.depth),U)if(S.layerUpdates.size>0){const W=xf(ne.width,ne.height,S.format,S.type);for(const Q of S.layerUpdates){const pe=ne.data.subarray(Q*W/ne.data.BYTES_PER_ELEMENT,(Q+1)*W/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,ve,Ne,pe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,Ne,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,ne.width,ne.height,ne.depth,0,ve,Ne,ne.data);else if(S.isData3DTexture)je?(wt&&t.texStorage3D(n.TEXTURE_3D,le,ke,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,Ne,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ke,ne.width,ne.height,ne.depth,0,ve,Ne,ne.data);else if(S.isFramebufferTexture){if(wt)if(je)t.texStorage2D(n.TEXTURE_2D,le,ke,ne.width,ne.height);else{let W=ne.width,Q=ne.height;for(let pe=0;pe<le;pe++)t.texImage2D(n.TEXTURE_2D,pe,ke,W,Q,0,ve,Ne,null),W>>=1,Q>>=1}}else if(it.length>0){if(je&&wt){const W=De(it[0]);t.texStorage2D(n.TEXTURE_2D,le,ke,W.width,W.height)}for(let W=0,Q=it.length;W<Q;W++)xe=it[W],je?U&&t.texSubImage2D(n.TEXTURE_2D,W,0,0,ve,Ne,xe):t.texImage2D(n.TEXTURE_2D,W,ke,ve,Ne,xe);S.generateMipmaps=!1}else if(je){if(wt){const W=De(ne);t.texStorage2D(n.TEXTURE_2D,le,ke,W.width,W.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Ne,ne)}else t.texImage2D(n.TEXTURE_2D,0,ke,ve,Ne,ne);p(S)&&u(K),Ce.__version=j.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function se(T,S,k){if(S.image.length!==6)return;const K=mt(T,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const j=i.get(J);if(J.version!==j.__version||K===!0){t.activeTexture(n.TEXTURE0+k);const Ce=lt.getPrimaries(lt.workingColorSpace),he=S.colorSpace===Yi?null:lt.getPrimaries(S.colorSpace),_e=S.colorSpace===Yi||Ce===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const at=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++)!at&&!ne?ve[Q]=_(S.image[Q],!0,s.maxCubemapSize):ve[Q]=ne?S.image[Q].image:S.image[Q],ve[Q]=At(S,ve[Q]);const Ne=ve[0],ke=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),it=x(S.internalFormat,ke,xe,S.colorSpace),je=S.isVideoTexture!==!0,wt=j.__version===void 0||K===!0,U=J.dataReady;let le=I(S,Ne);We(n.TEXTURE_CUBE_MAP,S);let W;if(at){je&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,it,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){W=ve[Q].mipmaps;for(let pe=0;pe<W.length;pe++){const ue=W[pe];S.format!==qn?ke!==null?je?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,ue.width,ue.height,ke,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,it,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,ue.width,ue.height,ke,xe,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,it,ue.width,ue.height,0,ke,xe,ue.data)}}}else{if(W=S.mipmaps,je&&wt){W.length>0&&le++;const Q=De(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,it,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,ke,xe,ve[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,it,ve[Q].width,ve[Q].height,0,ke,xe,ve[Q].data);for(let pe=0;pe<W.length;pe++){const qe=W[pe].image[Q].image;je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,qe.width,qe.height,ke,xe,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,it,qe.width,qe.height,0,ke,xe,qe.data)}}else{je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ke,xe,ve[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,it,ke,xe,ve[Q]);for(let pe=0;pe<W.length;pe++){const ue=W[pe];je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,ke,xe,ue.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,it,ke,xe,ue.image[Q])}}}p(S)&&u(n.TEXTURE_CUBE_MAP),j.__version=J.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Ae(T,S,k,K,J,j){const Ce=r.convert(k.format,k.colorSpace),he=r.convert(k.type),_e=x(k.internalFormat,Ce,he,k.colorSpace),at=i.get(S),ne=i.get(k);if(ne.__renderTarget=S,!at.__hasExternalTextures){const ve=Math.max(1,S.width>>j),Ne=Math.max(1,S.height>>j);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,j,_e,ve,Ne,S.depth,0,Ce,he,null):t.texImage2D(J,j,_e,ve,Ne,0,Ce,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),nt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,J,ne.__webglTexture,0,tt(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,J,ne.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(T,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer){const K=S.depthTexture,J=K&&K.isDepthTexture?K.type:null,j=v(S.stencilBuffer,J),Ce=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=tt(S);nt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,j,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,j,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,j,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,T)}else{const K=S.textures;for(let J=0;J<K.length;J++){const j=K[J],Ce=r.convert(j.format,j.colorSpace),he=r.convert(j.type),_e=x(j.internalFormat,Ce,he,j.colorSpace),at=tt(S);k&&nt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,_e,S.width,S.height):nt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const J=K.__webglTexture,j=tt(S);if(S.depthTexture.format===Lr)nt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(S.depthTexture.format===$r)nt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Xe(T){const S=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=K}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Oe(S.__webglFramebuffer,T)}else if(k){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),ce(S.__webglDepthbuffer[K],T,!1);else{const J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ce(S.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(T,S,k){const K=i.get(T);S!==void 0&&Ae(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Xe(T)}function Nt(T){const S=T.texture,k=i.get(T),K=i.get(S);T.addEventListener("dispose",C);const J=T.textures,j=T.isWebGLCubeRenderTarget===!0,Ce=J.length>1;if(Ce||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[he]=[];for(let _e=0;_e<S.mipmaps.length;_e++)k.__webglFramebuffer[he][_e]=n.createFramebuffer()}else k.__webglFramebuffer[he]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)k.__webglFramebuffer[he]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let he=0,_e=J.length;he<_e;he++){const at=i.get(J[he]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&nt(T)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let he=0;he<J.length;he++){const _e=J[he];k.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[he]);const at=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),ve=x(_e.internalFormat,at,ne,_e.colorSpace,T.isXRRenderTarget===!0),Ne=tt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ve,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,k.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),We(n.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)Ae(k.__webglFramebuffer[he][_e],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,_e);else Ae(k.__webglFramebuffer[he],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);p(S)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let he=0,_e=J.length;he<_e;he++){const at=J[he],ne=i.get(at);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),We(n.TEXTURE_2D,at),Ae(k.__webglFramebuffer,T,at,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,0),p(at)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(he=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),We(he,S),S.mipmaps&&S.mipmaps.length>0)for(let _e=0;_e<S.mipmaps.length;_e++)Ae(k.__webglFramebuffer[_e],T,S,n.COLOR_ATTACHMENT0,he,_e);else Ae(k.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,he,0);p(S)&&u(he),t.unbindTexture()}T.depthBuffer&&Xe(T)}function rt(T){const S=T.textures;for(let k=0,K=S.length;k<K;k++){const J=S[k];if(p(J)){const j=y(T),Ce=i.get(J).__webglTexture;t.bindTexture(j,Ce),u(j),t.unbindTexture()}}}const zt=[],O=[];function Rn(T){if(T.samples>0){if(nt(T)===!1){const S=T.textures,k=T.width,K=T.height;let J=n.COLOR_BUFFER_BIT;const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(T),he=S.length>1;if(he)for(let _e=0;_e<S.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let _e=0;_e<S.length;_e++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[_e]);const at=i.get(S[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,J,n.NEAREST),l===!0&&(zt.length=0,O.length=0,zt.push(n.COLOR_ATTACHMENT0+_e),T.depthBuffer&&T.resolveDepthBuffer===!1&&(zt.push(j),O.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let _e=0;_e<S.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[_e]);const at=i.get(S[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function tt(T){return Math.min(s.maxSamples,T.samples)}function nt(T){const S=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Le(T){const S=a.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function At(T,S){const k=T.colorSpace,K=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==na&&k!==Yi&&(lt.getTransfer(k)===xt?(K!==qn||J!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function De(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Je,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=nt}function pS(n,e){function t(i,s=Yi){let r;const a=lt.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===hp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lp)return n.BYTE;if(i===cp)return n.SHORT;if(i===ja)return n.UNSIGNED_SHORT;if(i===du)return n.INT;if(i===Xs)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===so)return n.HALF_FLOAT;if(i===up)return n.ALPHA;if(i===dp)return n.RGB;if(i===qn)return n.RGBA;if(i===fp)return n.LUMINANCE;if(i===pp)return n.LUMINANCE_ALPHA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===$r)return n.DEPTH_STENCIL;if(i===mp)return n.RED;if(i===mu)return n.RED_INTEGER;if(i===gp)return n.RG;if(i===gu)return n.RG_INTEGER;if(i===_u)return n.RGBA_INTEGER;if(i===jo||i===Zo||i===Ko||i===Qo)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===rh||i===ah||i===oh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lh||i===ch||i===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lh||i===ch)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===yh||i===Sh||i===Mh||i===Eh||i===bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bh)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===wh||i===Th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_p||i===Ah||i===Ch||i===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class mS extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class It extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gS={type:"move"};class Dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),u=this._getHandJoint(c,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const _S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vS=`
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

}`;class xS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new fn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new is({vertexShader:_S,fragmentShader:vS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yS extends Zs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,m=null,g=null;const _=new xS,p=t.getContextAttributes();let u=null,y=null;const x=[],v=[],I=new ge;let A=null;const C=new bn;C.viewport=new Bt;const P=new bn;P.viewport=new Bt;const b=[C,P],M=new mS;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=x[$];return se===void 0&&(se=new Dc,x[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=x[$];return se===void 0&&(se=new Dc,x[$]=se),se.getGripSpace()},this.getHand=function($){let se=x[$];return se===void 0&&(se=new Dc,x[$]=se),se.getHandSpace()};function B($){const se=v.indexOf($.inputSource);if(se===-1)return;const Ae=x[se];Ae!==void 0&&(Ae.update($.inputSource,$.frame,c||a),Ae.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let $=0;$<x.length;$++){const se=v[$];se!==null&&(v[$]=null,x[$].disconnect(se))}D=null,z=null,_.reset(),e.setRenderTarget(u),m=null,d=null,f=null,s=null,y=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ys(m.framebufferWidth,m.framebufferHeight,{format:qn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let se=null,Ae=null,ce=null;p.depth&&(ce=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?$r:Lr,Ae=p.stencil?Yr:Xs);const Oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ys(d.textureWidth,d.textureHeight,{format:qn,type:Di,depthTexture:new Dp(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y($){for(let se=0;se<$.removed.length;se++){const Ae=$.removed[se],ce=v.indexOf(Ae);ce>=0&&(v[ce]=null,x[ce].disconnect(Ae))}for(let se=0;se<$.added.length;se++){const Ae=$.added[se];let ce=v.indexOf(Ae);if(ce===-1){for(let Xe=0;Xe<x.length;Xe++)if(Xe>=v.length){v.push(Ae),ce=Xe;break}else if(v[Xe]===null){v[Xe]=Ae,ce=Xe;break}if(ce===-1)break}const Oe=x[ce];Oe&&Oe.connect(Ae)}}const q=new R,Z=new R;function G($,se,Ae){q.setFromMatrixPosition(se.matrixWorld),Z.setFromMatrixPosition(Ae.matrixWorld);const ce=q.distanceTo(Z),Oe=se.projectionMatrix.elements,Xe=Ae.projectionMatrix.elements,Je=Oe[14]/(Oe[10]-1),Nt=Oe[14]/(Oe[10]+1),rt=(Oe[9]+1)/Oe[5],zt=(Oe[9]-1)/Oe[5],O=(Oe[8]-1)/Oe[0],Rn=(Xe[8]+1)/Xe[0],tt=Je*O,nt=Je*Rn,Le=ce/(-O+Rn),At=Le*-O;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(At),$.translateZ(Le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Oe[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const De=Je+Le,T=Nt+Le,S=tt-At,k=nt+(ce-At),K=rt*Nt/T*De,J=zt*Nt/T*De;$.projectionMatrix.makePerspective(S,k,K,J,De,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function te($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,Ae=$.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),M.near=P.near=C.near=se,M.far=P.far=C.far=Ae,(D!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,z=M.far),C.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,M.layers.mask=C.layers.mask|P.layers.mask;const ce=$.parent,Oe=M.cameras;te(M,ce);for(let Xe=0;Xe<Oe.length;Xe++)te(Oe[Xe],ce);Oe.length===2?G(M,C,P):M.projectionMatrix.copy(C.projectionMatrix),fe($,M,ce)};function fe($,se,Ae){Ae===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(Ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Za*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let Ee=null;function We($,se){if(h=se.getViewerPose(c||a),g=se,h!==null){const Ae=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ce=!1;Ae.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let Xe=0;Xe<Ae.length;Xe++){const Je=Ae[Xe];let Nt=null;if(m!==null)Nt=m.getViewport(Je);else{const zt=f.getViewSubImage(d,Je);Nt=zt.viewport,Xe===0&&(e.setRenderTargetTextures(y,zt.colorTexture,d.ignoreDepthValues?void 0:zt.depthStencilTexture),e.setRenderTarget(y))}let rt=b[Xe];rt===void 0&&(rt=new bn,rt.layers.enable(Xe),rt.viewport=new Bt,b[Xe]=rt),rt.matrix.fromArray(Je.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Je.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Xe===0&&(M.matrix.copy(rt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(rt)}const Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){const Xe=f.getDepthInformation(Ae[0]);Xe&&Xe.isValid&&Xe.texture&&_.init(e,Xe,s.renderState)}}for(let Ae=0;Ae<x.length;Ae++){const ce=v[Ae],Oe=x[Ae];ce!==null&&Oe!==void 0&&Oe.update(ce,se,c||a)}Ee&&Ee($,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const mt=new Rp;mt.setAnimationLoop(We),this.setAnimationLoop=function($){Ee=$},this.dispose=function(){}}}const gs=new Zn,SS=new bt;function MS(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Tp(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,y,x,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,v)):u.isMeshMatcapMaterial?(r(p,u),g(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),_(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(a(p,u),u.isLineDashedMaterial&&o(p,u)):u.isPointsMaterial?l(p,u,y,x):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===vn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===vn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const y=e.get(u),x=y.envMap,v=y.envMapRotation;x&&(p.envMap.value=x,gs.copy(v),gs.x*=-1,gs.y*=-1,gs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),p.envMapRotation.value.setFromMatrix4(SS.makeRotationFromEuler(gs)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function a(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function o(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,y,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*y,p.scale.value=x*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,y){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const y=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ES(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",p));const I=x.program;i.updateUBOMapping(y,I);const A=e.render.frame;r[y.id]!==A&&(d(y),r[y.id]=A)}function h(y){const x=f();y.__bindingPointIndex=x;const v=n.createBuffer(),I=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],v=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,C=v.length;A<C;A++){const P=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,M=P.length;b<M;b++){const D=P[b];if(m(D,A,b,I)===!0){const z=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let Y=0;Y<B.length;Y++){const q=B[Y],Z=_(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+X,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(y,x,v,I){const A=y.value,C=x+"_"+v;if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:I[C]=A.clone(),!0;{const P=I[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return I[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(y){const x=y.uniforms;let v=0;const I=16;for(let C=0,P=x.length;C<P;C++){const b=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,D=b.length;M<D;M++){const z=b[M],B=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Y=B.length;X<Y;X++){const q=B[X],Z=_(q),G=v%I,te=G%Z.boundary,fe=G+te;v+=te,fe!==0&&I-fe<Z.storage&&(v+=I-fe),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Z.storage}}}const A=v%I;return A>0&&(v+=I-A),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class bS{constructor(e={}){const{canvas:t=dg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,u=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this.toneMapping=Ji,this.toneMappingExposure=1;const v=this;let I=!1,A=0,C=0,P=null,b=-1,M=null;const D=new Bt,z=new Bt;let B=null;const X=new ze(0);let Y=0,q=t.width,Z=t.height,G=1,te=null,fe=null;const Ee=new Bt(0,0,q,Z),We=new Bt(0,0,q,Z);let mt=!1;const $=new yu;let se=!1,Ae=!1;const ce=new bt,Oe=new bt,Xe=new R,Je=new Bt,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function zt(){return P===null?G:1}let O=i;function Rn(E,N){return t.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uu}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),O===null){const N="webgl2";if(O=Rn(N,E),O===null)throw Rn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,nt,Le,At,De,T,S,k,K,J,j,Ce,he,_e,at,ne,ve,Ne,ke,xe,it,je,wt,U;function le(){tt=new Rx(O),tt.init(),je=new pS(O,tt),nt=new Ex(O,tt,e,je),Le=new uS(O,tt),nt.reverseDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),At=new Ix(O),De=new Zy,T=new fS(O,tt,Le,De,nt,je,At),S=new wx(v),k=new Cx(v),K=new kg(O),wt=new Sx(O,K),J=new Px(O,K,At,wt),j=new Ux(O,J,K,At),ke=new Lx(O,nt,T),ne=new bx(De),Ce=new jy(v,S,k,tt,nt,wt,ne),he=new MS(v,De),_e=new Qy,at=new sS(tt),Ne=new yx(v,S,k,Le,j,m,l),ve=new cS(v,j,nt),U=new ES(O,At,nt,Le),xe=new Mx(O,tt,At),it=new Dx(O,tt,At),At.programs=Ce.programs,v.capabilities=nt,v.extensions=tt,v.properties=De,v.renderLists=_e,v.shadowMap=ve,v.state=Le,v.info=At}le();const W=new yS(v,O);this.xr=W,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(q,Z,!1))},this.getSize=function(E){return E.set(q,Z)},this.setSize=function(E,N,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,Z=N,t.width=Math.floor(E*G),t.height=Math.floor(N*G),H===!0&&(t.style.width=E+"px",t.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(q*G,Z*G).floor()},this.setDrawingBufferSize=function(E,N,H){q=E,Z=N,G=H,t.width=Math.floor(E*H),t.height=Math.floor(N*H),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,N,H,V){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,N,H,V),Le.viewport(D.copy(Ee).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(We)},this.setScissor=function(E,N,H,V){E.isVector4?We.set(E.x,E.y,E.z,E.w):We.set(E,N,H,V),Le.scissor(z.copy(We).multiplyScalar(G).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){Le.setScissorTest(mt=E)},this.setOpaqueSort=function(E){te=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(E=!0,N=!0,H=!0){let V=0;if(E){let F=!1;if(P!==null){const ie=P.texture.format;F=ie===_u||ie===gu||ie===mu}if(F){const ie=P.texture.type,de=ie===Di||ie===Xs||ie===ja||ie===Yr||ie===fu||ie===pu,be=Ne.getClearColor(),we=Ne.getClearAlpha(),He=be.r,Ye=be.g,Te=be.b;de?(g[0]=He,g[1]=Ye,g[2]=Te,g[3]=we,O.clearBufferuiv(O.COLOR,0,g)):(_[0]=He,_[1]=Ye,_[2]=Te,_[3]=we,O.clearBufferiv(O.COLOR,0,_))}else V|=O.COLOR_BUFFER_BIT}N&&(V|=O.DEPTH_BUFFER_BIT),H&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),_e.dispose(),at.dispose(),De.dispose(),S.dispose(),k.dispose(),j.dispose(),wt.dispose(),U.dispose(),Ce.dispose(),W.dispose(),W.removeEventListener("sessionstart",fd),W.removeEventListener("sessionend",pd),hs.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=At.autoReset,N=ve.enabled,H=ve.autoUpdate,V=ve.needsUpdate,F=ve.type;le(),At.autoReset=E,ve.enabled=N,ve.autoUpdate=H,ve.needsUpdate=V,ve.type=F}function ue(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function qe(E){const N=E.target;N.removeEventListener("dispose",qe),Ot(N)}function Ot(E){an(E),De.remove(E)}function an(E){const N=De.get(E).programs;N!==void 0&&(N.forEach(function(H){Ce.releaseProgram(H)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,H,V,F,ie){N===null&&(N=Nt);const de=F.isMesh&&F.matrixWorld.determinant()<0,be=o0(E,N,H,V,F);Le.setMaterial(V,de);let we=H.index,He=1;if(V.wireframe===!0){if(we=J.getWireframeAttribute(H),we===void 0)return;He=2}const Ye=H.drawRange,Te=H.attributes.position;let ct=Ye.start*He,Tt=(Ye.start+Ye.count)*He;ie!==null&&(ct=Math.max(ct,ie.start*He),Tt=Math.min(Tt,(ie.start+ie.count)*He)),we!==null?(ct=Math.max(ct,0),Tt=Math.min(Tt,we.count)):Te!=null&&(ct=Math.max(ct,0),Tt=Math.min(Tt,Te.count));const Ct=Tt-ct;if(Ct<0||Ct===1/0)return;wt.setup(F,V,be,H,we);let gn,dt=xe;if(we!==null&&(gn=K.get(we),dt=it,dt.setIndex(gn)),F.isMesh)V.wireframe===!0?(Le.setLineWidth(V.wireframeLinewidth*zt()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(F.isLine){let Re=V.linewidth;Re===void 0&&(Re=1),Le.setLineWidth(Re*zt()),F.isLineSegments?dt.setMode(O.LINES):F.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else F.isPoints?dt.setMode(O.POINTS):F.isSprite&&dt.setMode(O.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)dt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))dt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Re=F._multiDrawStarts,di=F._multiDrawCounts,ft=F._multiDrawCount,Bn=we?K.get(we).bytesPerElement:1,er=De.get(V).currentProgram.getUniforms();for(let yn=0;yn<ft;yn++)er.setValue(O,"_gl_DrawID",yn),dt.render(Re[yn]/Bn,di[yn])}else if(F.isInstancedMesh)dt.renderInstances(ct,Ct,F.count);else if(H.isInstancedBufferGeometry){const Re=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,di=Math.min(H.instanceCount,Re);dt.renderInstances(ct,Ct,di)}else dt.render(ct,Ct)};function gt(E,N,H){E.transparent===!0&&E.side===ai&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,mo(E,N,H),E.side=ns,E.needsUpdate=!0,mo(E,N,H),E.side=ai):mo(E,N,H)}this.compile=function(E,N,H=null){H===null&&(H=E),u=at.get(H),u.init(N),x.push(u),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),E!==H&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();const V=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ie=F.material;if(ie)if(Array.isArray(ie))for(let de=0;de<ie.length;de++){const be=ie[de];gt(be,H,F),V.add(be)}else gt(ie,H,F),V.add(ie)}),x.pop(),u=null,V},this.compileAsync=function(E,N,H=null){const V=this.compile(E,N,H);return new Promise(F=>{function ie(){if(V.forEach(function(de){De.get(de).currentProgram.isReady()&&V.delete(de)}),V.size===0){F(E);return}setTimeout(ie,10)}tt.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let On=null;function ui(E){On&&On(E)}function fd(){hs.stop()}function pd(){hs.start()}const hs=new Rp;hs.setAnimationLoop(ui),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(E){On=E,W.setAnimationLoop(E),E===null?hs.stop():hs.start()},W.addEventListener("sessionstart",fd),W.addEventListener("sessionend",pd),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,P),u=at.get(E,x.length),u.init(N),x.push(u),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Oe),Ae=this.localClippingEnabled,se=ne.init(this.clippingPlanes,Ae),p=_e.get(E,y.length),p.init(),y.push(p),W.enabled===!0&&W.isPresenting===!0){const ie=v.xr.getDepthSensingMesh();ie!==null&&ic(ie,N,-1/0,v.sortObjects)}ic(E,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(te,fe),rt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,rt&&Ne.addToRenderList(p,E),this.info.render.frame++,se===!0&&ne.beginShadows();const H=u.state.shadowsArray;ve.render(H,E,N),se===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=p.opaque,F=p.transmissive;if(u.setupLights(),N.isArrayCamera){const ie=N.cameras;if(F.length>0)for(let de=0,be=ie.length;de<be;de++){const we=ie[de];gd(V,F,E,we)}rt&&Ne.render(E);for(let de=0,be=ie.length;de<be;de++){const we=ie[de];md(p,E,we,we.viewport)}}else F.length>0&&gd(V,F,E,N),rt&&Ne.render(E),md(p,E,N);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(v,E,N),wt.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(u=x[x.length-1],se===!0&&ne.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function ic(E,N,H,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){V&&Je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Oe);const de=j.update(E),be=E.material;be.visible&&p.push(E,de,be,H,Je.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const de=j.update(E),be=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Je.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Je.copy(de.boundingSphere.center)),Je.applyMatrix4(E.matrixWorld).applyMatrix4(Oe)),Array.isArray(be)){const we=de.groups;for(let He=0,Ye=we.length;He<Ye;He++){const Te=we[He],ct=be[Te.materialIndex];ct&&ct.visible&&p.push(E,de,ct,H,Je.z,Te)}}else be.visible&&p.push(E,de,be,H,Je.z,null)}}const ie=E.children;for(let de=0,be=ie.length;de<be;de++)ic(ie[de],N,H,V)}function md(E,N,H,V){const F=E.opaque,ie=E.transmissive,de=E.transparent;u.setupLightsView(H),se===!0&&ne.setGlobalState(v.clippingPlanes,H),V&&Le.viewport(D.copy(V)),F.length>0&&po(F,N,H),ie.length>0&&po(ie,N,H),de.length>0&&po(de,N,H),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function gd(E,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new Ys(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?so:Di,minFilter:Ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const ie=u.state.transmissionRenderTarget[V.id],de=V.viewport||D;ie.setSize(de.z,de.w);const be=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(X),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),rt&&Ne.render(H);const we=v.toneMapping;v.toneMapping=Ji;const He=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),se===!0&&ne.setGlobalState(v.clippingPlanes,V),po(E,H,V),T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Te=0,ct=N.length;Te<ct;Te++){const Tt=N[Te],Ct=Tt.object,gn=Tt.geometry,dt=Tt.material,Re=Tt.group;if(dt.side===ai&&Ct.layers.test(V.layers)){const di=dt.side;dt.side=vn,dt.needsUpdate=!0,_d(Ct,H,V,gn,dt,Re),dt.side=di,dt.needsUpdate=!0,Ye=!0}}Ye===!0&&(T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie))}v.setRenderTarget(be),v.setClearColor(X,Y),He!==void 0&&(V.viewport=He),v.toneMapping=we}function po(E,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ie=E.length;F<ie;F++){const de=E[F],be=de.object,we=de.geometry,He=V===null?de.material:V,Ye=de.group;be.layers.test(H.layers)&&_d(be,N,H,we,He,Ye)}}function _d(E,N,H,V,F,ie){E.onBeforeRender(v,N,H,V,F,ie),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,N,H,V,E,ie),F.transparent===!0&&F.side===ai&&F.forceSinglePass===!1?(F.side=vn,F.needsUpdate=!0,v.renderBufferDirect(H,N,V,F,E,ie),F.side=ns,F.needsUpdate=!0,v.renderBufferDirect(H,N,V,F,E,ie),F.side=ai):v.renderBufferDirect(H,N,V,F,E,ie),E.onAfterRender(v,N,H,V,F,ie)}function mo(E,N,H){N.isScene!==!0&&(N=Nt);const V=De.get(E),F=u.state.lights,ie=u.state.shadowsArray,de=F.state.version,be=Ce.getParameters(E,F.state,ie,N,H),we=Ce.getProgramCacheKey(be);let He=V.programs;V.environment=E.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(E.isMeshStandardMaterial?k:S).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",qe),He=new Map,V.programs=He);let Ye=He.get(we);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===de)return xd(E,be),Ye}else be.uniforms=Ce.getUniforms(E),E.onBeforeCompile(be,v),Ye=Ce.acquireProgram(be,we),He.set(we,Ye),V.uniforms=be.uniforms;const Te=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Te.clippingPlanes=ne.uniform),xd(E,be),V.needsLights=c0(E),V.lightsStateVersion=de,V.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ye,V.uniformsList=null,Ye}function vd(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=el.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function xd(E,N){const H=De.get(E);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function o0(E,N,H,V,F){N.isScene!==!0&&(N=Nt),T.resetTextureUnits();const ie=N.fog,de=V.isMeshStandardMaterial?N.environment:null,be=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:na,we=(V.isMeshStandardMaterial?k:S).get(V.envMap||de),He=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ye=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!H.morphAttributes.position,ct=!!H.morphAttributes.normal,Tt=!!H.morphAttributes.color;let Ct=Ji;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ct=v.toneMapping);const gn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,dt=gn!==void 0?gn.length:0,Re=De.get(V),di=u.state.lights;if(se===!0&&(Ae===!0||E!==M)){const Pn=E===M&&V.id===b;ne.setState(V,E,Pn)}let ft=!1;V.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==di.state.version||Re.outputColorSpace!==be||F.isBatchedMesh&&Re.batching===!1||!F.isBatchedMesh&&Re.batching===!0||F.isBatchedMesh&&Re.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Re.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Re.instancing===!1||!F.isInstancedMesh&&Re.instancing===!0||F.isSkinnedMesh&&Re.skinning===!1||!F.isSkinnedMesh&&Re.skinning===!0||F.isInstancedMesh&&Re.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Re.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Re.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Re.instancingMorph===!1&&F.morphTexture!==null||Re.envMap!==we||V.fog===!0&&Re.fog!==ie||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ne.numPlanes||Re.numIntersection!==ne.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==Ye||Re.morphTargets!==Te||Re.morphNormals!==ct||Re.morphColors!==Tt||Re.toneMapping!==Ct||Re.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Re.__version=V.version);let Bn=Re.currentProgram;ft===!0&&(Bn=mo(V,N,F));let er=!1,yn=!1,ra=!1;const Rt=Bn.getUniforms(),Kn=Re.uniforms;if(Le.useProgram(Bn.program)&&(er=!0,yn=!0,ra=!0),V.id!==b&&(b=V.id,yn=!0),er||M!==E){Le.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),pg(ce),mg(ce),Rt.setValue(O,"projectionMatrix",ce)):Rt.setValue(O,"projectionMatrix",E.projectionMatrix),Rt.setValue(O,"viewMatrix",E.matrixWorldInverse);const Ui=Rt.map.cameraPosition;Ui!==void 0&&Ui.setValue(O,Xe.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,yn=!0,ra=!0)}if(F.isSkinnedMesh){Rt.setOptional(O,F,"bindMatrix"),Rt.setOptional(O,F,"bindMatrixInverse");const Pn=F.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Rt.setValue(O,"boneTexture",Pn.boneTexture,T))}F.isBatchedMesh&&(Rt.setOptional(O,F,"batchingTexture"),Rt.setValue(O,"batchingTexture",F._matricesTexture,T),Rt.setOptional(O,F,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",F._indirectTexture,T),Rt.setOptional(O,F,"batchingColorTexture"),F._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",F._colorsTexture,T));const aa=H.morphAttributes;if((aa.position!==void 0||aa.normal!==void 0||aa.color!==void 0)&&ke.update(F,H,Bn),(yn||Re.receiveShadow!==F.receiveShadow)&&(Re.receiveShadow=F.receiveShadow,Rt.setValue(O,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Kn.envMap.value=we,Kn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Kn.envMapIntensity.value=N.environmentIntensity),yn&&(Rt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Re.needsLights&&l0(Kn,ra),ie&&V.fog===!0&&he.refreshFogUniforms(Kn,ie),he.refreshMaterialUniforms(Kn,V,G,Z,u.state.transmissionRenderTarget[E.id]),el.upload(O,vd(Re),Kn,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(el.upload(O,vd(Re),Kn,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Rt.setValue(O,"center",F.center),Rt.setValue(O,"modelViewMatrix",F.modelViewMatrix),Rt.setValue(O,"normalMatrix",F.normalMatrix),Rt.setValue(O,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Pn=V.uniformsGroups;for(let Ui=0,Ni=Pn.length;Ui<Ni;Ui++){const yd=Pn[Ui];U.update(yd,Bn),U.bind(yd,Bn)}}return Bn}function l0(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function c0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,H){De.get(E.texture).__webglTexture=N,De.get(E.depthTexture).__webglTexture=H;const V=De.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const H=De.get(E);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,H=0){P=E,A=N,C=H;let V=!0,F=null,ie=!1,de=!1;if(E){const we=De.get(E);if(we.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(O.FRAMEBUFFER,null),V=!1;else if(we.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(we.__hasExternalTextures)T.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Te=E.depthTexture;if(we.__boundDepthTexture!==Te){if(Te!==null&&De.has(Te)&&(E.width!==Te.image.width||E.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const He=E.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(de=!0);const Ye=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[N])?F=Ye[N][H]:F=Ye[N],ie=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?F=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?F=Ye[H]:F=Ye,D.copy(E.viewport),z.copy(E.scissor),B=E.scissorTest}else D.copy(Ee).multiplyScalar(G).floor(),z.copy(We).multiplyScalar(G).floor(),B=mt;if(Le.bindFramebuffer(O.FRAMEBUFFER,F)&&V&&Le.drawBuffers(E,F),Le.viewport(D),Le.scissor(z),Le.setScissorTest(B),ie){const we=De.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,H)}else if(de){const we=De.get(E.texture),He=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,H||0,He)}b=-1},this.readRenderTargetPixels=function(E,N,H,V,F,ie,de){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){Le.bindFramebuffer(O.FRAMEBUFFER,be);try{const we=E.texture,He=we.format,Ye=we.type;if(!nt.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&H>=0&&H<=E.height-F&&O.readPixels(N,H,V,F,je.convert(He),je.convert(Ye),ie)}finally{const we=P!==null?De.get(P).__webglFramebuffer:null;Le.bindFramebuffer(O.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,N,H,V,F,ie,de){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(be=be[de]),be){const we=E.texture,He=we.format,Ye=we.type;if(!nt.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-V&&H>=0&&H<=E.height-F){Le.bindFramebuffer(O.FRAMEBUFFER,be);const Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,ie.byteLength,O.STREAM_READ),O.readPixels(N,H,V,F,je.convert(He),je.convert(Ye),0);const ct=P!==null?De.get(P).__webglFramebuffer:null;Le.bindFramebuffer(O.FRAMEBUFFER,ct);const Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await fg(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ie),O.deleteBuffer(Te),O.deleteSync(Tt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,H=0){E.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const V=Math.pow(2,-H),F=Math.floor(E.image.width*V),ie=Math.floor(E.image.height*V),de=N!==null?N.x:0,be=N!==null?N.y:0;T.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,H,0,0,de,be,F,ie),Le.unbindTexture()},this.copyTextureToTexture=function(E,N,H=null,V=null,F=0){E.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],N=arguments[2],F=arguments[3]||0,H=null);let ie,de,be,we,He,Ye,Te,ct,Tt;const Ct=E.isCompressedTexture?E.mipmaps[F]:E.image;H!==null?(ie=H.max.x-H.min.x,de=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,He=H.min.y,Ye=H.isBox3?H.min.z:0):(ie=Ct.width,de=Ct.height,be=Ct.depth||1,we=0,He=0,Ye=0),V!==null?(Te=V.x,ct=V.y,Tt=V.z):(Te=0,ct=0,Tt=0);const gn=je.convert(N.format),dt=je.convert(N.type);let Re;N.isData3DTexture?(T.setTexture3D(N,0),Re=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Re=O.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);const di=O.getParameter(O.UNPACK_ROW_LENGTH),ft=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Bn=O.getParameter(O.UNPACK_SKIP_PIXELS),er=O.getParameter(O.UNPACK_SKIP_ROWS),yn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ct.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ct.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,we),O.pixelStorei(O.UNPACK_SKIP_ROWS,He),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ye);const ra=E.isDataArrayTexture||E.isData3DTexture,Rt=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Kn=De.get(E),aa=De.get(N),Pn=De.get(Kn.__renderTarget),Ui=De.get(aa.__renderTarget);Le.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Le.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Ni=0;Ni<be;Ni++)ra&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(E).__webglTexture,F,Ye+Ni),E.isDepthTexture?(Rt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,De.get(N).__webglTexture,F,Tt+Ni),O.blitFramebuffer(we,He,ie,de,Te,ct,ie,de,O.DEPTH_BUFFER_BIT,O.NEAREST)):Rt?O.copyTexSubImage3D(Re,F,Te,ct,Tt+Ni,we,He,ie,de):O.copyTexSubImage2D(Re,F,Te,ct,Tt+Ni,we,He,ie,de);Le.bindFramebuffer(O.READ_FRAMEBUFFER,null),Le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Rt?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Re,F,Te,ct,Tt,ie,de,be,gn,dt,Ct.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,F,Te,ct,Tt,ie,de,be,gn,Ct.data):O.texSubImage3D(Re,F,Te,ct,Tt,ie,de,be,gn,dt,Ct):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,F,Te,ct,ie,de,gn,dt,Ct.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,F,Te,ct,Ct.width,Ct.height,gn,Ct.data):O.texSubImage2D(O.TEXTURE_2D,F,Te,ct,ie,de,gn,dt,Ct);O.pixelStorei(O.UNPACK_ROW_LENGTH,di),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Bn),O.pixelStorei(O.UNPACK_SKIP_ROWS,er),O.pixelStorei(O.UNPACK_SKIP_IMAGES,yn),F===0&&N.generateMipmaps&&O.generateMipmap(Re),Le.unbindTexture()},this.copyTextureToTexture3D=function(E,N,H=null,V=null,F=0){return E.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,E=arguments[2],N=arguments[3],F=arguments[4]||0),va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,H,V,F)},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Le.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,Le.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class Vl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new Vl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wS extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class TS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ph,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new R;class xl{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fp extends Qs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let mr;const ua=new R,gr=new R,_r=new R,vr=new ge,da=new ge,Op=new bt,Oo=new R,fa=new R,Bo=new R,yf=new ge,Ic=new ge,Sf=new ge;class AS extends Ft{constructor(e=new Fp){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Vt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new TS(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new xl(i,3,0,!1)),mr.setAttribute("uv",new xl(i,2,3,!1))}this.geometry=mr,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-_r.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;ko(Oo.set(-.5,-.5,0),_r,a,gr,s,r),ko(fa.set(.5,-.5,0),_r,a,gr,s,r),ko(Bo.set(.5,.5,0),_r,a,gr,s,r),yf.set(0,0),Ic.set(1,0),Sf.set(1,1);let o=e.ray.intersectTriangle(Oo,fa,Bo,!1,ua);if(o===null&&(ko(fa.set(-.5,.5,0),_r,a,gr,s,r),Ic.set(0,1),o=e.ray.intersectTriangle(Oo,Bo,fa,!1,ua),o===null))return;const l=e.ray.origin.distanceTo(ua);l<e.near||l>e.far||t.push({distance:l,point:ua.clone(),uv:Un.getInterpolation(ua,Oo,fa,Bo,yf,Ic,Sf,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ko(n,e,t,i,s,r){vr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(da.x=r*vr.x-s*vr.y,da.y=s*vr.x+r*vr.y):da.copy(vr),n.copy(e),n.x+=da.x,n.y+=da.y,n.applyMatrix4(Op)}class Gl extends Qs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yl=new R,Sl=new R,Mf=new bt,pa=new zl,zo=new kl,Lc=new R,Ef=new R;class yi extends Ft{constructor(e=new Vt,t=new Gl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yl.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yl.distanceTo(Sl);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Mf.copy(s).invert(),pa.copy(e.ray).applyMatrix4(Mf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const u=h.getX(_),y=h.getX(_+1),x=Ho(this,e,pa,l,u,y);x&&t.push(x)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(m),u=Ho(this,e,pa,l,_,p);u&&t.push(u)}}else{const m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const u=Ho(this,e,pa,l,_,_+1);u&&t.push(u)}if(this.isLineLoop){const _=Ho(this,e,pa,l,g-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ho(n,e,t,i,s,r){const a=n.geometry.attributes.position;if(yl.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),t.distanceSqToSegment(yl,Sl,Lc,Ef)>i)return;Lc.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Lc);if(!(l<e.near||l>e.far))return{distance:l,point:Ef.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const bf=new R,wf=new R;class Bp extends yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bf.fromBufferAttribute(t,s),wf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bf.distanceTo(wf);e.setAttribute("lineDistance",new St(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Js extends fn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mu extends Vt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=en(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,f=new R,d=new ge,m=new R,g=new R,_=new R;let p=0,u=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,m.x=u*1,m.y=-p,m.z=u*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,u=e[y+1].y-e[y].y,m.x=u*1,m.y=-p,m.z=u*0,g.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(g)}for(let y=0;y<=t;y++){const x=i+y*h*s,v=Math.sin(x),I=Math.cos(x);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*v,f.y=e[A].y,f.z=e[A].x*I,a.push(f.x,f.y,f.z),d.x=y/t,d.y=A/(e.length-1),o.push(d.x,d.y);const C=l[3*A+0]*v,P=l[3*A+1],b=l[3*A+0]*I;c.push(C,P,b)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,I=v,A=v+e.length,C=v+e.length+1,P=v+1;r.push(I,A,P),r.push(C,P,A)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(o,2)),this.setAttribute("normal",new St(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mu(e.points,e.segments,e.phiStart,e.phiLength)}}class Qt extends Vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],m=[];let g=0;const _=[],p=i/2;let u=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(m,2));function y(){const v=new R,I=new R;let A=0;const C=(t-e)/i;for(let P=0;P<=r;P++){const b=[],M=P/r,D=M*(t-e)+e;for(let z=0;z<=s;z++){const B=z/s,X=B*l+o,Y=Math.sin(X),q=Math.cos(X);I.x=D*Y,I.y=-M*i+p,I.z=D*q,f.push(I.x,I.y,I.z),v.set(Y,C,q).normalize(),d.push(v.x,v.y,v.z),m.push(B,1-M),b.push(g++)}_.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const M=_[b][P],D=_[b+1][P],z=_[b+1][P+1],B=_[b][P+1];(e>0||b!==0)&&(h.push(M,D,B),A+=3),(t>0||b!==r-1)&&(h.push(D,z,B),A+=3)}c.addGroup(u,A,0),u+=A}function x(v){const I=g,A=new ge,C=new R;let P=0;const b=v===!0?e:t,M=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),g++;const D=g;for(let z=0;z<=s;z++){const X=z/s*l+o,Y=Math.cos(X),q=Math.sin(X);C.x=b*q,C.y=p*M,C.z=b*Y,f.push(C.x,C.y,C.z),d.push(0,M,0),A.x=Y*.5+.5,A.y=q*.5*M+.5,m.push(A.x,A.y),g++}for(let z=0;z<s;z++){const B=I+z,X=D+z;v===!0?h.push(X,X+1,B):h.push(X+1,X,B),P+=3}c.addGroup(u,P,v===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eu extends Qt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Eu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bu extends Vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new R,v=new R,I=new R;for(let A=0;A<t.length;A+=3)m(t[A+0],x),m(t[A+1],v),m(t[A+2],I),l(x,v,I,y)}function l(y,x,v,I){const A=I+1,C=[];for(let P=0;P<=A;P++){C[P]=[];const b=y.clone().lerp(v,P/A),M=x.clone().lerp(v,P/A),D=A-P;for(let z=0;z<=D;z++)z===0&&P===A?C[P][z]=b:C[P][z]=b.clone().lerp(M,z/D)}for(let P=0;P<A;P++)for(let b=0;b<2*(A-P)-1;b++){const M=Math.floor(b/2);b%2===0?(d(C[P][M+1]),d(C[P+1][M]),d(C[P][M])):(d(C[P][M+1]),d(C[P+1][M+1]),d(C[P+1][M]))}}function c(y){const x=new R;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new R;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=p(y)/2/Math.PI+.5,I=u(y)/Math.PI+.5;a.push(v,1-I)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){const x=a[y+0],v=a[y+2],I=a[y+4],A=Math.max(x,v,I),C=Math.min(x,v,I);A>.9&&C<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){const y=new R,x=new R,v=new R,I=new R,A=new ge,C=new ge,P=new ge;for(let b=0,M=0;b<r.length;b+=9,M+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),A.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),I.copy(y).add(x).add(v).divideScalar(3);const D=p(I);_(A,M+0,y,D),_(C,M+2,x,D),_(P,M+4,v,D)}}function _(y,x,v,I){I<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=I/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.vertices,e.indices,e.radius,e.details)}}class br extends bu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new br(e.radius,e.detail)}}class Wl extends Vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new R,d=new R,m=[],g=[],_=[],p=[];for(let u=0;u<=i;u++){const y=[],x=u/i;let v=0;u===0&&a===0?v=.5/t:u===i&&l===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){const A=I/t;f.x=-e*Math.cos(s+A*r)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(A+v,1-x),y.push(c++)}h.push(y)}for(let u=0;u<i;u++)for(let y=0;y<t;y++){const x=h[u][y+1],v=h[u][y],I=h[u+1][y],A=h[u+1][y+1];(u!==0||a>0)&&m.push(x,v,A),(u!==i-1||l<Math.PI)&&m.push(v,I,A)}this.setIndex(m),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rs extends Vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new R,f=new R,d=new R;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/i*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,u=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(_,p,y),a.push(p,u,y)}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yn extends Qs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vp,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class CS extends Yn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class kp extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class RS extends kp{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Uc=new bt,Tf=new R,Af=new R;class PS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yu,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),Af.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Af),t.updateMatrixWorld(),Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class DS extends PS{constructor(){super(new Pp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class IS extends kp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new DS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Cf=new bt;class zp{constructor(e,t,i=0,s=1/0){this.ray=new zl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new xu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(e,t=!0,i=[]){return Ih(e,this,i,t),i.sort(Rf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ih(e[s],this,i,t);return i.sort(Rf),i}}function Rf(n,e){return n.distance-e.distance}function Ih(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Ih(r[a],e,t,!0)}}class Pf{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(en(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class LS extends Bp{constructor(e=10,t=10,i=4473924,s=8947848){i=new ze(i),s=new ze(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,m=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const _=d===r?i:s;_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3}const h=new Vt;h.setAttribute("position",new St(l,3)),h.setAttribute("color",new St(c,3));const f=new Gl({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Vo=new Ks;class US extends Bp{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Vt;r.setIndex(new pn(i,1)),r.setAttribute("position",new pn(s,3)),super(r,new Gl({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Vo.setFromObject(this.object),Vo.isEmpty())return;const t=Vo.min,i=Vo.max,s=this.geometry.attributes.position,r=s.array;r[0]=i.x,r[1]=i.y,r[2]=i.z,r[3]=t.x,r[4]=i.y,r[5]=i.z,r[6]=t.x,r[7]=t.y,r[8]=i.z,r[9]=i.x,r[10]=t.y,r[11]=i.z,r[12]=i.x,r[13]=i.y,r[14]=t.z,r[15]=t.x,r[16]=i.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=i.x,r[22]=t.y,r[23]=t.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Hp extends Zs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uu);const Df={type:"change"},wu={type:"start"},Vp={type:"end"},Go=new zl,If=new qi,NS=Math.cos(70*qs.DEG2RAD),Wt=new R,_n=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nc=1e-6;class FS extends Hp{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ki.ROTATE,MIDDLE:Ki.DOLLY,RIGHT:Ki.PAN},this.touches={ONE:Mr.ROTATE,TWO:Mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Yt,this._lastTargetPosition=new R,this._quat=new Yt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pf,this._sphericalDelta=new Pf,this._scale=1,this._panOffset=new R,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new R,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BS.bind(this),this._onPointerDown=OS.bind(this),this._onPointerUp=kS.bind(this),this._onContextMenu=qS.bind(this),this._onMouseWheel=VS.bind(this),this._onKeyDown=GS.bind(this),this._onTouchStart=WS.bind(this),this._onTouchMove=XS.bind(this),this._onMouseDown=zS.bind(this),this._onMouseMove=HS.bind(this),this._interceptControlDown=YS.bind(this),this._interceptControlUp=$S.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Df),this.update(),this.state=yt.NONE}update(e=null){const t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=_n:i>Math.PI&&(i-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Wt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Go.origin.copy(this.object.position),Go.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Go.direction))<NS?this.object.lookAt(this.target):(If.setFromNormalAndCoplanarPoint(this.object.up,this.target),Go.intersectPlane(If,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nc||this._lastTargetPosition.distanceToSquared(this.target)>Nc?(this.dispatchEvent(Df),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Wt.copy(s).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function OS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function BS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function kS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vp),this.state=yt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function zS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=yt.DOLLY;break;case Ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=yt.ROTATE}break;case Ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(wu)}function HS(n){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function VS(n){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(n.preventDefault(),this.dispatchEvent(wu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Vp))}function GS(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function WS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Mr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=yt.TOUCH_ROTATE;break;case Mr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case Mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=yt.TOUCH_DOLLY_PAN;break;case Mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(wu)}function XS(n){switch(this._trackPointer(n),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=yt.NONE}}function qS(n){this.enabled!==!1&&n.preventDefault()}function YS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $S(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const _s=new zp,cn=new R,Vi=new R,Dt=new Yt,Lf={X:new R(1,0,0),Y:new R(0,1,0),Z:new R(0,0,1)},Fc={type:"change"},Uf={type:"mouseDown",mode:null},Nf={type:"mouseUp",mode:null},Ff={type:"objectChange"};class jS extends Hp{constructor(e,t=null){super(void 0,t);const i=new tM(this);this._root=i;const s=new nM;this._gizmo=s,i.add(s);const r=new iM;this._plane=r,i.add(r);const a=this;function o(x,v){let I=v;Object.defineProperty(a,x,{get:function(){return I!==void 0?I:v},set:function(A){I!==A&&(I=A,r[x]=A,s[x]=A,a.dispatchEvent({type:x+"-changed",value:A}),a.dispatchEvent(Fc))}}),a[x]=v,r[x]=v,s[x]=v}o("camera",e),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0),o("minX",-1/0),o("maxX",1/0),o("minY",-1/0),o("maxY",1/0),o("minZ",-1/0),o("maxZ",1/0);const l=new R,c=new R,h=new Yt,f=new Yt,d=new R,m=new Yt,g=new R,_=new R,p=new R,u=0,y=new R;o("worldPosition",l),o("worldPositionStart",c),o("worldQuaternion",h),o("worldQuaternionStart",f),o("cameraPosition",d),o("cameraQuaternion",m),o("pointStart",g),o("pointEnd",_),o("rotationAxis",p),o("rotationAngle",u),o("eye",y),this._offset=new R,this._startNorm=new R,this._endNorm=new R,this._cameraScale=new R,this._parentPosition=new R,this._parentQuaternion=new Yt,this._parentQuaternionInv=new Yt,this._parentScale=new R,this._worldScaleStart=new R,this._worldQuaternionInv=new Yt,this._worldScale=new R,this._positionStart=new R,this._quaternionStart=new Yt,this._scaleStart=new R,this._getPointer=ZS.bind(this),this._onPointerDown=QS.bind(this),this._onPointerHover=KS.bind(this),this._onPointerMove=JS.bind(this),this._onPointerUp=eM.bind(this),t!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&_s.setFromCamera(e,this.camera);const t=Oc(this._gizmo.picker[this.mode],_s);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&_s.setFromCamera(e,this.camera);const t=Oc(this._plane,_s,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,Uf.mode=this.mode,this.dispatchEvent(Uf)}}pointerMove(e){const t=this.axis,i=this.mode,s=this.object;let r=this.space;if(i==="scale"?r="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(r="world"),s===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&_s.setFromCamera(e,this.camera);const a=Oc(this._plane,_s,!0);if(a){if(this.pointEnd.copy(a.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),s.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(s.position.applyQuaternion(Dt.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.position.applyQuaternion(this._quaternionStart)),r==="world"&&(s.parent&&s.position.add(cn.setFromMatrixPosition(s.parent.matrixWorld)),t.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.parent&&s.position.sub(cn.setFromMatrixPosition(s.parent.matrixWorld)))),s.position.x=Math.max(this.minX,Math.min(this.maxX,s.position.x)),s.position.y=Math.max(this.minY,Math.min(this.maxY,s.position.y)),s.position.z=Math.max(this.minZ,Math.min(this.maxZ,s.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let o=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(o*=-1),Vi.set(o,o,o)}else cn.copy(this.pointStart),Vi.copy(this.pointEnd),cn.applyQuaternion(this._worldQuaternionInv),Vi.applyQuaternion(this._worldQuaternionInv),Vi.divide(cn),t.search("X")===-1&&(Vi.x=1),t.search("Y")===-1&&(Vi.y=1),t.search("Z")===-1&&(Vi.z=1);s.scale.copy(this._scaleStart).multiply(Vi),this.scaleSnap&&(t.search("X")!==-1&&(s.scale.x=Math.round(s.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(s.scale.y=Math.round(s.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(s.scale.z=Math.round(s.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const o=20/this.worldPosition.distanceTo(cn.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(cn.copy(this.rotationAxis).cross(this.eye))*o):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(Lf[t]),cn.copy(Lf[t]),r==="local"&&cn.applyQuaternion(this.worldQuaternion),cn.cross(this.eye),cn.length()===0?l=!0:this.rotationAngle=this._offset.dot(cn.normalize())*o),(t==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&t!=="E"&&t!=="XYZE"?(s.quaternion.copy(this._quaternionStart),s.quaternion.multiply(Dt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),s.quaternion.copy(Dt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),s.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Fc),this.dispatchEvent(Ff)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(Nf.mode=this.mode,this.dispatchEvent(Nf)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Fc),this.dispatchEvent(Ff),this.pointStart.copy(this.pointEnd))}getRaycaster(){return _s}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}}function ZS(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{const e=this.domElement.getBoundingClientRect();return{x:(n.clientX-e.left)/e.width*2-1,y:-(n.clientY-e.top)/e.height*2+1,button:n.button}}}function KS(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function QS(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function JS(n){this.enabled&&this.pointerMove(this._getPointer(n))}function eM(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function Oc(n,e,t){const i=e.intersectObject(n,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||t)return i[s];return!1}const Wo=new Zn,Mt=new R(0,1,0),Of=new R(0,0,0),Bf=new bt,Xo=new Yt,tl=new Yt,Qn=new R,kf=new bt,ya=new R(1,0,0),ys=new R(0,1,0),Sa=new R(0,0,1),qo=new R,ma=new R,ga=new R;class tM extends Ft{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){const t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}}class nM extends Ft{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new ia({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new Gl({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;const s=t.clone();s.opacity=.5;const r=e.clone();r.color.setHex(16711680);const a=e.clone();a.color.setHex(65280);const o=e.clone();o.color.setHex(255);const l=e.clone();l.color.setHex(16711680),l.opacity=.5;const c=e.clone();c.color.setHex(65280),c.opacity=.5;const h=e.clone();h.color.setHex(255),h.opacity=.5;const f=e.clone();f.opacity=.25;const d=e.clone();d.color.setHex(16776960),d.opacity=.25,e.clone().color.setHex(16776960);const g=e.clone();g.color.setHex(7895160);const _=new Qt(0,.04,.1,12);_.translate(0,.05,0);const p=new ot(.08,.08,.08);p.translate(0,.04,0);const u=new Vt;u.setAttribute("position",new St([0,0,0,1,0,0],3));const y=new Qt(.0075,.0075,.5,3);y.translate(0,.25,0);function x(Y,q){const Z=new Rs(Y,.0075,3,64,q*Math.PI*2);return Z.rotateY(Math.PI/2),Z.rotateX(Math.PI/2),Z}function v(){const Y=new Vt;return Y.setAttribute("position",new St([0,0,0,1,1,1],3)),Y}const I={X:[[new ee(_,r),[.5,0,0],[0,0,-Math.PI/2]],[new ee(_,r),[-.5,0,0],[0,0,Math.PI/2]],[new ee(y,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ee(_,a),[0,.5,0]],[new ee(_,a),[0,-.5,0],[Math.PI,0,0]],[new ee(y,a)]],Z:[[new ee(_,o),[0,0,.5],[Math.PI/2,0,0]],[new ee(_,o),[0,0,-.5],[-Math.PI/2,0,0]],[new ee(y,o),null,[Math.PI/2,0,0]]],XYZ:[[new ee(new br(.1,0),f.clone()),[0,0,0]]],XY:[[new ee(new ot(.15,.15,.01),h.clone()),[.15,.15,0]]],YZ:[[new ee(new ot(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ee(new ot(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},A={X:[[new ee(new Qt(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ee(new Qt(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ee(new Qt(.2,0,.6,4),i),[0,.3,0]],[new ee(new Qt(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ee(new Qt(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ee(new Qt(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ee(new br(.2,0),i)]],XY:[[new ee(new ot(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ee(new ot(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ee(new ot(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},C={START:[[new ee(new br(.01,2),s),null,null,null,"helper"]],END:[[new ee(new br(.01,2),s),null,null,null,"helper"]],DELTA:[[new yi(v(),s),null,null,null,"helper"]],X:[[new yi(u,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new yi(u,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new yi(u,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},P={XYZE:[[new ee(x(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new ee(x(.5,.5),r)]],Y:[[new ee(x(.5,.5),a),null,[0,0,-Math.PI/2]]],Z:[[new ee(x(.5,.5),o),null,[0,Math.PI/2,0]]],E:[[new ee(x(.75,1),d),null,[0,Math.PI/2,0]]]},b={AXIS:[[new yi(u,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},M={XYZE:[[new ee(new Wl(.25,10,8),i)]],X:[[new ee(new Rs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ee(new Rs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ee(new Rs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ee(new Rs(.75,.1,2,24),i)]]},D={X:[[new ee(p,r),[.5,0,0],[0,0,-Math.PI/2]],[new ee(y,r),[0,0,0],[0,0,-Math.PI/2]],[new ee(p,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ee(p,a),[0,.5,0]],[new ee(y,a)],[new ee(p,a),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ee(p,o),[0,0,.5],[Math.PI/2,0,0]],[new ee(y,o),[0,0,0],[Math.PI/2,0,0]],[new ee(p,o),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ee(new ot(.15,.15,.01),h),[.15,.15,0]]],YZ:[[new ee(new ot(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ee(new ot(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ee(new ot(.1,.1,.1),f.clone())]]},z={X:[[new ee(new Qt(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ee(new Qt(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ee(new Qt(.2,0,.6,4),i),[0,.3,0]],[new ee(new Qt(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ee(new Qt(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ee(new Qt(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ee(new ot(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ee(new ot(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ee(new ot(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ee(new ot(.2,.2,.2),i),[0,0,0]]]},B={X:[[new yi(u,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new yi(u,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new yi(u,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function X(Y){const q=new Ft;for(const Z in Y)for(let G=Y[Z].length;G--;){const te=Y[Z][G][0].clone(),fe=Y[Z][G][1],Ee=Y[Z][G][2],We=Y[Z][G][3],mt=Y[Z][G][4];te.name=Z,te.tag=mt,fe&&te.position.set(fe[0],fe[1],fe[2]),Ee&&te.rotation.set(Ee[0],Ee[1],Ee[2]),We&&te.scale.set(We[0],We[1],We[2]),te.updateMatrix();const $=te.geometry.clone();$.applyMatrix4(te.matrix),te.geometry=$,te.renderOrder=1/0,te.position.set(0,0,0),te.rotation.set(0,0,0),te.scale.set(1,1,1),q.add(te)}return q}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=X(I)),this.add(this.gizmo.rotate=X(P)),this.add(this.gizmo.scale=X(D)),this.add(this.picker.translate=X(A)),this.add(this.picker.rotate=X(M)),this.add(this.picker.scale=X(z)),this.add(this.helper.translate=X(C)),this.add(this.helper.rotate=X(b)),this.add(this.helper.scale=X(B)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:tl;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let s=[];s=s.concat(this.picker[this.mode].children),s=s.concat(this.gizmo[this.mode].children),s=s.concat(this.helper[this.mode].children);for(let r=0;r<s.length;r++){const a=s[r];a.visible=!0,a.rotation.set(0,0,0),a.position.copy(this.worldPosition);let o;if(this.camera.isOrthographicCamera?o=(this.camera.top-this.camera.bottom)/this.camera.zoom:o=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),a.scale.set(1,1,1).multiplyScalar(o*this.size/4),a.tag==="helper"){a.visible=!1,a.name==="AXIS"?(a.visible=!!this.axis,this.axis==="X"&&(Dt.setFromEuler(Wo.set(0,0,0)),a.quaternion.copy(i).multiply(Dt),Math.abs(Mt.copy(ya).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Y"&&(Dt.setFromEuler(Wo.set(0,0,Math.PI/2)),a.quaternion.copy(i).multiply(Dt),Math.abs(Mt.copy(ys).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Z"&&(Dt.setFromEuler(Wo.set(0,Math.PI/2,0)),a.quaternion.copy(i).multiply(Dt),Math.abs(Mt.copy(Sa).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="XYZE"&&(Dt.setFromEuler(Wo.set(0,Math.PI/2,0)),Mt.copy(this.rotationAxis),a.quaternion.setFromRotationMatrix(Bf.lookAt(Of,Mt,ys)),a.quaternion.multiply(Dt),a.visible=this.dragging),this.axis==="E"&&(a.visible=!1)):a.name==="START"?(a.position.copy(this.worldPositionStart),a.visible=this.dragging):a.name==="END"?(a.position.copy(this.worldPosition),a.visible=this.dragging):a.name==="DELTA"?(a.position.copy(this.worldPositionStart),a.quaternion.copy(this.worldQuaternionStart),cn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),cn.applyQuaternion(this.worldQuaternionStart.clone().invert()),a.scale.copy(cn),a.visible=this.dragging):(a.quaternion.copy(i),this.dragging?a.position.copy(this.worldPositionStart):a.position.copy(this.worldPosition),this.axis&&(a.visible=this.axis.search(a.name)!==-1));continue}a.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(a.name==="X"&&Math.abs(Mt.copy(ya).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Y"&&Math.abs(Mt.copy(ys).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Z"&&Math.abs(Mt.copy(Sa).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XY"&&Math.abs(Mt.copy(Sa).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="YZ"&&Math.abs(Mt.copy(ya).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XZ"&&Math.abs(Mt.copy(ys).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1)):this.mode==="rotate"&&(Xo.copy(i),Mt.copy(this.eye).applyQuaternion(Dt.copy(i).invert()),a.name.search("E")!==-1&&a.quaternion.setFromRotationMatrix(Bf.lookAt(this.eye,Of,ys)),a.name==="X"&&(Dt.setFromAxisAngle(ya,Math.atan2(-Mt.y,Mt.z)),Dt.multiplyQuaternions(Xo,Dt),a.quaternion.copy(Dt)),a.name==="Y"&&(Dt.setFromAxisAngle(ys,Math.atan2(Mt.x,Mt.z)),Dt.multiplyQuaternions(Xo,Dt),a.quaternion.copy(Dt)),a.name==="Z"&&(Dt.setFromAxisAngle(Sa,Math.atan2(Mt.y,Mt.x)),Dt.multiplyQuaternions(Xo,Dt),a.quaternion.copy(Dt))),a.visible=a.visible&&(a.name.indexOf("X")===-1||this.showX),a.visible=a.visible&&(a.name.indexOf("Y")===-1||this.showY),a.visible=a.visible&&(a.name.indexOf("Z")===-1||this.showZ),a.visible=a.visible&&(a.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),a.material._color=a.material._color||a.material.color.clone(),a.material._opacity=a.material._opacity||a.material.opacity,a.material.color.copy(a.material._color),a.material.opacity=a.material._opacity,this.enabled&&this.axis&&(a.name===this.axis||this.axis.split("").some(function(l){return a.name===l}))&&(a.material.color.setHex(16776960),a.material.opacity=1)}super.updateMatrixWorld(e)}}class iM extends ee{constructor(){super(new Ii(1e5,1e5,2,2),new ia({visible:!1,wireframe:!0,side:ai,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),qo.copy(ya).applyQuaternion(t==="local"?this.worldQuaternion:tl),ma.copy(ys).applyQuaternion(t==="local"?this.worldQuaternion:tl),ga.copy(Sa).applyQuaternion(t==="local"?this.worldQuaternion:tl),Mt.copy(ma),this.mode){case"translate":case"scale":switch(this.axis){case"X":Mt.copy(this.eye).cross(qo),Qn.copy(qo).cross(Mt);break;case"Y":Mt.copy(this.eye).cross(ma),Qn.copy(ma).cross(Mt);break;case"Z":Mt.copy(this.eye).cross(ga),Qn.copy(ga).cross(Mt);break;case"XY":Qn.copy(ga);break;case"YZ":Qn.copy(qo);break;case"XZ":Mt.copy(ga),Qn.copy(ma);break;case"XYZ":case"E":Qn.set(0,0,0);break}break;case"rotate":default:Qn.set(0,0,0)}Qn.length()===0?this.quaternion.copy(this.cameraQuaternion):(kf.lookAt(cn.set(0,0,0),Qn,Mt),this.quaternion.setFromRotationMatrix(kf)),super.updateMatrixWorld(e)}}const sM=[{name:"Institutional white",hex:"#F8F8F8"},{name:"Medium stone grey",hex:"#A3A2A5"},{name:"Dark stone grey",hex:"#635F62"},{name:"Really black",hex:"#111111"},{name:"Bright red",hex:"#C4281C"},{name:"Bright orange",hex:"#DA8541"},{name:"Bright yellow",hex:"#F5CD30"},{name:"Bright green",hex:"#4B974B"},{name:"Lime green",hex:"#00FF00"},{name:"Bright blue",hex:"#0D69AC"},{name:"Electric blue",hex:"#0989CF"},{name:"Toothpaste",hex:"#00FFFF"},{name:"Hot pink",hex:"#FF00BF"},{name:"Royal purple",hex:"#6225D1"},{name:"Reddish brown",hex:"#694028"},{name:"Brick yellow",hex:"#D7C59A"},{name:"Light orange",hex:"#EAB892"},{name:"Neon orange",hex:"#D5733D"}];function Gp(n=1,e=1,t=!1){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d");r.fillStyle=t?"#c8c8c8":"#efefef",r.fillRect(0,0,128,128),r.strokeStyle="rgba(0,0,0,0.12)",r.lineWidth=3,r.strokeRect(1.5,1.5,125,125);const a=128/2,o=128/2,l=128*.28;r.beginPath(),r.arc(a+2,o+3,l+2,0,Math.PI*2),r.fillStyle="rgba(0,0,0,0.18)",r.fill(),r.beginPath(),r.arc(a,o,l,0,Math.PI*2),r.fillStyle=t?"#d6d6d6":"#ffffff",r.fill(),r.lineWidth=2,r.strokeStyle="rgba(255,255,255,0.6)",r.stroke();const c=new Js(s);return c.wrapS=$a,c.wrapT=$a,c.repeat.set(n,e),c.colorSpace=qt,c.anisotropy=4,c}function Wp(n="#F5CD30",e="smile"){const s=document.createElement("canvas");s.width=512,s.height=256;const r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,256);const a=256,o=128;e==="smile"?(r.fillStyle="#111111",r.beginPath(),r.ellipse(a-28,o-16,7,13,0,0,Math.PI*2),r.ellipse(a+28,o-16,7,13,0,0,Math.PI*2),r.fill(),r.fillStyle="#ffffff",r.beginPath(),r.arc(a-30,o-22,2.5,0,Math.PI*2),r.arc(a+26,o-22,2.5,0,Math.PI*2),r.fill(),r.strokeStyle="#111111",r.lineWidth=7,r.lineCap="round",r.beginPath(),r.arc(a,o+4,30,.22*Math.PI,.78*Math.PI),r.stroke()):e==="shocked"?(r.fillStyle="#ffffff",r.strokeStyle="#111111",r.lineWidth=4,r.beginPath(),r.arc(a-28,o-18,15,0,Math.PI*2),r.fill(),r.stroke(),r.beginPath(),r.arc(a+28,o-18,15,0,Math.PI*2),r.fill(),r.stroke(),r.fillStyle="#111111",r.beginPath(),r.arc(a-28,o-18,5,0,Math.PI*2),r.arc(a+28,o-18,5,0,Math.PI*2),r.fill(),r.beginPath(),r.ellipse(a,o+26,13,18,0,0,Math.PI*2),r.fill()):e==="angry"?(r.fillStyle="#111111",r.beginPath(),r.ellipse(a-26,o-10,7,11,0,0,Math.PI*2),r.ellipse(a+26,o-10,7,11,0,0,Math.PI*2),r.fill(),r.strokeStyle="#111111",r.lineWidth=7,r.lineCap="round",r.beginPath(),r.moveTo(a-42,o-34),r.lineTo(a-12,o-22),r.moveTo(a+42,o-34),r.lineTo(a+12,o-22),r.stroke(),r.beginPath(),r.arc(a,o+40,26,1.2*Math.PI,1.8*Math.PI),r.stroke()):e==="cool"&&(r.fillStyle="#111111",r.fillRect(a-52,o-30,44,24),r.fillRect(a+8,o-30,44,24),r.fillRect(a-10,o-24,20,6),r.fillStyle="rgba(255,255,255,0.4)",r.fillRect(a-46,o-26,12,5),r.fillRect(a+14,o-26,12,5),r.strokeStyle="#111111",r.lineWidth=6,r.lineCap="round",r.beginPath(),r.arc(a,o+8,24,.15*Math.PI,.72*Math.PI),r.stroke());const l=new Js(s);return l.colorSpace=qt,l}function rM(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#1E293B",e.fillRect(0,0,256,256),e.fillStyle="#94A3B8",e.beginPath(),e.moveTo(92,0),e.lineTo(164,0),e.lineTo(128,70),e.closePath(),e.fill(),e.fillStyle="#CBD5E1",e.fillRect(124,65,8,191),e.fillStyle="#0F172A",e.fillRect(36,150,56,10),e.fillRect(164,150,56,10),e.strokeStyle="#E2E8F0",e.lineWidth=4,e.strokeRect(156,48,26,26);const t=new Js(n);return t.colorSpace=qt,t}function aM(n="#2E4057"){const e=document.createElement("canvas");e.width=128,e.height=256;const t=e.getContext("2d");t.fillStyle=n,t.fillRect(0,0,128,212),t.fillStyle="rgba(0,0,0,0.18)",t.fillRect(62,0,4,212),t.fillStyle="#111827",t.fillRect(0,212,128,28),t.fillStyle="#F8FAFC",t.fillRect(0,240,128,16);const i=new Js(e);return i.colorSpace=qt,i}function Xp(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");t.fillStyle="#A3A2A5",t.fillRect(0,0,256,256),t.strokeStyle="#FFFFFF",t.lineWidth=14,t.beginPath(),t.arc(128,128,86,0,Math.PI*2),t.stroke(),t.fillStyle="#FFFFFF",t.beginPath();for(let s=0;s<8;s++){const r=s*Math.PI/4,a=s%2===0?60:24,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;s===0?t.moveTo(o,l):t.lineTo(o,l)}t.closePath(),t.fill();const i=new Js(e);return i.colorSpace=qt,i}function qp(n="Subscribe!"){const e=document.createElement("canvas");e.width=512,e.height=160;const t=e.getContext("2d");t.clearRect(0,0,512,160);const i=16,s=16,r=480,a=104,o=24;t.fillStyle="#ffffff",t.strokeStyle="#1f2937",t.lineWidth=6,t.beginPath(),t.moveTo(i+o,s),t.lineTo(i+r-o,s),t.quadraticCurveTo(i+r,s,i+r,s+o),t.lineTo(i+r,s+a-o),t.quadraticCurveTo(i+r,s+a,i+r-o,s+a),t.lineTo(280,s+a),t.lineTo(256,s+a+28),t.lineTo(232,s+a),t.lineTo(i+o,s+a),t.quadraticCurveTo(i,s+a,i,s+a-o),t.lineTo(i,s+o),t.quadraticCurveTo(i,s,i+o,s),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#111827",t.font='bold 40px "Segoe UI", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n.slice(0,24),256,s+a/2);const l=new Js(e);return l.colorSpace=qt,l}function Yp(n="BLOX BURGERS",e="#C4281C",t="#F5CD30"){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.fillStyle=e,s.fillRect(0,0,512,128),s.strokeStyle=t,s.lineWidth=8,s.strokeRect(6,6,500,116),s.fillStyle=t,s.font='900 54px "Segoe UI", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,256,66);const r=new Js(i);return r.colorSpace=qt,r}const zf={Block:{size:[4,1,2],color:"#A3A2A5"},Sphere:{size:[4,4,4],color:"#A3A2A5"},Wedge:{size:[4,2,4],color:"#A3A2A5"},Cylinder:{size:[2,4,2],color:"#A3A2A5"},CornerWedge:{size:[2,2,2],color:"#A3A2A5"}};function oM(){const n=new Vt,e=new Float32Array([-.5,-.5,-.5,.5,-.5,-.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,-.5,-.5,.5,-.5,.5,.5,-.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5,-.5,.5,-.5,.5,.5,.5,-.5,-.5,-.5,-.5,-.5,-.5,.5,-.5,.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5]);return n.setAttribute("position",new pn(e,3)),n.computeVertexNormals(),n}function lM(){const n=new Vt,e=new Float32Array([-.5,-.5,-.5,.5,-.5,-.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,-.5,-.5,-.5,-.5,-.5,-.5,.5,.5,.5,-.5]);return n.setAttribute("position",new pn(e,3)),n.computeVertexNormals(),n}function $p(n="#A3A2A5",e="Plastic",t=0,i=[2,2]){const s=new ze(n),r=Math.max(.05,1-t),a=t>0||e==="Glass";if(e==="Neon")return new Yn({color:s,emissive:s,emissiveIntensity:1.4,roughness:.2,metalness:0,transparent:a,opacity:r});if(e==="Glass")return new CS({color:s,roughness:.08,metalness:.05,transparent:!0,opacity:Math.min(r,.45)});if(e==="Metal")return new Yn({color:s,roughness:.28,metalness:.85,transparent:a,opacity:r});if(e==="SmoothPlastic")return new Yn({color:s,roughness:.35,metalness:.05,transparent:a,opacity:r});const o=Gp(i[0],i[1],!1);return new Yn({color:s,map:o,roughness:.55,metalness:.04,transparent:a,opacity:r})}let jp=1;function Me(n="Block",e={}){const t=zf[n]||zf.Block,i=e.size||[...t.size],s=e.color||t.color,r=e.material||"Plastic",a=e.transparency??0;let o;n==="Sphere"?o=new Wl(.5,28,20):n==="Cylinder"?o=new Qt(.5,.5,1,28):n==="Wedge"?o=oM():n==="CornerWedge"?o=lM():o=new ot(1,1,1);const l=$p(s,r,a,[Math.max(1,i[0]),Math.max(1,i[2])]),c=new ee(o,l);c.scale.set(i[0],i[1],i[2]),c.castShadow=!0,c.receiveShadow=!0;const h=e.name||`${n}${jp++}`;return c.name=h,c.userData={isRobloxObject:!0,className:n==="Wedge"?"WedgePart":n==="CornerWedge"?"CornerWedgePart":"Part",shape:n,brickColor:s,materialType:r,transparency:a,anchored:e.anchored??!0,studSize:[...i]},e.position?c.position.set(e.position[0],e.position[1],e.position[2]):c.position.set(0,i[1]/2,0),c}function Xl(n="Subscribe!",e=[0,6.5,0]){const t=qp(n),i=new Fp({map:t,transparent:!0}),s=new AS(i);return s.scale.set(4.5,1.4,1),s.position.set(e[0],e[1],e[2]),s.name=`TextBubble_${jp++}`,s.userData={isRobloxObject:!0,className:"BillboardGui",shape:"TextBubble",bubbleText:n,brickColor:"#FFFFFF",materialType:"SmoothPlastic",transparency:0},s}let cM=1;const Hf={Noob:{name:"Noob",head:"#F5CD30",torso:"#0D69AC",leftArm:"#F5CD30",rightArm:"#F5CD30",leftLeg:"#A4BD47",rightLeg:"#A4BD47",hair:null,clothing:"classic",face:"smile"},Bacon:{name:"BaconHair",head:"#EAB892",torso:"#1E293B",leftArm:"#1E293B",rightArm:"#1E293B",leftLeg:"#2E4057",rightLeg:"#2E4057",hair:"#694028",clothing:"bacon",face:"smile"},Dummy:{name:"Dummy",head:"#A3A2A5",torso:"#A3A2A5",leftArm:"#A3A2A5",rightArm:"#A3A2A5",leftLeg:"#A3A2A5",rightLeg:"#A3A2A5",hair:null,clothing:"classic",face:"smile"}};function hM(){const n=[new ge(0,-.6),new ge(.42,-.6),new ge(.55,-.52),new ge(.6,-.36),new ge(.6,.36),new ge(.55,.52),new ge(.42,.6),new ge(0,.6)],e=new Mu(n,28);return e.rotateY(Math.PI),e}function uM(n="#694028"){const e=new It;e.name="PalHair";const t=new Yn({color:new ze(n),roughness:.72,metalness:.02}),i=new ee(new ot(1.28,.42,1.28),t);i.position.set(0,.48,-.04),i.castShadow=!0,e.add(i);const s=new ee(new ot(1.26,.75,.32),t);s.position.set(0,.14,-.54),s.castShadow=!0,e.add(s);const r=new ee(new ot(.22,.55,.75),t);r.position.set(-.58,.25,-.15);const a=new ee(new ot(.22,.55,.75),t);return a.position.set(.58,.25,-.15),e.add(r,a),[{pos:[-.36,.74,.35],rot:[.35,0,.2],scale:[.36,.34,.48]},{pos:[0,.78,.38],rot:[.4,0,-.05],scale:[.38,.38,.52]},{pos:[.36,.73,.32],rot:[.3,0,-.22],scale:[.34,.32,.46]},{pos:[-.22,.76,-.15],rot:[-.2,0,.15],scale:[.42,.36,.48]},{pos:[.24,.75,-.18],rot:[-.25,0,-.15],scale:[.42,.34,.48]}].forEach(l=>{const c=new ee(new Eu(.5,1,4),t);c.position.set(...l.pos),c.rotation.set(...l.rot),c.scale.set(...l.scale),c.castShadow=!0,e.add(c)}),e}function vi(n,e=null){return new Yn({color:e?16777215:new ze(n),map:e||null,roughness:.45,metalness:.04})}function Zp(n,e="smile"){var s;if(!((s=n==null?void 0:n.userData)!=null&&s.isR6Rig))return;n.userData.faceType=e;const t=n.userData.limbs.Head,i=t.userData.brickColor||"#F5CD30";t.material.map=Wp(i,e),t.material.needsUpdate=!0}function ss(n="Noob",e=[0,0,0]){const t=Hf[n]||Hf.Noob,i=new It;i.name=`${t.name}_${cM++}`,i.position.set(e[0],e[1],e[2]),i.userData={isRobloxObject:!0,isR6Rig:!0,className:"Model",rigPreset:n,faceType:t.face||"smile",activeAnim:"idle",animSpeed:1,limbs:{}};let s;if(t.clothing==="bacon"){const x=rM(),v=vi(t.torso),I=vi("#ffffff",x);s=[v,v,v,v,I,v]}else s=vi(t.torso);const r=new ee(new ot(2,2,1),s);r.position.set(0,3,0),r.name="Torso",r.castShadow=!0,r.receiveShadow=!0,r.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:t.torso,materialType:"SmoothPlastic"},i.add(r),i.userData.limbs.Torso=r;const a=Wp(t.head,t.face||"smile"),o=new Yn({map:a,roughness:.38,metalness:.04}),l=new ee(hM(),o);l.position.set(0,4.6,0),l.name="Head",l.castShadow=!0,l.receiveShadow=!0,l.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:t.head,materialType:"SmoothPlastic"},i.add(l),i.userData.limbs.Head=l,t.hair&&l.add(uM(t.hair));const c=x=>(t.clothing==="bacon",vi(x)),h=new It;h.position.set(-1.5,3.85,0),h.name="LeftArm",h.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:t.leftArm,materialType:"SmoothPlastic"};const f=new ee(new ot(1,2,1),c(t.leftArm));if(f.position.set(0,-.85,0),f.castShadow=!0,f.receiveShadow=!0,f.userData={redirectSelect:h},h.add(f),t.clothing==="bacon"){const x=new ee(new ot(1.01,.45,1.01),vi(t.head));x.position.set(0,-1.65,0),x.userData={redirectSelect:h},h.add(x)}i.add(h),i.userData.limbs.LeftArm=h;const d=new It;d.position.set(1.5,3.85,0),d.name="RightArm",d.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:t.rightArm,materialType:"SmoothPlastic"};const m=new ee(new ot(1,2,1),c(t.rightArm));if(m.position.set(0,-.85,0),m.castShadow=!0,m.receiveShadow=!0,m.userData={redirectSelect:d},d.add(m),t.clothing==="bacon"){const x=new ee(new ot(1.01,.45,1.01),vi(t.head));x.position.set(0,-1.65,0),x.userData={redirectSelect:d},d.add(x)}i.add(d),i.userData.limbs.RightArm=d;const g=t.clothing==="bacon"?aM(t.leftLeg):null,_=new It;_.position.set(-.5,2,0),_.name="LeftLeg",_.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:t.leftLeg,materialType:"SmoothPlastic"};const p=new ee(new ot(1,2,1),vi(t.leftLeg,g));p.position.set(0,-1,0),p.castShadow=!0,p.receiveShadow=!0,p.userData={redirectSelect:_},_.add(p),i.add(_),i.userData.limbs.LeftLeg=_;const u=new It;u.position.set(.5,2,0),u.name="RightLeg",u.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:t.rightLeg,materialType:"SmoothPlastic"};const y=new ee(new ot(1,2,1),vi(t.rightLeg,g));return y.position.set(0,-1,0),y.castShadow=!0,y.receiveShadow=!0,y.userData={redirectSelect:u},u.add(y),i.add(u),i.userData.limbs.RightLeg=u,i}function Tu(n,e,t=null){var f;if(!((f=n==null?void 0:n.userData)!=null&&f.isR6Rig))return;const i=n.userData.activeAnim||"idle",{Head:s,Torso:r,LeftArm:a,RightArm:o,LeftLeg:l,RightLeg:c}=n.userData.limbs,h=d=>!t||!t.has(d.uuid);if(h(s)&&s.rotation.set(0,0,0),h(r)&&(r.rotation.set(0,0,0),r.position.y=3),h(a)&&a.rotation.set(0,0,0),h(o)&&o.rotation.set(0,0,0),h(l)&&l.rotation.set(0,0,0),h(c)&&c.rotation.set(0,0,0),i==="idle"){const d=Math.sin(e*2.2)*.04;h(a)&&(a.rotation.z=-.05-d),h(o)&&(o.rotation.z=.05+d),h(s)&&(s.rotation.y=Math.sin(e*.9)*.08)}else if(i==="walk"){const d=Math.sin(e*7);h(l)&&(l.rotation.x=d*.65),h(c)&&(c.rotation.x=-d*.65),h(a)&&(a.rotation.x=-d*.55),h(o)&&(o.rotation.x=d*.55),h(r)&&(r.position.y=3+Math.abs(Math.cos(e*7))*.12)}else if(i==="run"){const d=Math.sin(e*12);h(l)&&(l.rotation.x=d*1.05),h(c)&&(c.rotation.x=-d*1.05),h(a)&&(a.rotation.x=-d*.95),h(o)&&(o.rotation.x=d*.95),h(r)&&(r.rotation.x=.15,r.position.y=3+Math.abs(Math.cos(e*12))*.22)}else if(i==="jump"){const d=Math.abs(Math.sin(e*4));h(r)&&(r.position.y=3+d*1.2),h(s)&&(s.position.y=4.6+d*1.2),h(a)&&(a.rotation.x=-2.4*d),h(o)&&(o.rotation.x=-2.4*d),h(l)&&(l.rotation.x=.35*d),h(c)&&(c.rotation.x=-.25*d)}else if(i==="wave")h(o)&&(o.rotation.z=2.6,o.rotation.x=Math.sin(e*8)*.35),h(s)&&(s.rotation.z=.12);else if(i==="dance"){const d=Math.sin(e*8);h(r)&&(r.rotation.y=d*.35,r.position.y=3+Math.abs(d)*.25),h(a)&&(a.rotation.z=-1.2+d*.6),h(o)&&(o.rotation.z=1.2+d*.6),h(l)&&(l.rotation.x=d*.4),h(c)&&(c.rotation.x=-d*.4)}else i==="ragdoll"&&(h(r)&&(r.rotation.x=1.45,r.position.y=.8),h(s)&&(s.position.y=1.2),h(a)&&(a.rotation.z=-1.2),h(o)&&(o.rotation.z=1.1),h(l)&&(l.rotation.x=1.3),h(c)&&(c.rotation.x=1.5));i!=="jump"&&i!=="ragdoll"&&h(s)&&(s.position.y=4.6+(r.position.y-3))}let vs=1;function Si(n,e=[0,0,0]){const[t,i,s]=e;if(n==="kill-brick")return Me("Block",{name:`KillBrick_${vs++}`,size:[8,1,4],color:"#FF0000",material:"Neon",position:[t,i+.5,s]});if(n==="spawn-pad"){const r=Me("Block",{name:`SpawnLocation_${vs++}`,size:[12,1,12],color:"#A3A2A5",material:"SmoothPlastic",position:[t,i+.5,s]}),a=new Yn({map:Xp(),roughness:.4}),o=new ee(new Ii(.92,.92),a);return o.rotation.x=-Math.PI/2,o.position.y=.505,r.add(o),r.userData.className="SpawnLocation",r}if(n==="obby-stage"){const r=new It;r.name=`ObbyStage_${vs++}`,r.position.set(t,i,s),r.userData={isRobloxObject:!0,className:"Model"};const a=["#00A2FF","#F5CD30","#4B974B","#FF00BF"];for(let o=0;o<4;o++){const l=Me("Block",{name:`Platform_${o+1}`,size:[6,1,6],color:a[o%a.length],material:"Plastic",position:[0,.5+o*1.5,-o*8]});r.add(l)}return r}if(n==="stairs"){const r=new It;r.name=`StudStairs_${vs++}`,r.position.set(t,i,s),r.userData={isRobloxObject:!0,className:"Model"};for(let a=0;a<6;a++){const o=Me("Block",{name:`Step_${a+1}`,size:[6,1,2],color:"#A3A2A5",material:"Plastic",position:[0,.5+a*1,-a*2]});r.add(o)}return r}if(n==="tree-prop"){const r=new It;r.name=`ClassicTree_${vs++}`,r.position.set(t,i,s),r.userData={isRobloxObject:!0,className:"Model"};const a=Me("Block",{name:"Trunk",size:[2,6,2],color:"#694028",material:"Plastic",position:[0,3,0]}),o=Me("Block",{name:"Leaves",size:[6,5,6],color:"#4B974B",material:"Plastic",position:[0,8.5,0]});return r.add(a,o),r}if(n==="house-prop"){const r=new It;r.name=`MiniHouse_${vs++}`,r.position.set(t,i,s),r.userData={isRobloxObject:!0,className:"Model"};const a=Me("Block",{name:"Floor",size:[14,1,12],color:"#A3A2A5",position:[0,.5,0]}),o=Me("Block",{name:"BackWall",size:[14,8,1],color:"#F8F8F8",material:"SmoothPlastic",position:[0,5,-5.5]}),l=Me("Block",{name:"LeftWall",size:[1,8,12],color:"#F8F8F8",material:"SmoothPlastic",position:[-6.5,5,0]}),c=Me("Block",{name:"RightWall",size:[1,8,12],color:"#F8F8F8",material:"SmoothPlastic",position:[6.5,5,0]}),h=Me("Wedge",{name:"Roof",size:[15,4,13],color:"#C4281C",material:"Plastic",position:[0,11,0]});return r.add(a,o,l,c,h),r}if(n==="car-prop"){const r=new It;r.name=`BlockyCar_${vs++}`,r.position.set(t,i,s),r.userData={isRobloxObject:!0,className:"Model"};const a=Me("Block",{name:"Chassis",size:[5,1.5,9],color:"#0D69AC",material:"SmoothPlastic",position:[0,1.5,0]}),o=Me("Block",{name:"Cabin",size:[4.4,2,4.5],color:"#A3A2A5",material:"Glass",position:[0,3.25,-.5]});return r.add(a,o),[[-2.6,1,2.8],[2.6,1,2.8],[-2.6,1,-2.8],[2.6,1,-2.8]].forEach((c,h)=>{const f=Me("Cylinder",{name:`Wheel_${h+1}`,size:[2,.8,2],color:"#111111",material:"SmoothPlastic",position:c});f.rotation.z=Math.PI/2,r.add(f)}),r}return Me("Block",{position:[t,i+.5,s]})}function Au(n,e,t,i=[10,2.5,.5],s=[0,8,0]){const r=Me("Block",{name:`Sign_${n}`,size:i,color:e,material:"SmoothPlastic",position:s}),a=new ee(new Ii(1,1),new ia({map:Yp(n,e,t)}));return a.position.z=.51,r.add(a),r}function Yo(n,e,t=0){const i=new It;i.name="StreetLight",i.position.set(n,0,e),i.rotation.y=t,i.userData={isRobloxObject:!0,className:"Model"};const s=Me("Cylinder",{name:"Pole",size:[.6,12,.6],color:"#33363A",material:"Metal",position:[0,6,0]}),r=Me("Block",{name:"Arm",size:[.5,.5,3],color:"#33363A",material:"Metal",position:[0,11.8,1.2]}),a=Me("Block",{name:"Bulb",size:[.9,.4,1.2],color:"#FFF3B0",material:"Neon",position:[0,11.4,2.3]});return i.add(s,r,a),i}function Vf(n,e,t=0){const i=new It;i.name="TrafficLight",i.position.set(n,0,e),i.rotation.y=t,i.userData={isRobloxObject:!0,className:"Model"};const s=Me("Cylinder",{name:"Pole",size:[.6,11,.6],color:"#222222",material:"Metal",position:[0,5.5,0]}),r=Me("Block",{name:"Housing",size:[1.4,3.6,1.2],color:"#1A1A1A",material:"SmoothPlastic",position:[0,9.5,.8]}),a=Me("Sphere",{name:"Red",size:[.7,.7,.4],color:"#FF0000",material:"Neon",position:[0,10.5,1.35]}),o=Me("Sphere",{name:"Yellow",size:[.7,.7,.4],color:"#FFCC00",material:"Neon",position:[0,9.5,1.35]}),l=Me("Sphere",{name:"Green",size:[.7,.7,.4],color:"#00FF44",material:"Neon",position:[0,8.5,1.35]});return i.add(s,r,a,o,l),i}function dM(n,e){const t=new It;t.name="BloxBurgers",t.position.set(n,.4,e),t.userData={isRobloxObject:!0,className:"Model"};const i=Me("Block",{name:"Foundation",size:[22,1,16],color:"#A3A2A5",position:[0,.5,0]}),s=Me("Block",{name:"BackWall",size:[22,10,1],color:"#F5CD30",material:"SmoothPlastic",position:[0,6,-7.5]}),r=Me("Block",{name:"LeftWall",size:[1,10,16],color:"#C4281C",material:"SmoothPlastic",position:[-10.5,6,0]}),a=Me("Block",{name:"RightWall",size:[1,10,16],color:"#C4281C",material:"SmoothPlastic",position:[10.5,6,0]}),o=Me("Block",{name:"Roof",size:[23,1.5,17],color:"#C4281C",material:"Plastic",position:[0,11.75,0]}),l=Me("Block",{name:"GlassFront",size:[14,7,.4],color:"#93C5FD",material:"Glass",position:[-2.5,4.5,7.6]}),c=Me("Block",{name:"Door",size:[4,7,.6],color:"#3B82F6",material:"Glass",position:[7,4.5,7.6]}),h=Me("Block",{name:"Counter",size:[14,2.5,2],color:"#F8F8F8",material:"SmoothPlastic",position:[-2,2.25,-2]}),f=Au("BLOX BURGERS","#C4281C","#F5CD30",[14,3,.6],[0,14,8.2]);return t.add(i,s,r,a,o,l,c,h,f),t}function fM(n,e){const t=new It;t.name="RobloxBank",t.position.set(n,.4,e),t.userData={isRobloxObject:!0,className:"Model"};const i=Me("Block",{name:"TowerBody",size:[20,26,18],color:"#E2E8F0",material:"SmoothPlastic",position:[0,13,0]}),s=Me("Block",{name:"RoofTrim",size:[21,1.5,19],color:"#F5CD30",material:"Metal",position:[0,26.5,0]}),r=Me("Block",{name:"EntranceGlass",size:[8,7,1],color:"#38BDF8",material:"Glass",position:[0,3.5,9.1]}),a=Au("ROBLOX BANK","#1E293B","#F5CD30",[14,3,.6],[0,23,9.3]);t.add(i,s,r,a);for(let o=1;o<=3;o++)for(let l=-1;l<=1;l++){const c=Me("Block",{name:`Window_${o}_${l}`,size:[4,3.2,.4],color:"#60A5FA",material:"Glass",position:[l*6,6+o*4.5,9.1]});t.add(c)}return t}function pM(n,e){const t=new It;t.name="PoliceStation",t.position.set(n,.4,e),t.userData={isRobloxObject:!0,className:"Model"};const i=Me("Block",{name:"Building",size:[20,12,16],color:"#F8FAFC",material:"SmoothPlastic",position:[0,6,0]}),s=Me("Block",{name:"BlueStripe",size:[20.4,2,16.4],color:"#0D69AC",material:"SmoothPlastic",position:[0,10,0]}),r=Me("Block",{name:"Door",size:[5,6.5,.5],color:"#38BDF8",material:"Glass",position:[0,3.25,8.1]}),a=Au("POLICE","#0D69AC","#FFFFFF",[10,2.5,.6],[0,13.5,7.5]),o=Me("Block",{name:"SirenBlue",size:[1.5,1,1.5],color:"#0066FF",material:"Neon",position:[-2,12.5,6]}),l=Me("Block",{name:"SirenRed",size:[1.5,1,1.5],color:"#FF0000",material:"Neon",position:[2,12.5,6]});return t.add(i,s,r,a,o,l),t}function mM(n,e){const t=new It;t.name="CityFountain",t.position.set(n,.4,e),t.userData={isRobloxObject:!0,className:"Model"};const i=Me("Cylinder",{name:"Basin",size:[10,1.5,10],color:"#CBD5E1",material:"SmoothPlastic",position:[0,.75,0]}),s=Me("Cylinder",{name:"Water",size:[8.8,1.2,8.8],color:"#00A2FF",material:"Glass",position:[0,1,0]}),r=Me("Cylinder",{name:"Pillar",size:[2,5,2],color:"#E2E8F0",material:"SmoothPlastic",position:[0,2.5,0]}),a=Me("Sphere",{name:"WaterOrb",size:[2.2,2.2,2.2],color:"#00FFFF",material:"Neon",position:[0,5.5,0]});return t.add(i,s,r,a),t}function Kp(){const n=new It;n.name="RobloxCity",n.userData={isRobloxObject:!0,className:"Model"};const e=Me("Block",{name:"Road_NS",size:[16,.2,160],color:"#2B2D30",material:"SmoothPlastic",position:[0,.1,0]}),t=Me("Block",{name:"Road_EW",size:[160,.2,16],color:"#2B2D30",material:"SmoothPlastic",position:[0,.11,0]});n.add(e,t);for(let l=-72;l<=72;l+=12)Math.abs(l)<12||(n.add(Me("Block",{name:`LineNS_${l}`,size:[.5,.05,5],color:"#F8F8F8",material:"SmoothPlastic",position:[0,.23,l]})),n.add(Me("Block",{name:`LineEW_${l}`,size:[5,.05,.5],color:"#F8F8F8",material:"SmoothPlastic",position:[l,.23,0]})));[{name:"Sidewalk_NW",x:-44,z:-44},{name:"Sidewalk_NE",x:44,z:-44},{name:"Sidewalk_SW",x:-44,z:44},{name:"Sidewalk_SE",x:44,z:44}].forEach(l=>{n.add(Me("Block",{name:l.name,size:[70,.4,70],color:"#9CA3AF",material:"Plastic",position:[l.x,.2,l.z]}))}),n.add(dM(-26,-24)),n.add(fM(26,-26));const s=pM(-26,26);s.rotation.y=Math.PI,n.add(s);const r=Si("house-prop",[26,.4,24]);r.rotation.y=Math.PI,n.add(r),n.add(mM(42,18)),n.add(Si("spawn-pad",[0,.2,14])),n.add(Yo(-10,-14,Math.PI/2)),n.add(Yo(10,-14,-Math.PI/2)),n.add(Yo(-10,14,Math.PI/2)),n.add(Yo(10,14,-Math.PI/2)),n.add(Vf(-9.5,-9.5,0)),n.add(Vf(9.5,9.5,Math.PI));const a=Si("car-prop",[5,.2,-22]);n.add(a);const o=Si("car-prop",[-22,.2,-4.5]);return o.rotation.y=Math.PI/2,n.add(o),n.add(Si("tree-prop",[-42,.4,-20])),n.add(Si("tree-prop",[44,.4,-18])),n.add(Si("tree-prop",[-42,.4,22])),n.add(Si("tree-prop",[18,.4,40])),n}const Bc=["linear","ease-in","ease-out","hold"];function gM(n,e="linear"){const t=Math.max(0,Math.min(1,n));return e==="hold"?0:e==="ease-in"?t*t:e==="ease-out"?1-(1-t)*(1-t):t}class _M{constructor(){this.tracks=new Map,this.objectMap=new Map,this.duration=30}setDuration(e){const t=Math.max(1,Math.min(600,Number(e)||30));return this.duration=Number(t.toFixed(2)),this.duration}hasTrack(e){if(!e)return!1;const t=this.tracks.get(e.uuid);return!!(t&&t.length>0)}addKeyframe(e,t,i={}){var m;if(!e)return null;this.objectMap.set(e.uuid,e);const s=this.tracks.get(e.uuid)||[],r=Number(Math.max(0,Math.min(this.duration,t)).toFixed(2)),a=s.findIndex(g=>Math.abs(g.time-r)<.03),o=a>=0?s[a].easing:"linear",l=Bc.includes(i.easing)?i.easing:o,c=(m=e.userData)!=null&&m.isR6Rig?i.animState??e.userData.activeAnim??"idle":i.animState??null,h=i.visible!==void 0?!!i.visible:!!e.visible,f={time:r,pos:e.position.clone(),quat:e.quaternion.clone(),scale:e.scale.clone(),easing:l,animState:c,visible:h};let d;return a>=0?(s[a]=f,d=a):(s.push(f),s.sort((g,_)=>g.time-_.time),d=s.indexOf(f)),this.tracks.set(e.uuid,s),{key:f,index:d}}updateKeyframe(e,t,i={}){var a;if(!e)return null;const s=this.tracks.get(e.uuid);if(!s||!s[t])return null;const r=s[t];return i.easing&&Bc.includes(i.easing)&&(r.easing=i.easing),i.visible!==void 0&&(r.visible=!!i.visible),i.animState!==void 0&&((a=e.userData)!=null&&a.isR6Rig)&&(r.animState=i.animState),i.time!==void 0?(r.time=Number(Math.max(0,Math.min(this.duration,Number(i.time)||0)).toFixed(2)),s.sort((o,l)=>o.time-l.time),s.indexOf(r)):t}deleteKeyframe(e,t){if(!e)return!1;const i=this.tracks.get(e.uuid);return!i||t<0||t>=i.length?!1:(i.splice(t,1),i.length===0&&this.tracks.delete(e.uuid),!0)}deleteKeyframeAt(e,t){if(!e)return!1;const i=this.tracks.get(e.uuid);if(!i)return!1;const s=i.findIndex(r=>Math.abs(r.time-t)<.03);return s<0?!1:this.deleteKeyframe(e,s)}getKeyframesFor(e){return e?this.tracks.get(e.uuid)||[]:[]}clearFor(e){e&&this.tracks.delete(e.uuid)}clearAll(){this.tracks.clear(),this.objectMap.clear()}removeObject(e){e&&(this.tracks.delete(e.uuid),this.objectMap.delete(e.uuid))}copyTrack(e,t,i=null){if(!e||!t)return 0;const s=this.tracks.get(e.uuid);if(!s||s.length===0)return 0;this.objectMap.set(t.uuid,t);const r=s.map(a=>{const o=a.pos.clone();return i&&o.add(i),{time:a.time,pos:o,quat:a.quat.clone(),scale:a.scale.clone(),easing:a.easing||"linear",animState:a.animState??null,visible:a.visible!==void 0?a.visible:!0}});return this.tracks.set(t.uuid,r),r.length}evaluate(e){var t,i,s;for(const[r,a]of this.tracks.entries()){const o=this.objectMap.get(r);if(!o||a.length===0)continue;if(a.length===1||e<=a[0].time){const c=a[0];o.position.copy(c.pos),o.quaternion.copy(c.quat),o.scale.copy(c.scale),o.visible=c.visible!==void 0?c.visible:!0,(t=o.userData)!=null&&t.isR6Rig&&c.animState&&(o.userData.activeAnim=c.animState);continue}const l=a[a.length-1];if(e>=l.time){o.position.copy(l.pos),o.quaternion.copy(l.quat),o.scale.copy(l.scale),o.visible=l.visible!==void 0?l.visible:!0,(i=o.userData)!=null&&i.isR6Rig&&l.animState&&(o.userData.activeAnim=l.animState);continue}for(let c=0;c<a.length-1;c++){const h=a[c],f=a[c+1];if(e>=h.time&&e<=f.time){const d=Math.max(1e-4,f.time-h.time),m=(e-h.time)/d,g=h.easing||"linear";if(g==="hold")e>=f.time-1e-4?(o.position.copy(f.pos),o.quaternion.copy(f.quat),o.scale.copy(f.scale)):(o.position.copy(h.pos),o.quaternion.copy(h.quat),o.scale.copy(h.scale));else{const p=gM(m,g);o.position.lerpVectors(h.pos,f.pos,p),o.quaternion.slerpQuaternions(h.quat,f.quat,p),o.scale.lerpVectors(h.scale,f.scale,p)}const _=e>=f.time-1e-4?f:h;o.visible=_.visible!==void 0?_.visible:!0,(s=o.userData)!=null&&s.isR6Rig&&_.animState&&(o.userData.activeAnim=_.animState);break}}}}serialize(e){const t=[];for(const[i,s]of this.tracks.entries()){const r=this.objectMap.get(i);if(!r||s.length===0)continue;const a=e(r);a&&t.push({target:a,keys:s.map(o=>({time:o.time,pos:o.pos.toArray(),quat:o.quat.toArray(),scale:o.scale.toArray(),easing:o.easing||"linear",animState:o.animState??null,visible:o.visible!==void 0?o.visible:!0}))})}return{duration:this.duration,tracks:t}}deserialize(e,t){if(this.clearAll(),!e)return;e.duration!==void 0&&this.setDuration(e.duration);const i=e.tracks||[];for(const s of i){const r=t(s.target);if(!r||!Array.isArray(s.keys))continue;this.objectMap.set(r.uuid,r);const a=s.keys.map(o=>({time:Number(o.time)||0,pos:new R().fromArray(o.pos||[0,0,0]),quat:new Yt().fromArray(o.quat||[0,0,0,1]),scale:new R().fromArray(o.scale||[1,1,1]),easing:Bc.includes(o.easing)?o.easing:"linear",animState:o.animState??null,visible:o.visible!==void 0?!!o.visible:!0}));a.sort((o,l)=>o.time-l.time),this.tracks.set(r.uuid,a)}}}let Gf=1;const kc=["cut","linear","ease-in","ease-out","ease-in-out"];function vM(n,e){const t=Math.max(0,Math.min(1,n));return e==="ease-in"?t*t:e==="ease-out"?1-(1-t)*(1-t):e==="ease-in-out"?t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2:t}class ql{constructor(){this.shots=[],this.followShots=!0}getAll(){return this.shots}getSorted(){return[...this.shots].sort((e,t)=>e.inTime-t.inTime)}addShot(e){const t=e.id||`shot_${Date.now()}_${Gf++}`,i=kc.includes(e.transition)?e.transition:"cut",s={id:t,name:e.name||`Shot ${this.shots.length+1}`,inTime:Number(Math.max(0,e.inTime??0).toFixed(2)),outTime:Number(Math.max(.1,e.outTime??(e.inTime??0)+3).toFixed(2)),type:e.type==="attached"?"attached":"free",position:e.position?[...e.position]:[16,12,20],target:e.target?[...e.target]:[0,3,0],attachedRef:e.attachedRef||null,attachedLabel:e.attachedLabel||"",localOffset:e.localOffset?[...e.localOffset]:[0,.15,.65],localLookAt:e.localLookAt?[...e.localLookAt]:[0,.15,10],fov:Number(e.fov??60),roll:Number(e.roll??0),transition:i,transitionFrames:Math.max(0,Math.round(Number(e.transitionFrames??0)||0))};return s.outTime<=s.inTime&&(s.outTime=Number((s.inTime+.5).toFixed(2))),this.shots.push(s),s}updateShot(e,t={}){const i=this.shots.find(s=>s.id===e);return i?(t.name!==void 0&&(i.name=t.name),t.inTime!==void 0&&(i.inTime=Number(Math.max(0,Number(t.inTime)||0).toFixed(2))),t.outTime!==void 0&&(i.outTime=Number(Math.max(.1,Number(t.outTime)||.1).toFixed(2))),t.type!==void 0&&(i.type=t.type==="attached"?"attached":"free"),t.position&&(i.position=[...t.position]),t.target&&(i.target=[...t.target]),t.attachedRef!==void 0&&(i.attachedRef=t.attachedRef),t.attachedLabel!==void 0&&(i.attachedLabel=t.attachedLabel),t.localOffset&&(i.localOffset=[...t.localOffset]),t.localLookAt&&(i.localLookAt=[...t.localLookAt]),t.fov!==void 0&&(i.fov=Number(t.fov)),t.roll!==void 0&&(i.roll=Number(t.roll)),t.transition!==void 0&&kc.includes(t.transition)&&(i.transition=t.transition),t.transitionFrames!==void 0&&(i.transitionFrames=Math.max(0,Math.min(300,Math.round(Number(t.transitionFrames)||0)))),i):null}deleteShot(e){const t=this.shots.findIndex(i=>i.id===e);return t<0?!1:(this.shots.splice(t,1),!0)}moveShot(e,t){const i=this.shots.findIndex(a=>a.id===e);if(i<0)return!1;const s=i+t;if(s<0||s>=this.shots.length)return!1;const[r]=this.shots.splice(i,1);return this.shots.splice(s,0,r),!0}getShotAtTime(e){const t=this.getSorted();let i=null;for(const s of t)e>=s.inTime&&e<s.outTime&&(i=s);if(!i&&t.length>0){const s=t[t.length-1];Math.abs(e-s.outTime)<.03&&(i=s)}return i}getShotContextAtTime(e){const t=this.getSorted();let i=-1;for(let s=0;s<t.length;s++){const r=t[s];e>=r.inTime&&e<r.outTime&&(i=s)}if(i<0&&t.length>0){const s=t.length-1;Math.abs(e-t[s].outTime)<.03&&(i=s)}return i<0?{shot:null,prevShot:null}:{shot:t[i],prevShot:i>0?t[i-1]:null}}getNextDefaultWindow(e){if(this.shots.length===0)return{inTime:0,outTime:Math.min(3,e)};const t=Math.max(...this.shots.map(r=>r.outTime)),i=Math.min(t,Math.max(0,e-1)),s=Math.min(e,i+3);return{inTime:Number(i.toFixed(2)),outTime:Number(Math.max(i+.5,s).toFixed(2))}}static computeAttachedPose(e,t,i){if(!e)return null;e.updateWorldMatrix(!0,!1);const s=new R,r=new Yt;e.getWorldPosition(s),e.getWorldQuaternion(r);const a=new R(...t||[0,.15,.65]).applyQuaternion(r),o=new R(...i||[0,.15,10]).applyQuaternion(r),l=new R(0,1,0).applyQuaternion(r);return{position:s.clone().add(a),lookAt:s.clone().add(o),up:l}}computeShotPose(e,t){const i=new bn(e.fov||60,.5625,.2,1e3);if(e.type==="attached"&&e.attachedRef&&t){const o=t(e.attachedRef);if(o){const l=ql.computeAttachedPose(o,e.localOffset,e.localLookAt);if(l)return i.position.copy(l.position),i.up.copy(l.up),i.lookAt(l.lookAt),e.roll&&i.rotateZ(e.roll),{position:i.position.clone(),quaternion:i.quaternion.clone(),lookAt:l.lookAt.clone(),up:l.up.clone(),fov:e.fov||60}}}const s=new R(e.position[0],e.position[1],e.position[2]),r=new R(e.target[0],e.target[1],e.target[2]),a=new R(0,1,0);return i.position.copy(s),i.up.copy(a),i.lookAt(r),e.roll&&i.rotateZ(e.roll),{position:s,quaternion:i.quaternion.clone(),lookAt:r,up:a,fov:e.fov||60}}applyShotToCamera(e,t,i,s,r=null,a=null,o=30){if(!e)return!1;if(r&&a!==null&&e.transition&&e.transition!=="cut"&&e.transitionFrames>0){const c=Math.min(e.transitionFrames/o,Math.max(.01,e.outTime-e.inTime)),h=a-e.inTime;if(h>=0&&h<c){const f=h/c,d=vM(f,e.transition),m=this.computeShotPose(r,s),g=this.computeShotPose(e,s);return t.position.lerpVectors(m.position,g.position,d),t.quaternion.slerpQuaternions(m.quaternion,g.quaternion,d),t.fov=qs.lerp(m.fov,g.fov,d),t.updateProjectionMatrix(),i&&i.lerpVectors(m.lookAt,g.lookAt,d),!0}}const l=this.computeShotPose(e,s);return t.fov=l.fov,t.updateProjectionMatrix(),t.position.copy(l.position),t.quaternion.copy(l.quaternion),i&&i.copy(l.lookAt),!0}serialize(){return{followShots:this.followShots,shots:this.shots.map(e=>({...e,position:[...e.position],target:[...e.target],localOffset:[...e.localOffset],localLookAt:[...e.localLookAt],attachedRef:e.attachedRef?{...e.attachedRef}:null,transition:e.transition||"cut",transitionFrames:e.transitionFrames||0}))}}deserialize(e){if(!e){this.shots=[];return}this.followShots=e.followShots!==void 0?!!e.followShots:!0,this.shots=(e.shots||[]).map(t=>({id:t.id||`shot_${Date.now()}_${Gf++}`,name:t.name||"Shot",inTime:Number(t.inTime)||0,outTime:Number(t.outTime)||3,type:t.type==="attached"?"attached":"free",position:Array.isArray(t.position)?[...t.position]:[16,12,20],target:Array.isArray(t.target)?[...t.target]:[0,3,0],attachedRef:t.attachedRef?{...t.attachedRef}:null,attachedLabel:t.attachedLabel||"",localOffset:Array.isArray(t.localOffset)?[...t.localOffset]:[0,.15,.65],localLookAt:Array.isArray(t.localLookAt)?[...t.localLookAt]:[0,.15,10],fov:Number(t.fov??60),roll:Number(t.roll??0),transition:kc.includes(t.transition)?t.transition:"cut",transitionFrames:Math.max(0,Math.round(Number(t.transitionFrames??0)||0))}))}}let zc=1;const In=["voice","effects","music"];function xM(n){const e=new Uint8Array(n),t=32768;let i="";for(let s=0;s<e.length;s+=t)i+=String.fromCharCode.apply(null,e.subarray(s,s+t));return btoa(i)}function yM(n){const e=atob(n),t=e.length,i=new Uint8Array(t);for(let s=0;s<t;s++)i[s]=e.charCodeAt(s);return i.buffer}class SM{constructor(){this.ctx=null,this.masterGain=null,this.mediaStreamDest=null,this.trackGains={},this.trackVolumes={voice:1,effects:1,music:.7},this.trackMuted={voice:!1,effects:!1,music:!1},this.duckingEnabled=!0,this.duckLevel=.25,this.clips=[],this.buffers=new Map,this.rawBase64=new Map,this.waveformPeaks=new Map,this.activeSources=[],this.isPlaying=!1}ensureContext(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1,this.mediaStreamDest=this.ctx.createMediaStreamDestination(),this.masterGain.connect(this.ctx.destination),this.masterGain.connect(this.mediaStreamDest),In.forEach(t=>{const i=this.ctx.createGain();i.gain.value=this.trackMuted[t]?0:this.trackVolumes[t],i.connect(this.masterGain),this.trackGains[t]=i})}return this.ctx}async resume(){const e=this.ensureContext();e.state==="suspended"&&await e.resume()}getAudioStream(){return this.ensureContext(),this.mediaStreamDest.stream}computePeaks(e,t=48){const i=e.getChannelData(0),s=Math.max(1,Math.floor(i.length/t)),r=[];for(let a=0;a<t;a++){let o=0;const l=a*s,c=Math.min(i.length,l+s);for(let h=l;h<c;h++){const f=Math.abs(i[h]);f>o&&(o=f)}r.push(Number(Math.min(1,o).toFixed(2)))}return r}async importFile(e,t="voice",i=0){const s=In.includes(t)?t:"voice",r=this.ensureContext();await this.resume();const a=await e.arrayBuffer(),o=xM(a),l=await r.decodeAudioData(a.slice(0)),c=`aud_${Date.now()}_${zc++}`,h=Number(l.duration.toFixed(2)),f={id:c,name:e.name||`clip-${zc}`,track:s,mimeType:e.type||"audio/mpeg",duration:h,startTime:Number(Math.max(0,i).toFixed(2)),volume:1,trimStart:0,trimEnd:h};return this.clips.push(f),this.buffers.set(c,l),this.rawBase64.set(c,o),this.waveformPeaks.set(c,this.computePeaks(l)),f}getClipsForTrack(e){return this.clips.filter(t=>t.track===e).sort((t,i)=>t.startTime-i.startTime)}getEffectiveDuration(e){const t=Math.min(e.duration,Math.max(e.trimStart+.05,e.trimEnd));return Math.max(0,t-e.trimStart)}updateClip(e,t={}){const i=this.clips.find(s=>s.id===e);return i?(t.name!==void 0&&(i.name=String(t.name)),t.track&&In.includes(t.track)&&(i.track=t.track),t.startTime!==void 0&&(i.startTime=Number(Math.max(0,Number(t.startTime)||0).toFixed(2))),t.volume!==void 0&&(i.volume=Number(Math.max(0,Math.min(2,Number(t.volume)||0)).toFixed(2))),t.trimStart!==void 0&&(i.trimStart=Number(Math.max(0,Math.min(i.duration-.05,Number(t.trimStart)||0)).toFixed(2)),i.trimEnd<=i.trimStart+.05&&(i.trimEnd=Number(Math.min(i.duration,i.trimStart+.05).toFixed(2)))),t.trimEnd!==void 0&&(i.trimEnd=Number(Math.max(i.trimStart+.05,Math.min(i.duration,Number(t.trimEnd)||i.duration)).toFixed(2))),i):null}deleteClip(e){const t=this.clips.findIndex(i=>i.id===e);return t<0?!1:(this.clips.splice(t,1),!0)}setTrackVolume(e,t){In.includes(e)&&(this.trackVolumes[e]=Math.max(0,Math.min(1.5,Number(t)||0)),this.trackGains[e]&&this.ctx&&!this.isPlaying&&this.trackGains[e].gain.setValueAtTime(this.trackMuted[e]?0:this.trackVolumes[e],this.ctx.currentTime))}setTrackMuted(e,t){In.includes(e)&&(this.trackMuted[e]=!!t,this.trackGains[e]&&this.ctx&&this.trackGains[e].gain.setValueAtTime(this.trackMuted[e]?0:this.trackVolumes[e],this.ctx.currentTime))}getMergedVoiceIntervals(e=0,t=600){if(this.trackMuted.voice)return[];const i=[];for(const r of this.clips){if(r.track!=="voice"||r.volume<=0)continue;const a=this.getEffectiveDuration(r);if(a<=0)continue;const o=Math.max(e,r.startTime),l=Math.min(t,r.startTime+a);l>o&&i.push([o,l])}if(i.length===0)return[];i.sort((r,a)=>r[0]-a[0]);const s=[i[0]];for(let r=1;r<i.length;r++){const a=s[s.length-1],o=i[r];o[0]<=a[1]+.12?a[1]=Math.max(a[1],o[1]):s.push(o)}return s}async playFrom(e=0,t=300){this.stop();const i=this.ensureContext();await this.resume();const s=i.currentTime+.02;if(this.isPlaying=!0,In.forEach(r=>{const a=this.trackGains[r].gain;a.cancelScheduledValues(i.currentTime);const o=this.trackMuted[r]?0:this.trackVolumes[r];a.setValueAtTime(o,i.currentTime)}),this.duckingEnabled&&!this.trackMuted.music){const r=this.trackGains.music.gain,a=this.trackVolumes.music,o=a*Math.max(.02,Math.min(1,this.duckLevel)),l=this.getMergedVoiceIntervals(e,t),c=.08,h=.25;r.cancelScheduledValues(i.currentTime);let f=l.length>0&&l[0][0]<=e+.01;r.setValueAtTime(f?o:a,i.currentTime);for(const[d,m]of l){const g=d-e,_=m-e;if(_<=0)continue;const p=s+Math.max(0,g-c),u=s+Math.max(0,g),y=s+Math.max(0,_),x=s+Math.max(0,_+h);g>.01&&(r.setValueAtTime(a,p),r.linearRampToValueAtTime(o,u)),r.setValueAtTime(o,y),r.linearRampToValueAtTime(a,x)}}for(const r of this.clips){const a=this.buffers.get(r.id);if(!a)continue;const o=this.getEffectiveDuration(r);if(o<=0||r.startTime+o<=e||r.startTime>=t)continue;const c=i.createBufferSource();c.buffer=a;const h=i.createGain();h.gain.value=r.volume,c.connect(h),h.connect(this.trackGains[r.track]);let f=s,d=r.trimStart,m=o;if(r.startTime>=e)f=s+(r.startTime-e),m=Math.min(o,t-r.startTime);else{const g=e-r.startTime;d=r.trimStart+g,m=Math.min(o-g,t-e)}m>.01&&d<a.duration&&(c.start(f,d,Math.min(m,a.duration-d)),this.activeSources.push({source:c,clipGain:h}))}}async renderOffline(e,t=48e3){if(!this.clips.some(l=>this.buffers.has(l.id)&&!this.trackMuted[l.track]&&l.volume>0)||e<=0)return null;const s=Math.max(1,Math.ceil(e*t)),r=new OfflineAudioContext(2,s,t),a=r.createGain();a.gain.value=1,a.connect(r.destination);const o={};if(In.forEach(l=>{const c=r.createGain();c.gain.value=this.trackMuted[l]?0:this.trackVolumes[l],c.connect(a),o[l]=c}),this.duckingEnabled&&!this.trackMuted.music){const l=o.music.gain,c=this.trackVolumes.music,h=c*Math.max(.02,Math.min(1,this.duckLevel)),f=this.getMergedVoiceIntervals(0,e),d=.08,m=.25,g=f.length>0&&f[0][0]<=.01;l.setValueAtTime(g?h:c,0);for(const[_,p]of f)p<=0||(_>.01&&(l.setValueAtTime(c,Math.max(0,_-d)),l.linearRampToValueAtTime(h,Math.max(0,_))),l.setValueAtTime(h,Math.min(e,p)),l.linearRampToValueAtTime(c,Math.min(e,p+m)))}for(const l of this.clips){const c=this.buffers.get(l.id);if(!c||this.trackMuted[l.track])continue;const h=this.getEffectiveDuration(l);if(h<=0||l.startTime>=e)continue;const f=r.createBufferSource();f.buffer=c;const d=r.createGain();d.gain.value=l.volume,f.connect(d),d.connect(o[l.track]);const m=Math.min(h,e-l.startTime,c.duration-l.trimStart);m>.005&&f.start(l.startTime,l.trimStart,m)}return r.startRendering()}stop(){this.isPlaying=!1;for(const e of this.activeSources)try{e.source.stop(),e.source.disconnect(),e.clipGain.disconnect()}catch{}this.activeSources=[],this.ctx&&In.forEach(e=>{var i;const t=(i=this.trackGains[e])==null?void 0:i.gain;t&&(t.cancelScheduledValues(this.ctx.currentTime),t.setValueAtTime(this.trackMuted[e]?0:this.trackVolumes[e],this.ctx.currentTime))})}serialize({includeData:e=!1}={}){return{duckingEnabled:this.duckingEnabled,duckLevel:this.duckLevel,trackVolumes:{...this.trackVolumes},trackMuted:{...this.trackMuted},clips:this.clips.map(t=>{const i={...t};return e&&this.rawBase64.has(t.id)&&(i.dataBase64=this.rawBase64.get(t.id)),i})}}async deserialize(e){if(this.stop(),!e){this.clips=[];return}this.duckingEnabled=e.duckingEnabled!==void 0?!!e.duckingEnabled:!0,this.duckLevel=e.duckLevel!==void 0?Number(e.duckLevel):.25,e.trackVolumes&&In.forEach(i=>{e.trackVolumes[i]!==void 0&&(this.trackVolumes[i]=Number(e.trackVolumes[i]))}),e.trackMuted&&In.forEach(i=>{e.trackMuted[i]!==void 0&&(this.trackMuted[i]=!!e.trackMuted[i])});const t=[];for(const i of e.clips||[]){const s=i.id||`aud_${Date.now()}_${zc++}`,r={id:s,name:i.name||"Audio Clip",track:In.includes(i.track)?i.track:"voice",mimeType:i.mimeType||"audio/mpeg",duration:Number(i.duration)||1,startTime:Number(i.startTime)||0,volume:i.volume!==void 0?Number(i.volume):1,trimStart:Number(i.trimStart)||0,trimEnd:i.trimEnd!==void 0?Number(i.trimEnd):Number(i.duration)||1};if(i.dataBase64&&!this.buffers.has(s))try{const a=this.ensureContext(),o=yM(i.dataBase64),l=await a.decodeAudioData(o.slice(0));r.duration=Number(l.duration.toFixed(2)),r.trimEnd>r.duration&&(r.trimEnd=r.duration),this.buffers.set(s,l),this.rawBase64.set(s,i.dataBase64),this.waveformPeaks.set(s,this.computePeaks(l))}catch(a){console.warn("Failed to decode saved audio clip:",r.name,a)}t.push(r)}this.clips=t}restoreMetadata(e){this.stop(),e&&(this.duckingEnabled=e.duckingEnabled!==void 0?!!e.duckingEnabled:!0,this.duckLevel=e.duckLevel!==void 0?Number(e.duckLevel):.25,e.trackVolumes&&(this.trackVolumes={...e.trackVolumes}),e.trackMuted&&(this.trackMuted={...e.trackMuted}),this.clips=(e.clips||[]).map(t=>({...t})))}}let Wf=1;class Qp{constructor(){this.captions=[]}getAll(){return this.captions}getSorted(){return[...this.captions].sort((e,t)=>e.inTime-t.inTime)}addCaption(e,t,i){const s=String(e||"").trim().split(/\s+/)[0]||"WORD",r=Number(Math.max(0,Number(t)||0).toFixed(2)),a=Number(Math.max(r+.05,Number(i)||r+.45).toFixed(2)),o={id:`cap_${Date.now()}_${Wf++}`,word:s,inTime:r,outTime:a};return this.captions.push(o),this.captions.sort((l,c)=>l.inTime-c.inTime),o}updateCaption(e,t={}){const i=this.captions.find(s=>s.id===e);if(!i)return null;if(t.word!==void 0){const s=String(t.word).trim().split(/\s+/)[0];s!==void 0&&(i.word=s)}return t.inTime!==void 0&&(i.inTime=Number(Math.max(0,Number(t.inTime)||0).toFixed(2))),t.outTime!==void 0&&(i.outTime=Number(Math.max(i.inTime+.05,Number(t.outTime)||.1).toFixed(2))),this.captions.sort((s,r)=>s.inTime-r.inTime),i}deleteCaption(e){const t=this.captions.findIndex(i=>i.id===e);return t<0?!1:(this.captions.splice(t,1),!0)}getActiveWord(e){let t="";for(const i of this.captions)e>=i.inTime&&e<i.outTime&&(t=i.word);return t}static drawOnCanvas(e,t,i,s){if(!s)return;const r=Math.round(i*.058),a=Math.max(4,Math.round(r*.17)),o=Math.round(i*.67),l=Math.round(t/2);e.save(),e.font=`900 ${r}px "Arial Black", "Impact", "Segoe UI", system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.miterLimit=2,e.shadowColor="rgba(0, 0, 0, 0.55)",e.shadowBlur=Math.round(r*.18),e.shadowOffsetX=0,e.shadowOffsetY=Math.round(r*.06),e.strokeStyle="#000000",e.lineWidth=a,e.strokeText(s.toUpperCase(),l,o),e.shadowColor="transparent",e.fillStyle="#FFFFFF",e.fillText(s.toUpperCase(),l,o),e.restore()}serialize(){return this.captions.map(e=>({...e}))}deserialize(e){this.captions=Array.isArray(e)?e.map(t=>({id:t.id||`cap_${Date.now()}_${Wf++}`,word:String(t.word||"").trim().split(/\s+/)[0]||"",inTime:Number(t.inTime)||0,outTime:Number(t.outTime)||.45})):[],this.captions.sort((t,i)=>t.inTime-i.inTime)}}class MM{constructor(e=50){this.maxDepth=e,this.undoStack=[],this.redoStack=[]}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}push(e){if(!e)return;const t=typeof e=="string"?e:JSON.stringify(e);this.undoStack[this.undoStack.length-1]!==t&&(this.undoStack.push(t),this.undoStack.length>this.maxDepth&&this.undoStack.shift(),this.redoStack.length=0)}undo(e){if(!this.canUndo)return null;const t=typeof e=="string"?e:JSON.stringify(e);this.redoStack.push(t);const i=this.undoStack.pop();return JSON.parse(i)}redo(e){if(!this.canRedo)return null;const t=typeof e=="string"?e:JSON.stringify(e);this.undoStack.push(t);const i=this.redoStack.pop();return JSON.parse(i)}clear(){this.undoStack.length=0,this.redoStack.length=0}}var Cu=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},L=(n,e,t)=>(Cu(n,e,"read from private field"),t?t.call(n):e.get(n)),Ke=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},tn=(n,e,t,i)=>(Cu(n,e,"write to private field"),e.set(n,t),t),EM=(n,e,t,i)=>({set _(s){tn(n,e,s)},get _(){return L(n,e,i)}}),et=(n,e,t)=>(Cu(n,e,"access private method"),t),st=new Uint8Array(8),hi=new DataView(st.buffer),Xt=n=>[(n%256+256)%256],ut=n=>(hi.setUint16(0,n,!1),[st[0],st[1]]),bM=n=>(hi.setInt16(0,n,!1),[st[0],st[1]]),Jp=n=>(hi.setUint32(0,n,!1),[st[1],st[2],st[3]]),me=n=>(hi.setUint32(0,n,!1),[st[0],st[1],st[2],st[3]]),wM=n=>(hi.setInt32(0,n,!1),[st[0],st[1],st[2],st[3]]),$s=n=>(hi.setUint32(0,Math.floor(n/2**32),!1),hi.setUint32(4,n,!1),[st[0],st[1],st[2],st[3],st[4],st[5],st[6],st[7]]),Ru=n=>(hi.setInt16(0,2**8*n,!1),[st[0],st[1]]),ri=n=>(hi.setInt32(0,2**16*n,!1),[st[0],st[1],st[2],st[3]]),Hc=n=>(hi.setInt32(0,2**30*n,!1),[st[0],st[1],st[2],st[3]]),Ln=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return e&&t.push(0),t},Ml=n=>n&&n[n.length-1],Pu=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},ci=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},em=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},tm=em(0),nm=n=>[ri(n[0]),ri(n[1]),Hc(n[2]),ri(n[3]),ri(n[4]),Hc(n[5]),ri(n[6]),ri(n[7]),Hc(n[8])],Da=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Da):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Da(t)])),Zr=n=>n>=0&&n<2**32,Gt=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Pt=(n,e,t,i,s)=>Gt(n,[Xt(e),Jp(t),i??[]],s),TM=n=>{let e=512;return n.fragmented?Gt("ftyp",[Ln("iso5"),me(e),Ln("iso5"),Ln("iso6"),Ln("mp41")]):Gt("ftyp",[Ln("isom"),me(e),Ln("isom"),n.holdsAvc?Ln("avc1"):[],Ln("mp41")])},Lh=n=>({type:"mdat",largeSize:n}),AM=n=>({type:"free",size:n}),nl=(n,e,t=!1)=>Gt("moov",null,[CM(e,n),...n.map(i=>RM(i,e)),t?aE(n):null]),CM=(n,e)=>{let t=ci(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{const o=Pu(a.samples);return o.presentationTimestamp+o.duration})),Fh),i=Math.max(...e.map(a=>a.id))+1,s=!Zr(n)||!Zr(t),r=s?$s:me;return Pt("mvhd",+s,0,[r(n),r(n),me(Fh),r(t),ri(1),Ru(1),Array(10).fill(0),nm(tm),Array(24).fill(0),me(i)])},RM=(n,e)=>Gt("trak",null,[PM(n,e),DM(n,e)]),PM=(n,e)=>{let t=Pu(n.samples),i=ci(t?t.presentationTimestamp+t.duration:0,Fh),s=!Zr(e)||!Zr(i),r=s?$s:me,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?em(n.info.rotation):n.info.rotation:a=tm,Pt("tkhd",+s,3,[r(e),r(e),me(n.id),me(0),r(i),Array(8).fill(0),ut(0),ut(0),Ru(n.info.type==="audio"?1:0),ut(0),nm(a),ri(n.info.type==="video"?n.info.width:0),ri(n.info.type==="video"?n.info.height:0)])},DM=(n,e)=>Gt("mdia",null,[IM(n,e),LM(n.info.type==="video"?"vide":"soun"),UM(n)]),IM=(n,e)=>{let t=Pu(n.samples),i=ci(t?t.presentationTimestamp+t.duration:0,n.timescale),s=!Zr(e)||!Zr(i),r=s?$s:me;return Pt("mdhd",+s,0,[r(e),r(e),me(n.timescale),r(i),ut(21956),ut(0)])},LM=n=>Pt("hdlr",0,0,[Ln("mhlr"),Ln(n),me(0),me(0),me(0),Ln("mp4-muxer-hdlr",!0)]),UM=n=>Gt("minf",null,[n.info.type==="video"?NM():FM(),OM(),zM(n)]),NM=()=>Pt("vmhd",0,1,[ut(0),ut(0),ut(0),ut(0)]),FM=()=>Pt("smhd",0,0,[ut(0),ut(0)]),OM=()=>Gt("dinf",null,[BM()]),BM=()=>Pt("dref",0,0,[me(1)],[kM()]),kM=()=>Pt("url ",0,1),zM=n=>{const e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Gt("stbl",null,[HM(n),eE(n),tE(n),nE(n),iE(n),sE(n),e?rE(n):null])},HM=n=>Pt("stsd",0,0,[me(1)],[n.info.type==="video"?VM(gE[n.info.codec],n):KM(vE[n.info.codec],n)]),VM=(n,e)=>Gt(n,[Array(6).fill(0),ut(1),ut(0),ut(0),Array(12).fill(0),ut(e.info.width),ut(e.info.height),me(4718592),me(4718592),me(0),ut(1),Array(32).fill(0),ut(24),bM(65535)],[_E[e.info.codec](e),e.info.decoderConfig.colorSpace?qM(e):null]),GM={bt709:1,bt470bg:5,smpte170m:6},WM={bt709:1,smpte170m:6,"iec61966-2-1":13},XM={rgb:0,bt709:1,bt470bg:5,smpte170m:6},qM=n=>Gt("colr",[Ln("nclx"),ut(GM[n.info.decoderConfig.colorSpace.primaries]),ut(WM[n.info.decoderConfig.colorSpace.transfer]),ut(XM[n.info.decoderConfig.colorSpace.matrix]),Xt((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),YM=n=>n.info.decoderConfig&&Gt("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),$M=n=>n.info.decoderConfig&&Gt("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),jM=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),s=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Pt("vpcC",1,0,[Xt(i),Xt(s),Xt(o),Xt(2),Xt(2),Xt(2),ut(0)])},ZM=()=>{let t=(1<<7)+1;return Gt("av1C",[t,0,0,0])},KM=(n,e)=>Gt(n,[Array(6).fill(0),ut(1),ut(0),ut(0),me(0),ut(e.info.numberOfChannels),ut(16),ut(0),ut(0),ri(e.info.sampleRate)],[xE[e.info.codec](e)]),QM=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Pt("esds",0,0,[me(58753152),Xt(32+e.byteLength),ut(1),Xt(0),me(75530368),Xt(18+e.byteLength),Xt(64),Xt(21),Jp(0),me(130071),me(130071),me(92307584),Xt(e.byteLength),...e,me(109084800),Xt(1),Xt(2)])},JM=n=>{var s;let e=3840,t=0;const i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");const r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Gt("dOps",[Xt(0),Xt(n.info.numberOfChannels),ut(e),me(n.info.sampleRate),Ru(t),Xt(0)])},eE=n=>Pt("stts",0,0,[me(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[me(e.sampleCount),me(e.sampleDelta)])]),tE=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Pt("stss",0,0,[me(e.length),e.map(([t])=>me(t+1))])},nE=n=>Pt("stsc",0,0,[me(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[me(e.firstChunk),me(e.samplesPerChunk),me(1)])]),iE=n=>Pt("stsz",0,0,[me(0),me(n.samples.length),n.samples.map(e=>me(e.size))]),sE=n=>n.finalizedChunks.length>0&&Ml(n.finalizedChunks).offset>=2**32?Pt("co64",0,0,[me(n.finalizedChunks.length),n.finalizedChunks.map(e=>$s(e.offset))]):Pt("stco",0,0,[me(n.finalizedChunks.length),n.finalizedChunks.map(e=>me(e.offset))]),rE=n=>Pt("ctts",0,0,[me(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[me(e.sampleCount),me(e.sampleCompositionTimeOffset)])]),aE=n=>Gt("mvex",null,n.map(oE)),oE=n=>Pt("trex",0,0,[me(n.id),me(1),me(0),me(0),me(0)]),Xf=(n,e)=>Gt("moof",null,[lE(n),...e.map(cE)]),lE=n=>Pt("mfhd",0,0,[me(n)]),im=n=>{let e=0,t=0,i=0,s=0,r=n.type==="delta";return t|=+r,r?e|=1:e|=2,e<<24|t<<16|i<<8|s},cE=n=>Gt("traf",null,[hE(n),uE(n),dE(n)]),hE=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:im(t)};return Pt("tfhd",0,e,[me(n.id),me(i.duration),me(i.size),me(i.flags)])},uE=n=>Pt("tfdt",1,0,[$s(ci(n.currentChunk.startTimestamp,n.timescale))]),dE=n=>{let e=n.currentChunk.samples.map(_=>_.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(_=>_.size),i=n.currentChunk.samples.map(im),s=n.currentChunk.samples.map(_=>ci(_.presentationTimestamp-_.decodeTimestamp,n.timescale)),r=new Set(e),a=new Set(t),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],h=r.size>1,f=a.size>1,d=!c&&o.size>1,m=l.size>1||[...l].some(_=>_!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+f,g|=1024*+d,g|=2048*+m,Pt("trun",1,g,[me(n.currentChunk.samples.length),me(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?me(i[0]):[],n.currentChunk.samples.map((_,p)=>[h?me(e[p]):[],f?me(t[p]):[],d?me(i[p]):[],m?wM(s[p]):[]])])},fE=n=>Gt("mfra",null,[...n.map(pE),mE()]),pE=(n,e)=>Pt("tfra",1,0,[me(n.id),me(63),me(n.finalizedChunks.length),n.finalizedChunks.map(i=>[$s(ci(i.startTimestamp,n.timescale)),$s(i.moofOffset),me(e+1),me(1),me(1)])]),mE=()=>Pt("mfro",0,0,[me(0)]),gE={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},_E={avc:YM,hevc:$M,vp9:jM,av1:ZM},vE={aac:"mp4a",opus:"Opus"},xE={aac:QM,opus:JM},Yl=class{},sm=class extends Yl{constructor(){super(...arguments),this.buffer=null}},rm=class extends Yl{constructor(e){if(super(),this.options=e,typeof e!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(e.onData){if(typeof e.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(e.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(e.chunked!==void 0&&typeof e.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},yE=class extends Yl{constructor(e,t){if(super(),this.stream=e,this.options=t,!(e instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Ss,yr,am=class{constructor(){this.pos=0,Ke(this,Ss,new Uint8Array(8)),Ke(this,yr,new DataView(L(this,Ss).buffer)),this.offsets=new WeakMap}seek(e){this.pos=e}writeU32(e){L(this,yr).setUint32(0,e,!1),this.write(L(this,Ss).subarray(0,4))}writeU64(e){L(this,yr).setUint32(0,Math.floor(e/2**32),!1),L(this,yr).setUint32(4,e,!1),this.write(L(this,Ss).subarray(0,8))}writeAscii(e){for(let t=0;t<e.length;t++)L(this,yr).setUint8(t%8,e.charCodeAt(t)),t%8===7&&this.write(L(this,Ss));e.length%8!==0&&this.write(L(this,Ss).subarray(0,e.length%8))}writeBox(e){if(this.offsets.set(e,this.pos),e.contents&&!e.children)this.writeBoxHeader(e,e.size??e.contents.byteLength+8),this.write(e.contents);else{let t=this.pos;if(this.writeBoxHeader(e,0),e.contents&&this.write(e.contents),e.children)for(let r of e.children)r&&this.writeBox(r);let i=this.pos,s=e.size??i-t;this.seek(t),this.writeBoxHeader(e,s),this.seek(i)}}writeBoxHeader(e,t){this.writeU32(e.largeSize?1:t),this.writeAscii(e.type),e.largeSize&&this.writeU64(t)}measureBoxHeader(e){return 8+(e.largeSize?8:0)}patchBox(e){let t=this.pos;this.seek(this.offsets.get(e)),this.writeBox(e),this.seek(t)}measureBox(e){if(e.contents&&!e.children)return this.measureBoxHeader(e)+e.contents.byteLength;{let t=this.measureBoxHeader(e);if(e.contents&&(t+=e.contents.byteLength),e.children)for(let i of e.children)i&&(t+=this.measureBox(i));return t}}};Ss=new WeakMap;yr=new WeakMap;var il,ks,Ka,Ma,sl,Uh,SE=class extends am{constructor(e){super(),Ke(this,sl),Ke(this,il,void 0),Ke(this,ks,new ArrayBuffer(2**16)),Ke(this,Ka,new Uint8Array(L(this,ks))),Ke(this,Ma,0),tn(this,il,e)}write(e){et(this,sl,Uh).call(this,this.pos+e.byteLength),L(this,Ka).set(e,this.pos),this.pos+=e.byteLength,tn(this,Ma,Math.max(L(this,Ma),this.pos))}finalize(){et(this,sl,Uh).call(this,this.pos),L(this,il).buffer=L(this,ks).slice(0,Math.max(L(this,Ma),this.pos))}};il=new WeakMap;ks=new WeakMap;Ka=new WeakMap;Ma=new WeakMap;sl=new WeakSet;Uh=function(n){let e=L(this,ks).byteLength;for(;e<n;)e*=2;if(e===L(this,ks).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(L(this,Ka),0),tn(this,ks,t),tn(this,Ka,i)};var ME=2**24,EE=2,Ia,Ms,Ea,Ri,Tn,El,Nh,Du,om,Iu,lm,La,bl,Lu=class extends am{constructor(e){var t,i;super(),Ke(this,El),Ke(this,Du),Ke(this,Iu),Ke(this,La),Ke(this,Ia,void 0),Ke(this,Ms,[]),Ke(this,Ea,void 0),Ke(this,Ri,void 0),Ke(this,Tn,[]),tn(this,Ia,e),tn(this,Ea,((t=e.options)==null?void 0:t.chunked)??!1),tn(this,Ri,((i=e.options)==null?void 0:i.chunkSize)??ME)}write(e){L(this,Ms).push({data:e.slice(),start:this.pos}),this.pos+=e.byteLength}flush(){var i,s;if(L(this,Ms).length===0)return;let e=[],t=[...L(this,Ms)].sort((r,a)=>r.start-a.start);e.push({start:t[0].start,size:t[0].data.byteLength});for(let r=1;r<t.length;r++){let a=e[e.length-1],o=t[r];o.start<=a.start+a.size?a.size=Math.max(a.size,o.start+o.data.byteLength-a.start):e.push({start:o.start,size:o.data.byteLength})}for(let r of e){r.data=new Uint8Array(r.size);for(let a of L(this,Ms))r.start<=a.start&&a.start<r.start+r.size&&r.data.set(a.data,a.start-r.start);L(this,Ea)?(et(this,El,Nh).call(this,r.data,r.start),et(this,La,bl).call(this)):(s=(i=L(this,Ia).options).onData)==null||s.call(i,r.data,r.start)}L(this,Ms).length=0}finalize(){L(this,Ea)&&et(this,La,bl).call(this,!0)}};Ia=new WeakMap;Ms=new WeakMap;Ea=new WeakMap;Ri=new WeakMap;Tn=new WeakMap;El=new WeakSet;Nh=function(n,e){let t=L(this,Tn).findIndex(o=>o.start<=e&&e<o.start+L(this,Ri));t===-1&&(t=et(this,Iu,lm).call(this,e));let i=L(this,Tn)[t],s=e-i.start,r=n.subarray(0,Math.min(L(this,Ri)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(et(this,Du,om).call(this,i,a),i.written[0].start===0&&i.written[0].end===L(this,Ri)&&(i.shouldFlush=!0),L(this,Tn).length>EE){for(let o=0;o<L(this,Tn).length-1;o++)L(this,Tn)[o].shouldFlush=!0;et(this,La,bl).call(this)}r.byteLength<n.byteLength&&et(this,El,Nh).call(this,n.subarray(r.byteLength),e+r.byteLength)};Du=new WeakSet;om=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Iu=new WeakSet;lm=function(n){let t={start:Math.floor(n/L(this,Ri))*L(this,Ri),data:new Uint8Array(L(this,Ri)),written:[],shouldFlush:!1};return L(this,Tn).push(t),L(this,Tn).sort((i,s)=>i.start-s.start),L(this,Tn).indexOf(t)};La=new WeakSet;bl=function(n=!1){var e,t;for(let i=0;i<L(this,Tn).length;i++){let s=L(this,Tn)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(t=(e=L(this,Ia).options).onData)==null||t.call(e,s.data.subarray(r.start,r.end),s.start+r.start);L(this,Tn).splice(i--,1)}}};var bE=class extends Lu{constructor(e){var t;super(new rm({onData:(i,s)=>e.stream.write({type:"write",data:i,position:s}),chunked:!0,chunkSize:(t=e.options)==null?void 0:t.chunkSize}))}},Fh=1e3,wE=["avc","hevc","vp9","av1"],TE=["aac","opus"],AE=2082844800,CE=["strict","offset","cross-track-offset"],Pe,Fe,wl,En,sn,Jt,wr,Nr,Uu,Es,bs,Ua,Oh,cm,Bh,hm,Nu,um,kh,dm,Fu,fm,rl,zh,Jn,Mi,Ou,pm,Na,Tl,Al,Bu,Kr,ro,al,Hh,RE=class{constructor(e){if(Ke(this,Oh),Ke(this,Bh),Ke(this,Nu),Ke(this,kh),Ke(this,Fu),Ke(this,rl),Ke(this,Jn),Ke(this,Ou),Ke(this,Na),Ke(this,Al),Ke(this,Kr),Ke(this,al),Ke(this,Pe,void 0),Ke(this,Fe,void 0),Ke(this,wl,void 0),Ke(this,En,void 0),Ke(this,sn,null),Ke(this,Jt,null),Ke(this,wr,Math.floor(Date.now()/1e3)+AE),Ke(this,Nr,[]),Ke(this,Uu,1),Ke(this,Es,[]),Ke(this,bs,[]),Ke(this,Ua,!1),et(this,Oh,cm).call(this,e),e.video=Da(e.video),e.audio=Da(e.audio),e.fastStart=Da(e.fastStart),this.target=e.target,tn(this,Pe,{firstTimestampBehavior:"strict",...e}),e.target instanceof sm)tn(this,Fe,new SE(e.target));else if(e.target instanceof rm)tn(this,Fe,new Lu(e.target));else if(e.target instanceof yE)tn(this,Fe,new bE(e.target));else throw new Error(`Invalid target: ${e.target}`);et(this,kh,dm).call(this),et(this,Bh,hm).call(this)}addVideoChunk(e,t,i,s){if(!(e instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(i!==void 0&&(!Number.isFinite(i)||i<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(e.byteLength);e.copyTo(r),this.addVideoChunkRaw(r,e.type,i??e.timestamp,e.duration,t,s)}addVideoChunkRaw(e,t,i,s,r,a){if(!(e instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(s)||s<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(a!==void 0&&!Number.isFinite(a))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(et(this,al,Hh).call(this),!L(this,Pe).video)throw new Error("No video track declared.");if(typeof L(this,Pe).fastStart=="object"&&L(this,sn).samples.length===L(this,Pe).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${L(this,Pe).fastStart.expectedVideoChunks}).`);let o=et(this,rl,zh).call(this,L(this,sn),e,t,i,s,r,a);if(L(this,Pe).fastStart==="fragmented"&&L(this,Jt)){for(;L(this,bs).length>0&&L(this,bs)[0].decodeTimestamp<=o.decodeTimestamp;){let l=L(this,bs).shift();et(this,Jn,Mi).call(this,L(this,Jt),l)}o.decodeTimestamp<=L(this,Jt).lastDecodeTimestamp?et(this,Jn,Mi).call(this,L(this,sn),o):L(this,Es).push(o)}else et(this,Jn,Mi).call(this,L(this,sn),o)}addAudioChunk(e,t,i){if(!(e instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(i!==void 0&&(!Number.isFinite(i)||i<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let s=new Uint8Array(e.byteLength);e.copyTo(s),this.addAudioChunkRaw(s,e.type,i??e.timestamp,e.duration,t)}addAudioChunkRaw(e,t,i,s,r){if(!(e instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(s)||s<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(et(this,al,Hh).call(this),!L(this,Pe).audio)throw new Error("No audio track declared.");if(typeof L(this,Pe).fastStart=="object"&&L(this,Jt).samples.length===L(this,Pe).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${L(this,Pe).fastStart.expectedAudioChunks}).`);let a=et(this,rl,zh).call(this,L(this,Jt),e,t,i,s,r);if(L(this,Pe).fastStart==="fragmented"&&L(this,sn)){for(;L(this,Es).length>0&&L(this,Es)[0].decodeTimestamp<=a.decodeTimestamp;){let o=L(this,Es).shift();et(this,Jn,Mi).call(this,L(this,sn),o)}a.decodeTimestamp<=L(this,sn).lastDecodeTimestamp?et(this,Jn,Mi).call(this,L(this,Jt),a):L(this,bs).push(a)}else et(this,Jn,Mi).call(this,L(this,Jt),a)}finalize(){if(L(this,Ua))throw new Error("Cannot finalize a muxer more than once.");if(L(this,Pe).fastStart==="fragmented"){for(let t of L(this,Es))et(this,Jn,Mi).call(this,L(this,sn),t);for(let t of L(this,bs))et(this,Jn,Mi).call(this,L(this,Jt),t);et(this,Al,Bu).call(this,!1)}else L(this,sn)&&et(this,Na,Tl).call(this,L(this,sn)),L(this,Jt)&&et(this,Na,Tl).call(this,L(this,Jt));let e=[L(this,sn),L(this,Jt)].filter(Boolean);if(L(this,Pe).fastStart==="in-memory"){let t;for(let s=0;s<2;s++){let r=nl(e,L(this,wr)),a=L(this,Fe).measureBox(r);t=L(this,Fe).measureBox(L(this,En));let o=L(this,Fe).pos+a+t;for(let l of L(this,Nr)){l.offset=o;for(let{data:c}of l.samples)o+=c.byteLength,t+=c.byteLength}if(o<2**32)break;t>=2**32&&(L(this,En).largeSize=!0)}let i=nl(e,L(this,wr));L(this,Fe).writeBox(i),L(this,En).size=t,L(this,Fe).writeBox(L(this,En));for(let s of L(this,Nr))for(let r of s.samples)L(this,Fe).write(r.data),r.data=null}else if(L(this,Pe).fastStart==="fragmented"){let t=L(this,Fe).pos,i=fE(e);L(this,Fe).writeBox(i);let s=L(this,Fe).pos-t;L(this,Fe).seek(L(this,Fe).pos-4),L(this,Fe).writeU32(s)}else{let t=L(this,Fe).offsets.get(L(this,En)),i=L(this,Fe).pos-t;L(this,En).size=i,L(this,En).largeSize=i>=2**32,L(this,Fe).patchBox(L(this,En));let s=nl(e,L(this,wr));if(typeof L(this,Pe).fastStart=="object"){L(this,Fe).seek(L(this,wl)),L(this,Fe).writeBox(s);let r=t-L(this,Fe).pos;L(this,Fe).writeBox(AM(r))}else L(this,Fe).writeBox(s)}et(this,Kr,ro).call(this),L(this,Fe).finalize(),tn(this,Ua,!0)}};Pe=new WeakMap;Fe=new WeakMap;wl=new WeakMap;En=new WeakMap;sn=new WeakMap;Jt=new WeakMap;wr=new WeakMap;Nr=new WeakMap;Uu=new WeakMap;Es=new WeakMap;bs=new WeakMap;Ua=new WeakMap;Oh=new WeakSet;cm=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Yl))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!wE.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);const e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!TE.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!CE.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Bh=new WeakSet;hm=function(){var n;if(L(this,Fe).writeBox(TM({holdsAvc:((n=L(this,Pe).video)==null?void 0:n.codec)==="avc",fragmented:L(this,Pe).fastStart==="fragmented"})),tn(this,wl,L(this,Fe).pos),L(this,Pe).fastStart==="in-memory")tn(this,En,Lh(!1));else if(L(this,Pe).fastStart!=="fragmented"){if(typeof L(this,Pe).fastStart=="object"){let e=et(this,Nu,um).call(this);L(this,Fe).seek(L(this,Fe).pos+e)}tn(this,En,Lh(!0)),L(this,Fe).writeBox(L(this,En))}et(this,Kr,ro).call(this)};Nu=new WeakSet;um=function(){if(typeof L(this,Pe).fastStart!="object")return;let n=0,e=[L(this,Pe).fastStart.expectedVideoChunks,L(this,Pe).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};kh=new WeakSet;dm=function(){if(L(this,Pe).video&&tn(this,sn,{id:1,info:{type:"video",codec:L(this,Pe).video.codec,width:L(this,Pe).video.width,height:L(this,Pe).video.height,rotation:L(this,Pe).video.rotation??0,decoderConfig:null},timescale:L(this,Pe).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),L(this,Pe).audio&&(tn(this,Jt,{id:L(this,Pe).video?2:1,info:{type:"audio",codec:L(this,Pe).audio.codec,numberOfChannels:L(this,Pe).audio.numberOfChannels,sampleRate:L(this,Pe).audio.sampleRate,decoderConfig:null},timescale:L(this,Pe).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),L(this,Pe).audio.codec==="aac")){let n=et(this,Fu,fm).call(this,2,L(this,Pe).audio.sampleRate,L(this,Pe).audio.numberOfChannels);L(this,Jt).info.decoderConfig={codec:L(this,Pe).audio.codec,description:n,numberOfChannels:L(this,Pe).audio.numberOfChannels,sampleRate:L(this,Pe).audio.sampleRate}}};Fu=new WeakSet;fm=function(n,e,t){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),r=t,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=e.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};rl=new WeakSet;zh=function(n,e,t,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,h=et(this,Ou,pm).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:ci(c,n.timescale)}};Jn=new WeakSet;Mi=function(n,e){L(this,Pe).fastStart!=="fragmented"&&n.samples.push(e);const t=ci(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=ci(e.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,L(this,Pe).fastStart!=="fragmented"){let a=Ml(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));const o=Ml(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,L(this,Pe).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:ci(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let s=e.presentationTimestamp-n.currentChunk.startTimestamp;if(L(this,Pe).fastStart==="fragmented"){let r=L(this,sn)??L(this,Jt);const a=L(this,Pe).minFragmentDuration??1;n===r&&e.type==="key"&&s>=a&&(i=!0,et(this,Al,Bu).call(this))}else i=s>=.5}i&&(n.currentChunk&&et(this,Na,Tl).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};Ou=new WeakSet;pm=function(n,e,t){var a,o;const i=L(this,Pe).firstTimestampBehavior==="strict",s=t.lastDecodeTimestamp===-1;if(i&&s&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(L(this,Pe).firstTimestampBehavior==="offset"||L(this,Pe).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let l;L(this,Pe).firstTimestampBehavior==="offset"?l=t.firstDecodeTimestamp:l=Math.min(((a=L(this,sn))==null?void 0:a.firstDecodeTimestamp)??1/0,((o=L(this,Jt))==null?void 0:o.firstDecodeTimestamp)??1/0),e-=l,n-=l}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Na=new WeakSet;Tl=function(n){if(L(this,Pe).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),L(this,Nr).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Ml(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),L(this,Pe).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=L(this,Fe).pos;for(let e of n.currentChunk.samples)L(this,Fe).write(e.data),e.data=null;et(this,Kr,ro).call(this)}};Al=new WeakSet;Bu=function(n=!0){if(L(this,Pe).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[L(this,sn),L(this,Jt)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=EM(this,Uu)._++;if(t===1){let o=nl(e,L(this,wr),!0);L(this,Fe).writeBox(o)}let i=L(this,Fe).pos,s=Xf(t,e);L(this,Fe).writeBox(s);{let o=Lh(!1),l=0;for(let h of e)for(let f of h.currentChunk.samples)l+=f.size;let c=L(this,Fe).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=L(this,Fe).measureBox(o)+l),o.size=c,L(this,Fe).writeBox(o)}for(let o of e){o.currentChunk.offset=L(this,Fe).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)L(this,Fe).write(l.data),l.data=null}let r=L(this,Fe).pos;L(this,Fe).seek(L(this,Fe).offsets.get(s));let a=Xf(t,e);L(this,Fe).writeBox(a),L(this,Fe).seek(r);for(let o of e)o.finalizedChunks.push(o.currentChunk),L(this,Nr).push(o.currentChunk),o.currentChunk=null;n&&et(this,Kr,ro).call(this)};Kr=new WeakSet;ro=function(){L(this,Fe)instanceof Lu&&L(this,Fe).flush()};al=new WeakSet;Hh=function(){if(L(this,Ua))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var ku=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},w=(n,e,t)=>(ku(n,e,"read from private field"),t?t.call(n):e.get(n)),oe=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},Ve=(n,e,t,i)=>(ku(n,e,"write to private field"),e.set(n,t),t),ye=(n,e,t)=>(ku(n,e,"access private method"),t),mm=class{constructor(n){this.value=n}},zu=class{constructor(n){this.value=n}},gm=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,PE=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},xr=(n,e,t)=>{let i=0;for(let s=e;s<t;s++){let r=Math.floor(s/8),a=n[r],o=7-(s&7),l=(a&1<<o)>>o;i<<=1,i|=l}return i},DE=(n,e,t,i)=>{for(let s=e;s<t;s++){let r=Math.floor(s/8),a=n[r],o=7-(s&7);a&=~(1<<o),a|=(i&1<<t-s-1)>>t-s-1<<o,n[r]=a}},$l=class{},_m=class extends $l{constructor(){super(...arguments),this.buffer=null}},vm=class extends $l{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},IE=class extends $l{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},es,ht,Vh,xm,Gh,ym,Wh,Sm,ol,Xh,qh,Mm,Em=class{constructor(){oe(this,Vh),oe(this,Gh),oe(this,Wh),oe(this,ol),oe(this,qh),this.pos=0,oe(this,es,new Uint8Array(8)),oe(this,ht,new DataView(w(this,es).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,e=PE(n)){let t=0;switch(e){case 1:w(this,ht).setUint8(t++,128|n);break;case 2:w(this,ht).setUint8(t++,64|n>>8),w(this,ht).setUint8(t++,n);break;case 3:w(this,ht).setUint8(t++,32|n>>16),w(this,ht).setUint8(t++,n>>8),w(this,ht).setUint8(t++,n);break;case 4:w(this,ht).setUint8(t++,16|n>>24),w(this,ht).setUint8(t++,n>>16),w(this,ht).setUint8(t++,n>>8),w(this,ht).setUint8(t++,n);break;case 5:w(this,ht).setUint8(t++,8|n/2**32&7),w(this,ht).setUint8(t++,n>>24),w(this,ht).setUint8(t++,n>>16),w(this,ht).setUint8(t++,n>>8),w(this,ht).setUint8(t++,n);break;case 6:w(this,ht).setUint8(t++,4|n/2**40&3),w(this,ht).setUint8(t++,n/2**32|0),w(this,ht).setUint8(t++,n>>24),w(this,ht).setUint8(t++,n>>16),w(this,ht).setUint8(t++,n>>8),w(this,ht).setUint8(t++,n);break;default:throw new Error("Bad EBML VINT size "+e)}this.write(w(this,es).subarray(0,t))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let e of n)this.writeEBML(e);else if(this.offsets.set(n,this.pos),ye(this,ol,Xh).call(this,n.id),Array.isArray(n.data)){let e=this.pos,t=n.size===-1?1:n.size??4;n.size===-1?ye(this,Vh,xm).call(this,255):this.seek(this.pos+t);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let s=this.pos-i,r=this.pos;this.seek(e),this.writeEBMLVarInt(s,t),this.seek(r)}}else if(typeof n.data=="number"){let e=n.size??gm(n.data);this.writeEBMLVarInt(e),ye(this,ol,Xh).call(this,n.data,e)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),ye(this,qh,Mm).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof mm?(this.writeEBMLVarInt(4),ye(this,Gh,ym).call(this,n.data.value)):n.data instanceof zu&&(this.writeEBMLVarInt(8),ye(this,Wh,Sm).call(this,n.data.value))}};es=new WeakMap;ht=new WeakMap;Vh=new WeakSet;xm=function(n){w(this,ht).setUint8(0,n),this.write(w(this,es).subarray(0,1))};Gh=new WeakSet;ym=function(n){w(this,ht).setFloat32(0,n,!1),this.write(w(this,es).subarray(0,4))};Wh=new WeakSet;Sm=function(n){w(this,ht).setFloat64(0,n,!1),this.write(w(this,es))};ol=new WeakSet;Xh=function(n,e=gm(n)){let t=0;switch(e){case 6:w(this,ht).setUint8(t++,n/2**40|0);case 5:w(this,ht).setUint8(t++,n/2**32|0);case 4:w(this,ht).setUint8(t++,n>>24);case 3:w(this,ht).setUint8(t++,n>>16);case 2:w(this,ht).setUint8(t++,n>>8);case 1:w(this,ht).setUint8(t++,n);break;default:throw new Error("Bad UINT size "+e)}this.write(w(this,es).subarray(0,t))};qh=new WeakSet;Mm=function(n){this.write(new Uint8Array(n.split("").map(e=>e.charCodeAt(0))))};var ll,zs,Qa,cl,Yh,LE=class extends Em{constructor(n){super(),oe(this,cl),oe(this,ll,void 0),oe(this,zs,new ArrayBuffer(2**16)),oe(this,Qa,new Uint8Array(w(this,zs))),Ve(this,ll,n)}write(n){ye(this,cl,Yh).call(this,this.pos+n.byteLength),w(this,Qa).set(n,this.pos),this.pos+=n.byteLength}finalize(){ye(this,cl,Yh).call(this,this.pos),w(this,ll).buffer=w(this,zs).slice(0,this.pos)}};ll=new WeakMap;zs=new WeakMap;Qa=new WeakMap;cl=new WeakSet;Yh=function(n){let e=w(this,zs).byteLength;for(;e<n;)e*=2;if(e===w(this,zs).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(w(this,Qa),0),Ve(this,zs,t),Ve(this,Qa,i)};var Sr,ei,ti,ws,ao=class extends Em{constructor(n){super(),this.target=n,oe(this,Sr,!1),oe(this,ei,void 0),oe(this,ti,void 0),oe(this,ws,void 0)}write(n){if(!w(this,Sr))return;let e=this.pos;if(e<w(this,ti)){if(e+n.byteLength<=w(this,ti))return;n=n.subarray(w(this,ti)-e),e=0}let t=e+n.byteLength-w(this,ti),i=w(this,ei).byteLength;for(;i<t;)i*=2;if(i!==w(this,ei).byteLength){let s=new Uint8Array(i);s.set(w(this,ei),0),Ve(this,ei,s)}w(this,ei).set(n,e-w(this,ti)),Ve(this,ws,Math.max(w(this,ws),e+n.byteLength))}startTrackingWrites(){Ve(this,Sr,!0),Ve(this,ei,new Uint8Array(2**10)),Ve(this,ti,this.pos),Ve(this,ws,this.pos)}getTrackedWrites(){if(!w(this,Sr))throw new Error("Can't get tracked writes since nothing was tracked.");let e={data:w(this,ei).subarray(0,w(this,ws)-w(this,ti)),start:w(this,ti),end:w(this,ws)};return Ve(this,ei,void 0),Ve(this,Sr,!1),e}};Sr=new WeakMap;ei=new WeakMap;ti=new WeakMap;ws=new WeakMap;var UE=2**24,NE=2,Ts,Fr,Fa,ba,Pi,An,Cl,$h,Hu,bm,Vu,wm,Oa,Rl,Gu=class extends ao{constructor(n,e){var t,i;super(n),oe(this,Cl),oe(this,Hu),oe(this,Vu),oe(this,Oa),oe(this,Ts,[]),oe(this,Fr,0),oe(this,Fa,void 0),oe(this,ba,void 0),oe(this,Pi,void 0),oe(this,An,[]),Ve(this,Fa,e),Ve(this,ba,((t=n.options)==null?void 0:t.chunked)??!1),Ve(this,Pi,((i=n.options)==null?void 0:i.chunkSize)??UE)}write(n){super.write(n),w(this,Ts).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var t,i;if(w(this,Ts).length===0)return;let n=[],e=[...w(this,Ts)].sort((s,r)=>s.start-r.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let s=1;s<e.length;s++){let r=n[n.length-1],a=e[s];a.start<=r.start+r.size?r.size=Math.max(r.size,a.start+a.data.byteLength-r.start):n.push({start:a.start,size:a.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of w(this,Ts))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);if(w(this,ba))ye(this,Cl,$h).call(this,s.data,s.start),ye(this,Oa,Rl).call(this);else{if(w(this,Fa)&&s.start<w(this,Fr))throw new Error("Internal error: Monotonicity violation.");(i=(t=this.target.options).onData)==null||i.call(t,s.data,s.start),Ve(this,Fr,s.start+s.data.byteLength)}}w(this,Ts).length=0}finalize(){w(this,ba)&&ye(this,Oa,Rl).call(this,!0)}};Ts=new WeakMap;Fr=new WeakMap;Fa=new WeakMap;ba=new WeakMap;Pi=new WeakMap;An=new WeakMap;Cl=new WeakSet;$h=function(n,e){let t=w(this,An).findIndex(o=>o.start<=e&&e<o.start+w(this,Pi));t===-1&&(t=ye(this,Vu,wm).call(this,e));let i=w(this,An)[t],s=e-i.start,r=n.subarray(0,Math.min(w(this,Pi)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ye(this,Hu,bm).call(this,i,a),i.written[0].start===0&&i.written[0].end===w(this,Pi)&&(i.shouldFlush=!0),w(this,An).length>NE){for(let o=0;o<w(this,An).length-1;o++)w(this,An)[o].shouldFlush=!0;ye(this,Oa,Rl).call(this)}r.byteLength<n.byteLength&&ye(this,Cl,$h).call(this,n.subarray(r.byteLength),e+r.byteLength)};Hu=new WeakSet;bm=function(n,e){let t=0,i=n.written.length-1,s=-1;for(;t<=i;){let r=Math.floor(t+(i-t+1)/2);n.written[r].start<=e.start?(t=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,e),(s===-1||n.written[s].end<e.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};Vu=new WeakSet;wm=function(n){let t={start:Math.floor(n/w(this,Pi))*w(this,Pi),data:new Uint8Array(w(this,Pi)),written:[],shouldFlush:!1};return w(this,An).push(t),w(this,An).sort((i,s)=>i.start-s.start),w(this,An).indexOf(t)};Oa=new WeakSet;Rl=function(n=!1){var e,t;for(let i=0;i<w(this,An).length;i++){let s=w(this,An)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written){if(w(this,Fa)&&s.start+r.start<w(this,Fr))throw new Error("Internal error: Monotonicity violation.");(t=(e=this.target.options).onData)==null||t.call(e,s.data.subarray(r.start,r.end),s.start+r.start),Ve(this,Fr,s.start+r.end)}w(this,An).splice(i--,1)}}};var FE=class extends Gu{constructor(n,e){var t;super(new vm({onData:(i,s)=>n.stream.write({type:"write",data:i,position:s}),chunked:!0,chunkSize:(t=n.options)==null?void 0:t.chunkSize}),e)}},Qr=1,Ja=2,Pl=3,OE=1,BE=2,kE=17,zE=2**15,Ba=2**13,qf="https://github.com/Vanilagy/webm-muxer",Tm=6,Am=5,HE=["strict","offset","permissive"],Ue,Se,eo,to,bi,Jr,Tr,Hs,ea,ts,Or,Br,li,oo,kr,Wi,Xi,Ps,ka,za,zr,Hr,Dl,no,Ha,jh,Cm,Zh,Rm,Wu,Pm,Xu,Dm,qu,Im,Yu,Lm,$u,Um,jl,ju,Zl,Zu,Ku,Nm,Ds,Ar,Is,Cr,Kh,Fm,Qh,Om,wa,hl,Ta,ul,Qu,Bm,ni,Ei,Vr,io,Va,Il,Ju,km,Ll,ed,Aa,dl,VE=class{constructor(n){oe(this,jh),oe(this,Zh),oe(this,Wu),oe(this,Xu),oe(this,qu),oe(this,Yu),oe(this,$u),oe(this,jl),oe(this,Zl),oe(this,Ku),oe(this,Ds),oe(this,Is),oe(this,Kh),oe(this,Qh),oe(this,wa),oe(this,Ta),oe(this,Qu),oe(this,ni),oe(this,Vr),oe(this,Va),oe(this,Ju),oe(this,Ll),oe(this,Aa),oe(this,Ue,void 0),oe(this,Se,void 0),oe(this,eo,void 0),oe(this,to,void 0),oe(this,bi,void 0),oe(this,Jr,void 0),oe(this,Tr,void 0),oe(this,Hs,void 0),oe(this,ea,void 0),oe(this,ts,void 0),oe(this,Or,void 0),oe(this,Br,void 0),oe(this,li,void 0),oe(this,oo,void 0),oe(this,kr,0),oe(this,Wi,[]),oe(this,Xi,[]),oe(this,Ps,[]),oe(this,ka,void 0),oe(this,za,void 0),oe(this,zr,-1),oe(this,Hr,-1),oe(this,Dl,-1),oe(this,no,void 0),oe(this,Ha,!1),ye(this,jh,Cm).call(this,n),Ve(this,Ue,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let e=!!w(this,Ue).streaming;if(n.target instanceof _m)Ve(this,Se,new LE(n.target));else if(n.target instanceof vm)Ve(this,Se,new Gu(n.target,e));else if(n.target instanceof IE)Ve(this,Se,new FE(n.target,e));else throw new Error(`Invalid target: ${n.target}`);ye(this,Zh,Rm).call(this)}addVideoChunk(n,e,t){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,t??n.timestamp,e)}addVideoChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(ye(this,Aa,dl).call(this),!w(this,Ue).video)throw new Error("No video track declared.");w(this,ka)===void 0&&Ve(this,ka,t),i&&ye(this,Kh,Fm).call(this,i);let s=ye(this,Ta,ul).call(this,n,e,t,Qr);for(w(this,Ue).video.codec==="V_VP9"&&ye(this,Qh,Om).call(this,s),Ve(this,zr,s.timestamp);w(this,Xi).length>0&&w(this,Xi)[0].timestamp<=s.timestamp;){let r=w(this,Xi).shift();ye(this,ni,Ei).call(this,r,!1)}!w(this,Ue).audio||s.timestamp<=w(this,Hr)?ye(this,ni,Ei).call(this,s,!0):w(this,Wi).push(s),ye(this,wa,hl).call(this),ye(this,Ds,Ar).call(this)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,e)}addAudioChunkRaw(n,e,t,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(ye(this,Aa,dl).call(this),!w(this,Ue).audio)throw new Error("No audio track declared.");w(this,za)===void 0&&Ve(this,za,t),i!=null&&i.decoderConfig&&(w(this,Ue).streaming?Ve(this,ts,ye(this,Vr,io).call(this,i.decoderConfig.description)):ye(this,Va,Il).call(this,w(this,ts),i.decoderConfig.description));let s=ye(this,Ta,ul).call(this,n,e,t,Ja);for(Ve(this,Hr,s.timestamp);w(this,Wi).length>0&&w(this,Wi)[0].timestamp<=s.timestamp;){let r=w(this,Wi).shift();ye(this,ni,Ei).call(this,r,!0)}!w(this,Ue).video||s.timestamp<=w(this,zr)?ye(this,ni,Ei).call(this,s,!w(this,Ue).video):w(this,Xi).push(s),ye(this,wa,hl).call(this),ye(this,Ds,Ar).call(this)}addSubtitleChunk(n,e,t){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof e!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(ye(this,Aa,dl).call(this),!w(this,Ue).subtitles)throw new Error("No subtitle track declared.");e!=null&&e.decoderConfig&&(w(this,Ue).streaming?Ve(this,Or,ye(this,Vr,io).call(this,e.decoderConfig.description)):ye(this,Va,Il).call(this,w(this,Or),e.decoderConfig.description));let i=ye(this,Ta,ul).call(this,n.body,"key",t??n.timestamp,Pl,n.duration,n.additions);Ve(this,Dl,i.timestamp),w(this,Ps).push(i),ye(this,wa,hl).call(this),ye(this,Ds,Ar).call(this)}finalize(){if(w(this,Ha))throw new Error("Cannot finalize a muxer more than once.");for(;w(this,Wi).length>0;)ye(this,ni,Ei).call(this,w(this,Wi).shift(),!0);for(;w(this,Xi).length>0;)ye(this,ni,Ei).call(this,w(this,Xi).shift(),!0);for(;w(this,Ps).length>0&&w(this,Ps)[0].timestamp<=w(this,kr);)ye(this,ni,Ei).call(this,w(this,Ps).shift(),!1);if(w(this,li)&&ye(this,Ll,ed).call(this),w(this,Se).writeEBML(w(this,Br)),!w(this,Ue).streaming){let n=w(this,Se).pos,e=w(this,Se).pos-w(this,Is,Cr);w(this,Se).seek(w(this,Se).offsets.get(w(this,eo))+4),w(this,Se).writeEBMLVarInt(e,Tm),w(this,Tr).data=new zu(w(this,kr)),w(this,Se).seek(w(this,Se).offsets.get(w(this,Tr))),w(this,Se).writeEBML(w(this,Tr)),w(this,bi).data[0].data[1].data=w(this,Se).offsets.get(w(this,Br))-w(this,Is,Cr),w(this,bi).data[1].data[1].data=w(this,Se).offsets.get(w(this,to))-w(this,Is,Cr),w(this,bi).data[2].data[1].data=w(this,Se).offsets.get(w(this,Jr))-w(this,Is,Cr),w(this,Se).seek(w(this,Se).offsets.get(w(this,bi))),w(this,Se).writeEBML(w(this,bi)),w(this,Se).seek(n)}ye(this,Ds,Ar).call(this),w(this,Se).finalize(),Ve(this,Ha,!0)}};Ue=new WeakMap;Se=new WeakMap;eo=new WeakMap;to=new WeakMap;bi=new WeakMap;Jr=new WeakMap;Tr=new WeakMap;Hs=new WeakMap;ea=new WeakMap;ts=new WeakMap;Or=new WeakMap;Br=new WeakMap;li=new WeakMap;oo=new WeakMap;kr=new WeakMap;Wi=new WeakMap;Xi=new WeakMap;Ps=new WeakMap;ka=new WeakMap;za=new WeakMap;zr=new WeakMap;Hr=new WeakMap;Dl=new WeakMap;no=new WeakMap;Ha=new WeakMap;jh=new WeakSet;Cm=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof $l))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!HE.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};Zh=new WeakSet;Rm=function(){w(this,Se)instanceof ao&&w(this,Se).target.options.onHeader&&w(this,Se).startTrackingWrites(),ye(this,Wu,Pm).call(this),w(this,Ue).streaming||ye(this,Yu,Lm).call(this),ye(this,$u,Um).call(this),ye(this,Xu,Dm).call(this),ye(this,qu,Im).call(this),w(this,Ue).streaming||(ye(this,jl,ju).call(this),ye(this,Zl,Zu).call(this)),ye(this,Ku,Nm).call(this),ye(this,Ds,Ar).call(this)};Wu=new WeakSet;Pm=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:w(this,Ue).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};w(this,Se).writeEBML(n)};Xu=new WeakSet;Dm=function(){Ve(this,ea,{id:236,size:4,data:new Uint8Array(Ba)}),Ve(this,ts,{id:236,size:4,data:new Uint8Array(Ba)}),Ve(this,Or,{id:236,size:4,data:new Uint8Array(Ba)})};qu=new WeakSet;Im=function(){Ve(this,Hs,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};Yu=new WeakSet;Lm=function(){const n=new Uint8Array([28,83,187,107]),e=new Uint8Array([21,73,169,102]),t=new Uint8Array([22,84,174,107]);Ve(this,bi,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]}]})};$u=new WeakSet;Um=function(){let n={id:17545,data:new zu(0)};Ve(this,Tr,n);let e={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:qf},{id:22337,data:qf},w(this,Ue).streaming?null:n]};Ve(this,to,e)};jl=new WeakSet;ju=function(){let n={id:374648427,data:[]};Ve(this,Jr,n),w(this,Ue).video&&n.data.push({id:174,data:[{id:215,data:Qr},{id:29637,data:Qr},{id:131,data:OE},{id:134,data:w(this,Ue).video.codec},w(this,ea),w(this,Ue).video.frameRate?{id:2352003,data:1e9/w(this,Ue).video.frameRate}:null,{id:224,data:[{id:176,data:w(this,Ue).video.width},{id:186,data:w(this,Ue).video.height},w(this,Ue).video.alpha?{id:21440,data:1}:null,w(this,Hs)]}]}),w(this,Ue).audio&&(Ve(this,ts,w(this,Ue).streaming?w(this,ts)||null:{id:236,size:4,data:new Uint8Array(Ba)}),n.data.push({id:174,data:[{id:215,data:Ja},{id:29637,data:Ja},{id:131,data:BE},{id:134,data:w(this,Ue).audio.codec},w(this,ts),{id:225,data:[{id:181,data:new mm(w(this,Ue).audio.sampleRate)},{id:159,data:w(this,Ue).audio.numberOfChannels},w(this,Ue).audio.bitDepth?{id:25188,data:w(this,Ue).audio.bitDepth}:null]}]})),w(this,Ue).subtitles&&n.data.push({id:174,data:[{id:215,data:Pl},{id:29637,data:Pl},{id:131,data:kE},{id:134,data:w(this,Ue).subtitles.codec},w(this,Or)]})};Zl=new WeakSet;Zu=function(){let n={id:408125543,size:w(this,Ue).streaming?-1:Tm,data:[w(this,Ue).streaming?null:w(this,bi),w(this,to),w(this,Jr)]};if(Ve(this,eo,n),w(this,Se).writeEBML(n),w(this,Se)instanceof ao&&w(this,Se).target.options.onHeader){let{data:e,start:t}=w(this,Se).getTrackedWrites();w(this,Se).target.options.onHeader(e,t)}};Ku=new WeakSet;Nm=function(){Ve(this,Br,{id:475249515,data:[]})};Ds=new WeakSet;Ar=function(){w(this,Se)instanceof Gu&&w(this,Se).flush()};Is=new WeakSet;Cr=function(){return w(this,Se).dataOffsets.get(w(this,eo))};Kh=new WeakSet;Fm=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let e=n.decoderConfig.colorSpace;if(Ve(this,no,e),w(this,Hs).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[e.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[e.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[e.primaries]},{id:21945,data:[1,2][Number(e.fullRange)]}],!w(this,Ue).streaming){let t=w(this,Se).pos;w(this,Se).seek(w(this,Se).offsets.get(w(this,Hs))),w(this,Se).writeEBML(w(this,Hs)),w(this,Se).seek(t)}}n.decoderConfig.description&&(w(this,Ue).streaming?Ve(this,ea,ye(this,Vr,io).call(this,n.decoderConfig.description)):ye(this,Va,Il).call(this,w(this,ea),n.decoderConfig.description))}};Qh=new WeakSet;Om=function(n){if(n.type!=="key"||!w(this,no))return;let e=0;if(xr(n.data,0,2)!==2)return;e+=2;let t=(xr(n.data,e+1,e+2)<<1)+xr(n.data,e+0,e+1);e+=2,t===3&&e++;let i=xr(n.data,e+0,e+1);if(e++,i)return;let s=xr(n.data,e+0,e+1);if(e++,s!==0)return;e+=2;let r=xr(n.data,e+0,e+24);if(e+=24,r!==4817730)return;t>=2&&e++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[w(this,no).matrix];DE(n.data,e+0,e+3,a)};wa=new WeakSet;hl=function(){let n=Math.min(w(this,Ue).video?w(this,zr):1/0,w(this,Ue).audio?w(this,Hr):1/0),e=w(this,Ps);for(;e.length>0&&e[0].timestamp<=n;)ye(this,ni,Ei).call(this,e.shift(),!w(this,Ue).video&&!w(this,Ue).audio)};Ta=new WeakSet;ul=function(n,e,t,i,s,r){let a=ye(this,Qu,Bm).call(this,t,i);return{data:n,additions:r,type:e,timestamp:a,duration:s,trackNumber:i}};Qu=new WeakSet;Bm=function(n,e){let t=e===Qr?w(this,zr):e===Ja?w(this,Hr):w(this,Dl);if(e!==Pl){let i=e===Qr?w(this,ka):w(this,za);if(w(this,Ue).firstTimestampBehavior==="strict"&&t===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);w(this,Ue).firstTimestampBehavior==="offset"&&(n-=i)}if(n<t)throw new Error(`Timestamps must be monotonically increasing (went from ${t} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};ni=new WeakSet;Ei=function(n,e){w(this,Ue).streaming&&!w(this,Jr)&&(ye(this,jl,ju).call(this),ye(this,Zl,Zu).call(this));let t=Math.floor(n.timestamp/1e3),i=t-w(this,oo),s=e&&n.type==="key"&&i>=1e3,r=i>=zE;if((!w(this,li)||s||r)&&(ye(this,Ju,km).call(this,t),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let l={id:163,data:[a,n.data]};w(this,Se).writeEBML(l)}else{let l=Math.floor(n.duration/1e3),c={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:l}:null,n.additions?{id:30113,data:n.additions}:null]};w(this,Se).writeEBML(c)}Ve(this,kr,Math.max(w(this,kr),t))};Vr=new WeakSet;io=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};Va=new WeakSet;Il=function(n,e){let t=w(this,Se).pos;w(this,Se).seek(w(this,Se).offsets.get(n));let i=6+e.byteLength,s=Ba-i;if(s<0){let r=e.byteLength+s;e instanceof ArrayBuffer?e=e.slice(0,r):e=e.buffer.slice(0,r),s=0}n=[ye(this,Vr,io).call(this,e),{id:236,size:4,data:new Uint8Array(s)}],w(this,Se).writeEBML(n),w(this,Se).seek(t)};Ju=new WeakSet;km=function(n){w(this,li)&&ye(this,Ll,ed).call(this),w(this,Se)instanceof ao&&w(this,Se).target.options.onCluster&&w(this,Se).startTrackingWrites(),Ve(this,li,{id:524531317,size:w(this,Ue).streaming?-1:Am,data:[{id:231,data:n}]}),w(this,Se).writeEBML(w(this,li)),Ve(this,oo,n);let e=w(this,Se).offsets.get(w(this,li))-w(this,Is,Cr);w(this,Br).data.push({id:187,data:[{id:179,data:n},w(this,Ue).video?{id:183,data:[{id:247,data:Qr},{id:241,data:e}]}:null,w(this,Ue).audio?{id:183,data:[{id:247,data:Ja},{id:241,data:e}]}:null]})};Ll=new WeakSet;ed=function(){if(!w(this,Ue).streaming){let n=w(this,Se).pos-w(this,Se).dataOffsets.get(w(this,li)),e=w(this,Se).pos;w(this,Se).seek(w(this,Se).offsets.get(w(this,li))+4),w(this,Se).writeEBMLVarInt(n,Am),w(this,Se).seek(e)}if(w(this,Se)instanceof ao&&w(this,Se).target.options.onCluster){let{data:n,start:e}=w(this,Se).getTrackedWrites();w(this,Se).target.options.onCluster(n,e,w(this,oo))}};Aa=new WeakSet;dl=function(){if(w(this,Ha))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};new TextEncoder;const Vn=1080,Gn=1920,ii=30,Jh=12e6,eu=192e3,Ga=48e3;async function GE(){if(typeof VideoEncoder<"u"&&typeof VideoFrame<"u"){const n=["avc1.64002a","avc1.4d002a","avc1.42002a","avc1.640028","avc1.4d0028","avc1.420028","avc1.42E01E"];for(const e of n)try{if((await VideoEncoder.isConfigSupported({codec:e,width:Vn,height:Gn,bitrate:Jh,framerate:ii})).supported){let i=null;if(typeof AudioEncoder<"u")for(const s of["mp4a.40.2","opus"])try{if((await AudioEncoder.isConfigSupported({codec:s,sampleRate:Ga,numberOfChannels:2,bitrate:eu})).supported){i=s;break}}catch{}return{container:"mp4",ext:"mp4",mime:"video/mp4",videoCodec:e,muxerVideoCodec:"avc",audioCodec:i,muxerAudioCodec:i==="mp4a.40.2"?"aac":i==="opus"?"opus":null,label:`MP4 (H.264${i?i==="mp4a.40.2"?" + AAC":" + Opus":""})`}}}catch{}for(const e of["vp09.00.40.08","vp09.00.10.08","vp8"])try{if((await VideoEncoder.isConfigSupported({codec:e,width:Vn,height:Gn,bitrate:Jh,framerate:ii})).supported){let i=null;if(typeof AudioEncoder<"u")try{(await AudioEncoder.isConfigSupported({codec:"opus",sampleRate:Ga,numberOfChannels:2,bitrate:eu})).supported&&(i="opus")}catch{}return{container:"webm",ext:"webm",mime:"video/webm",videoCodec:e,muxerVideoCodec:e.startsWith("vp09")?"V_VP9":"V_VP8",audioCodec:i,muxerAudioCodec:i?"A_OPUS":null,label:`WebM (${e.startsWith("vp09")?"VP9":"VP8"}${i?" + Opus":""})`}}}catch{}}return{container:"unsupported",ext:"mp4",mime:"video/mp4",label:"WebCodecs Unavailable"}}function WE(){const n=typeof VideoEncoder<"u"&&typeof VideoFrame<"u";return{mime:n?"video/mp4":"video/webm",ext:n?"mp4":"webm",label:n?"MP4 (H.264 fixed-step 30fps)":"WebM"}}async function XE(n,e,t){const i=Math.min(2,n.numberOfChannels),s=n.sampleRate,r=n.length,a=1024,o=n.getChannelData(0),l=i>1?n.getChannelData(1):o;for(let c=0;c<r;c+=a){const h=Math.min(a,r-c),f=new Float32Array(h*2);f.set(o.subarray(c,c+h),0),f.set(l.subarray(c,c+h),h);const d=new AudioData({format:"f32-planar",sampleRate:s,numberOfFrames:h,numberOfChannels:2,timestamp:Math.round(c/s*1e6),data:f});t.encode(d),d.close(),t.encodeQueueSize>16&&await new Promise(m=>setTimeout(m,0))}}class qE{constructor(e,t){this.renderer=e,this.scene=t,this.isRecording=!1,this.cancelRequested=!1,this.offscreen=document.createElement("canvas"),this.offscreen.width=Vn,this.offscreen.height=Gn,this.ctx=this.offscreen.getContext("2d"),this.lastResult=null}async start({duration:e=30,audioBuffer:t=null,prepareFrame:i=null,onTick:s=null,onStop:r=null,beforeRender:a=null,afterRender:o=null,cameraSource:l=null,autoDownload:c=!0}){if(this.isRecording)return null;const h=await GE();if(h.container==="unsupported")return alert("This browser does not support WebCodecs fixed-step MP4 encoding. Please use Chrome, Edge, or Safari."),null;this.isRecording=!0,this.cancelRequested=!1,this.offscreen.width=Vn,this.offscreen.height=Gn;const f=this.renderer.getPixelRatio(),d=Math.max(1,Math.round(e*ii)),m=d/ii,g=1e6/ii,_=!!(t&&h.audioCodec&&h.muxerAudioCodec);let p,u;h.container==="mp4"?(u=new sm,p=new RE({target:u,video:{codec:h.muxerVideoCodec,width:Vn,height:Gn},audio:_?{codec:h.muxerAudioCodec,sampleRate:Ga,numberOfChannels:2}:void 0,fastStart:"in-memory"})):(u=new _m,p=new VE({target:u,video:{codec:h.muxerVideoCodec,width:Vn,height:Gn},audio:_?{codec:h.muxerAudioCodec,sampleRate:Ga,numberOfChannels:2}:void 0}));let y=null;const x=new VideoEncoder({output:(C,P)=>p.addVideoChunk(C,P),error:C=>{y=C,console.error("VideoEncoder error:",C)}});x.configure({codec:h.videoCodec,width:Vn,height:Gn,bitrate:Jh,framerate:ii,latencyMode:"quality"});let v=null;_&&(v=new AudioEncoder({output:(C,P)=>p.addAudioChunk(C,P),error:C=>{y=C,console.error("AudioEncoder error:",C)}}),v.configure({codec:h.audioCodec,sampleRate:Ga,numberOfChannels:2,bitrate:eu})),a&&a(),this.renderer.setPixelRatio(1),this.renderer.setSize(Vn,Gn,!1);const I=l.clone();I.aspect=Vn/Gn,I.updateProjectionMatrix();let A=0;try{for(let C=0;C<d&&!(this.cancelRequested||y);C++){const P=C/ii;let b="";if(i){const B=i(P,I);B&&B.captionWord&&(b=B.captionWord)}this.renderer.render(this.scene,I),this.ctx.drawImage(this.renderer.domElement,0,0,Vn,Gn),b&&Qp.drawOnCanvas(this.ctx,Vn,Gn,b);const M=Math.round(C*g),D=Math.round((C+1)*g)-M,z=new VideoFrame(this.offscreen,{timestamp:M,duration:D});for(x.encode(z,{keyFrame:C%ii===0}),z.close(),A++;x.encodeQueueSize>8&&!y&&!this.cancelRequested;)await new Promise(B=>setTimeout(B,4));s&&s(P,m,A,d),await new Promise(B=>setTimeout(B,0))}if(y)throw y;if(await x.flush(),x.close(),_&&v&&!this.cancelRequested)await XE(t,h.audioCodec,v),await v.flush(),v.close();else if(v)try{v.close()}catch{}if(!this.cancelRequested){p.finalize();const C=new Blob([u.buffer],{type:h.mime}),P=A/ii,b=P>0?C.size*8/(P*1e6):0;if(this.lastResult={blob:C,ext:h.ext,mime:h.mime,label:h.label,sizeBytes:C.size,frameCount:A,duration:P,fps:ii,measuredMbps:b},c){const M=URL.createObjectURL(C),D=document.createElement("a");D.href=M,D.download=`roblox-short-1080x1920-${Date.now()}.${h.ext}`,D.click(),setTimeout(()=>URL.revokeObjectURL(M),1e4)}return r&&r(this.lastResult),this.lastResult}return null}finally{this.isRecording=!1,this.cancelRequested=!1;try{x.state!=="closed"&&x.close()}catch{}try{v&&v.state!=="closed"&&v.close()}catch{}this.renderer.setPixelRatio(f),o&&o()}}stop(){this.isRecording&&(this.cancelRequested=!0)}}const YE="roblox-studio-web-autosave",rs="scratch",td="latest",Vs="roblox-studio-web:autosave-meta";function nd(){return new Promise((n,e)=>{const t=indexedDB.open(YE,1);t.onupgradeneeded=()=>{const i=t.result;i.objectStoreNames.contains(rs)||i.createObjectStore(rs)},t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}async function zm(n){const e=new Date().toISOString(),t={savedAt:e,snapshot:n};try{const i=await nd();return await new Promise((s,r)=>{const a=i.transaction(rs,"readwrite");a.objectStore(rs).put(t,td),a.oncomplete=()=>s(),a.onerror=()=>r(a.error)}),i.close(),localStorage.setItem(Vs,JSON.stringify({savedAt:e})),e}catch(i){try{return localStorage.setItem(`${Vs}:fallback`,JSON.stringify(t)),localStorage.setItem(Vs,JSON.stringify({savedAt:e})),e}catch{return console.warn("Autosave failed:",i),null}}}function $E(){try{const n=localStorage.getItem(Vs);return n?JSON.parse(n):null}catch{return null}}async function jE(){try{const n=await nd(),e=await new Promise((t,i)=>{const r=n.transaction(rs,"readonly").objectStore(rs).get(td);r.onsuccess=()=>t(r.result||null),r.onerror=()=>i(r.error)});if(n.close(),e)return e}catch{}try{const n=localStorage.getItem(`${Vs}:fallback`);return n?JSON.parse(n):null}catch{return null}}async function id(){try{localStorage.removeItem(Vs),localStorage.removeItem(`${Vs}:fallback`);const n=await nd();await new Promise((e,t)=>{const i=n.transaction(rs,"readwrite");i.objectStore(rs).delete(td),i.oncomplete=()=>e(),i.onerror=()=>t(i.error)}),n.close()}catch{}}let Wa=1;function Gs(n){return n?(n.userData||(n.userData={}),n.userData.placeId||(n.userData.placeId=`obj_${Wa++}`),n.userData.placeId):null}function Ul(n){var i,s,r,a;if(!n)return null;if((i=n.userData)!=null&&i.isRobloxLimb&&((s=n.userData)!=null&&s.parentRig))return{rootId:Gs(n.userData.parentRig),limbName:n.name,childPath:null};const e=[];let t=n;for(;t&&t.parent&&t.parent!==kt;){if((r=t.userData)!=null&&r.isRobloxLimb&&((a=t.userData)!=null&&a.parentRig))return{rootId:Gs(t.userData.parentRig),limbName:t.name,childPath:e.length>0?e:null};e.unshift(t.name),t=t.parent}return!t||t.parent!==kt?null:{rootId:Gs(t),limbName:null,childPath:e.length>0?e:null}}function js(n){var i,s;if(!n)return null;const e=kt.children.find(r=>{var a;return((a=r.userData)==null?void 0:a.placeId)===n.rootId})||kt.children.find(r=>r.name===n.rootId);if(!e)return null;let t=e;if(n.limbName&&((s=(i=e.userData)==null?void 0:i.limbs)!=null&&s[n.limbName])&&(t=e.userData.limbs[n.limbName]),Array.isArray(n.childPath)&&n.childPath.length>0)for(const r of n.childPath){const a=t.children.find(o=>o.name===r);if(!a)return null;t=a}return t}const Nl=document.getElementById("studio-canvas"),tu=document.getElementById("viewport-wrapper"),os=new bS({canvas:Nl,antialias:!0,preserveDrawingBuffer:!0});os.setPixelRatio(Math.min(window.devicePixelRatio,2));os.shadowMap.enabled=!0;os.shadowMap.type=rp;const Cn=new wS;Cn.background=new ze("#7ec0ee");Cn.fog=new Vl("#7ec0ee",140,420);const Ge=new bn(60,16/9,.2,1e3);Ge.position.set(16,12,20);const Hm=new RS("#ffffff","#6b7280",.85);Cn.add(Hm);const Nn=new IS("#fff8e7",1.6);Nn.position.set(45,75,35);Nn.castShadow=!0;Nn.shadow.mapSize.set(2048,2048);Nn.shadow.camera.near=5;Nn.shadow.camera.far=220;const Kl=65;Nn.shadow.camera.left=-Kl;Nn.shadow.camera.right=Kl;Nn.shadow.camera.top=Kl;Nn.shadow.camera.bottom=-Kl;Cn.add(Nn);const ZE=Gp(256,256,!0),KE=new Yn({color:"#635F62",map:ZE,roughness:.72,metalness:.05}),lo=new ee(new ot(256,20,256),KE);lo.position.set(0,-10,0);lo.receiveShadow=!0;lo.name="Baseplate";lo.userData={isBaseplate:!0};Cn.add(lo);const as=new LS(256,256,0,0);as.position.y=.01;as.material.opacity=.14;as.material.transparent=!0;Cn.add(as);const kt=new It;kt.name="Workspace";Cn.add(kt);const Ut=new FS(Ge,os.domElement);Ut.enableDamping=!0;Ut.dampingFactor=.12;Ut.target.set(0,2.5,0);Ut.mouseButtons={LEFT:null,MIDDLE:Ki.PAN,RIGHT:Ki.ROTATE};const rn=new jS(Ge,os.domElement);rn.setSpace("world");Cn.add(rn.getHelper());const Qe=new _M,pt=new ql,Et=new SM,Xn=new Qp,wn=new MM(50),Ws=new qE(os,Cn);let re=null,vt=-1,co="viewport",Vm="select",Gi=1,Rr=!1,ji=!1,Be=0,Gm="day",nn=null,Lt=null,Pr=null,Wm="voice",Zi=null,ho=!1,Yf="";function sd(){ho=!0;const n=document.getElementById("btn-export-json");n&&n.classList.add("dirty")}function Xm(){ho=!1;const n=document.getElementById("btn-export-json");n&&n.classList.remove("dirty")}window.addEventListener("beforeunload",n=>{if(ho)return n.preventDefault(),n.returnValue="",""});const $f=WE(),Fs=document.getElementById("rec-format-badge");Fs&&(Fs.textContent=`1080×1920 · 30fps · ${$f.ext.toUpperCase()}`,Fs.title=`Recording Format: ${$f.label}`);const dn=new US(new Ft,41727);dn.visible=!1;Cn.add(dn);rn.addEventListener("dragging-changed",n=>{n.value?(Zi=ls(!1),Ut.enabled=!1):(Lt||(Ut.enabled=!0),Zi&&(wn.push(Zi),Zi=null,sd(),uo()))});rn.addEventListener("objectChange",()=>{var n;re&&((n=re.userData)!=null&&n.studSize&&(re.userData.studSize=[Number(re.scale.x.toFixed(2)),Number(re.scale.y.toFixed(2)),Number(re.scale.z.toFixed(2))]),fo())});function rd(){const n=document.getElementById("hud-mount");n&&(Lt?(n.textContent=`📷 Mounted: ${Lt.label}`,n.classList.remove("hidden")):n.classList.add("hidden"))}function Xa(n){const e=document.getElementById("hud-shot");e&&(n?(e.textContent=`🎬 ${n.name}`,e.classList.remove("hidden")):e.classList.add("hidden"))}function qm(){var r,a,o,l;if(!re){alert("Select a character (R6 Rig) or any part first, then press Camera From Here.");return}let n=re,e=re.name,t=[0,.25,.55],i=[0,.25,10];(r=re.userData)!=null&&r.isR6Rig&&((a=re.userData.limbs)!=null&&a.Head)?(n=re.userData.limbs.Head,e=`${re.name}.Head`,t=[0,.15,.65],i=[0,.15,12]):re.name==="Head"&&((o=re.userData)!=null&&o.isRobloxLimb)?(e=`${((l=re.userData.parentRig)==null?void 0:l.name)||"Rig"}.Head`,t=[0,.15,.65],i=[0,.15,12]):re.isMesh&&(t=[0,.35,.65],i=[0,.35,12]);const s=Ul(n);s&&(nn=null,Lt={targetRef:s,label:e,localOffset:t,localLookAt:i},Ut.enabled=!1,ta(Ge,Ut.target),rd())}function Ym(){Lt=null,Ge.up.set(0,1,0),Ut.enabled=!0,rd()}function ta(n,e=null){if(!Lt)return!1;const t=js(Lt.targetRef);if(!t)return Ym(),!1;const i=ql.computeAttachedPose(t,Lt.localOffset,Lt.localLookAt);return i?(n.position.copy(i.position),n.up.copy(i.up),n.lookAt(i.lookAt),e&&e.copy(i.lookAt),!0):!1}function Dr(n){var t,i,s,r,a,o,l,c,h,f,d,m,g;Gs(n);const e={placeId:n.userData.placeId,name:n.name,className:((t=n.userData)==null?void 0:t.className)||"Part",shape:((i=n.userData)==null?void 0:i.shape)||null,isR6Rig:!!((s=n.userData)!=null&&s.isR6Rig),rigPreset:((r=n.userData)==null?void 0:r.rigPreset)||null,faceType:((a=n.userData)==null?void 0:a.faceType)||"smile",activeAnim:((o=n.userData)==null?void 0:o.activeAnim)||"idle",bubbleText:((l=n.userData)==null?void 0:l.bubbleText)||null,brickColor:((c=n.userData)==null?void 0:c.brickColor)||"#A3A2A5",materialType:((h=n.userData)==null?void 0:h.materialType)||"Plastic",transparency:((f=n.userData)==null?void 0:f.transparency)??0,visible:n.visible,position:n.position.toArray(),rotation:[n.rotation.x,n.rotation.y,n.rotation.z],scale:n.scale.toArray()};if(!e.isR6Rig&&((d=n.userData)==null?void 0:d.className)==="Model"&&n.children.length>0&&(e.children=n.children.filter(_=>{var p,u;return((p=_.userData)==null?void 0:p.isRobloxObject)||((u=_.userData)==null?void 0:u.className)}).map(_=>Dr(_))),e.isR6Rig&&((m=n.userData)!=null&&m.limbs)){const _=[];n.children.forEach(p=>{var u,y;!((u=p.userData)!=null&&u.isRobloxLimb)&&((y=p.userData)!=null&&y.isRobloxObject)&&_.push({limbName:null,node:Dr(p)})}),Object.entries(n.userData.limbs).forEach(([p,u])=>{u.children.forEach(y=>{var x;(x=y.userData)!=null&&x.isRobloxObject&&_.push({limbName:p,node:Dr(y)})})}),_.length>0&&(e.attachedProps=_)}if(!e.isR6Rig&&n.isMesh&&n.children.length>0){const _=n.children.filter(p=>{var u;return(u=p.userData)==null?void 0:u.isRobloxObject}).map(p=>Dr(p));_.length>0&&(e.children=_)}return n.name.startsWith("Sign_")&&(e.isSign=!0,e.signText=n.name.replace(/^Sign_/,"")),((g=n.userData)==null?void 0:g.className)==="SpawnLocation"&&(e.isSpawnLocation=!0),e}function qa(n){let e;if(n.isR6Rig)e=ss(n.rigPreset||"Noob",n.position||[0,0,0]),e.userData.activeAnim=n.activeAnim||"idle",n.faceType&&Zp(e,n.faceType),Array.isArray(n.attachedProps)&&n.attachedProps.forEach(i=>{var r;const s=qa(i.node);s&&(s.userData.isAttachedProp=!0,i.limbName&&((r=e.userData.limbs)!=null&&r[i.limbName])?e.userData.limbs[i.limbName].add(s):e.add(s))});else if(n.shape==="TextBubble")e=Xl(n.bubbleText||"Hello!",n.position||[0,6,0]);else if(n.className==="Model"&&Array.isArray(n.children))e=new It,e.name=n.name||"Model",e.position.set(...n.position||[0,0,0]),e.userData={isRobloxObject:!0,className:"Model"},n.children.forEach(i=>{const s=qa(i);s&&e.add(s)});else{if(e=Me(n.shape||"Block",{name:n.name,size:n.scale||[4,1,2],color:n.brickColor||"#A3A2A5",material:n.materialType||"Plastic",transparency:n.transparency??0,position:n.position||[0,.5,0]}),n.isSpawnLocation||n.className==="SpawnLocation"){const i=new Yn({map:Xp(),roughness:.4}),s=new ee(new Ii(.92,.92),i);s.rotation.x=-Math.PI/2,s.position.y=.505,e.add(s),e.userData.className="SpawnLocation"}if(n.isSign&&n.signText){const i=new ee(new Ii(1,1),new ia({map:Yp(n.signText,n.brickColor||"#C4281C","#F5CD30")}));i.position.z=.51,e.add(i)}Array.isArray(n.children)&&n.children.forEach(i=>{const s=qa(i);s&&(s.userData.isAttachedProp=!0,e.add(s))})}e.name=n.name||e.name,n.rotation&&e.rotation.set(n.rotation[0],n.rotation[1],n.rotation[2]),n.scale&&e.scale.set(n.scale[0],n.scale[1],n.scale[2]),n.visible!==void 0&&(e.visible=!!n.visible),e.userData.placeId=n.placeId||`obj_${Wa++}`;const t=/^obj_(\d+)$/.exec(e.userData.placeId);if(t){const i=Number(t[1]);i>=Wa&&(Wa=i+1)}return e}function ls(n=!1){return{version:2,sky:Gm,gridVisible:as.visible,loop:document.getElementById("tl-loop-chk").checked,items:kt.children.map(e=>Dr(e)),timeline:Qe.serialize(Ul),shots:pt.serialize(),audio:Et.serialize({includeData:n}),captions:Xn.serialize(),camera:{position:Ge.position.toArray(),target:Ut.target.toArray(),fov:Ge.fov,mount:Lt?{...Lt}:null},selectedRef:re?Ul(re):null}}function Ie(){wn.push(ls(!1)),sd(),uo()}function uo(){const n=document.getElementById("btn-undo"),e=document.getElementById("btn-redo");n&&(n.disabled=!wn.canUndo,n.title=wn.canUndo?`Undo (${wn.undoStack.length}) — Ctrl+Z`:"Nothing to undo"),e&&(e.disabled=!wn.canRedo,e.title=wn.canRedo?`Redo (${wn.redoStack.length}) — Ctrl+Y`:"Nothing to redo")}async function Ql(n,{decodeAudio:e=!1}={}){if(n){for(Li(null);kt.children.length>0;)kt.remove(kt.children[0]);if((n.items||[]).forEach(t=>{const i=qa(t);i&&kt.add(i)}),n.timeline?Qe.deserialize(n.timeline,js):Qe.clearAll(),pt.deserialize(n.shots),Xn.deserialize(n.captions),e?await Et.deserialize(n.audio):Et.restoreMetadata(n.audio),n.sky&&r0(n.sky),n.gridVisible!==void 0&&(as.visible=!!n.gridVisible),n.loop!==void 0&&(document.getElementById("tl-loop-chk").checked=!!n.loop),n.camera&&(n.camera.mount?(Lt={...n.camera.mount},Ut.enabled=!1):(Lt=null,Ut.enabled=!0,Array.isArray(n.camera.position)&&Ge.position.fromArray(n.camera.position),Array.isArray(n.camera.target)&&Ut.target.fromArray(n.camera.target)),n.camera.fov)){Ge.fov=Number(n.camera.fov),Ge.updateProjectionMatrix();const t=document.getElementById("cam-fov-slider"),i=document.getElementById("cam-fov-val");t&&i&&(t.value=String(Ge.fov),i.textContent=`${Math.round(Ge.fov)}°`)}if(cd(),rd(),document.getElementById("tl-follow-shots-chk").checked=pt.followShots,document.getElementById("shots-follow-chk").checked=pt.followShots,document.getElementById("audio-duck-chk").checked=Et.duckingEnabled,document.getElementById("audio-duck-level").value=String(Et.duckLevel),document.getElementById("audio-duck-val").textContent=`${Math.round(Et.duckLevel*100)}%`,Be>Qe.duration&&(Be=Qe.duration),vt=-1,jn(),$i(),Gr(),Bs(),cs(),mn(),n.selectedRef){const t=js(n.selectedRef);t&&Li(t)}uo()}}function $m(){if(!wn.canUndo)return;const n=wn.undo(ls(!1));n&&Ql(n,{decodeAudio:!1})}function jm(){if(!wn.canRedo)return;const n=wn.redo(ls(!1));n&&Ql(n,{decodeAudio:!1})}document.getElementById("btn-undo").onclick=$m;document.getElementById("btn-redo").onclick=jm;function Li(n){re=n||null,vt=-1,re?(dn.setFromObject(re),dn.visible=!0,Vm!=="select"?rn.attach(re):rn.detach()):(dn.visible=!1,rn.detach()),jn(),fo(),xn()}function Ca(n){if(Vm=n,document.querySelectorAll(".tool-btn").forEach(e=>{e.classList.toggle("active",e.dataset.tool===n)}),document.getElementById("hud-tool").textContent=`Tool: ${n.charAt(0).toUpperCase()+n.slice(1)}`,n==="select")rn.detach();else{const e={move:"translate",rotate:"rotate",scale:"scale"};rn.setMode(e[n]||"translate"),re&&rn.attach(re)}}function Zm(n){Gi=Number(n),rn.setTranslationSnap(Gi>0?Gi:null),rn.setScaleSnap(Gi>0?Gi:null),rn.setRotationSnap(Gi>0?qs.degToRad(15):null),document.getElementById("hud-snap").textContent=Gi>0?`Snap: ${Gi} Stud`:"Snap: Off"}Zm(1);const jf=new zp,Vc=new ge;let nu={x:0,y:0};Nl.addEventListener("pointerdown",n=>{co="viewport",nu={x:n.clientX,y:n.clientY}});Nl.addEventListener("pointerup",n=>{var r;if(n.button!==0||Math.hypot(n.clientX-nu.x,n.clientY-nu.y)>5||rn.dragging)return;const t=Nl.getBoundingClientRect();Vc.x=(n.clientX-t.left)/t.width*2-1,Vc.y=-((n.clientY-t.top)/t.height)*2+1,jf.setFromCamera(Vc,Ge);const i=jf.intersectObjects(kt.children,!0);if(i.length===0){Li(null);return}let s=i[0].object;if((r=s.userData)!=null&&r.redirectSelect&&(s=s.userData.redirectSelect),!n.shiftKey){let a=s;for(;a.parent&&a.parent!==kt;)a=a.parent;s=a}Li(s)});function QE(n){var e,t,i,s,r,a,o;return(e=n.userData)!=null&&e.isR6Rig?"🧑":((t=n.userData)==null?void 0:t.shape)==="TextBubble"?"💬":((i=n.userData)==null?void 0:i.className)==="SpawnLocation"?"🌀":((s=n.userData)==null?void 0:s.className)==="Model"?"📦":((r=n.userData)==null?void 0:r.shape)==="Sphere"?"⚪":((a=n.userData)==null?void 0:a.shape)==="Wedge"?"◢":((o=n.userData)==null?void 0:o.shape)==="Cylinder"?"⬭":"🟦"}function jn(){const n=document.getElementById("explorer-list");n.innerHTML="";const e=(t,i=0)=>{var f,d;const s=i>0,r=document.createElement("div");r.className=`exp-item${s?" child":""}${re===t?" selected":""}`,i>1&&(r.style.paddingLeft=`${10+i*12}px`);const a=document.createElement("div");a.className="exp-left";const o=Qe.hasTrack(t)?" ◆":"",l=(f=t.userData)!=null&&f.isAttachedProp?"🔗 ":"";a.innerHTML=`<span>${QE(t)}</span><span>${l}${t.name}${o}</span>`,r.appendChild(a);const c=document.createElement("div");c.className="exp-actions";const h=document.createElement("button");if(h.textContent=t.visible?"👁":"🚫",h.title="Toggle Visibility",h.onclick=m=>{m.stopPropagation(),Ie(),t.visible=!t.visible,jn(),re===t&&fo()},c.appendChild(h),!((d=t.userData)!=null&&d.isRobloxLimb)){const m=document.createElement("button");m.textContent="✕",m.title="Delete",m.onclick=g=>{g.stopPropagation(),ad(t)},c.appendChild(m)}r.appendChild(c),r.onclick=()=>Li(t),n.appendChild(r),t.children.forEach(m=>{var g,_;((g=m.userData)!=null&&g.isRobloxLimb||(_=m.userData)!=null&&_.isRobloxObject)&&e(m,i+1)})};kt.children.forEach(t=>e(t,0))}function fo(){var f,d,m,g,_;const n=document.getElementById("properties-body"),e=document.getElementById("prop-type");if(!re){e.textContent="No Selection",n.innerHTML='<div class="empty-props">Click any Part, Rig, or Limb in the 3D Viewport or Explorer to edit its exact Stud dimensions &amp; properties.</div>';return}const t=re;e.textContent=((f=t.userData)==null?void 0:f.className)||"Instance",n.innerHTML="";const i=(p,u)=>{const y=document.createElement("div");y.className="prop-row";const x=document.createElement("div");x.className="prop-label",x.textContent=p,y.appendChild(x),y.appendChild(u),n.appendChild(y)},s=document.createElement("input");s.className="prop-input",s.value=t.name,s.onchange=()=>{Ie(),t.name=s.value||"Part",jn(),xn()},i("Name",s);const r=document.createElement("label");r.className="tl-loop";const a=document.createElement("input");a.type="checkbox",a.checked=t.visible,a.onchange=()=>{Ie(),t.visible=a.checked,jn()};const o=document.createElement("span");if(o.textContent=t.visible?"Shown":"Hidden",a.addEventListener("change",()=>{o.textContent=a.checked?"Shown":"Hidden"}),r.appendChild(a),r.appendChild(o),i("Visible",r),!((d=t.userData)!=null&&d.isRobloxLimb)){const p=document.createElement("select");p.className="prop-select",p.id="prop-attach-select";const u=document.createElement("option");u.value="",u.textContent="None (Workspace)",p.appendChild(u);const y=(I,A)=>{let C=I;for(;C;){if(C===A)return!0;C=C.parent}return!1},x=t.parent&&t.parent!==kt?Ul(t.parent):null,v=x?JSON.stringify(x):"";kt.children.forEach(I=>{var A,C;if(!(I===t||y(I,t))){if(Gs(I),(A=I.userData)!=null&&A.isR6Rig&&I.userData.limbs){const P=JSON.stringify({rootId:I.userData.placeId,limbName:null,childPath:null}),b=document.createElement("option");b.value=P,b.textContent=`${I.name} (Rig Root)`,v===P&&(b.selected=!0),p.appendChild(b),["Head","Torso","LeftArm","RightArm","LeftLeg","RightLeg"].forEach(M=>{if(!I.userData.limbs[M])return;const D=JSON.stringify({rootId:I.userData.placeId,limbName:M,childPath:null}),z=document.createElement("option");z.value=D,z.textContent=`${I.name} → ${M}`,v===D&&(z.selected=!0),p.appendChild(z)})}else if((C=I.userData)!=null&&C.isRobloxObject){const P=JSON.stringify({rootId:I.userData.placeId,limbName:null,childPath:null}),b=document.createElement("option");b.value=P,b.textContent=I.name,v===P&&(b.selected=!0),p.appendChild(b)}}}),p.onchange=()=>{if(Ie(),!p.value)kt.attach(t),t.userData.isAttachedProp=!1;else{const I=JSON.parse(p.value),A=js(I);A&&!y(A,t)&&(A.attach(t),t.userData.isAttachedProp=!0)}dn.update(),jn(),fo()},i("Attach To",p)}const l=document.createElement("div");l.className="prop-vec3",["x","y","z"].forEach(p=>{const u=document.createElement("input");u.type="number",u.step="0.5",u.value=t.position[p].toFixed(2),u.onchange=()=>{Ie(),t.position[p]=parseFloat(u.value)||0,dn.update()},l.appendChild(u)}),i("Position (Studs)",l);const c=document.createElement("div");c.className="prop-vec3",["x","y","z"].forEach(p=>{const u=document.createElement("input");u.type="number",u.step="0.5",u.min="0.1",u.value=t.scale[p].toFixed(2),u.onchange=()=>{Ie(),t.scale[p]=Math.max(.1,parseFloat(u.value)||1),dn.update()},c.appendChild(u)}),i("Size (Studs)",c);const h=document.createElement("div");if(h.className="prop-vec3",["x","y","z"].forEach(p=>{const u=document.createElement("input");u.type="number",u.step="15",u.value=qs.radToDeg(t.rotation[p]).toFixed(0),u.onchange=()=>{Ie(),t.rotation[p]=qs.degToRad(parseFloat(u.value)||0),dn.update()},h.appendChild(u)}),i("Orientation",h),(m=t.userData)!=null&&m.isR6Rig){const p=document.createElement("select");p.className="prop-select",["idle","walk","run","jump","wave","dance","ragdoll"].forEach(y=>{const x=document.createElement("option");x.value=y,x.textContent=y.charAt(0).toUpperCase()+y.slice(1),t.userData.activeAnim===y&&(x.selected=!0),p.appendChild(x)}),p.onchange=()=>{Ie(),t.userData.activeAnim=p.value,Tu(t,Be,od(t))},i("R6 Animation",p);const u=document.createElement("select");u.className="prop-select",["smile","shocked","angry","cool"].forEach(y=>{const x=document.createElement("option");x.value=y,x.textContent=y.charAt(0).toUpperCase()+y.slice(1),t.userData.faceType===y&&(x.selected=!0),u.appendChild(x)}),u.onchange=()=>{Ie(),Zp(t,u.value)},i("Face",u)}if(((g=t.userData)==null?void 0:g.shape)==="TextBubble"){const p=document.createElement("input");p.className="prop-input",p.value=t.userData.bubbleText||"Subscribe!",p.onfocus=()=>{Zi=ls(!1)},p.oninput=()=>{t.userData.bubbleText=p.value,t.material.map=qp(p.value),t.material.needsUpdate=!0},p.onblur=()=>{Zi&&(wn.push(Zi),Zi=null,uo())},i("Bubble Text",p)}if(t.isMesh&&((_=t.userData)==null?void 0:_.shape)!=="TextBubble"){const p=document.createElement("select");p.className="prop-select",["Plastic","SmoothPlastic","Neon","Metal","Glass"].forEach(x=>{const v=document.createElement("option");v.value=x,v.textContent=x,t.userData.materialType===x&&(v.selected=!0),p.appendChild(v)}),p.onchange=()=>{Ie(),t.userData.materialType=p.value,Gc(t)},i("Material",p);const u=document.createElement("input");u.type="range",u.min="0",u.max="0.95",u.step="0.05",u.value=t.userData.transparency??0,u.oninput=()=>{t.userData.transparency=parseFloat(u.value),Gc(t)},u.onchange=()=>Ie(),i("Transparency",u);const y=document.createElement("div");y.className="brick-palette",sM.forEach(x=>{const v=document.createElement("div");v.className="brick-swatch",v.style.background=x.hex,v.title=x.name,v.onclick=()=>{Ie(),t.userData.brickColor=x.hex,Gc(t)},y.appendChild(v)}),i("BrickColor",y)}}function Gc(n){const e=n.userData.brickColor||"#A3A2A5",t=n.userData.materialType||"Plastic",i=n.userData.transparency??0;n.material=$p(e,t,i,[Math.max(1,n.scale.x),Math.max(1,n.scale.z)])}function Zt(n){Ie(),Gs(n),kt.add(n),Li(n)}function ad(n){var e,t;n&&(Ie(),Qe.removeObject(n),(e=n.userData)!=null&&e.isR6Rig&&n.userData.limbs&&Object.values(n.userData.limbs).forEach(i=>Qe.removeObject(i)),n===re&&Li(null),(t=n.parent)==null||t.remove(n),jn(),xn())}function iu(n){n.placeId=`obj_${Wa++}`,Array.isArray(n.children)&&n.children.forEach(e=>iu(e)),Array.isArray(n.attachedProps)&&n.attachedProps.forEach(e=>{e.node&&iu(e.node)})}function su(n,e,t=!1){var s,r;if(!n||!e)return;const i=t?new R(2,0,0):null;Qe.copyTrack(n,e,i),(s=n.userData)!=null&&s.isR6Rig&&((r=e.userData)!=null&&r.limbs)?Object.entries(n.userData.limbs).forEach(([a,o])=>{const l=e.userData.limbs[a];l&&su(o,l,!1)}):n.children.forEach(a=>{var l;if(!((l=a.userData)!=null&&l.isRobloxObject))return;const o=e.children.find(c=>c.name===a.name);o&&su(a,o,!1)})}function Km(){if(!re||re.parent!==kt)return;Ie();const n=Dr(re);iu(n),n.name=`${re.name}_Copy`,n.position[0]+=2;const e=qa(n);su(re,e,!0),kt.add(e),Li(e)}function od(n){var t;if(!((t=n==null?void 0:n.userData)!=null&&t.limbs))return null;let e=null;for(const i of Object.values(n.userData.limbs))Qe.hasTrack(i)&&(e||(e=new Set),e.add(i.uuid));return e}document.querySelectorAll(".dock-tab").forEach(n=>{n.onclick=()=>{document.querySelectorAll(".dock-tab").forEach(e=>e.classList.remove("active")),n.classList.add("active"),document.querySelectorAll(".dock-pane").forEach(e=>e.classList.remove("active")),document.getElementById(`dock-${n.dataset.dock}`).classList.add("active"),co="timeline"}});document.getElementById("studio-dock").addEventListener("pointerdown",()=>{co="timeline"});function cs(){document.getElementById("badge-shots").textContent=String(pt.getAll().length),document.getElementById("badge-audio").textContent=String(Et.clips.length),document.getElementById("badge-captions").textContent=String(Xn.getAll().length)}const Fn=document.getElementById("tl-scrubber"),ld=document.getElementById("tl-time-readout"),ru=document.getElementById("tl-duration-input"),Wc=document.getElementById("tl-ruler"),Zf=document.getElementById("tl-keyframes-bar"),Kf=document.getElementById("tl-shots-strip"),Qf=document.getElementById("tl-selected-info"),Ya=document.getElementById("tl-easing-select"),fl=document.getElementById("ribbon-easing-select"),Xc=document.getElementById("kf-inspector"),JE=document.getElementById("kf-insp-label"),Fl=document.getElementById("kf-insp-time"),pl=document.getElementById("kf-insp-easing"),au=document.getElementById("kf-insp-visible"),Jf=document.getElementById("kf-insp-anim-wrap"),ou=document.getElementById("kf-insp-anim"),ml=document.getElementById("tl-del-key");function Jl(n){Ya.value=n,fl.value=n}Ya.onchange=()=>{Jl(Ya.value),re&&vt>=0&&(Ie(),Qe.updateKeyframe(re,vt,{easing:Ya.value}),xn(),mn())};fl.onchange=()=>{Jl(fl.value),re&&vt>=0&&(Ie(),Qe.updateKeyframe(re,vt,{easing:fl.value}),xn(),mn())};function eb(){Wc.innerHTML="";const n=Qe.duration;let e=5;n<=10?e=1:n<=20?e=2:n<=45?e=5:n<=90?e=10:n<=180?e=20:e=30;for(let t=0;t<=n+.001;t+=e){const i=Math.min(n,t),s=document.createElement("span");s.className="tl-ruler-tick",s.style.left=`${i/n*100}%`,s.textContent=`${Math.round(i)}s`,Wc.appendChild(s)}if(Math.floor(n)%e!==0){const t=document.createElement("span");t.className="tl-ruler-tick",t.style.left="100%",t.textContent=`${Math.round(n)}s`,Wc.appendChild(t)}}function cd(){Fn.max=String(Qe.duration),ru.value=String(Qe.duration),Fl.max=String(Qe.duration),ld.textContent=`${Be.toFixed(2)}s / ${Qe.duration.toFixed(2)}s`,eb(),xn(),Ls()}function Qm(n){Ie();const e=Qe.setDuration(n);Be>e&&(Be=e,Fn.value=String(Be)),cd(),mn()}ru.onchange=()=>Qm(ru.value);document.querySelectorAll(".dur-chip").forEach(n=>{n.onclick=()=>Qm(Number(n.dataset.dur))});function Ls(){Kf.innerHTML="";const n=Qe.duration;pt.getSorted().forEach(e=>{const t=Math.max(0,Math.min(100,e.inTime/n*100)),i=Math.max(1,Math.min(100-t,(e.outTime-e.inTime)/n*100)),s=document.createElement("div");s.className=`shot-strip-block${e.type==="attached"?" attached":""}`,s.style.left=`${t}%`,s.style.width=`${i}%`,s.textContent=e.name,s.title=`${e.name} (${e.inTime}s – ${e.outTime}s) · ${e.type==="attached"?"Head-Cam":"Free Cam"}`,s.onclick=()=>{Be=e.inTime,Fn.value=String(Be),mn()},Kf.appendChild(s)})}function xn(){var t;Zf.innerHTML="";const n=Qe.duration;if(!re){Qf.textContent="Select a Part or R6 Rig limb to keyframe",vt=-1,Xc.classList.add("hidden"),ml.disabled=!0;return}const e=Qe.getKeyframesFor(re);if(Qf.textContent=`Keyframing: ${re.name} (${e.length} key${e.length===1?"":"s"})`,vt>=e.length&&(vt=e.length-1),e.forEach((i,s)=>{const r=document.createElement("div"),a=i.easing||"linear";r.className=`kf-diamond easing-${a}${s===vt?" selected":""}`,r.style.left=`${Math.max(0,Math.min(100,i.time/n*100))}%`;const o=i.animState?` · ${i.animState}`:"",l=i.visible===!1?" · HIDDEN":"";r.title=`Key @ ${i.time.toFixed(2)}s · ${a}${o}${l}`,r.onclick=c=>{c.stopPropagation(),co="timeline",vt=s,Be=i.time,Fn.value=String(Be),Jl(a),xn(),mn()},Zf.appendChild(r)}),vt>=0&&e[vt]){const i=e[vt];Xc.classList.remove("hidden"),ml.disabled=!1,JE.textContent=`${re.name} Key @ ${i.time.toFixed(2)}s`,Fl.value=String(i.time),pl.value=i.easing||"linear",au.checked=i.visible!==void 0?i.visible:!0,(t=re.userData)!=null&&t.isR6Rig?(Jf.classList.remove("hidden"),ou.value=i.animState||re.userData.activeAnim||"idle"):Jf.classList.add("hidden")}else Xc.classList.add("hidden"),ml.disabled=!0}Fl.onchange=()=>{if(!re||vt<0)return;Ie();const n=Qe.updateKeyframe(re,vt,{time:parseFloat(Fl.value)||0});n!==null&&(vt=n),xn(),mn()};pl.onchange=()=>{!re||vt<0||(Ie(),Qe.updateKeyframe(re,vt,{easing:pl.value}),Jl(pl.value),xn(),mn())};au.onchange=()=>{!re||vt<0||(Ie(),Qe.updateKeyframe(re,vt,{visible:au.checked}),xn(),mn())};ou.onchange=()=>{!re||vt<0||(Ie(),Qe.updateKeyframe(re,vt,{animState:ou.value}),xn(),mn())};const ec=()=>{!re||vt<0||(Ie(),Qe.deleteKeyframe(re,vt),vt=-1,xn(),jn(),mn())};ml.onclick=ec;document.getElementById("kf-insp-delete").onclick=ec;document.getElementById("btn-delete-keyframe").onclick=ec;const Jm=()=>{var e;if(!re)return;Ie();const n=Qe.addKeyframe(re,Be,{easing:Ya.value,visible:re.visible,animState:(e=re.userData)!=null&&e.isR6Rig?re.userData.activeAnim||"idle":null});n&&(vt=n.index),xn(),jn()};document.getElementById("tl-add-key").onclick=Jm;document.getElementById("btn-add-keyframe").onclick=Jm;document.getElementById("btn-clear-keyframes").onclick=()=>{re&&(Ie(),Qe.clearFor(re),vt=-1,xn(),jn())};const tb=document.getElementById("caption-preview-box"),nb=document.getElementById("caption-preview-word");function Os(n){const e=Xn.getActiveWord(n);nb.textContent=e?e.toUpperCase():"",tb.classList.toggle("shorts-bounded",Rr),document.getElementById("caption-preview-layer").classList.toggle("shorts-active",Rr)}function hd(n){Qe.evaluate(n),kt.children.forEach(e=>{var t;(t=e.userData)!=null&&t.isR6Rig&&Tu(e,n,od(e))})}function mn({forceFollowShots:n=!1}={}){if(ld.textContent=`${Be.toFixed(2)}s / ${Qe.duration.toFixed(2)}s`,hd(Be),n||pt.followShots&&ji&&pt.getAll().length>0){const{shot:t,prevShot:i}=pt.getShotContextAtTime(Be);t?(t.id!==Pr&&(Pr=t.id),pt.applyShotToCamera(t,Ge,Ut.target,js,i,Be,30),Xa(t)):(Pr=null,Xa(null),Lt&&ta(Ge,Ut.target))}else Pr=null,Xa(null),Lt&&ta(Ge,Ut.target);Os(Be),re&&dn.update()}Fn.addEventListener("input",()=>{Be=parseFloat(Fn.value),ji&&Et.playFrom(Be,Qe.duration),mn({forceFollowShots:pt.followShots&&pt.getAll().length>0})});function tc(n){ji=n;const e=document.getElementById("btn-play-anim"),t=document.getElementById("tl-play");e.innerHTML=ji?'<span class="icon">⏸</span><span>Pause</span>':'<span class="icon">▶</span><span>Play</span>',t.textContent=ji?"⏸ Pause":"▶ Play",ji?(Be>=Qe.duration&&(Be=0),Et.playFrom(Be,Qe.duration)):Et.stop()}function ud(){tc(!ji)}document.getElementById("btn-play-anim").onclick=ud;document.getElementById("tl-play").onclick=ud;document.getElementById("tl-stop").onclick=()=>{tc(!1),Be=0,Fn.value="0",mn()};const lu=document.getElementById("tl-follow-shots-chk"),cu=document.getElementById("shots-follow-chk");function e0(n){pt.followShots=n,lu.checked=n,cu.checked=n}lu.onchange=()=>e0(lu.checked);cu.onchange=()=>e0(cu.checked);function t0(n=null){const e=pt.getNextDefaultWindow(Qe.duration),t=n||`Shot ${pt.getAll().length+1}`;return Lt?{name:t,inTime:e.inTime,outTime:e.outTime,type:"attached",attachedRef:{...Lt.targetRef},attachedLabel:Lt.label,localOffset:[...Lt.localOffset],localLookAt:[...Lt.localLookAt],fov:Ge.fov,roll:Ge.rotation.z}:{name:t,inTime:e.inTime,outTime:e.outTime,type:"free",position:Ge.position.toArray().map(i=>Number(i.toFixed(2))),target:Ut.target.toArray().map(i=>Number(i.toFixed(2))),fov:Ge.fov,roll:Ge.rotation.z}}document.getElementById("btn-save-shot").onclick=()=>{Ie();const n=document.getElementById("shot-new-name"),e=t0(n.value.trim()||null);n.value="",pt.addShot(e),$i(),Ls(),cs()};function $i(){const n=document.getElementById("shots-list"),e=pt.getAll();if(n.innerHTML="",e.length===0){n.innerHTML=`<div class="dock-empty">No shots saved yet. Frame an angle (or press Camera From Here on a character's Head), then click Save Current Cam as Shot.</div>`;return}e.forEach((t,i)=>{const s=document.createElement("div");s.className=`shot-row${Pr===t.id?" active":""}`;const r=document.createElement("span");r.className=`shot-type-badge${t.type==="attached"?" attached":""}`,r.textContent=t.type==="attached"?`Head-Cam: ${t.attachedLabel||"Part"}`:"Free Cam",s.appendChild(r);const a=document.createElement("input");a.className="tl-text-input",a.value=t.name,a.onchange=()=>{Ie(),pt.updateShot(t.id,{name:a.value.trim()||`Shot ${i+1}`}),Ls()},s.appendChild(a);const o=document.createElement("label");o.className="tl-inline-label",o.textContent="In ";const l=document.createElement("input");l.type="number",l.className="tl-num-input",l.min="0",l.step="0.1",l.value=String(t.inTime),l.onchange=()=>{Ie(),pt.updateShot(t.id,{inTime:parseFloat(l.value)||0}),Ls()},o.appendChild(l),s.appendChild(o);const c=document.createElement("label");c.className="tl-inline-label",c.textContent="Out ";const h=document.createElement("input");h.type="number",h.className="tl-num-input",h.min="0.1",h.step="0.1",h.value=String(t.outTime),h.onchange=()=>{Ie(),pt.updateShot(t.id,{outTime:parseFloat(h.value)||1}),Ls()},c.appendChild(h),s.appendChild(c);const f=document.createElement("label");f.className="tl-inline-label",f.title="Transition from previous shot into this shot";const d=document.createElement("select");d.className="tl-select",[{v:"cut",l:"Cut"},{v:"linear",l:"Linear"},{v:"ease-in",l:"Ease In"},{v:"ease-out",l:"Ease Out"},{v:"ease-in-out",l:"Ease In-Out"}].forEach(({v:x,l:v})=>{const I=document.createElement("option");I.value=x,I.textContent=v,(t.transition||"cut")===x&&(I.selected=!0),d.appendChild(I)});const m=document.createElement("input");m.type="number",m.className="tl-num-input",m.style.width="44px",m.min="0",m.max="300",m.step="1",m.value=String(t.transitionFrames||0),m.title="Transition duration in frames (at 30 fps)",m.disabled=(t.transition||"cut")==="cut",d.onchange=()=>{Ie();const x=d.value,v=x==="cut"?0:t.transitionFrames>0?t.transitionFrames:15;pt.updateShot(t.id,{transition:x,transitionFrames:v}),m.value=String(v),m.disabled=x==="cut"},m.onchange=()=>{Ie(),pt.updateShot(t.id,{transitionFrames:parseInt(m.value,10)||0})},f.appendChild(d),f.appendChild(m),s.appendChild(f);const g=document.createElement("button");g.className="tl-btn mini",g.textContent="👁 View",g.title="Jump playhead & preview this shot",g.onclick=()=>{Be=t.inTime,Fn.value=String(Be),hd(Be),pt.applyShotToCamera(t,Ge,Ut.target,js),Pr=t.id,Xa(t),$i()},s.appendChild(g);const _=document.createElement("button");_.className="tl-btn mini",_.textContent="↻ Update",_.title="Overwrite this shot with the current camera",_.onclick=()=>{Ie();const x=t0(t.name);pt.updateShot(t.id,{...x,inTime:t.inTime,outTime:t.outTime}),$i(),Ls()},s.appendChild(_);const p=document.createElement("button");p.className="tl-btn mini",p.textContent="↑",p.disabled=i===0,p.onclick=()=>{Ie(),pt.moveShot(t.id,-1),$i()},s.appendChild(p);const u=document.createElement("button");u.className="tl-btn mini",u.textContent="↓",u.disabled=i===e.length-1,u.onclick=()=>{Ie(),pt.moveShot(t.id,1),$i()},s.appendChild(u);const y=document.createElement("button");y.className="tl-btn mini danger",y.textContent="✕",y.onclick=()=>{Ie(),pt.deleteShot(t.id),$i(),Ls(),cs()},s.appendChild(y),n.appendChild(s)})}const n0=document.getElementById("file-import-audio"),ep=document.getElementById("audio-duck-chk"),hu=document.getElementById("audio-duck-level"),ib=document.getElementById("audio-duck-val");ep.onchange=()=>{Ie(),Et.duckingEnabled=ep.checked};hu.oninput=()=>{const n=parseFloat(hu.value);Et.duckLevel=n,ib.textContent=`${Math.round(n*100)}%`};hu.onchange=()=>Ie();n0.onchange=async n=>{var t;const e=(t=n.target.files)==null?void 0:t[0];if(n.target.value="",!!e)try{Ie(),await Et.importFile(e,Wm,Be),Gr(),cs()}catch(i){alert(`Could not import audio file: ${i.message||i}`)}};function Gr(){const n=document.getElementById("audio-tracks-container");n.innerHTML="";const e={voice:"Voice",effects:"Effects",music:"Music"};In.forEach(t=>{const i=document.createElement("div");i.className=`audio-track-lane track-${t}`;const s=document.createElement("div");s.className="audio-track-head";const r=document.createElement("span");r.className="audio-track-name",r.textContent=e[t],s.appendChild(r);const a=document.createElement("button");a.className="tl-btn mini",a.textContent=Et.trackMuted[t]?"🔇":"🔊",a.title=`Mute/Unmute ${e[t]}`,a.onclick=()=>{Ie(),Et.setTrackMuted(t,!Et.trackMuted[t]),Gr()},s.appendChild(a);const o=document.createElement("input");o.type="range",o.className="mini-range",o.min="0",o.max="1.5",o.step="0.05",o.value=String(Et.trackVolumes[t]),o.title=`${e[t]} track volume`,o.oninput=()=>Et.setTrackVolume(t,o.value),o.onchange=()=>Ie(),s.appendChild(o);const l=document.createElement("button");l.className="tl-btn mini accent",l.textContent="+",l.title=`Import mp3/wav/ogg to ${e[t]}`,l.onclick=()=>{Wm=t,n0.click()},s.appendChild(l),i.appendChild(s);const c=document.createElement("div");c.className="audio-clips-row";const h=Et.getClipsForTrack(t);if(h.length===0){const f=document.createElement("span");f.style.color="#777",f.style.fontSize="10px",f.textContent=`No ${e[t].toLowerCase()} clips — click + to import .mp3 / .wav / .ogg`,c.appendChild(f)}else h.forEach(f=>{const d=document.createElement("div");d.className="audio-clip-card";const m=Et.waveformPeaks.get(f.id);if(m&&m.length>0){const u=document.createElement("div");u.className="clip-waveform",m.slice(0,16).forEach(y=>{const x=document.createElement("span");x.style.height=`${Math.max(2,Math.round(y*14))}px`,u.appendChild(x)}),d.appendChild(u)}const g=document.createElement("span");g.className="clip-name",g.textContent=f.name,g.title=`${f.name} (${f.duration.toFixed(2)}s)`,d.appendChild(g);const _=(u,y,x,v)=>{const I=document.createElement("label");I.className="tl-inline-label",I.style.fontSize="9px",I.title=v,I.textContent=u;const A=document.createElement("input");return A.type="number",A.className="clip-num",A.step="0.1",A.value=String(y),A.onchange=()=>{Ie(),x(parseFloat(A.value)||0),Gr()},I.appendChild(A),I};d.appendChild(_("Start ",f.startTime,u=>Et.updateClip(f.id,{startTime:u}),"Clip start time on timeline (s)")),d.appendChild(_("Vol ",f.volume,u=>Et.updateClip(f.id,{volume:u}),"Clip volume multiplier (0–2)")),d.appendChild(_("In ",f.trimStart,u=>Et.updateClip(f.id,{trimStart:u}),"Trim start offset into clip (s)")),d.appendChild(_("Out ",f.trimEnd,u=>Et.updateClip(f.id,{trimEnd:u}),"Trim end point in clip (s)"));const p=document.createElement("button");p.className="tl-btn mini danger",p.textContent="✕",p.onclick=()=>{Ie(),Et.deleteClip(f.id),Gr(),cs()},d.appendChild(p),c.appendChild(d)});i.appendChild(c),n.appendChild(i)})}const gl=document.getElementById("cap-word-input"),tp=document.getElementById("cap-in-input"),np=document.getElementById("cap-out-input"),i0=()=>{const n=gl.value.trim();if(!n)return;Ie();const e=parseFloat(tp.value),t=parseFloat(np.value),i=Xn.addCaption(n,isNaN(e)?Be:e,isNaN(t)?Be+.45:t);gl.value="",tp.value=String(i.outTime.toFixed(2)),np.value=String((i.outTime+.45).toFixed(2)),gl.focus(),Bs(),cs(),Os(Be)};document.getElementById("btn-add-caption").onclick=i0;gl.addEventListener("keydown",n=>{n.key==="Enter"&&i0()});function Bs(){const n=document.getElementById("captions-list"),e=Xn.getSorted();if(n.innerHTML="",e.length===0){n.innerHTML='<div class="dock-empty" style="grid-column:1/-1">No captions yet. Type a word, set its In and Out time, and press + Add Word.</div>';return}e.forEach(t=>{const i=document.createElement("div"),s=Be>=t.inTime&&Be<t.outTime;i.className=`cap-row${s?" active":""}`;const r=document.createElement("input");r.className="cap-word-edit",r.value=t.word,r.onchange=()=>{Ie(),Xn.updateCaption(t.id,{word:r.value}),Os(Be)},i.appendChild(r);const a=document.createElement("input");a.type="number",a.className="clip-num",a.step="0.05",a.min="0",a.value=String(t.inTime),a.title="In time (s)",a.onchange=()=>{Ie(),Xn.updateCaption(t.id,{inTime:parseFloat(a.value)||0}),Bs(),Os(Be)},i.appendChild(a);const o=document.createElement("input");o.type="number",o.className="clip-num",o.step="0.05",o.min="0.05",o.value=String(t.outTime),o.title="Out time (s)",o.onchange=()=>{Ie(),Xn.updateCaption(t.id,{outTime:parseFloat(o.value)||.45}),Bs(),Os(Be)},i.appendChild(o);const l=document.createElement("button");l.className="tl-btn mini",l.textContent="→",l.title="Jump playhead to this caption",l.onclick=()=>{Be=t.inTime,Fn.value=String(Be),mn(),Bs()},i.appendChild(l);const c=document.createElement("button");c.className="tl-btn mini danger",c.textContent="✕",c.onclick=()=>{Ie(),Xn.deleteCaption(t.id),Bs(),cs(),Os(Be)},i.appendChild(c),n.appendChild(i)})}document.querySelectorAll(".ribbon-tab").forEach(n=>{n.onclick=()=>{document.querySelectorAll(".ribbon-tab").forEach(e=>e.classList.remove("active")),n.classList.add("active"),document.querySelectorAll(".ribbon-bar").forEach(e=>e.classList.add("hidden")),document.getElementById(`ribbon-${n.dataset.tab}`).classList.remove("hidden")}});document.querySelectorAll(".tool-btn").forEach(n=>{n.onclick=()=>Ca(n.dataset.tool)});document.getElementById("select-snap").onchange=n=>Zm(n.target.value);document.getElementById("btn-add-block").onclick=()=>Zt(Me("Block"));document.getElementById("tb-block").onclick=()=>Zt(Me("Block"));document.getElementById("btn-add-sphere").onclick=()=>Zt(Me("Sphere"));document.getElementById("tb-sphere").onclick=()=>Zt(Me("Sphere"));document.getElementById("btn-add-wedge").onclick=()=>Zt(Me("Wedge"));document.getElementById("tb-wedge").onclick=()=>Zt(Me("Wedge"));document.getElementById("btn-add-cylinder").onclick=()=>Zt(Me("Cylinder"));document.getElementById("tb-cylinder").onclick=()=>Zt(Me("Cylinder"));document.getElementById("btn-add-cornerwedge").onclick=()=>Zt(Me("CornerWedge"));document.getElementById("tb-cornerwedge").onclick=()=>Zt(Me("CornerWedge"));document.getElementById("btn-add-noob").onclick=()=>Zt(ss("Noob",[0,0,0]));document.getElementById("tb-noob").onclick=()=>Zt(ss("Noob",[0,0,0]));document.getElementById("btn-add-dummy").onclick=()=>Zt(ss("Dummy",[3,0,0]));document.getElementById("tb-dummy").onclick=()=>Zt(ss("Dummy",[3,0,0]));document.getElementById("tb-bacon").onclick=()=>Zt(ss("Bacon",[-3,0,0]));document.getElementById("btn-add-bubble").onclick=()=>Zt(Xl("Wait what?!",[0,6.2,0]));document.getElementById("tb-bubble").onclick=()=>Zt(Xl("Subscribe!",[0,6.2,0]));const s0=()=>Zt(Kp());document.getElementById("btn-load-city").onclick=s0;document.getElementById("tb-city").onclick=s0;document.querySelectorAll("[data-preset]").forEach(n=>{n.onclick=()=>Zt(Si(n.dataset.preset,[0,0,-6]))});document.querySelectorAll("[data-rig-anim]").forEach(n=>{n.onclick=()=>{var e;(e=re==null?void 0:re.userData)!=null&&e.isR6Rig&&(Ie(),re.userData.activeAnim=n.dataset.rigAnim,Tu(re,Be,od(re)),fo())}});const sb={day:{bg:"#7ec0ee",hemi:"#ffffff",sun:"#fff8e7",intensity:1.6},sunset:{bg:"#f97316",hemi:"#fed7aa",sun:"#fb923c",intensity:1.4},night:{bg:"#0f172a",hemi:"#334155",sun:"#93c5fd",intensity:.7},neon:{bg:"#090014",hemi:"#4c1d95",sun:"#c084fc",intensity:.9}};function r0(n){const e=sb[n];e&&(Gm=n,Cn.background=new ze(e.bg),Cn.fog=new Vl(e.bg,140,420),Hm.color.set(e.hemi),Nn.color.set(e.sun),Nn.intensity=e.intensity)}document.querySelectorAll("[data-sky]").forEach(n=>{n.onclick=()=>{Ie(),r0(n.dataset.sky)}});function rb(){if(re){const n=new Ks().setFromObject(re),e=new R;return n.getCenter(e),e}return new R(0,3,2)}function dd(n){Ym();const e=rb(),t={hero:{offset:[12,8,16],fov:60,roll:0},closeup:{offset:[0,1.4,5.5],fov:45,roll:0},low:{offset:[4,-1.2,8],fov:70,roll:0},ots:{offset:[3.2,2.2,-5.5],fov:55,roll:0},side:{offset:[14,1.5,0],fov:55,roll:0},top:{offset:[0,26,.05],fov:60,roll:0},citywide:{offset:[38,28,48],fov:65,roll:0},dutch:{offset:[7,2.5,9],fov:75,roll:.22}},i=t[n]||t.hero,s=n==="citywide"?new R(0,4,0):e.clone(),r=s.clone().add(new R(...i.offset));r.y<.8&&(r.y=.8),nn={startPos:Ge.position.clone(),endPos:r,startTarget:Ut.target.clone(),endTarget:s,startFov:Ge.fov,endFov:i.fov,startRoll:Ge.rotation.z,endRoll:i.roll,progress:0},document.querySelectorAll(".cam-pill[data-cam]").forEach(l=>{l.classList.toggle("active",l.dataset.cam===n)});const a=document.getElementById("cam-fov-slider"),o=document.getElementById("cam-fov-val");a&&o&&(a.value=String(i.fov),o.textContent=`${i.fov}°`)}document.querySelectorAll("[data-cam]").forEach(n=>{n.onclick=()=>dd(n.dataset.cam)});document.getElementById("cam-fov-slider").oninput=n=>{const e=Number(n.target.value);Ge.fov=e,Ge.updateProjectionMatrix(),document.getElementById("cam-fov-val").textContent=`${e}°`};document.getElementById("btn-toggle-grid").onclick=()=>{as.visible=!as.visible};document.getElementById("btn-cam-from-here").onclick=qm;document.getElementById("btn-quick-cam-from-here").onclick=qm;document.getElementById("btn-reset-cam").onclick=()=>dd("hero");document.getElementById("btn-duplicate").onclick=Km;document.getElementById("btn-delete").onclick=()=>ad(re);document.getElementById("btn-shorts-mode").onclick=n=>{Rr=!Rr,n.currentTarget.classList.toggle("active",Rr),document.getElementById("shorts-overlay").classList.toggle("hidden",!Rr),Os(Be)};const _a=document.getElementById("btn-record-video"),$o=document.getElementById("hud-rec");_a.onclick=async()=>{if(Ws.isRecording)Ws.stop();else{tc(!1);const n=Qe.duration,e=pt.getAll().length>0,t=dn.visible,i=rn.getHelper().visible,s=document.getElementById("caption-preview-layer").style.display,r=Math.max(1,Math.round(n*30));_a.classList.add("recording"),_a.textContent="⏹ Cancel Export",$o.classList.remove("hidden"),$o.textContent="● Preparing audio...",Fs.textContent=`Rendering 0/${r}f @ 30fps`;let a=null;try{a=await Et.renderOffline(n,48e3)}catch(o){console.warn("Offline audio render skipped:",o)}Be=0,Fn.value="0",await Ws.start({duration:n,audioBuffer:a,cameraSource:Ge,beforeRender:()=>{dn.visible=!1,rn.getHelper().visible=!1,document.getElementById("caption-preview-layer").style.display="none"},afterRender:()=>{dn.visible=t&&!!re,rn.getHelper().visible=i,document.getElementById("caption-preview-layer").style.display=s,nc(),_a.classList.remove("recording"),_a.textContent="⏺ Record Video",$o.classList.add("hidden")},prepareFrame:(o,l)=>{if(Be=o,Fn.value=String(o),ld.textContent=`${o.toFixed(2)}s / ${n.toFixed(2)}s`,hd(o),e){const{shot:c,prevShot:h}=pt.getShotContextAtTime(o);c?(pt.applyShotToCamera(c,l,null,js,h,o,30),l.aspect=1080/1920,l.updateProjectionMatrix(),Xa(c)):Lt?ta(l,null):(l.position.copy(Ge.position),l.quaternion.copy(Ge.quaternion),l.fov=Ge.fov,l.aspect=1080/1920,l.updateProjectionMatrix())}else Lt?ta(l,null):(l.position.copy(Ge.position),l.quaternion.copy(Ge.quaternion),l.fov=Ge.fov,l.aspect=1080/1920,l.updateProjectionMatrix());return{captionWord:Xn.getActiveWord(o)}},onTick:(o,l,c,h)=>{const f=Math.round(c/h*100);$o.textContent=`● RENDER 1080×1920 · ${c}/${h}f (${f}%)`,Fs.textContent=`Exporting ${o.toFixed(1)}s / ${l.toFixed(1)}s · 30fps`},onStop:({ext:o,sizeBytes:l,frameCount:c,fps:h,measuredMbps:f})=>{const d=(l/1048576).toFixed(2),m=f.toFixed(2);Yf=`Saved .${o} · ${d} MB · ${m} Mbps · ${c}f @ ${h}fps`,Fs.textContent=Yf,Fs.title=`Measured output: ${d} MB, ${c} frames, ${(c/h).toFixed(2)}s, ${m} Mbps`}})}};document.getElementById("btn-export-json").onclick=async()=>{const n=ls(!0),e=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download="roblox-place.json",i.click(),setTimeout(()=>URL.revokeObjectURL(t),3e3),Xm(),await id()};document.getElementById("btn-import-json").onclick=()=>document.getElementById("file-import-json").click();document.getElementById("file-import-json").onchange=async n=>{var t;const e=(t=n.target.files)==null?void 0:t[0];if(n.target.value="",!!e)try{const i=JSON.parse(await e.text());Ie(),await Ql(i,{decodeAudio:!0}),Xm(),await id()}catch(i){alert(`Failed to load place file: ${i.message||i}`)}};setInterval(()=>{ho&&!Ws.isRecording&&zm(ls(!0))},3e4);window.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&ho&&!Ws.isRecording&&zm(ls(!0))});(function(){const e=$E();if(!e||!e.savedAt)return;const t=document.getElementById("autosave-banner"),i=document.getElementById("autosave-banner-text"),s=document.getElementById("btn-autosave-restore"),r=document.getElementById("btn-autosave-dismiss");if(!t||!i||!s||!r)return;const a=new Date(e.savedAt).toLocaleString();i.textContent=`Recovered unsaved autosave from ${a}.`,t.classList.remove("hidden"),s.onclick=async()=>{const o=await jE();o&&o.snapshot&&(await Ql(o.snapshot,{decodeAudio:!0}),sd()),t.classList.add("hidden")},r.onclick=async()=>{await id(),t.classList.add("hidden")}})();window.addEventListener("keydown",n=>{const e=n.target.tagName;if(e==="INPUT"||e==="SELECT"||e==="TEXTAREA")return;const t=n.key.toLowerCase();if((n.ctrlKey||n.metaKey)&&t==="z"&&!n.shiftKey)n.preventDefault(),$m();else if((n.ctrlKey||n.metaKey)&&(t==="y"||t==="z"&&n.shiftKey))n.preventDefault(),jm();else if((n.ctrlKey||n.metaKey)&&t==="d")n.preventDefault(),Km();else if(t==="q")Ca("select");else if(t==="w")Ca("move");else if(t==="e")Ca("rotate");else if(t==="r")Ca("scale");else if(t==="delete"||t==="backspace")vt>=0&&(n.shiftKey||co==="timeline")?ec():ad(re);else if(t===" ")n.preventDefault(),ud();else{const i={1:"hero",2:"closeup",3:"low",4:"ots",5:"side",6:"top",7:"citywide",8:"dutch"};i[t]&&dd(i[t])}});function ab(){const n=Kp(),e=ss("Noob",[-2.5,1.2,12]);e.userData.activeAnim="wave";const t=ss("Bacon",[2.5,1.2,12]);t.userData.activeAnim="dance";const i=Xl("WAIT FOR THE END! 😱",[-2.5,7.5,12]);[n,e,t,i].forEach(s=>{Gs(s),kt.add(s)}),Ge.position.set(16,13,28),Ut.target.set(0,3,2),cd(),jn(),$i(),Gr(),Bs(),cs(),Li(t),uo()}ab();function nc(){if(Ws.isRecording)return;const n=tu.clientWidth,e=tu.clientHeight;n>0&&e>0&&(Ge.aspect=n/e,Ge.updateProjectionMatrix(),os.setSize(n,e,!1))}window.addEventListener("resize",nc);new ResizeObserver(nc).observe(tu);nc();let ip=performance.now();function a0(n){requestAnimationFrame(a0);const e=Math.min(.05,(n-ip)/1e3);if(ip=n,!Ws.isRecording){if(ji?(Be+=e,Be>Qe.duration&&(document.getElementById("tl-loop-chk").checked?(Be=0,Et.playFrom(0,Qe.duration)):(Be=Qe.duration,tc(!1))),Fn.value=String(Be),mn()):(Lt&&ta(Ge,Ut.target),re&&dn.update()),nn){nn.progress=Math.min(1,nn.progress+e*3.5);const t=nn.progress,i=t*t*(3-2*t);Ge.position.lerpVectors(nn.startPos,nn.endPos,i),Ut.target.lerpVectors(nn.startTarget,nn.endTarget,i),Ge.fov=qs.lerp(nn.startFov,nn.endFov,i),Ge.updateProjectionMatrix(),Ut.update(),(nn.endRoll!==0||nn.startRoll!==0)&&(Ge.rotation.z=qs.lerp(nn.startRoll,nn.endRoll,i)),t>=1&&(nn=null)}else Lt||Ut.update();os.render(Cn,Ge)}}requestAnimationFrame(a0);
