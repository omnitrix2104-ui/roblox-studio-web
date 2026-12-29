(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ou="170",ms={ROTATE:0,DOLLY:1,PAN:2},kr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fg=0,tf=1,pg=2,em=1,nm=2,Ui=3,Yi=0,bn=1,xi=2,gs=0,$r=1,ef=2,nf=3,sf=4,mg=5,zs=100,gg=101,_g=102,vg=103,yg=104,xg=200,Sg=201,Mg=202,Eg=203,xh=204,Sh=205,bg=206,wg=207,Tg=208,Ag=209,Cg=210,Rg=211,Pg=212,Dg=213,Lg=214,Mh=0,Eh=1,bh=2,aa=3,wh=4,Th=5,Ah=6,Ch=7,im=0,Ig=1,Ug=2,_s=0,Fg=1,Ng=2,Bg=3,sm=4,kg=5,Og=6,zg=7,rm=300,oa=301,la=302,Rh=303,Ph=304,cc=306,mo=1e3,qs=1001,Dh=1002,oi=1003,Hg=1004,zo=1005,Si=1006,Cc=1007,js=1008,$i=1009,am=1010,om=1011,go=1012,zu=1013,rr=1014,zi=1015,To=1016,Hu=1017,Vu=1018,ca=1020,lm=35902,cm=1021,hm=1022,ai=1023,um=1024,dm=1025,qr=1026,ha=1027,fm=1028,Gu=1029,pm=1030,Wu=1031,Xu=1033,xl=33776,Sl=33777,Ml=33778,El=33779,Lh=35840,Ih=35841,Uh=35842,Fh=35843,Nh=36196,Bh=37492,kh=37496,Oh=37808,zh=37809,Hh=37810,Vh=37811,Gh=37812,Wh=37813,Xh=37814,Yh=37815,$h=37816,qh=37817,jh=37818,Zh=37819,Kh=37820,Jh=37821,bl=36492,Qh=36494,tu=36495,mm=36283,eu=36284,nu=36285,iu=36286,Vg=3200,Gg=3201,gm=0,Wg=1,us="",Ye="srgb",ya="srgb-linear",hc="linear",Me="srgb",_r=7680,rf=519,Xg=512,Yg=513,$g=514,_m=515,qg=516,jg=517,Zg=518,Kg=519,su=35044,af="300 es",Hi=2e3,Vl=2001;class hr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let of=1234567;const ja=Math.PI/180,ua=180/Math.PI;function Vi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function on(n,t,e){return Math.max(t,Math.min(e,n))}function Yu(n,t){return(n%t+t)%t}function Jg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qg(n,t,e){return n!==t?(e-n)/(t-n):0}function Za(n,t,e){return(1-e)*n+e*t}function t_(n,t,e,i){return Za(n,t,1-Math.exp(-e*i))}function e_(n,t=1){return t-Math.abs(Yu(n,t*2)-t)}function n_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function i_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function s_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function r_(n,t){return n+Math.random()*(t-n)}function a_(n){return n*(.5-Math.random())}function o_(n){n!==void 0&&(of=n);let t=of+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function l_(n){return n*ja}function c_(n){return n*ua}function h_(n){return(n&n-1)===0&&n!==0}function u_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function d_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function f_(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ye(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Pn={DEG2RAD:ja,RAD2DEG:ua,generateUUID:Vi,clamp:on,euclideanModulo:Yu,mapLinear:Jg,inverseLerp:Qg,lerp:Za,damp:t_,pingpong:e_,smoothstep:n_,smootherstep:i_,randInt:s_,randFloat:r_,randFloatSpread:a_,seededRandom:o_,degToRad:l_,radToDeg:c_,isPowerOfTwo:h_,ceilPowerOfTwo:u_,floorPowerOfTwo:d_,setQuaternionFromProperEuler:f_,normalize:ye,denormalize:si};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,s,r,a,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],y=s[1],x=s[4],v=s[7],D=s[2],w=s[5],T=s[8];return r[0]=a*_+o*y+l*D,r[3]=a*m+o*x+l*w,r[6]=a*f+o*v+l*T,r[1]=c*_+h*y+u*D,r[4]=c*m+h*x+u*w,r[7]=c*f+h*v+u*T,r[2]=d*_+p*y+g*D,r[5]=d*m+p*x+g*w,r[8]=d*f+p*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rc.makeScale(t,e)),this}rotate(t){return this.premultiply(Rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rc=new jt;function vm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p_(){const n=_o("canvas");return n.style.display="block",n}const lf={};function ka(n){n in lf||(lf[n]=!0,console.warn(n))}function m_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function g_(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function __(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:ya,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(n.r=Gi(n.r),n.g=Gi(n.g),n.b=Gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(n.r=jr(n.r),n.g=jr(n.g),n.b=jr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===us?hc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const cf=[.64,.33,.3,.6,.15,.06],hf=[.2126,.7152,.0722],uf=[.3127,.329],df=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[ya]:{primaries:cf,whitePoint:uf,transfer:hc,toXYZ:df,fromXYZ:ff,luminanceCoefficients:hf,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:cf,whitePoint:uf,transfer:Me,toXYZ:df,fromXYZ:ff,luminanceCoefficients:hf,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});let vr;class v_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vr===void 0&&(vr=_o("canvas")),vr.width=t.width,vr.height=t.height;const i=vr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_o("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let y_=0;class ym{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?v_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x_=0;class gn extends hr{constructor(t=gn.DEFAULT_IMAGE,e=gn.DEFAULT_MAPPING,i=qs,s=qs,r=Si,a=js,o=ai,l=$i,c=gn.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=Vi(),this.name="",this.source=new ym(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case qs:t.x=t.x<0?0:1;break;case Dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case qs:t.y=t.y<0?0:1;break;case Dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=rm;gn.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,i=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(p+1)/2,D=(f+1)/2,w=(h+d)/4,T=(u+_)/4,R=(g+m)/4;return x>v&&x>D?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=w/i,r=T/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=R/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=T/r,s=R/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class S_ extends hr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new gn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ym(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ar extends S_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class xm extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class M_ extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $e{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const D=Math.sqrt(x),w=Math.atan2(D,f*y);m=Math.sin(m*w)/D,o=Math.sin(o*w)/D}const v=o*y;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,i=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(on(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dc=new P,pf=new $e;class ur{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),Vo.subVectors(this.max,Ea),yr.subVectors(t.a,Ea),xr.subVectors(t.b,Ea),Sr.subVectors(t.c,Ea),Ki.subVectors(xr,yr),Ji.subVectors(Sr,xr),ws.subVectors(yr,Sr);let e=[0,-Ki.z,Ki.y,0,-Ji.z,Ji.y,0,-ws.z,ws.y,Ki.z,0,-Ki.x,Ji.z,0,-Ji.x,ws.z,0,-ws.x,-Ki.y,Ki.x,0,-Ji.y,Ji.x,0,-ws.y,ws.x,0];return!Lc(e,yr,xr,Sr,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Lc(e,yr,xr,Sr,Vo))?!1:(Go.crossVectors(Ki,Ji),e=[Go.x,Go.y,Go.z],Lc(e,yr,xr,Sr,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new P,new P,new P,new P,new P,new P,new P,new P],Jn=new P,Ho=new ur,yr=new P,xr=new P,Sr=new P,Ki=new P,Ji=new P,ws=new P,Ea=new P,Vo=new P,Go=new P,Ts=new P;function Lc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);const o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const E_=new ur,ba=new P,Ic=new P;class uc{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):E_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);const e=ba.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Ic)),this.expandByPoint(ba.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new P,Uc=new P,Wo=new P,Qi=new P,Fc=new P,Xo=new P,Nc=new P;class dc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uc.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(Uc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),o=Qi.dot(this.direction),l=-Qi.dot(Wo),c=Qi.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uc).addScaledVector(Wo,d),p}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,s,r){Fc.subVectors(e,t),Xo.subVectors(i,t),Nc.crossVectors(Fc,Xo);let a=this.direction.dot(Nc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qi.subVectors(this.origin,t);const l=o*this.direction.dot(Xo.crossVectors(Qi,Xo));if(l<0)return null;const c=o*this.direction.dot(Fc.cross(Qi));if(c<0||l+c>a)return null;const h=-o*Qi.dot(Nc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m){Te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Mr.setFromMatrixColumn(t,0).length(),r=1/Mr.setFromMatrixColumn(t,1).length(),a=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b_,t,w_)}lookAt(t,e,i){const s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ts.crossVectors(i,Un),ts.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ts.crossVectors(i,Un)),ts.normalize(),Yo.crossVectors(Un,ts),s[0]=ts.x,s[4]=Yo.x,s[8]=Un.x,s[1]=ts.y,s[5]=Yo.y,s[9]=Un.y,s[2]=ts.z,s[6]=Yo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],y=i[3],x=i[7],v=i[11],D=i[15],w=s[0],T=s[4],R=s[8],M=s[12],S=s[1],L=s[5],z=s[9],O=s[13],X=s[2],Y=s[6],q=s[10],Z=s[14],W=s[3],nt=s[7],_t=s[11],Tt=s[15];return r[0]=a*w+o*S+l*X+c*W,r[4]=a*T+o*L+l*Y+c*nt,r[8]=a*R+o*z+l*q+c*_t,r[12]=a*M+o*O+l*Z+c*Tt,r[1]=h*w+u*S+d*X+p*W,r[5]=h*T+u*L+d*Y+p*nt,r[9]=h*R+u*z+d*q+p*_t,r[13]=h*M+u*O+d*Z+p*Tt,r[2]=g*w+_*S+m*X+f*W,r[6]=g*T+_*L+m*Y+f*nt,r[10]=g*R+_*z+m*q+f*_t,r[14]=g*M+_*O+m*Z+f*Tt,r[3]=y*w+x*S+v*X+D*W,r[7]=y*T+x*L+v*Y+D*nt,r[11]=y*R+x*z+v*q+D*_t,r[15]=y*M+x*O+v*Z+D*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],y=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,v=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,D=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,w=e*y+i*x+s*v+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=y*T,t[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*T,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*T,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*T,t[4]=x*T,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*T,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*T,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*T,t[8]=v*T,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*f-e*u*f)*T,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*f+e*o*f)*T,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*T,t[12]=D*T,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*T,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*T,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,y=l*c,x=l*h,v=l*u,D=i.x,w=i.y,T=i.z;return s[0]=(1-(_+f))*D,s[1]=(p+v)*D,s[2]=(g-x)*D,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(d+f))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+x)*T,s[9]=(m-y)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Mr.set(s[0],s[1],s[2]).length();const a=Mr.set(s[4],s[5],s[6]).length(),o=Mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);const c=1/r,h=1/a,u=1/o;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Hi){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let p,g;if(o===Hi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Vl)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Hi){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h;let g,_;if(o===Hi)g=(a+r)*u,_=-2*u;else if(o===Vl)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Mr=new P,Qn=new Te,b_=new P(0,0,0),w_=new P(1,1,1),ts=new P,Yo=new P,Un=new P,mf=new Te,gf=new $e;class li{constructor(t=0,e=0,i=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class $u{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let T_=0;const _f=new P,Er=new $e,Di=new Te,$o=new P,wa=new P,A_=new P,C_=new $e,vf=new P(1,0,0),yf=new P(0,1,0),xf=new P(0,0,1),Sf={type:"added"},R_={type:"removed"},br={type:"childadded",child:null},Bc={type:"childremoved",child:null};class Ie extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new P,e=new li,i=new $e,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new jt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$o.copy(t):$o.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(wa,$o,this.up):Di.lookAt($o,wa,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Di),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sf),br.child=t,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R_),Bc.child=t,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sf),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,A_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,C_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new P(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new P,Li=new P,kc=new P,Ii=new P,wr=new P,Tr=new P,Mf=new P,Oc=new P,zc=new P,Hc=new P,Vc=new be,Gc=new be,Wc=new be;class qn{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ti.subVectors(t,e),s.cross(ti);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ti.subVectors(s,e),Li.subVectors(i,e),kc.subVectors(t,e);const a=ti.dot(ti),o=ti.dot(Li),l=ti.dot(kc),c=Li.dot(Li),h=Li.dot(kc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Vc.setScalar(0),Gc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(t,e,i,s){return ti.subVectors(i,e),Li.subVectors(t,e),ti.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ti.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return qn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;wr.subVectors(s,i),Tr.subVectors(r,i),Oc.subVectors(t,i);const l=wr.dot(Oc),c=Tr.dot(Oc);if(l<=0&&c<=0)return e.copy(i);zc.subVectors(t,s);const h=wr.dot(zc),u=Tr.dot(zc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(wr,a);Hc.subVectors(t,r);const p=wr.dot(Hc),g=Tr.dot(Hc);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Tr,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Mf.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Mf,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(i).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},qo={h:0,s:0,l:0};function Xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ht{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Yu(t,1),e=on(e,0,1),i=on(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const i=Sm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ce.fromWorkingColorSpace(pn.copy(this),t),Math.round(on(pn.r*255,0,255))*65536+Math.round(on(pn.g*255,0,255))*256+Math.round(on(pn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(pn.copy(this),e);const i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ye){ce.fromWorkingColorSpace(pn.copy(this),t);const e=pn.r,i=pn.g,s=pn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(qo);const i=Za(es.h,qo.h,e),s=Za(es.s,qo.s,e),r=Za(es.l,qo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new ht;ht.NAMES=Sm;let P_=0;class dr extends hr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=Vi(),this.name="",this.blending=$r,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=Sh,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xh&&(i.blendSrc=this.blendSrc),this.blendDst!==Sh&&(i.blendDst=this.blendDst),this.blendEquation!==zs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==aa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fr extends dr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=im,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qe=new P,jo=new yt;class wn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==su&&(t.usage=this.usage),t}}class Mm extends wn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Em extends wn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ae extends wn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let D_=0;const Xn=new Te,Yc=new Ie,Ar=new P,Fn=new ur,Ta=new ur,sn=new P;class Ze extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?Em:Mm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Fn.min,Ta.min),Fn.expandByPoint(sn),sn.addVectors(Fn.max,Ta.max),Fn.expandByPoint(sn)):(Fn.expandByPoint(Ta.min),Fn.expandByPoint(Ta.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(t,c),sn.add(Ar)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new P,l[R]=new P;const c=new P,h=new P,u=new P,d=new yt,p=new yt,g=new yt,_=new P,m=new P;function f(R,M,S){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[R].add(_),o[M].add(_),o[S].add(_),l[R].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,M=y.length;R<M;++R){const S=y[R],L=S.start,z=S.count;for(let O=L,X=L+z;O<X;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new P,v=new P,D=new P,w=new P;function T(R){D.fromBufferAttribute(s,R),w.copy(D);const M=o[R];x.copy(M),x.sub(D.multiplyScalar(D.dot(M))).normalize(),v.crossVectors(w,M);const L=v.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,L)}for(let R=0,M=y.length;R<M;++R){const S=y[R],L=S.start,z=S.count;for(let O=L,X=L+z;O<X;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new wn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ef=new Te,As=new dc,Zo=new uc,bf=new P,Ko=new P,Jo=new P,Qo=new P,$c=new P,tl=new P,wf=new P,el=new P;class rt extends Ie{constructor(t=new Ze,e=new fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&($c.fromBufferAttribute(u,t),a?tl.addScaledVector($c,h):tl.addScaledVector($c.sub(e),h))}e.add(tl)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(Zo.containsPoint(As.origin)===!1&&(As.intersectSphere(Zo,bf)===null||As.origin.distanceToSquared(bf)>(t.far-t.near)**2))&&(Ef.copy(r).invert(),As.copy(t.ray).applyMatrix4(Ef),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,D=x;v<D;v+=3){const w=o.getX(v),T=o.getX(v+1),R=o.getX(v+2);s=nl(this,f,t,i,c,h,u,w,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=nl(this,a,t,i,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,D=x;v<D;v+=3){const w=v,T=v+1,R=v+2;s=nl(this,f,t,i,c,h,u,w,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const y=m,x=m+1,v=m+2;s=nl(this,a,t,i,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function L_(n,t,e,i,s,r,a,o){let l;if(t.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;el.copy(o),el.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:n}}function nl(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ko),n.getVertexPosition(l,Jo),n.getVertexPosition(c,Qo);const h=L_(n,t,e,i,Ko,Jo,Qo,wf);if(h){const u=new P;qn.getBarycoord(wf,Ko,Jo,Qo,u),s&&(h.uv=qn.getInterpolatedAttribute(s,o,l,c,u,new yt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,o,l,c,u,new yt)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};qn.getNormal(Ko,Jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}class me extends Ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2));function g(_,m,f,y,x,v,D,w,T,R,M){const S=v/T,L=D/R,z=v/2,O=D/2,X=w/2,Y=T+1,q=R+1;let Z=0,W=0;const nt=new P;for(let _t=0;_t<q;_t++){const Tt=_t*L-O;for(let Xt=0;Xt<Y;Xt++){const _e=Xt*S-z;nt[_]=_e*y,nt[m]=Tt*x,nt[f]=X,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[m]=0,nt[f]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Xt/T),u.push(1-_t/R),Z+=1}}for(let _t=0;_t<R;_t++)for(let Tt=0;Tt<T;Tt++){const Xt=d+Tt+Y*_t,_e=d+Tt+Y*(_t+1),j=d+(Tt+1)+Y*(_t+1),at=d+(Tt+1)+Y*_t;l.push(Xt,_e,at),l.push(_e,j,at),W+=6}o.addGroup(p,W,M),p+=W,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function da(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){const t={};for(let e=0;e<n.length;e++){const i=da(n[e]);for(const s in i)t[s]=i[s]}return t}function I_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const U_={clone:da,merge:yn};var F_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends dr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=da(t.uniforms),this.uniformsGroups=I_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class wm extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new P,Tf=new yt,Af=new yt;class Sn extends wm{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ja*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cr=-90,Rr=1;class B_ extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Sn(Cr,Rr,t,e);s.layers=this.layers,this.add(s);const r=new Sn(Cr,Rr,t,e);r.layers=this.layers,this.add(r);const a=new Sn(Cr,Rr,t,e);a.layers=this.layers,this.add(a);const o=new Sn(Cr,Rr,t,e);o.layers=this.layers,this.add(o);const l=new Sn(Cr,Rr,t,e);l.layers=this.layers,this.add(l);const c=new Sn(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Tm extends gn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:oa,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class k_ extends ar{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Tm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new me(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:gs});r.uniforms.tEquirect.value=e;const a=new rt(s,r),o=e.minFilter;return e.minFilter===js&&(e.minFilter=Si),new B_(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const qc=new P,O_=new P,z_=new jt;class os{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=qc.subVectors(i,e).cross(O_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||z_.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new uc,il=new P;class qu{constructor(t=new os,e=new os,i=new os,s=new os,r=new os,a=new os){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hi){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-p,v-f).normalize(),i[1].setComponents(l+r,d+c,m+p,v+f).normalize(),i[2].setComponents(l+a,d+h,m+g,v+y).normalize(),i[3].setComponents(l-a,d-h,m-g,v-y).normalize(),i[4].setComponents(l-o,d-u,m-_,v-x).normalize(),e===Hi)i[5].setComponents(l+o,d+u,m+_,v+x).normalize();else if(e===Vl)i[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Am(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function H_(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class bi extends Ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const y=f*d-a;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const x=y+c*f,v=y+c*(f+1),D=y+1+c*(f+1),w=y+1+c*f;p.push(x,v,w),p.push(v,D,w)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.width,t.height,t.widthSegments,t.heightSegments)}}var V_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G_=`#ifdef USE_ALPHAHASH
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
#endif`,W_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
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
#endif`,j_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,K_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uv=`#define PI 3.141592653589793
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
} // validated`,dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fv=`vec3 transformedNormal = objectNormal;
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
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iv=`uniform bool receiveShadow;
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
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,zv=`struct PhysicalMaterial {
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
}`,Hv=`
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ey=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`#ifdef USE_MORPHTARGETS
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
#endif`,sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ay=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hy=`#ifdef USE_NORMALMAP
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
#endif`,uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,my=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,My=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ty=`float getShadowMask() {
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
}`,Ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Py=`#ifdef USE_SKINNING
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
#endif`,Dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,By=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vy=`uniform sampler2D t2D;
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$y=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,jy=`#define DISTANCE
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
}`,Zy=`#define DISTANCE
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,ox=`#define NORMAL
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
}`,lx=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,dx=`#define STANDARD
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
}`,fx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,_x=`#include <common>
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
}`,vx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,xx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:V_,alphahash_pars_fragment:G_,alphamap_fragment:W_,alphamap_pars_fragment:X_,alphatest_fragment:Y_,alphatest_pars_fragment:$_,aomap_fragment:q_,aomap_pars_fragment:j_,batching_pars_vertex:Z_,batching_vertex:K_,begin_vertex:J_,beginnormal_vertex:Q_,bsdfs:tv,iridescence_fragment:ev,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:av,color_fragment:ov,color_pars_fragment:lv,color_pars_vertex:cv,color_vertex:hv,common:uv,cube_uv_reflection_fragment:dv,defaultnormal_vertex:fv,displacementmap_pars_vertex:pv,displacementmap_vertex:mv,emissivemap_fragment:gv,emissivemap_pars_fragment:_v,colorspace_fragment:vv,colorspace_pars_fragment:yv,envmap_fragment:xv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:Mv,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Uv,envmap_vertex:bv,fog_vertex:wv,fog_pars_vertex:Tv,fog_fragment:Av,fog_pars_fragment:Cv,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Pv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Lv,lights_pars_begin:Iv,lights_toon_fragment:Fv,lights_toon_pars_fragment:Nv,lights_phong_fragment:Bv,lights_phong_pars_fragment:kv,lights_physical_fragment:Ov,lights_physical_pars_fragment:zv,lights_fragment_begin:Hv,lights_fragment_maps:Vv,lights_fragment_end:Gv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:Xv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:$v,map_fragment:qv,map_pars_fragment:jv,map_particle_fragment:Zv,map_particle_pars_fragment:Kv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:ty,morphcolor_vertex:ey,morphnormal_vertex:ny,morphtarget_pars_vertex:iy,morphtarget_vertex:sy,normal_fragment_begin:ry,normal_fragment_maps:ay,normal_pars_fragment:oy,normal_pars_vertex:ly,normal_vertex:cy,normalmap_pars_fragment:hy,clearcoat_normal_fragment_begin:uy,clearcoat_normal_fragment_maps:dy,clearcoat_pars_fragment:fy,iridescence_pars_fragment:py,opaque_fragment:my,packing:gy,premultiplied_alpha_fragment:_y,project_vertex:vy,dithering_fragment:yy,dithering_pars_fragment:xy,roughnessmap_fragment:Sy,roughnessmap_pars_fragment:My,shadowmap_pars_fragment:Ey,shadowmap_pars_vertex:by,shadowmap_vertex:wy,shadowmask_pars_fragment:Ty,skinbase_vertex:Ay,skinning_pars_vertex:Cy,skinning_vertex:Ry,skinnormal_vertex:Py,specularmap_fragment:Dy,specularmap_pars_fragment:Ly,tonemapping_fragment:Iy,tonemapping_pars_fragment:Uy,transmission_fragment:Fy,transmission_pars_fragment:Ny,uv_pars_fragment:By,uv_pars_vertex:ky,uv_vertex:Oy,worldpos_vertex:zy,background_vert:Hy,background_frag:Vy,backgroundCube_vert:Gy,backgroundCube_frag:Wy,cube_vert:Xy,cube_frag:Yy,depth_vert:$y,depth_frag:qy,distanceRGBA_vert:jy,distanceRGBA_frag:Zy,equirect_vert:Ky,equirect_frag:Jy,linedashed_vert:Qy,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ax,meshnormal_vert:ox,meshnormal_frag:lx,meshphong_vert:cx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:dx,meshtoon_vert:fx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:_x,shadow_frag:vx,sprite_vert:yx,sprite_frag:xx},ot={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},vi={basic:{uniforms:yn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:yn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ht(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:yn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:yn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:yn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new ht(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:yn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:yn([ot.points,ot.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:yn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:yn([ot.common,ot.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:yn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:yn([ot.sprite,ot.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:yn([ot.common,ot.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:yn([ot.lights,ot.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};vi.physical={uniforms:yn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const sl={r:0,b:0,g:0},Rs=new li,Sx=new Te;function Mx(n,t,e,i,s,r,a){const o=new ht(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const v=g(y);v===null?f(o,l):v&&v.isColor&&(f(v,1),x=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===cc)?(h===void 0&&(h=new rt(new me(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:da(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(x.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Rs)),h.material.toneMapped=ce.getTransfer(v.colorSpace)!==Me,(u!==v||d!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new rt(new bi(2,2),new qi({name:"BackgroundMaterial",uniforms:da(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(sl,bm(n)),i.buffers.color.setClear(sl.r,sl.g,sl.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:_,addToRenderList:m}}function Ex(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(S,L,z,O,X){let Y=!1;const q=u(O,z,L);r!==q&&(r=q,c(r.object)),Y=p(S,O,z,X),Y&&g(S,O,z,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(S,L,z,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,L,z){const O=z.wireframe===!0;let X=i[S.id];X===void 0&&(X={},i[S.id]=X);let Y=X[L.id];Y===void 0&&(Y={},X[L.id]=Y);let q=Y[O];return q===void 0&&(q=d(l()),Y[O]=q),q}function d(S){const L=[],z=[],O=[];for(let X=0;X<e;X++)L[X]=0,z[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:O,object:S,attributes:{},index:null}}function p(S,L,z,O){const X=r.attributes,Y=L.attributes;let q=0;const Z=z.getAttributes();for(const W in Z)if(Z[W].location>=0){const _t=X[W];let Tt=Y[W];if(Tt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Tt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Tt=S.instanceColor)),_t===void 0||_t.attribute!==Tt||Tt&&_t.data!==Tt.data)return!0;q++}return r.attributesNum!==q||r.index!==O}function g(S,L,z,O){const X={},Y=L.attributes;let q=0;const Z=z.getAttributes();for(const W in Z)if(Z[W].location>=0){let _t=Y[W];_t===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const Tt={};Tt.attribute=_t,_t&&_t.data&&(Tt.data=_t.data),X[W]=Tt,q++}r.attributes=X,r.attributesNum=q,r.index=O}function _(){const S=r.newAttributes;for(let L=0,z=S.length;L<z;L++)S[L]=0}function m(S){f(S,0)}function f(S,L){const z=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;z[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),X[S]!==L&&(n.vertexAttribDivisor(S,L),X[S]=L)}function y(){const S=r.newAttributes,L=r.enabledAttributes;for(let z=0,O=L.length;z<O;z++)L[z]!==S[z]&&(n.disableVertexAttribArray(z),L[z]=0)}function x(S,L,z,O,X,Y,q){q===!0?n.vertexAttribIPointer(S,L,z,X,Y):n.vertexAttribPointer(S,L,z,O,X,Y)}function v(S,L,z,O){_();const X=O.attributes,Y=z.getAttributes(),q=L.defaultAttributeValues;for(const Z in Y){const W=Y[Z];if(W.location>=0){let nt=X[Z];if(nt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const _t=nt.normalized,Tt=nt.itemSize,Xt=t.get(nt);if(Xt===void 0)continue;const _e=Xt.buffer,j=Xt.type,at=Xt.bytesPerElement,Dt=j===n.INT||j===n.UNSIGNED_INT||nt.gpuType===zu;if(nt.isInterleavedBufferAttribute){const ut=nt.data,zt=ut.stride,Yt=nt.offset;if(ut.isInstancedInterleavedBuffer){for(let ee=0;ee<W.locationSize;ee++)f(W.location+ee,ut.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let ee=0;ee<W.locationSize;ee++)m(W.location+ee);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let ee=0;ee<W.locationSize;ee++)x(W.location+ee,Tt/W.locationSize,j,_t,zt*at,(Yt+Tt/W.locationSize*ee)*at,Dt)}else{if(nt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)f(W.location+ut,nt.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<W.locationSize;ut++)m(W.location+ut);n.bindBuffer(n.ARRAY_BUFFER,_e);for(let ut=0;ut<W.locationSize;ut++)x(W.location+ut,Tt/W.locationSize,j,_t,Tt*at,Tt/W.locationSize*ut*at,Dt)}}else if(q!==void 0){const _t=q[Z];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(W.location,_t);break;case 3:n.vertexAttrib3fv(W.location,_t);break;case 4:n.vertexAttrib4fv(W.location,_t);break;default:n.vertexAttrib1fv(W.location,_t)}}}}y()}function D(){R();for(const S in i){const L=i[S];for(const z in L){const O=L[z];for(const X in O)h(O[X].object),delete O[X];delete L[z]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const z in L){const O=L[z];for(const X in O)h(O[X].object),delete O[X];delete L[z]}delete i[S.id]}function T(S){for(const L in i){const z=i[L];if(z[S.id]===void 0)continue;const O=z[S.id];for(const X in O)h(O[X].object),delete O[X];delete z[S.id]}}function R(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function bx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function wx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==ai&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==$i&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zi&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:D,maxSamples:w}}function Tx(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new os,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,x=y*4;let v=f.clippingState||null;l.value=v,v=h(g,d,x,p);for(let D=0;D!==x;++D)v[D]=e[D];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Ax(n){let t=new WeakMap;function e(a,o){return o===Rh?a.mapping=oa:o===Ph&&(a.mapping=la),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Rh||o===Ph)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new k_(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Cm extends wm{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Or=4,Cf=[.125,.215,.35,.446,.526,.582],Hs=20,jc=new Cm,Rf=new ht;let Zc=null,Kc=0,Jc=0,Qc=!1;const Ls=(1+Math.sqrt(5))/2,Pr=1/Ls,Pf=[new P(-Ls,Pr,0),new P(Ls,Pr,0),new P(-Pr,0,Ls),new P(Pr,0,Ls),new P(0,Ls,-Pr),new P(0,Ls,Pr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Df{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Zc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Kc,Jc),this._renderer.xr.enabled=Qc,t.scissorTest=!1,rl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oa||t.mapping===la?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:To,format:ai,colorSpace:ya,depthBuffer:!1},s=Lf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(r)),this._blurMaterial=Rx(r,t,e)}return s}_compileMaterial(t){const e=new rt(this._lodPlanes[0],t);this._renderer.compile(e,jc)}_sceneToCubeUV(t,e,i,s){const o=new Sn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rf),h.toneMapping=_s,h.autoClear=!1;const p=new fr({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new rt(new me,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Rf),_=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const x=this._cubeSize;rl(s,y*x,f>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===oa||t.mapping===la;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;rl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,jc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new rt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Hs;m>Hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);const f=[];let y=0;for(let T=0;T<Hs;++T){const R=T/_,M=Math.exp(-R*R/2);f.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const v=this._sizeLods[s],D=3*v*(s>x-Or?s-x+Or:0),w=4*(this._cubeSize-v);rl(e,D,w,3*v,2*v),l.setRenderTarget(e),l.render(u,jc)}}function Cx(n){const t=[],e=[],i=[];let s=n;const r=n-Or+1+Cf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Or?l=Cf[a-n+Or-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,y=new Float32Array(_*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,R=w>2?0:-1,M=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];y.set(M,_*g*w),x.set(d,m*g*w);const S=[w,w,w,w,w,w];v.set(S,f*g*w)}const D=new Ze;D.setAttribute("position",new wn(y,_)),D.setAttribute("uv",new wn(x,m)),D.setAttribute("faceIndex",new wn(v,f)),t.push(D),s>Or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Lf(n,t,e){const i=new ar(n,t,e);return i.texture.mapping=cc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rx(n,t,e){const i=new Float32Array(Hs),s=new P(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ju(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function If(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ju(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Uf(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function ju(){return`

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
	`}function Px(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Rh||l===Ph,h=l===oa||l===la;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Df(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Df(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Dx(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ka("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Lx(n,t,e,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let x=0,v=y.length;x<v;x+=3){const D=y[x+0],w=y[x+1],T=y[x+2];d.push(D,w,w,T,T,D)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const D=x+0,w=x+1,T=x+2;d.push(D,w,w,T,T,D)}}else return;const m=new(vm(d)?Em:Mm)(d,1);m.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Ix(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*_[y];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ux(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Fx(n,t,e){const i=new WeakMap,s=new be;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var p=S;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let D=o.attributes.position.count*v,w=1;D>t.maxTextureSize&&(w=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const T=new Float32Array(D*w*4*u),R=new xm(T,D,w,u);R.type=zi,R.needsUpdate=!0;const M=v*4;for(let L=0;L<u;L++){const z=f[L],O=y[L],X=x[L],Y=D*w*4*L;for(let q=0;q<z.count;q++){const Z=q*M;g===!0&&(s.fromBufferAttribute(z,q),T[Y+Z+0]=s.x,T[Y+Z+1]=s.y,T[Y+Z+2]=s.z,T[Y+Z+3]=0),_===!0&&(s.fromBufferAttribute(O,q),T[Y+Z+4]=s.x,T[Y+Z+5]=s.y,T[Y+Z+6]=s.z,T[Y+Z+7]=0),m===!0&&(s.fromBufferAttribute(X,q),T[Y+Z+8]=s.x,T[Y+Z+9]=s.y,T[Y+Z+10]=s.z,T[Y+Z+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new yt(D,w)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Nx(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Rm extends gn{constructor(t,e,i,s,r,a,o,l,c,h=qr){if(h!==qr&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qr&&(i=rr),i===void 0&&h===ha&&(i=ca),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:oi,this.minFilter=l!==void 0?l:oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Pm=new gn,Ff=new Rm(1,1),Dm=new xm,Lm=new M_,Im=new Tm,Nf=[],Bf=[],kf=new Float32Array(16),Of=new Float32Array(9),zf=new Float32Array(4);function xa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fc(n,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function Ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function Hx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),nn(e,i)}}function Vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Of.set(i),n.uniformMatrix3fv(this.addr,!1,Of),nn(e,i)}}function Gx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),nn(e,i)}}function Wx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function $x(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function qx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function Jx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ff.compareFunction=_m,r=Ff):r=Pm,e.setTexture2D(t||r,s)}function Qx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lm,s)}function tS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Im,s)}function eS(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Dm,s)}function nS(n){switch(n){case 5126:return Bx;case 35664:return kx;case 35665:return Ox;case 35666:return zx;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return $x;case 5125:return qx;case 36294:return jx;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return eS}}function iS(n,t){n.uniform1fv(this.addr,t)}function sS(n,t){const e=xa(t,this.size,2);n.uniform2fv(this.addr,e)}function rS(n,t){const e=xa(t,this.size,3);n.uniform3fv(this.addr,e)}function aS(n,t){const e=xa(t,this.size,4);n.uniform4fv(this.addr,e)}function oS(n,t){const e=xa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lS(n,t){const e=xa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cS(n,t){const e=xa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hS(n,t){n.uniform1iv(this.addr,t)}function uS(n,t){n.uniform2iv(this.addr,t)}function dS(n,t){n.uniform3iv(this.addr,t)}function fS(n,t){n.uniform4iv(this.addr,t)}function pS(n,t){n.uniform1uiv(this.addr,t)}function mS(n,t){n.uniform2uiv(this.addr,t)}function gS(n,t){n.uniform3uiv(this.addr,t)}function _S(n,t){n.uniform4uiv(this.addr,t)}function vS(n,t,e){const i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pm,r[a])}function yS(n,t,e){const i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lm,r[a])}function xS(n,t,e){const i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Im,r[a])}function SS(n,t,e){const i=this.cache,s=t.length,r=fc(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dm,r[a])}function MS(n){switch(n){case 5126:return iS;case 35664:return sS;case 35665:return rS;case 35666:return aS;case 35674:return oS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return hS;case 35667:case 35671:return uS;case 35668:case 35672:return dS;case 35669:case 35673:return fS;case 5125:return pS;case 36294:return mS;case 36295:return gS;case 36296:return _S;case 35678:case 36198:case 36298:case 36306:case 35682:return vS;case 35679:case 36299:case 36307:return yS;case 35680:case 36300:case 36308:case 36293:return xS;case 36289:case 36303:case 36311:case 36292:return SS}}class ES{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nS(e.type)}}class bS{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MS(e.type)}}class wS{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const th=/(\w+)(\])?(\[|\.)?/g;function Hf(n,t){n.seq.push(t),n.map[t.id]=t}function TS(n,t,e){const i=n.name,s=i.length;for(th.lastIndex=0;;){const r=th.exec(i),a=th.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hf(e,c===void 0?new ES(o,n,t):new bS(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new wS(o),Hf(e,u)),e=u}}}class wl{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);TS(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Vf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const AS=37297;let CS=0;function RS(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Gf=new jt;function PS(n){ce._getMatrix(Gf,ce.workingColorSpace,n);const t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case hc:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Wf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+RS(n.getShaderSource(t),a)}else return s}function DS(n,t){const e=PS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function LS(n,t){let e;switch(t){case Fg:e="Linear";break;case Ng:e="Reinhard";break;case Bg:e="Cineon";break;case sm:e="ACESFilmic";break;case Og:e="AgX";break;case zg:e="Neutral";break;case kg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const al=new P;function IS(){ce.getLuminanceCoefficients(al);const n=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function US(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function FS(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function NS(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Oa(n){return n!==""}function Xf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const BS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(BS,OS)}const kS=new Map;function OS(n,t){let e=Kt[t];if(e===void 0){const i=kS.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}const zS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(zS,HS)}function HS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function VS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===em?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===nm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function GS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case oa:case la:t="ENVMAP_TYPE_CUBE";break;case cc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function WS(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case la:t="ENVMAP_MODE_REFRACTION";break}return t}function XS(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case im:t="ENVMAP_BLENDING_MULTIPLY";break;case Ig:t="ENVMAP_BLENDING_MIX";break;case Ug:t="ENVMAP_BLENDING_ADD";break}return t}function YS(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $S(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=VS(e),c=GS(e),h=WS(e),u=XS(e),d=YS(e),p=US(e),g=FS(r),_=s.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oa).join(`
`),f.length>0&&(f+=`
`)):(m=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),f=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_s?"#define TONE_MAPPING":"",e.toneMapping!==_s?Kt.tonemapping_pars_fragment:"",e.toneMapping!==_s?LS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,DS("linearToOutputTexel",e.outputColorSpace),IS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=ru(a),a=Xf(a,e),a=Yf(a,e),o=ru(o),o=Xf(o,e),o=Yf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=y+m+a,v=y+f+o,D=Vf(s,s.VERTEX_SHADER,x),w=Vf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,D),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(w).trim();let Y=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,D,w);else{const Z=Wf(s,D,"vertex"),W=Wf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+Z+`
`+W)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||X==="")&&(q=!1);q&&(L.diagnostics={runnable:Y,programLog:z,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:f}})}s.deleteShader(D),s.deleteShader(w),R=new wl(s,_),M=NS(s,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,AS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=CS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}let qS=0;class jS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ZS(t),e.set(t,i)),i}}class ZS{constructor(t){this.id=qS++,this.code=t,this.usedTimes=0}}function KS(n,t,e,i,s,r,a){const o=new $u,l=new jS,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,z,O){const X=z.fog,Y=O.geometry,q=M.isMeshStandardMaterial?z.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||q),W=Z&&Z.mapping===cc?Z.image.height:null,nt=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));const _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tt=_t!==void 0?_t.length:0;let Xt=0;Y.morphAttributes.position!==void 0&&(Xt=1),Y.morphAttributes.normal!==void 0&&(Xt=2),Y.morphAttributes.color!==void 0&&(Xt=3);let _e,j,at,Dt;if(nt){const ve=vi[nt];_e=ve.vertexShader,j=ve.fragmentShader}else _e=M.vertexShader,j=M.fragmentShader,l.update(M),at=l.getVertexShaderID(M),Dt=l.getFragmentShaderID(M);const ut=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Yt=O.isInstancedMesh===!0,ee=O.isBatchedMesh===!0,ze=!!M.map,oe=!!M.matcap,Ge=!!Z,k=!!M.aoMap,Gn=!!M.lightMap,ie=!!M.bumpMap,se=!!M.normalMap,Nt=!!M.displacementMap,Ue=!!M.emissiveMap,Ft=!!M.metalnessMap,C=!!M.roughnessMap,E=M.anisotropy>0,H=M.clearcoat>0,J=M.dispersion>0,tt=M.iridescence>0,K=M.sheen>0,Lt=M.transmission>0,dt=E&&!!M.anisotropyMap,St=H&&!!M.clearcoatMap,le=H&&!!M.clearcoatNormalMap,it=H&&!!M.clearcoatRoughnessMap,Mt=tt&&!!M.iridescenceMap,kt=tt&&!!M.iridescenceThicknessMap,Vt=K&&!!M.sheenColorMap,Et=K&&!!M.sheenRoughnessMap,re=!!M.specularMap,Zt=!!M.specularColorMap,Pe=!!M.specularIntensityMap,U=Lt&&!!M.transmissionMap,ct=Lt&&!!M.thicknessMap,$=!!M.gradientMap,Q=!!M.alphaMap,vt=M.alphaTest>0,mt=!!M.alphaHash,$t=!!M.extensions;let Ve=_s;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const dn={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:j,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:Dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ee,batchingColor:ee&&O._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&O.instanceColor!==null,instancingMorph:Yt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ya,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:oe,envMap:Ge,envMapMode:Ge&&Z.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:Gn,bumpMap:ie,normalMap:se,displacementMap:d&&Nt,emissiveMap:Ue,normalMapObjectSpace:se&&M.normalMapType===Wg,normalMapTangentSpace:se&&M.normalMapType===gm,metalnessMap:Ft,roughnessMap:C,anisotropy:E,anisotropyMap:dt,clearcoat:H,clearcoatMap:St,clearcoatNormalMap:le,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:Mt,iridescenceThicknessMap:kt,sheen:K,sheenColorMap:Vt,sheenRoughnessMap:Et,specularMap:re,specularColorMap:Zt,specularIntensityMap:Pe,transmission:Lt,transmissionMap:U,thicknessMap:ct,gradientMap:$,opaque:M.transparent===!1&&M.blending===$r&&M.alphaToCoverage===!1,alphaMap:Q,alphaTest:vt,alphaHash:mt,combine:M.combine,mapUv:ze&&_(M.map.channel),aoMapUv:k&&_(M.aoMap.channel),lightMapUv:Gn&&_(M.lightMap.channel),bumpMapUv:ie&&_(M.bumpMap.channel),normalMapUv:se&&_(M.normalMap.channel),displacementMapUv:Nt&&_(M.displacementMap.channel),emissiveMapUv:Ue&&_(M.emissiveMap.channel),metalnessMapUv:Ft&&_(M.metalnessMap.channel),roughnessMapUv:C&&_(M.roughnessMap.channel),anisotropyMapUv:dt&&_(M.anisotropyMap.channel),clearcoatMapUv:St&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(M.sheenRoughnessMap.channel),specularMapUv:re&&_(M.specularMap.channel),specularColorMapUv:Zt&&_(M.specularColorMap.channel),specularIntensityMapUv:Pe&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:ct&&_(M.thicknessMap.channel),alphaMapUv:Q&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(se||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(ze||Q),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===Me,decodeVideoTextureEmissive:Ue&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xi,flipSided:M.side===bn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return dn.vertexUv1s=c.has(1),dn.vertexUv2s=c.has(2),dn.vertexUv3s=c.has(3),c.clear(),dn}function f(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(S,M),x(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){const S=g[M.type];let L;if(S){const z=vi[S];L=U_.clone(z.uniforms)}else L=M.uniforms;return L}function D(M,S){let L;for(let z=0,O=h.length;z<O;z++){const X=h[z];if(X.cacheKey===S){L=X,++L.usedTimes;break}}return L===void 0&&(L=new $S(n,S,M,r),h.push(L)),L}function w(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:D,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:R}}function JS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function QS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function jf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,g,_,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||QS),i.length>1&&i.sort(d||jf),s.length>1&&s.sort(d||jf)}function h(){for(let u=t,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function tM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Zf,n.set(i,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function eM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ht};break;case"SpotLight":e={position:new P,direction:new P,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function nM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let iM=0;function sM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rM(n){const t=new eM,e=nM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const s=new P,r=new Te,a=new Te;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,x=0,v=0,D=0,w=0,T=0;c.sort(sM);for(let M=0,S=c.length;M<S;M++){const L=c[M],z=L.color,O=L.intensity,X=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*O,u+=z.g*O,d+=z.b*O;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],O);T++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,W=e.get(L);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Y,i.directionalShadowMatrix[p]=L.shadow.matrix,y++}i.directional[p]=q,p++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(z).multiplyScalar(O),q.distance=X,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[_]=q;const Z=L.shadow;if(L.map&&(i.spotLightMap[D]=L.map,D++,Z.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=Z.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=Y,v++}_++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(z).multiplyScalar(O),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const Z=L.shadow,W=e.get(L);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=L.shadow.matrix,x++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(O),q.groundColor.copy(L.groundColor).multiplyScalar(O),i.hemi[f]=q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==y||R.numPointShadows!==x||R.numSpotShadows!==v||R.numSpotMaps!==D||R.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+D-w,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=y,R.numPointShadows=x,R.numSpotShadows=v,R.numSpotMaps=D,R.numLightProbes=T,i.version=iM++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const x=c[f];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Kf(n){const t=new rM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function aM(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Kf(n),t.set(s,[o])):r>=a.length?(o=new Kf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class oM extends dr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lM extends dr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`;function uM(n,t,e){let i=new qu;const s=new yt,r=new yt,a=new be,o=new oM({depthPacking:Gg}),l=new lM,c={},h=e.maxTextureSize,u={[Yi]:bn,[bn]:Yi,[xi]:xi},d=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:cM,fragmentShader:hM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ze;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=em;let f=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(gs),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const O=f!==Ui&&this.type===Ui,X=f===Ui&&this.type!==Ui;for(let Y=0,q=w.length;Y<q;Y++){const Z=w[Y],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const nt=W.getFrameExtents();if(s.multiply(nt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,W.mapSize.y=r.y)),W.map===null||O===!0||X===!0){const Tt=this.type!==Ui?{minFilter:oi,magFilter:oi}:{};W.map!==null&&W.map.dispose(),W.map=new ar(s.x,s.y,Tt),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const _t=W.getViewportCount();for(let Tt=0;Tt<_t;Tt++){const Xt=W.getViewport(Tt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),z.viewport(a),W.updateMatrices(Z,Tt),i=W.getFrustum(),v(T,R,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===Ui&&y(W,R),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,L)};function y(w,T){const R=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ar(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,R,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,R,p,_,null)}function x(w,T,R,M){let S=null;const L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)S=L;else if(S=R.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=S.uuid,O=T.uuid;let X=c[z];X===void 0&&(X={},c[z]=X);let Y=X[O];Y===void 0&&(Y=S.clone(),X[O]=Y,T.addEventListener("dispose",D)),S=Y}if(S.visible=T.visible,S.wireframe=T.wireframe,M===Ui?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=n.properties.get(S);z.light=R}return S}function v(w,T,R,M,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Ui)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const O=t.update(w),X=w.material;if(Array.isArray(X)){const Y=O.groups;for(let q=0,Z=Y.length;q<Z;q++){const W=Y[q],nt=X[W.materialIndex];if(nt&&nt.visible){const _t=x(w,nt,M,S);w.onBeforeShadow(n,w,T,R,O,_t,W),n.renderBufferDirect(R,null,O,_t,w,W),w.onAfterShadow(n,w,T,R,O,_t,W)}}}else if(X.visible){const Y=x(w,X,M,S);w.onBeforeShadow(n,w,T,R,O,Y,null),n.renderBufferDirect(R,null,O,Y,w,null),w.onAfterShadow(n,w,T,R,O,Y,null)}}const z=w.children;for(let O=0,X=z.length;O<X;O++)v(z[O],T,R,M,S)}function D(w){w.target.removeEventListener("dispose",D);for(const R in c){const M=c[R],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const dM={[Mh]:Eh,[bh]:Ah,[wh]:Ch,[aa]:Th,[Eh]:Mh,[Ah]:bh,[Ch]:wh,[Th]:aa};function fM(n,t){function e(){let U=!1;const ct=new be;let $=null;const Q=new be(0,0,0,0);return{setMask:function(vt){$!==vt&&!U&&(n.colorMask(vt,vt,vt,vt),$=vt)},setLocked:function(vt){U=vt},setClear:function(vt,mt,$t,Ve,dn){dn===!0&&(vt*=Ve,mt*=Ve,$t*=Ve),ct.set(vt,mt,$t,Ve),Q.equals(ct)===!1&&(n.clearColor(vt,mt,$t,Ve),Q.copy(ct))},reset:function(){U=!1,$=null,Q.set(-1,0,0,0)}}}function i(){let U=!1,ct=!1,$=null,Q=null,vt=null;return{setReversed:function(mt){if(ct!==mt){const $t=t.get("EXT_clip_control");ct?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ve=vt;vt=null,this.setClear(Ve)}ct=mt},getReversed:function(){return ct},setTest:function(mt){mt?ut(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(mt){$!==mt&&!U&&(n.depthMask(mt),$=mt)},setFunc:function(mt){if(ct&&(mt=dM[mt]),Q!==mt){switch(mt){case Mh:n.depthFunc(n.NEVER);break;case Eh:n.depthFunc(n.ALWAYS);break;case bh:n.depthFunc(n.LESS);break;case aa:n.depthFunc(n.LEQUAL);break;case wh:n.depthFunc(n.EQUAL);break;case Th:n.depthFunc(n.GEQUAL);break;case Ah:n.depthFunc(n.GREATER);break;case Ch:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=mt}},setLocked:function(mt){U=mt},setClear:function(mt){vt!==mt&&(ct&&(mt=1-mt),n.clearDepth(mt),vt=mt)},reset:function(){U=!1,$=null,Q=null,vt=null,ct=!1}}}function s(){let U=!1,ct=null,$=null,Q=null,vt=null,mt=null,$t=null,Ve=null,dn=null;return{setTest:function(ve){U||(ve?ut(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(ve){ct!==ve&&!U&&(n.stencilMask(ve),ct=ve)},setFunc:function(ve,Zn,Ai){($!==ve||Q!==Zn||vt!==Ai)&&(n.stencilFunc(ve,Zn,Ai),$=ve,Q=Zn,vt=Ai)},setOp:function(ve,Zn,Ai){(mt!==ve||$t!==Zn||Ve!==Ai)&&(n.stencilOp(ve,Zn,Ai),mt=ve,$t=Zn,Ve=Ai)},setLocked:function(ve){U=ve},setClear:function(ve){dn!==ve&&(n.clearStencil(ve),dn=ve)},reset:function(){U=!1,ct=null,$=null,Q=null,vt=null,mt=null,$t=null,Ve=null,dn=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,x=null,v=null,D=null,w=null,T=new ht(0,0,0),R=0,M=!1,S=null,L=null,z=null,O=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=Z>=2);let nt=null,_t={};const Tt=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),_e=new be().fromArray(Tt),j=new be().fromArray(Xt);function at(U,ct,$,Q){const vt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(U,mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<$;$t++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(ct+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return mt}const Dt={};Dt[n.TEXTURE_2D]=at(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=at(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=at(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=at(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(n.DEPTH_TEST),a.setFunc(aa),ie(!1),se(tf),ut(n.CULL_FACE),k(gs);function ut(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Yt(U,ct){return u[U]!==ct?(n.bindFramebuffer(U,ct),u[U]=ct,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ct),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function ee(U,ct){let $=p,Q=!1;if(U){$=d.get(ct),$===void 0&&($=[],d.set(ct,$));const vt=U.textures;if($.length!==vt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,$t=vt.length;mt<$t;mt++)$[mt]=n.COLOR_ATTACHMENT0+mt;$.length=vt.length,Q=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,Q=!0);Q&&n.drawBuffers($)}function ze(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const oe={[zs]:n.FUNC_ADD,[gg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};oe[vg]=n.MIN,oe[yg]=n.MAX;const Ge={[xg]:n.ZERO,[Sg]:n.ONE,[Mg]:n.SRC_COLOR,[xh]:n.SRC_ALPHA,[Cg]:n.SRC_ALPHA_SATURATE,[Tg]:n.DST_COLOR,[bg]:n.DST_ALPHA,[Eg]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[Ag]:n.ONE_MINUS_DST_COLOR,[wg]:n.ONE_MINUS_DST_ALPHA,[Rg]:n.CONSTANT_COLOR,[Pg]:n.ONE_MINUS_CONSTANT_COLOR,[Dg]:n.CONSTANT_ALPHA,[Lg]:n.ONE_MINUS_CONSTANT_ALPHA};function k(U,ct,$,Q,vt,mt,$t,Ve,dn,ve){if(U===gs){_===!0&&(zt(n.BLEND),_=!1);return}if(_===!1&&(ut(n.BLEND),_=!0),U!==mg){if(U!==m||ve!==M){if((f!==zs||v!==zs)&&(n.blendEquation(n.FUNC_ADD),f=zs,v=zs),ve)switch(U){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ef:n.blendFunc(n.ONE,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ef:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,x=null,D=null,w=null,T.set(0,0,0),R=0,m=U,M=ve}return}vt=vt||ct,mt=mt||$,$t=$t||Q,(ct!==f||vt!==v)&&(n.blendEquationSeparate(oe[ct],oe[vt]),f=ct,v=vt),($!==y||Q!==x||mt!==D||$t!==w)&&(n.blendFuncSeparate(Ge[$],Ge[Q],Ge[mt],Ge[$t]),y=$,x=Q,D=mt,w=$t),(Ve.equals(T)===!1||dn!==R)&&(n.blendColor(Ve.r,Ve.g,Ve.b,dn),T.copy(Ve),R=dn),m=U,M=!1}function Gn(U,ct){U.side===xi?zt(n.CULL_FACE):ut(n.CULL_FACE);let $=U.side===bn;ct&&($=!$),ie($),U.blending===$r&&U.transparent===!1?k(gs):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(U){S!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),S=U)}function se(U){U!==fg?(ut(n.CULL_FACE),U!==L&&(U===tf?n.cullFace(n.BACK):U===pg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),L=U}function Nt(U){U!==z&&(q&&n.lineWidth(U),z=U)}function Ue(U,ct,$){U?(ut(n.POLYGON_OFFSET_FILL),(O!==ct||X!==$)&&(n.polygonOffset(ct,$),O=ct,X=$)):zt(n.POLYGON_OFFSET_FILL)}function Ft(U){U?ut(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function C(U){U===void 0&&(U=n.TEXTURE0+Y-1),nt!==U&&(n.activeTexture(U),nt=U)}function E(U,ct,$){$===void 0&&(nt===null?$=n.TEXTURE0+Y-1:$=nt);let Q=_t[$];Q===void 0&&(Q={type:void 0,texture:void 0},_t[$]=Q),(Q.type!==U||Q.texture!==ct)&&(nt!==$&&(n.activeTexture($),nt=$),n.bindTexture(U,ct||Dt[U]),Q.type=U,Q.texture=ct)}function H(){const U=_t[nt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(U){_e.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),_e.copy(U))}function Et(U){j.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),j.copy(U))}function re(U,ct){let $=c.get(ct);$===void 0&&($=new WeakMap,c.set(ct,$));let Q=$.get(U);Q===void 0&&(Q=n.getUniformBlockIndex(ct,U.name),$.set(U,Q))}function Zt(U,ct){const Q=c.get(ct).get(U);l.get(ct)!==Q&&(n.uniformBlockBinding(ct,Q,U.__bindingPointIndex),l.set(ct,Q))}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},nt=null,_t={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,y=null,x=null,v=null,D=null,w=null,T=new ht(0,0,0),R=0,M=!1,S=null,L=null,z=null,O=null,X=null,_e.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:zt,bindFramebuffer:Yt,drawBuffers:ee,useProgram:ze,setBlending:k,setMaterial:Gn,setFlipSided:ie,setCullFace:se,setLineWidth:Nt,setPolygonOffset:Ue,setScissorTest:Ft,activeTexture:C,bindTexture:E,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:Mt,texImage3D:kt,updateUBOMapping:re,uniformBlockBinding:Zt,texStorage2D:le,texStorage3D:it,texSubImage2D:K,texSubImage3D:Lt,compressedTexSubImage2D:dt,compressedTexSubImage3D:St,scissor:Vt,viewport:Et,reset:Pe}}function Jf(n,t,e,i){const s=pM(i);switch(e){case cm:return n*t;case um:return n*t;case dm:return n*t*2;case fm:return n*t/s.components*s.byteLength;case Gu:return n*t/s.components*s.byteLength;case pm:return n*t*2/s.components*s.byteLength;case Wu:return n*t*2/s.components*s.byteLength;case hm:return n*t*3/s.components*s.byteLength;case ai:return n*t*4/s.components*s.byteLength;case Xu:return n*t*4/s.components*s.byteLength;case xl:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ml:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ih:case Fh:return Math.max(n,16)*Math.max(t,8)/4;case Lh:case Uh:return Math.max(n,8)*Math.max(t,8)/2;case Nh:case Bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case qh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bl:case Qh:case tu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mm:case eu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nu:case iu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pM(n){switch(n){case $i:case am:return{byteLength:1,components:1};case go:case om:case To:return{byteLength:2,components:1};case Hu:case Vu:return{byteLength:2,components:4};case rr:case zu:case zi:return{byteLength:4,components:1};case lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function mM(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return p?new OffscreenCanvas(C,E):_o("canvas")}function _(C,E,H){let J=1;const tt=Ft(C);if((tt.width>H||tt.height>H)&&(J=H/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const K=Math.floor(J*tt.width),Lt=Math.floor(J*tt.height);u===void 0&&(u=g(K,Lt));const dt=E?g(K,Lt):u;return dt.width=K,dt.height=Lt,dt.getContext("2d").drawImage(C,0,0,K,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Lt+")."),dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,E,H,J,tt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=E;if(E===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),E===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),E===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),E===n.RGBA){const Lt=tt?hc:ce.getTransfer(J);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Lt===Me?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(C,E){let H;return C?E===null||E===rr||E===ca?H=n.DEPTH24_STENCIL8:E===zi?H=n.DEPTH32F_STENCIL8:E===go&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===rr||E===ca?H=n.DEPTH_COMPONENT24:E===zi?H=n.DEPTH_COMPONENT32F:E===go&&(H=n.DEPTH_COMPONENT16),H}function D(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==oi&&C.minFilter!==Si?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=C.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&h.delete(E)}function T(C){const E=C.target;E.removeEventListener("dispose",T),S(E)}function R(C){const E=i.get(C);if(E.__webglInit===void 0)return;const H=C.source,J=d.get(H);if(J){const tt=J[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(C),Object.keys(J).length===0&&d.delete(H)}i.remove(C)}function M(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const H=C.source,J=d.get(H);delete J[E.__cacheKey],a.memory.textures--}function S(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let tt=0;tt<E.__webglFramebuffer[J].length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[J][tt]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=C.textures;for(let J=0,tt=H.length;J<tt;J++){const K=i.get(H[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(H[J])}i.remove(C)}let L=0;function z(){L=0}function O(){const C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function X(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Y(C,E){const H=i.get(C);if(C.isVideoTexture&&Nt(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,C,E);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function q(C,E){const H=i.get(C);if(C.version>0&&H.__version!==C.version){j(H,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function Z(C,E){const H=i.get(C);if(C.version>0&&H.__version!==C.version){j(H,C,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function W(C,E){const H=i.get(C);if(C.version>0&&H.__version!==C.version){at(H,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}const nt={[mo]:n.REPEAT,[qs]:n.CLAMP_TO_EDGE,[Dh]:n.MIRRORED_REPEAT},_t={[oi]:n.NEAREST,[Hg]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},Tt={[Xg]:n.NEVER,[Kg]:n.ALWAYS,[Yg]:n.LESS,[_m]:n.LEQUAL,[$g]:n.EQUAL,[Zg]:n.GEQUAL,[qg]:n.GREATER,[jg]:n.NOTEQUAL};function Xt(C,E){if(E.type===zi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Si||E.magFilter===Cc||E.magFilter===zo||E.magFilter===js||E.minFilter===Si||E.minFilter===Cc||E.minFilter===zo||E.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,nt[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,nt[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,nt[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,_t[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,_t[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Tt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===oi||E.minFilter!==zo&&E.minFilter!==js||E.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function _e(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));const J=E.source;let tt=d.get(J);tt===void 0&&(tt={},d.set(J,tt));const K=X(E);if(K!==C.__cacheKey){tt[K]===void 0&&(tt[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),tt[K].usedTimes++;const Lt=tt[C.__cacheKey];Lt!==void 0&&(tt[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&M(E)),C.__cacheKey=K,C.__webglTexture=tt[K].texture}return H}function j(C,E,H){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);const tt=_e(C,E),K=E.source;e.bindTexture(J,C.__webglTexture,n.TEXTURE0+H);const Lt=i.get(K);if(K.version!==Lt.__version||tt===!0){e.activeTexture(n.TEXTURE0+H);const dt=ce.getPrimaries(ce.workingColorSpace),St=E.colorSpace===us?null:ce.getPrimaries(E.colorSpace),le=E.colorSpace===us||dt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let it=_(E.image,!1,s.maxTextureSize);it=Ue(E,it);const Mt=r.convert(E.format,E.colorSpace),kt=r.convert(E.type);let Vt=x(E.internalFormat,Mt,kt,E.colorSpace,E.isVideoTexture);Xt(J,E);let Et;const re=E.mipmaps,Zt=E.isVideoTexture!==!0,Pe=Lt.__version===void 0||tt===!0,U=K.dataReady,ct=D(E,it);if(E.isDepthTexture)Vt=v(E.format===ha,E.type),Pe&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Vt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Vt,it.width,it.height,0,Mt,kt,null));else if(E.isDataTexture)if(re.length>0){Zt&&Pe&&e.texStorage2D(n.TEXTURE_2D,ct,Vt,re[0].width,re[0].height);for(let $=0,Q=re.length;$<Q;$++)Et=re[$],Zt?U&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Et.width,Et.height,Mt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,$,Vt,Et.width,Et.height,0,Mt,kt,Et.data);E.generateMipmaps=!1}else Zt?(Pe&&e.texStorage2D(n.TEXTURE_2D,ct,Vt,it.width,it.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,Mt,kt,it.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,it.width,it.height,0,Mt,kt,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Zt&&Pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Vt,re[0].width,re[0].height,it.depth);for(let $=0,Q=re.length;$<Q;$++)if(Et=re[$],E.format!==ai)if(Mt!==null)if(Zt){if(U)if(E.layerUpdates.size>0){const vt=Jf(Et.width,Et.height,E.format,E.type);for(const mt of E.layerUpdates){const $t=Et.data.subarray(mt*vt/Et.data.BYTES_PER_ELEMENT,(mt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,mt,Et.width,Et.height,1,Mt,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,it.depth,Mt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Vt,Et.width,Et.height,it.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Et.width,Et.height,it.depth,Mt,kt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Vt,Et.width,Et.height,it.depth,0,Mt,kt,Et.data)}else{Zt&&Pe&&e.texStorage2D(n.TEXTURE_2D,ct,Vt,re[0].width,re[0].height);for(let $=0,Q=re.length;$<Q;$++)Et=re[$],E.format!==ai?Mt!==null?Zt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Vt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?U&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Et.width,Et.height,Mt,kt,Et.data):e.texImage2D(n.TEXTURE_2D,$,Vt,Et.width,Et.height,0,Mt,kt,Et.data)}else if(E.isDataArrayTexture)if(Zt){if(Pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ct,Vt,it.width,it.height,it.depth),U)if(E.layerUpdates.size>0){const $=Jf(it.width,it.height,E.format,E.type);for(const Q of E.layerUpdates){const vt=it.data.subarray(Q*$/it.data.BYTES_PER_ELEMENT,(Q+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,Mt,kt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,kt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,it.width,it.height,it.depth,0,Mt,kt,it.data);else if(E.isData3DTexture)Zt?(Pe&&e.texStorage3D(n.TEXTURE_3D,ct,Vt,it.width,it.height,it.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,kt,it.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,it.width,it.height,it.depth,0,Mt,kt,it.data);else if(E.isFramebufferTexture){if(Pe)if(Zt)e.texStorage2D(n.TEXTURE_2D,ct,Vt,it.width,it.height);else{let $=it.width,Q=it.height;for(let vt=0;vt<ct;vt++)e.texImage2D(n.TEXTURE_2D,vt,Vt,$,Q,0,Mt,kt,null),$>>=1,Q>>=1}}else if(re.length>0){if(Zt&&Pe){const $=Ft(re[0]);e.texStorage2D(n.TEXTURE_2D,ct,Vt,$.width,$.height)}for(let $=0,Q=re.length;$<Q;$++)Et=re[$],Zt?U&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Mt,kt,Et):e.texImage2D(n.TEXTURE_2D,$,Vt,Mt,kt,Et);E.generateMipmaps=!1}else if(Zt){if(Pe){const $=Ft(it);e.texStorage2D(n.TEXTURE_2D,ct,Vt,$.width,$.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,kt,it)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Mt,kt,it);m(E)&&f(J),Lt.__version=K.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function at(C,E,H){if(E.image.length!==6)return;const J=_e(C,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const K=i.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(n.TEXTURE0+H);const Lt=ce.getPrimaries(ce.workingColorSpace),dt=E.colorSpace===us?null:ce.getPrimaries(E.colorSpace),St=E.colorSpace===us||Lt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const le=E.isCompressedTexture||E.image[0].isCompressedTexture,it=E.image[0]&&E.image[0].isDataTexture,Mt=[];for(let Q=0;Q<6;Q++)!le&&!it?Mt[Q]=_(E.image[Q],!0,s.maxCubemapSize):Mt[Q]=it?E.image[Q].image:E.image[Q],Mt[Q]=Ue(E,Mt[Q]);const kt=Mt[0],Vt=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),re=x(E.internalFormat,Vt,Et,E.colorSpace),Zt=E.isVideoTexture!==!0,Pe=K.__version===void 0||J===!0,U=tt.dataReady;let ct=D(E,kt);Xt(n.TEXTURE_CUBE_MAP,E);let $;if(le){Zt&&Pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,re,kt.width,kt.height);for(let Q=0;Q<6;Q++){$=Mt[Q].mipmaps;for(let vt=0;vt<$.length;vt++){const mt=$[vt];E.format!==ai?Vt!==null?Zt?U&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,mt.width,mt.height,Vt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,re,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,0,0,mt.width,mt.height,Vt,Et,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt,re,mt.width,mt.height,0,Vt,Et,mt.data)}}}else{if($=E.mipmaps,Zt&&Pe){$.length>0&&ct++;const Q=Ft(Mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ct,re,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Mt[Q].width,Mt[Q].height,Vt,Et,Mt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,re,Mt[Q].width,Mt[Q].height,0,Vt,Et,Mt[Q].data);for(let vt=0;vt<$.length;vt++){const $t=$[vt].image[Q].image;Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,$t.width,$t.height,Vt,Et,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,re,$t.width,$t.height,0,Vt,Et,$t.data)}}else{Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Vt,Et,Mt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,re,Vt,Et,Mt[Q]);for(let vt=0;vt<$.length;vt++){const mt=$[vt];Zt?U&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,0,0,Vt,Et,mt.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,vt+1,re,Vt,Et,mt.image[Q])}}}m(E)&&f(n.TEXTURE_CUBE_MAP),K.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Dt(C,E,H,J,tt,K){const Lt=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),St=x(H.internalFormat,Lt,dt,H.colorSpace),le=i.get(E),it=i.get(H);if(it.__renderTarget=E,!le.__hasExternalTextures){const Mt=Math.max(1,E.width>>K),kt=Math.max(1,E.height>>K);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,St,Mt,kt,E.depth,0,Lt,dt,null):e.texImage2D(tt,K,St,Mt,kt,0,Lt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),se(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,tt,it.__webglTexture,0,ie(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,tt,it.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(C,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const J=E.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=v(E.stencilBuffer,tt),Lt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=ie(E);se(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,K,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,C)}else{const J=E.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Lt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),St=x(K.internalFormat,Lt,dt,K.colorSpace),le=ie(E);H&&se(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,St,E.width,E.height):se(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,St,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,St,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const tt=J.__webglTexture,K=ie(E);if(E.depthTexture.format===qr)se(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(E.depthTexture.format===ha)se(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Yt(C){const E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=J}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");zt(E.__webglFramebuffer,C)}else if(H){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),ut(E.__webglDepthbuffer[J],C,!1);else{const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ut(E.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(C,E,H){const J=i.get(C);E!==void 0&&Dt(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Yt(C)}function ze(C){const E=C.texture,H=i.get(C),J=i.get(E);C.addEventListener("dispose",T);const tt=C.textures,K=C.isWebGLCubeRenderTarget===!0,Lt=tt.length>1;if(Lt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[dt]=[];for(let St=0;St<E.mipmaps.length;St++)H.__webglFramebuffer[dt][St]=n.createFramebuffer()}else H.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)H.__webglFramebuffer[dt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let dt=0,St=tt.length;dt<St;dt++){const le=i.get(tt[dt]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&se(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const St=tt[dt];H.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[dt]);const le=r.convert(St.format,St.colorSpace),it=r.convert(St.type),Mt=x(St.internalFormat,le,it,St.colorSpace,C.isXRRenderTarget===!0),kt=ie(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Mt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,H.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Xt(n.TEXTURE_CUBE_MAP,E);for(let dt=0;dt<6;dt++)if(E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)Dt(H.__webglFramebuffer[dt][St],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,St);else Dt(H.__webglFramebuffer[dt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let dt=0,St=tt.length;dt<St;dt++){const le=tt[dt],it=i.get(le);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Xt(n.TEXTURE_2D,le),Dt(H.__webglFramebuffer,C,le,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),m(le)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,J.__webglTexture),Xt(dt,E),E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)Dt(H.__webglFramebuffer[St],C,E,n.COLOR_ATTACHMENT0,dt,St);else Dt(H.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,dt,0);m(E)&&f(dt),e.unbindTexture()}C.depthBuffer&&Yt(C)}function oe(C){const E=C.textures;for(let H=0,J=E.length;H<J;H++){const tt=E[H];if(m(tt)){const K=y(C),Lt=i.get(tt).__webglTexture;e.bindTexture(K,Lt),f(K),e.unbindTexture()}}}const Ge=[],k=[];function Gn(C){if(C.samples>0){if(se(C)===!1){const E=C.textures,H=C.width,J=C.height;let tt=n.COLOR_BUFFER_BIT;const K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(C),dt=E.length>1;if(dt)for(let St=0;St<E.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let St=0;St<E.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[St]);const le=i.get(E[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,tt,n.NEAREST),l===!0&&(Ge.length=0,k.length=0,Ge.push(n.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ge.push(K),k.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let St=0;St<E.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[St]);const le=i.get(E[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,le,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ie(C){return Math.min(s.maxSamples,C.samples)}function se(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Nt(C){const E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Ue(C,E){const H=C.colorSpace,J=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ya&&H!==us&&(ce.getTransfer(H)===Me?(J!==ai||tt!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=ee,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=Gn,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=se}function gM(n,t){function e(i,s=us){let r;const a=ce.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===Hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===am)return n.BYTE;if(i===om)return n.SHORT;if(i===go)return n.UNSIGNED_SHORT;if(i===zu)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===To)return n.HALF_FLOAT;if(i===cm)return n.ALPHA;if(i===hm)return n.RGB;if(i===ai)return n.RGBA;if(i===um)return n.LUMINANCE;if(i===dm)return n.LUMINANCE_ALPHA;if(i===qr)return n.DEPTH_COMPONENT;if(i===ha)return n.DEPTH_STENCIL;if(i===fm)return n.RED;if(i===Gu)return n.RED_INTEGER;if(i===pm)return n.RG;if(i===Wu)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===xl||i===Sl||i===Ml||i===El)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lh||i===Ih||i===Uh||i===Fh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nh||i===Bh||i===kh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nh||i===Bh)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oh||i===zh||i===Hh||i===Vh||i===Gh||i===Wh||i===Xh||i===Yh||i===$h||i===qh||i===jh||i===Zh||i===Kh||i===Jh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$h)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Qh||i===tu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mm||i===eu||i===nu||i===iu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class _M extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vM={type:"move"};class eh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vM)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new qi({vertexShader:yM,fragmentShader:xM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new rt(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MM extends hr{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new SM,m=e.getContextAttributes();let f=null,y=null;const x=[],v=[],D=new yt;let w=null;const T=new Sn;T.viewport=new be;const R=new Sn;R.viewport=new be;const M=[T,R],S=new _M;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let at=x[j];return at===void 0&&(at=new eh,x[j]=at),at.getTargetRaySpace()},this.getControllerGrip=function(j){let at=x[j];return at===void 0&&(at=new eh,x[j]=at),at.getGripSpace()},this.getHand=function(j){let at=x[j];return at===void 0&&(at=new eh,x[j]=at),at.getHandSpace()};function O(j){const at=v.indexOf(j.inputSource);if(at===-1)return;const Dt=x[at];Dt!==void 0&&(Dt.update(j.inputSource,j.frame,c||a),Dt.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<x.length;j++){const at=v[j];at!==null&&(v[j]=null,x[j].disconnect(at))}L=null,z=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,_e.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ar(p.framebufferWidth,p.framebufferHeight,{format:ai,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,Dt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?ha:qr,Dt=m.stencil?ca:rr);const zt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ar(d.textureWidth,d.textureHeight,{format:ai,type:$i,depthTexture:new Rm(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(j){for(let at=0;at<j.removed.length;at++){const Dt=j.removed[at],ut=v.indexOf(Dt);ut>=0&&(v[ut]=null,x[ut].disconnect(Dt))}for(let at=0;at<j.added.length;at++){const Dt=j.added[at];let ut=v.indexOf(Dt);if(ut===-1){for(let Yt=0;Yt<x.length;Yt++)if(Yt>=v.length){v.push(Dt),ut=Yt;break}else if(v[Yt]===null){v[Yt]=Dt,ut=Yt;break}if(ut===-1)break}const zt=x[ut];zt&&zt.connect(Dt)}}const q=new P,Z=new P;function W(j,at,Dt){q.setFromMatrixPosition(at.matrixWorld),Z.setFromMatrixPosition(Dt.matrixWorld);const ut=q.distanceTo(Z),zt=at.projectionMatrix.elements,Yt=Dt.projectionMatrix.elements,ee=zt[14]/(zt[10]-1),ze=zt[14]/(zt[10]+1),oe=(zt[9]+1)/zt[5],Ge=(zt[9]-1)/zt[5],k=(zt[8]-1)/zt[0],Gn=(Yt[8]+1)/Yt[0],ie=ee*k,se=ee*Gn,Nt=ut/(-k+Gn),Ue=Nt*-k;if(at.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ue),j.translateZ(Nt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),zt[10]===-1)j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Ft=ee+Nt,C=ze+Nt,E=ie-Ue,H=se+(ut-Ue),J=oe*ze/C*Ft,tt=Ge*ze/C*Ft;j.projectionMatrix.makePerspective(E,H,J,tt,Ft,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function nt(j,at){at===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(at.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let at=j.near,Dt=j.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(Dt=_.depthFar)),S.near=R.near=T.near=at,S.far=R.far=T.far=Dt,(L!==S.near||z!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,z=S.far),T.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,S.layers.mask=T.layers.mask|R.layers.mask;const ut=j.parent,zt=S.cameras;nt(S,ut);for(let Yt=0;Yt<zt.length;Yt++)nt(zt[Yt],ut);zt.length===2?W(S,T,R):S.projectionMatrix.copy(T.projectionMatrix),_t(j,S,ut)};function _t(j,at,Dt){Dt===null?j.matrix.copy(at.matrixWorld):(j.matrix.copy(Dt.matrixWorld),j.matrix.invert(),j.matrix.multiply(at.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(at.projectionMatrix),j.projectionMatrixInverse.copy(at.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ua*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Tt=null;function Xt(j,at){if(h=at.getViewerPose(c||a),g=at,h!==null){const Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ut=!1;Dt.length!==S.cameras.length&&(S.cameras.length=0,ut=!0);for(let Yt=0;Yt<Dt.length;Yt++){const ee=Dt[Yt];let ze=null;if(p!==null)ze=p.getViewport(ee);else{const Ge=u.getViewSubImage(d,ee);ze=Ge.viewport,Yt===0&&(t.setRenderTargetTextures(y,Ge.colorTexture,d.ignoreDepthValues?void 0:Ge.depthStencilTexture),t.setRenderTarget(y))}let oe=M[Yt];oe===void 0&&(oe=new Sn,oe.layers.enable(Yt),oe.viewport=new be,M[Yt]=oe),oe.matrix.fromArray(ee.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ee.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ze.x,ze.y,ze.width,ze.height),Yt===0&&(S.matrix.copy(oe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ut===!0&&S.cameras.push(oe)}const zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){const Yt=u.getDepthInformation(Dt[0]);Yt&&Yt.isValid&&Yt.texture&&_.init(t,Yt,s.renderState)}}for(let Dt=0;Dt<x.length;Dt++){const ut=v[Dt],zt=x[Dt];ut!==null&&zt!==void 0&&zt.update(ut,at,c||a)}Tt&&Tt(j,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),g=null}const _e=new Am;_e.setAnimationLoop(Xt),this.setAnimationLoop=function(j){Tt=j},this.dispose=function(){}}}const Ps=new li,EM=new Te;function bM(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,bm(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===bn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===bn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,Ps.copy(v),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(Ps)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===bn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function wM(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));const D=x.program;i.updateUBOMapping(y,D);const w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){const x=u();y.__bindingPointIndex=x;const v=n.createBuffer(),D=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=s[y.id],v=y.uniforms,D=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,T=v.length;w<T;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,S=R.length;M<S;M++){const L=R[M];if(p(L,w,M,D)===!0){const z=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let Y=0;Y<O.length;Y++){const q=O[Y],Z=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,z+X,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,v,D){const w=y.value,T=x+"_"+v;if(D[T]===void 0)return typeof w=="number"||typeof w=="boolean"?D[T]=w:D[T]=w.clone(),!0;{const R=D[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return D[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(y){const x=y.uniforms;let v=0;const D=16;for(let T=0,R=x.length;T<R;T++){const M=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,L=M.length;S<L;S++){const z=M[S],O=Array.isArray(z.value)?z.value:[z.value];for(let X=0,Y=O.length;X<Y;X++){const q=O[X],Z=_(q),W=v%D,nt=W%Z.boundary,_t=W+nt;v+=nt,_t!==0&&D-_t<Z.storage&&(v+=D-_t),z.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=Z.storage}}}const w=v%D;return w>0&&(v+=D-w),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class TM{constructor(t={}){const{canvas:e=p_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=_s,this.toneMappingExposure=1;const v=this;let D=!1,w=0,T=0,R=null,M=-1,S=null;const L=new be,z=new be;let O=null;const X=new ht(0);let Y=0,q=e.width,Z=e.height,W=1,nt=null,_t=null;const Tt=new be(0,0,q,Z),Xt=new be(0,0,q,Z);let _e=!1;const j=new qu;let at=!1,Dt=!1;const ut=new Te,zt=new Te,Yt=new P,ee=new be,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function Ge(){return R===null?W:1}let k=i;function Gn(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ou}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){const F="webgl2";if(k=Gn(F,b),k===null)throw Gn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ie,se,Nt,Ue,Ft,C,E,H,J,tt,K,Lt,dt,St,le,it,Mt,kt,Vt,Et,re,Zt,Pe,U;function ct(){ie=new Dx(k),ie.init(),Zt=new gM(k,ie),se=new wx(k,ie,t,Zt),Nt=new fM(k,ie),se.reverseDepthBuffer&&d&&Nt.buffers.depth.setReversed(!0),Ue=new Ux(k),Ft=new JS,C=new mM(k,ie,Nt,Ft,se,Zt,Ue),E=new Ax(v),H=new Px(v),J=new H_(k),Pe=new Ex(k,J),tt=new Lx(k,J,Ue,Pe),K=new Nx(k,tt,J,Ue),Vt=new Fx(k,se,C),it=new Tx(Ft),Lt=new KS(v,E,H,ie,se,Pe,it),dt=new bM(v,Ft),St=new tM,le=new aM(ie),kt=new Mx(v,E,H,Nt,K,p,l),Mt=new uM(v,K,se),U=new wM(k,Ue,se,Nt),Et=new bx(k,ie,Ue),re=new Ix(k,ie,Ue),Ue.programs=Lt.programs,v.capabilities=se,v.extensions=ie,v.properties=Ft,v.renderLists=St,v.shadowMap=Mt,v.state=Nt,v.info=Ue}ct();const $=new MM(v,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(q,Z,!1))},this.getSize=function(b){return b.set(q,Z)},this.setSize=function(b,F,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Z=F,e.width=Math.floor(b*W),e.height=Math.floor(F*W),V===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(q*W,Z*W).floor()},this.setDrawingBufferSize=function(b,F,V){q=b,Z=F,W=V,e.width=Math.floor(b*V),e.height=Math.floor(F*V),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,F,V,G){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,F,V,G),Nt.viewport(L.copy(Tt).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Xt)},this.setScissor=function(b,F,V,G){b.isVector4?Xt.set(b.x,b.y,b.z,b.w):Xt.set(b,F,V,G),Nt.scissor(z.copy(Xt).multiplyScalar(W).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(b){Nt.setScissorTest(_e=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(b=!0,F=!0,V=!0){let G=0;if(b){let N=!1;if(R!==null){const st=R.texture.format;N=st===Xu||st===Wu||st===Gu}if(N){const st=R.texture.type,gt=st===$i||st===rr||st===go||st===ca||st===Hu||st===Vu,At=kt.getClearColor(),Ct=kt.getClearAlpha(),Gt=At.r,qt=At.g,Rt=At.b;gt?(g[0]=Gt,g[1]=qt,g[2]=Rt,g[3]=Ct,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=Gt,_[1]=qt,_[2]=Rt,_[3]=Ct,k.clearBufferiv(k.COLOR,0,_))}else G|=k.COLOR_BUFFER_BIT}F&&(G|=k.DEPTH_BUFFER_BIT),V&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),St.dispose(),le.dispose(),Ft.dispose(),E.dispose(),H.dispose(),K.dispose(),Pe.dispose(),U.dispose(),Lt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Yd),$.removeEventListener("sessionend",$d),bs.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const b=Ue.autoReset,F=Mt.enabled,V=Mt.autoUpdate,G=Mt.needsUpdate,N=Mt.type;ct(),Ue.autoReset=b,Mt.enabled=F,Mt.autoUpdate=V,Mt.needsUpdate=G,Mt.type=N}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function $t(b){const F=b.target;F.removeEventListener("dispose",$t),Ve(F)}function Ve(b){dn(b),Ft.remove(b)}function dn(b){const F=Ft.get(b).programs;F!==void 0&&(F.forEach(function(V){Lt.releaseProgram(V)}),b.isShaderMaterial&&Lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,V,G,N,st){F===null&&(F=ze);const gt=N.isMesh&&N.matrixWorld.determinant()<0,At=hg(b,F,V,G,N);Nt.setMaterial(G,gt);let Ct=V.index,Gt=1;if(G.wireframe===!0){if(Ct=tt.getWireframeAttribute(V),Ct===void 0)return;Gt=2}const qt=V.drawRange,Rt=V.attributes.position;let he=qt.start*Gt,De=(qt.start+qt.count)*Gt;st!==null&&(he=Math.max(he,st.start*Gt),De=Math.min(De,(st.start+st.count)*Gt)),Ct!==null?(he=Math.max(he,0),De=Math.min(De,Ct.count)):Rt!=null&&(he=Math.max(he,0),De=Math.min(De,Rt.count));const Fe=De-he;if(Fe<0||Fe===1/0)return;Pe.setup(N,G,At,V,Ct);let An,fe=Et;if(Ct!==null&&(An=J.get(Ct),fe=re,fe.setIndex(An)),N.isMesh)G.wireframe===!0?(Nt.setLineWidth(G.wireframeLinewidth*Ge()),fe.setMode(k.LINES)):fe.setMode(k.TRIANGLES);else if(N.isLine){let It=G.linewidth;It===void 0&&(It=1),Nt.setLineWidth(It*Ge()),N.isLineSegments?fe.setMode(k.LINES):N.isLineLoop?fe.setMode(k.LINE_LOOP):fe.setMode(k.LINE_STRIP)}else N.isPoints?fe.setMode(k.POINTS):N.isSprite&&fe.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)fe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))fe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const It=N._multiDrawStarts,Ci=N._multiDrawCounts,pe=N._multiDrawCount,Kn=Ct?J.get(Ct).bytesPerElement:1,gr=Ft.get(G).currentProgram.getUniforms();for(let In=0;In<pe;In++)gr.setValue(k,"_gl_DrawID",In),fe.render(It[In]/Kn,Ci[In])}else if(N.isInstancedMesh)fe.renderInstances(he,Fe,N.count);else if(V.isInstancedBufferGeometry){const It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ci=Math.min(V.instanceCount,It);fe.renderInstances(he,Fe,Ci)}else fe.render(he,Fe)};function ve(b,F,V){b.transparent===!0&&b.side===xi&&b.forceSinglePass===!1?(b.side=bn,b.needsUpdate=!0,Oo(b,F,V),b.side=Yi,b.needsUpdate=!0,Oo(b,F,V),b.side=xi):Oo(b,F,V)}this.compile=function(b,F,V=null){V===null&&(V=b),f=le.get(V),f.init(F),x.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),b!==V&&b.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const G=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let gt=0;gt<st.length;gt++){const At=st[gt];ve(At,V,N),G.add(At)}else ve(st,V,N),G.add(st)}),x.pop(),f=null,G},this.compileAsync=function(b,F,V=null){const G=this.compile(b,F,V);return new Promise(N=>{function st(){if(G.forEach(function(gt){Ft.get(gt).currentProgram.isReady()&&G.delete(gt)}),G.size===0){N(b);return}setTimeout(st,10)}ie.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Zn=null;function Ai(b){Zn&&Zn(b)}function Yd(){bs.stop()}function $d(){bs.start()}const bs=new Am;bs.setAnimationLoop(Ai),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(b){Zn=b,$.setAnimationLoop(b),b===null?bs.stop():bs.start()},$.addEventListener("sessionstart",Yd),$.addEventListener("sessionend",$d),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,R),f=le.get(b,x.length),f.init(F),x.push(f),zt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),j.setFromProjectionMatrix(zt),Dt=this.localClippingEnabled,at=it.init(this.clippingPlanes,Dt),m=St.get(b,y.length),m.init(),y.push(m),$.enabled===!0&&$.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&Ac(st,F,-1/0,v.sortObjects)}Ac(b,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,_t),oe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,oe&&kt.addToRenderList(m,b),this.info.render.frame++,at===!0&&it.beginShadows();const V=f.state.shadowsArray;Mt.render(V,b,F),at===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(f.setupLights(),F.isArrayCamera){const st=F.cameras;if(N.length>0)for(let gt=0,At=st.length;gt<At;gt++){const Ct=st[gt];jd(G,N,b,Ct)}oe&&kt.render(b);for(let gt=0,At=st.length;gt<At;gt++){const Ct=st[gt];qd(m,b,Ct,Ct.viewport)}}else N.length>0&&jd(G,N,b,F),oe&&kt.render(b),qd(m,b,F);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(v,b,F),Pe.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(f=x[x.length-1],at===!0&&it.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ac(b,F,V,G){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){G&&ee.setFromMatrixPosition(b.matrixWorld).applyMatrix4(zt);const gt=K.update(b),At=b.material;At.visible&&m.push(b,gt,At,V,ee.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){const gt=K.update(b),At=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ee.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),ee.copy(gt.boundingSphere.center)),ee.applyMatrix4(b.matrixWorld).applyMatrix4(zt)),Array.isArray(At)){const Ct=gt.groups;for(let Gt=0,qt=Ct.length;Gt<qt;Gt++){const Rt=Ct[Gt],he=At[Rt.materialIndex];he&&he.visible&&m.push(b,gt,he,V,ee.z,Rt)}}else At.visible&&m.push(b,gt,At,V,ee.z,null)}}const st=b.children;for(let gt=0,At=st.length;gt<At;gt++)Ac(st[gt],F,V,G)}function qd(b,F,V,G){const N=b.opaque,st=b.transmissive,gt=b.transparent;f.setupLightsView(V),at===!0&&it.setGlobalState(v.clippingPlanes,V),G&&Nt.viewport(L.copy(G)),N.length>0&&ko(N,F,V),st.length>0&&ko(st,F,V),gt.length>0&&ko(gt,F,V),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function jd(b,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new ar(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?To:$i,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const st=f.state.transmissionRenderTarget[G.id],gt=G.viewport||L;st.setSize(gt.z,gt.w);const At=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(X),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),oe&&kt.render(V);const Ct=v.toneMapping;v.toneMapping=_s;const Gt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),at===!0&&it.setGlobalState(v.clippingPlanes,G),ko(b,V,G),C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st),ie.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Rt=0,he=F.length;Rt<he;Rt++){const De=F[Rt],Fe=De.object,An=De.geometry,fe=De.material,It=De.group;if(fe.side===xi&&Fe.layers.test(G.layers)){const Ci=fe.side;fe.side=bn,fe.needsUpdate=!0,Zd(Fe,V,G,An,fe,It),fe.side=Ci,fe.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(st),C.updateRenderTargetMipmap(st))}v.setRenderTarget(At),v.setClearColor(X,Y),Gt!==void 0&&(G.viewport=Gt),v.toneMapping=Ct}function ko(b,F,V){const G=F.isScene===!0?F.overrideMaterial:null;for(let N=0,st=b.length;N<st;N++){const gt=b[N],At=gt.object,Ct=gt.geometry,Gt=G===null?gt.material:G,qt=gt.group;At.layers.test(V.layers)&&Zd(At,F,V,Ct,Gt,qt)}}function Zd(b,F,V,G,N,st){b.onBeforeRender(v,F,V,G,N,st),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,F,V,G,b,st),N.transparent===!0&&N.side===xi&&N.forceSinglePass===!1?(N.side=bn,N.needsUpdate=!0,v.renderBufferDirect(V,F,G,N,b,st),N.side=Yi,N.needsUpdate=!0,v.renderBufferDirect(V,F,G,N,b,st),N.side=xi):v.renderBufferDirect(V,F,G,N,b,st),b.onAfterRender(v,F,V,G,N,st)}function Oo(b,F,V){F.isScene!==!0&&(F=ze);const G=Ft.get(b),N=f.state.lights,st=f.state.shadowsArray,gt=N.state.version,At=Lt.getParameters(b,N.state,st,F,V),Ct=Lt.getProgramCacheKey(At);let Gt=G.programs;G.environment=b.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(b.isMeshStandardMaterial?H:E).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",$t),Gt=new Map,G.programs=Gt);let qt=Gt.get(Ct);if(qt!==void 0){if(G.currentProgram===qt&&G.lightsStateVersion===gt)return Jd(b,At),qt}else At.uniforms=Lt.getUniforms(b),b.onBeforeCompile(At,v),qt=Lt.acquireProgram(At,Ct),Gt.set(Ct,qt),G.uniforms=At.uniforms;const Rt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Rt.clippingPlanes=it.uniform),Jd(b,At),G.needsLights=dg(b),G.lightsStateVersion=gt,G.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=qt,G.uniformsList=null,qt}function Kd(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=wl.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Jd(b,F){const V=Ft.get(b);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function hg(b,F,V,G,N){F.isScene!==!0&&(F=ze),C.resetTextureUnits();const st=F.fog,gt=G.isMeshStandardMaterial?F.environment:null,At=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ya,Ct=(G.isMeshStandardMaterial?H:E).get(G.envMap||gt),Gt=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!V.morphAttributes.position,he=!!V.morphAttributes.normal,De=!!V.morphAttributes.color;let Fe=_s;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Fe=v.toneMapping);const An=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=An!==void 0?An.length:0,It=Ft.get(G),Ci=f.state.lights;if(at===!0&&(Dt===!0||b!==S)){const Wn=b===S&&G.id===M;it.setState(G,b,Wn)}let pe=!1;G.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Ci.state.version||It.outputColorSpace!==At||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==Ct||G.fog===!0&&It.fog!==st||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==it.numPlanes||It.numIntersection!==it.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==qt||It.morphTargets!==Rt||It.morphNormals!==he||It.morphColors!==De||It.toneMapping!==Fe||It.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,It.__version=G.version);let Kn=It.currentProgram;pe===!0&&(Kn=Oo(G,F,N));let gr=!1,In=!1,Sa=!1;const Ne=Kn.getUniforms(),hi=It.uniforms;if(Nt.useProgram(Kn.program)&&(gr=!0,In=!0,Sa=!0),G.id!==M&&(M=G.id,In=!0),gr||S!==b){Nt.buffers.depth.getReversed()?(ut.copy(b.projectionMatrix),g_(ut),__(ut),Ne.setValue(k,"projectionMatrix",ut)):Ne.setValue(k,"projectionMatrix",b.projectionMatrix),Ne.setValue(k,"viewMatrix",b.matrixWorldInverse);const ji=Ne.map.cameraPosition;ji!==void 0&&ji.setValue(k,Yt.setFromMatrixPosition(b.matrixWorld)),se.logarithmicDepthBuffer&&Ne.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ne.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,In=!0,Sa=!0)}if(N.isSkinnedMesh){Ne.setOptional(k,N,"bindMatrix"),Ne.setOptional(k,N,"bindMatrixInverse");const Wn=N.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Ne.setValue(k,"boneTexture",Wn.boneTexture,C))}N.isBatchedMesh&&(Ne.setOptional(k,N,"batchingTexture"),Ne.setValue(k,"batchingTexture",N._matricesTexture,C),Ne.setOptional(k,N,"batchingIdTexture"),Ne.setValue(k,"batchingIdTexture",N._indirectTexture,C),Ne.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&Ne.setValue(k,"batchingColorTexture",N._colorsTexture,C));const Ma=V.morphAttributes;if((Ma.position!==void 0||Ma.normal!==void 0||Ma.color!==void 0)&&Vt.update(N,V,Kn),(In||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,Ne.setValue(k,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(hi.envMap.value=Ct,hi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(hi.envMapIntensity.value=F.environmentIntensity),In&&(Ne.setValue(k,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&ug(hi,Sa),st&&G.fog===!0&&dt.refreshFogUniforms(hi,st),dt.refreshMaterialUniforms(hi,G,W,Z,f.state.transmissionRenderTarget[b.id]),wl.upload(k,Kd(It),hi,C)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wl.upload(k,Kd(It),hi,C),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ne.setValue(k,"center",N.center),Ne.setValue(k,"modelViewMatrix",N.modelViewMatrix),Ne.setValue(k,"normalMatrix",N.normalMatrix),Ne.setValue(k,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Wn=G.uniformsGroups;for(let ji=0,Zi=Wn.length;ji<Zi;ji++){const Qd=Wn[ji];U.update(Qd,Kn),U.bind(Qd,Kn)}}return Kn}function ug(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function dg(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,F,V){Ft.get(b.texture).__webglTexture=F,Ft.get(b.depthTexture).__webglTexture=V;const G=Ft.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const V=Ft.get(b);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,V=0){R=b,w=F,T=V;let G=!0,N=null,st=!1,gt=!1;if(b){const Ct=Ft.get(b);if(Ct.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(k.FRAMEBUFFER,null),G=!1;else if(Ct.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(Ct.__hasExternalTextures)C.rebindTextures(b,Ft.get(b.texture).__webglTexture,Ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Rt=b.depthTexture;if(Ct.__boundDepthTexture!==Rt){if(Rt!==null&&Ft.has(Rt)&&(b.width!==Rt.image.width||b.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(gt=!0);const qt=Ft.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?N=qt[F][V]:N=qt[F],st=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?N=Ft.get(b).__webglMultisampledFramebuffer:Array.isArray(qt)?N=qt[V]:N=qt,L.copy(b.viewport),z.copy(b.scissor),O=b.scissorTest}else L.copy(Tt).multiplyScalar(W).floor(),z.copy(Xt).multiplyScalar(W).floor(),O=_e;if(Nt.bindFramebuffer(k.FRAMEBUFFER,N)&&G&&Nt.drawBuffers(b,N),Nt.viewport(L),Nt.scissor(z),Nt.setScissorTest(O),st){const Ct=Ft.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,V)}else if(gt){const Ct=Ft.get(b.texture),Gt=F||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ct.__webglTexture,V||0,Gt)}M=-1},this.readRenderTargetPixels=function(b,F,V,G,N,st,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){Nt.bindFramebuffer(k.FRAMEBUFFER,At);try{const Ct=b.texture,Gt=Ct.format,qt=Ct.type;if(!se.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-G&&V>=0&&V<=b.height-N&&k.readPixels(F,V,G,N,Zt.convert(Gt),Zt.convert(qt),st)}finally{const Ct=R!==null?Ft.get(R).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,F,V,G,N,st,gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(At=At[gt]),At){const Ct=b.texture,Gt=Ct.format,qt=Ct.type;if(!se.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-G&&V>=0&&V<=b.height-N){Nt.bindFramebuffer(k.FRAMEBUFFER,At);const Rt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.bufferData(k.PIXEL_PACK_BUFFER,st.byteLength,k.STREAM_READ),k.readPixels(F,V,G,N,Zt.convert(Gt),Zt.convert(qt),0);const he=R!==null?Ft.get(R).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,he);const De=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await m_(k,De,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Rt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,st),k.deleteBuffer(Rt),k.deleteSync(De),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,V=0){b.isTexture!==!0&&(ka("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const G=Math.pow(2,-V),N=Math.floor(b.image.width*G),st=Math.floor(b.image.height*G),gt=F!==null?F.x:0,At=F!==null?F.y:0;C.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,gt,At,N,st),Nt.unbindTexture()},this.copyTextureToTexture=function(b,F,V=null,G=null,N=0){b.isTexture!==!0&&(ka("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],F=arguments[2],N=arguments[3]||0,V=null);let st,gt,At,Ct,Gt,qt,Rt,he,De;const Fe=b.isCompressedTexture?b.mipmaps[N]:b.image;V!==null?(st=V.max.x-V.min.x,gt=V.max.y-V.min.y,At=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Gt=V.min.y,qt=V.isBox3?V.min.z:0):(st=Fe.width,gt=Fe.height,At=Fe.depth||1,Ct=0,Gt=0,qt=0),G!==null?(Rt=G.x,he=G.y,De=G.z):(Rt=0,he=0,De=0);const An=Zt.convert(F.format),fe=Zt.convert(F.type);let It;F.isData3DTexture?(C.setTexture3D(F,0),It=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),It=k.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),It=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const Ci=k.getParameter(k.UNPACK_ROW_LENGTH),pe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Kn=k.getParameter(k.UNPACK_SKIP_PIXELS),gr=k.getParameter(k.UNPACK_SKIP_ROWS),In=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Fe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ct),k.pixelStorei(k.UNPACK_SKIP_ROWS,Gt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qt);const Sa=b.isDataArrayTexture||b.isData3DTexture,Ne=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const hi=Ft.get(b),Ma=Ft.get(F),Wn=Ft.get(hi.__renderTarget),ji=Ft.get(Ma.__renderTarget);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Zi=0;Zi<At;Zi++)Sa&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(b).__webglTexture,N,qt+Zi),b.isDepthTexture?(Ne&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(F).__webglTexture,N,De+Zi),k.blitFramebuffer(Ct,Gt,st,gt,Rt,he,st,gt,k.DEPTH_BUFFER_BIT,k.NEAREST)):Ne?k.copyTexSubImage3D(It,N,Rt,he,De+Zi,Ct,Gt,st,gt):k.copyTexSubImage2D(It,N,Rt,he,De+Zi,Ct,Gt,st,gt);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ne?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(It,N,Rt,he,De,st,gt,At,An,fe,Fe.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(It,N,Rt,he,De,st,gt,At,An,Fe.data):k.texSubImage3D(It,N,Rt,he,De,st,gt,At,An,fe,Fe):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,N,Rt,he,st,gt,An,fe,Fe.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,N,Rt,he,Fe.width,Fe.height,An,Fe.data):k.texSubImage2D(k.TEXTURE_2D,N,Rt,he,st,gt,An,fe,Fe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ci),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Kn),k.pixelStorei(k.UNPACK_SKIP_ROWS,gr),k.pixelStorei(k.UNPACK_SKIP_IMAGES,In),N===0&&F.generateMipmaps&&k.generateMipmap(It),Nt.unbindTexture()},this.copyTextureToTexture3D=function(b,F,V=null,G=null,N=0){return b.isTexture!==!0&&(ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,b=arguments[2],F=arguments[3],N=arguments[4]||0),ka('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,V,G,N)},this.initRenderTarget=function(b){Ft.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),Nt.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,Nt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Ao{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(t),this.density=e}clone(){return new Ao(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class AM extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class CM{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new P;class Gl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),i=ye(i,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Gl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Um extends dr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Dr;const Aa=new P,Lr=new P,Ir=new P,Ur=new yt,Ca=new yt,Fm=new Te,ol=new P,Ra=new P,ll=new P,Qf=new yt,nh=new yt,tp=new yt;class RM extends Ie{constructor(t=new Um){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new CM(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new Gl(i,3,0,!1)),Dr.setAttribute("uv",new Gl(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),Fm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Ir.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;cl(ol.set(-.5,-.5,0),Ir,a,Lr,s,r),cl(Ra.set(.5,-.5,0),Ir,a,Lr,s,r),cl(ll.set(.5,.5,0),Ir,a,Lr,s,r),Qf.set(0,0),nh.set(1,0),tp.set(1,1);let o=t.ray.intersectTriangle(ol,Ra,ll,!1,Aa);if(o===null&&(cl(Ra.set(-.5,.5,0),Ir,a,Lr,s,r),nh.set(0,1),o=t.ray.intersectTriangle(ol,ll,Ra,!1,Aa),o===null))return;const l=t.ray.origin.distanceTo(Aa);l<t.near||l>t.far||e.push({distance:l,point:Aa.clone(),uv:qn.getInterpolation(Aa,ol,Ra,ll,Qf,nh,tp,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function cl(n,t,e,i,s,r){Ur.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ca.x=r*Ur.x-s*Ur.y,Ca.y=s*Ur.x+r*Ur.y):Ca.copy(Ur),n.copy(t),n.x+=Ca.x,n.y+=Ca.y,n.applyMatrix4(Fm)}class pc extends dr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wl=new P,Xl=new P,ep=new Te,Pa=new dc,hl=new uc,ih=new P,np=new P;class Fi extends Ie{constructor(t=new Ze,e=new pc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Wl.fromBufferAttribute(e,s-1),Xl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Wl.distanceTo(Xl);t.setAttribute("lineDistance",new Ae(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;ep.copy(s).invert(),Pa.copy(t.ray).applyMatrix4(ep);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),y=h.getX(_+1),x=ul(this,t,Pa,l,f,y);x&&e.push(x)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=ul(this,t,Pa,l,_,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=ul(this,t,Pa,l,_,_+1);f&&e.push(f)}if(this.isLineLoop){const _=ul(this,t,Pa,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ul(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(Wl.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,r),e.distanceSqToSegment(Wl,Xl,ih,np)>i)return;ih.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ih);if(!(l<t.near||l>t.far))return{distance:l,point:np.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const ip=new P,sp=new P;class Nm extends Fi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ip.fromBufferAttribute(e,s),sp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ip.distanceTo(sp);t.setAttribute("lineDistance",new Ae(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pr extends gn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zu extends Ze{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new yt,p=new P,g=new P,_=new P;let m=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=e;y++){const x=i+y*h*s,v=Math.sin(x),D=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*D,a.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),o.push(d.x,d.y);const T=l[3*w+0]*v,R=l[3*w+1],M=l[3*w+0]*D;c.push(T,R,M)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const v=x+y*t.length,D=v,w=v+t.length,T=v+t.length+1,R=v+1;r.push(D,w,R),r.push(T,R,w)}this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zu(t.points,t.segments,t.phiStart,t.phiLength)}}class Qe extends Ze{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=i/2;let f=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2));function y(){const v=new P,D=new P;let w=0;const T=(e-t)/i;for(let R=0;R<=r;R++){const M=[],S=R/r,L=S*(e-t)+t;for(let z=0;z<=s;z++){const O=z/s,X=O*l+o,Y=Math.sin(X),q=Math.cos(X);D.x=L*Y,D.y=-S*i+m,D.z=L*q,u.push(D.x,D.y,D.z),v.set(Y,T,q).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-S),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const S=_[M][R],L=_[M+1][R],z=_[M+1][R+1],O=_[M][R+1];(t>0||M!==0)&&(h.push(S,L,O),w+=3),(e>0||M!==r-1)&&(h.push(L,z,O),w+=3)}c.addGroup(f,w,0),f+=w}function x(v){const D=g,w=new yt,T=new P;let R=0;const M=v===!0?t:e,S=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;const L=g;for(let z=0;z<=s;z++){const X=z/s*l+o,Y=Math.cos(X),q=Math.sin(X);T.x=M*q,T.y=m*S,T.z=M*Y,u.push(T.x,T.y,T.z),d.push(0,S,0),w.x=Y*.5+.5,w.y=q*.5*S+.5,p.push(w.x,w.y),g++}for(let z=0;z<s;z++){const O=D+z,X=L+z;v===!0?h.push(X,X+1,O):h.push(X+1,X,O),R+=3}c.addGroup(f,R,v===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ku extends Qe{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ku(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ju extends Ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new P,v=new P,D=new P;for(let w=0;w<e.length;w+=3)p(e[w+0],x),p(e[w+1],v),p(e[w+2],D),l(x,v,D,y)}function l(y,x,v,D){const w=D+1,T=[];for(let R=0;R<=w;R++){T[R]=[];const M=y.clone().lerp(v,R/w),S=x.clone().lerp(v,R/w),L=w-R;for(let z=0;z<=L;z++)z===0&&R===w?T[R][z]=M:T[R][z]=M.clone().lerp(S,z/L)}for(let R=0;R<w;R++)for(let M=0;M<2*(w-R)-1;M++){const S=Math.floor(M/2);M%2===0?(d(T[R][S+1]),d(T[R+1][S]),d(T[R][S])):(d(T[R][S+1]),d(T[R+1][S+1]),d(T[R+1][S]))}}function c(y){const x=new P;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new P;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=m(y)/2/Math.PI+.5,D=f(y)/Math.PI+.5;a.push(v,1-D)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const x=a[y+0],v=a[y+2],D=a[y+4],w=Math.max(x,v,D),T=Math.min(x,v,D);w>.9&&T<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const y=new P,x=new P,v=new P,D=new P,w=new yt,T=new yt,R=new yt;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),w.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),D.copy(y).add(x).add(v).divideScalar(3);const L=m(D);_(w,S+0,y,L),_(T,S+2,x,L),_(R,S+4,v,L)}}function _(y,x,v,D){D<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=D/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ju(t.vertices,t.indices,t.radius,t.details)}}class zr extends Ju{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zr(t.radius,t.detail)}}class Co extends Ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new P,d=new P,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){const y=[],x=f/i;let v=0;f===0&&a===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){const w=D/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-x),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const x=h[f][y+1],v=h[f][y],D=h[f+1][y],w=h[f+1][y+1];(f!==0||a>0)&&p.push(x,v,w),(f!==i-1||l<Math.PI)&&p.push(v,D,w)}this.setIndex(p),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vs extends Ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,y=(s+1)*p+g;a.push(_,m,y),a.push(m,f,y)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mn extends dr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gm,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class PM extends Mn{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}const rp={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class DM{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const LM=new DM;class Qu{constructor(t){this.manager=t!==void 0?t:LM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qu.DEFAULT_MATERIAL_NAME="__DEFAULT";class IM extends Qu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=rp.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=_o("img");function l(){h(),rp.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class UM extends Qu{constructor(t){super(t)}load(t,e,i,s){const r=new gn,a=new IM(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class mc extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class FM extends mc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sh=new Te,ap=new P,op=new P;class td{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qu,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(ap),op.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(op),e.updateMatrixWorld(),sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class NM extends td{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=ua*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class BM extends mc{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new NM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const lp=new Te,Da=new P,rh=new P;class kM extends td{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Da.setFromMatrixPosition(t.matrixWorld),i.position.copy(Da),rh.copy(i.position),rh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(rh),i.updateMatrixWorld(),s.makeTranslation(-Da.x,-Da.y,-Da.z),lp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lp)}}class OM extends mc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zM extends td{constructor(){super(new Cm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class HM extends mc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new zM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const cp=new Te;class Bm{constructor(t,e,i=0,s=1/0){this.ray=new dc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $u,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cp),this}intersectObject(t,e=!0,i=[]){return au(t,this,i,e),i.sort(hp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,i,e);return i.sort(hp),i}}function hp(n,t){return n.distance-t.distance}function au(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)au(r[a],t,e,!0)}}class up{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(on(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class VM extends Nm{constructor(t=10,e=10,i=4473924,s=8947848){i=new ht(i),s=new ht(s);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let d=0,p=0,g=-o;d<=e;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const _=d===r?i:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Ze;h.setAttribute("position",new Ae(l,3)),h.setAttribute("color",new Ae(c,3));const u=new pc({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const dl=new ur;class GM extends Nm{constructor(t,e=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Ze;r.setIndex(new wn(i,1)),r.setAttribute("position",new wn(s,3)),super(r,new pc({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&dl.setFromObject(this.object),dl.isEmpty())return;const e=dl.min,i=dl.max,s=this.geometry.attributes.position,r=s.array;r[0]=i.x,r[1]=i.y,r[2]=i.z,r[3]=e.x,r[4]=i.y,r[5]=i.z,r[6]=e.x,r[7]=e.y,r[8]=i.z,r[9]=i.x,r[10]=e.y,r[11]=i.z,r[12]=i.x,r[13]=i.y,r[14]=e.z,r[15]=e.x,r[16]=i.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=i.x,r[22]=e.y,r[23]=e.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class km extends hr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ou}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ou);const dp={type:"change"},ed={type:"start"},Om={type:"end"},fl=new dc,fp=new os,WM=Math.cos(70*Pn.DEG2RAD),Je=new P,Cn=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ah=1e-6;class XM extends km{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:kr.ROTATE,TWO:kr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new $e,this._lastTargetPosition=new P,this._quat=new $e().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new up,this._sphericalDelta=new up,this._scale=1,this._panOffset=new P,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new P,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$M.bind(this),this._onPointerDown=YM.bind(this),this._onPointerUp=qM.bind(this),this._onContextMenu=eE.bind(this),this._onMouseWheel=KM.bind(this),this._onKeyDown=JM.bind(this),this._onTouchStart=QM.bind(this),this._onTouchMove=tE.bind(this),this._onMouseDown=jM.bind(this),this._onMouseMove=ZM.bind(this),this._interceptControlDown=nE.bind(this),this._interceptControlUp=iE.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dp),this.update(),this.state=Ee.NONE}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Je.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<WM?this.object.lookAt(this.target):(fp.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(fp,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ah||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ah||this._lastTargetPosition.distanceToSquared(this.target)>ah?(this.dispatchEvent(dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function YM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function $M(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function qM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Om),this.state=Ee.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function jM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ee.DOLLY;break;case ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}break;case ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(ed)}function ZM(n){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function KM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(n.preventDefault(),this.dispatchEvent(ed),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Om))}function JM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function QM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case kr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ee.TOUCH_ROTATE;break;case kr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case kr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ee.TOUCH_DOLLY_PAN;break;case kr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(ed)}function tE(n){switch(this._trackPointer(n),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ee.NONE}}function eE(n){this.enabled!==!1&&n.preventDefault()}function nE(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iE(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ds=new Bm,mn=new P,is=new P,ke=new $e,pp={X:new P(1,0,0),Y:new P(0,1,0),Z:new P(0,0,1)},oh={type:"change"},mp={type:"mouseDown",mode:null},gp={type:"mouseUp",mode:null},_p={type:"objectChange"};class sE extends km{constructor(t,e=null){super(void 0,e);const i=new hE(this);this._root=i;const s=new uE;this._gizmo=s,i.add(s);const r=new dE;this._plane=r,i.add(r);const a=this;function o(x,v){let D=v;Object.defineProperty(a,x,{get:function(){return D!==void 0?D:v},set:function(w){D!==w&&(D=w,r[x]=w,s[x]=w,a.dispatchEvent({type:x+"-changed",value:w}),a.dispatchEvent(oh))}}),a[x]=v,r[x]=v,s[x]=v}o("camera",t),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0),o("minX",-1/0),o("maxX",1/0),o("minY",-1/0),o("maxY",1/0),o("minZ",-1/0),o("maxZ",1/0);const l=new P,c=new P,h=new $e,u=new $e,d=new P,p=new $e,g=new P,_=new P,m=new P,f=0,y=new P;o("worldPosition",l),o("worldPositionStart",c),o("worldQuaternion",h),o("worldQuaternionStart",u),o("cameraPosition",d),o("cameraQuaternion",p),o("pointStart",g),o("pointEnd",_),o("rotationAxis",m),o("rotationAngle",f),o("eye",y),this._offset=new P,this._startNorm=new P,this._endNorm=new P,this._cameraScale=new P,this._parentPosition=new P,this._parentQuaternion=new $e,this._parentQuaternionInv=new $e,this._parentScale=new P,this._worldScaleStart=new P,this._worldQuaternionInv=new $e,this._worldScale=new P,this._positionStart=new P,this._quaternionStart=new $e,this._scaleStart=new P,this._getPointer=rE.bind(this),this._onPointerDown=oE.bind(this),this._onPointerHover=aE.bind(this),this._onPointerMove=lE.bind(this),this._onPointerUp=cE.bind(this),e!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Ds.setFromCamera(t,this.camera);const e=lh(this._gizmo.picker[this.mode],Ds);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Ds.setFromCamera(t,this.camera);const e=lh(this._plane,Ds,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,mp.mode=this.mode,this.dispatchEvent(mp)}}pointerMove(t){const e=this.axis,i=this.mode,s=this.object;let r=this.space;if(i==="scale"?r="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(r="world"),s===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Ds.setFromCamera(t,this.camera);const a=lh(this._plane,Ds,!0);if(a){if(this.pointEnd.copy(a.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),s.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(s.position.applyQuaternion(ke.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.position.applyQuaternion(this._quaternionStart)),r==="world"&&(s.parent&&s.position.add(mn.setFromMatrixPosition(s.parent.matrixWorld)),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.parent&&s.position.sub(mn.setFromMatrixPosition(s.parent.matrixWorld)))),s.position.x=Math.max(this.minX,Math.min(this.maxX,s.position.x)),s.position.y=Math.max(this.minY,Math.min(this.maxY,s.position.y)),s.position.z=Math.max(this.minZ,Math.min(this.maxZ,s.position.z));else if(i==="scale"){if(e.search("XYZ")!==-1){let o=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(o*=-1),is.set(o,o,o)}else mn.copy(this.pointStart),is.copy(this.pointEnd),mn.applyQuaternion(this._worldQuaternionInv),is.applyQuaternion(this._worldQuaternionInv),is.divide(mn),e.search("X")===-1&&(is.x=1),e.search("Y")===-1&&(is.y=1),e.search("Z")===-1&&(is.z=1);s.scale.copy(this._scaleStart).multiply(is),this.scaleSnap&&(e.search("X")!==-1&&(s.scale.x=Math.round(s.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(s.scale.y=Math.round(s.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(s.scale.z=Math.round(s.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const o=20/this.worldPosition.distanceTo(mn.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(mn.copy(this.rotationAxis).cross(this.eye))*o):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(pp[e]),mn.copy(pp[e]),r==="local"&&mn.applyQuaternion(this.worldQuaternion),mn.cross(this.eye),mn.length()===0?l=!0:this.rotationAngle=this._offset.dot(mn.normalize())*o),(e==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&e!=="E"&&e!=="XYZE"?(s.quaternion.copy(this._quaternionStart),s.quaternion.multiply(ke.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),s.quaternion.copy(ke.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),s.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(oh),this.dispatchEvent(_p)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(gp.mode=this.mode,this.dispatchEvent(gp)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(oh),this.dispatchEvent(_p),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Ds}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}}function rE(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{const t=this.domElement.getBoundingClientRect();return{x:(n.clientX-t.left)/t.width*2-1,y:-(n.clientY-t.top)/t.height*2+1,button:n.button}}}function aE(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function oE(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function lE(n){this.enabled&&this.pointerMove(this._getPointer(n))}function cE(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function lh(n,t,e){const i=t.intersectObject(n,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||e)return i[s];return!1}const pl=new li,Ce=new P(0,1,0),vp=new P(0,0,0),yp=new Te,ml=new $e,Tl=new $e,ui=new P,xp=new Te,za=new P(1,0,0),Is=new P(0,1,0),Ha=new P(0,0,1),gl=new P,La=new P,Ia=new P;class hE extends Ie{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){const e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}}class uE extends Ie{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const t=new fr({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new pc({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=t.clone();i.opacity=.15;const s=e.clone();s.opacity=.5;const r=t.clone();r.color.setHex(16711680);const a=t.clone();a.color.setHex(65280);const o=t.clone();o.color.setHex(255);const l=t.clone();l.color.setHex(16711680),l.opacity=.5;const c=t.clone();c.color.setHex(65280),c.opacity=.5;const h=t.clone();h.color.setHex(255),h.opacity=.5;const u=t.clone();u.opacity=.25;const d=t.clone();d.color.setHex(16776960),d.opacity=.25,t.clone().color.setHex(16776960);const g=t.clone();g.color.setHex(7895160);const _=new Qe(0,.04,.1,12);_.translate(0,.05,0);const m=new me(.08,.08,.08);m.translate(0,.04,0);const f=new Ze;f.setAttribute("position",new Ae([0,0,0,1,0,0],3));const y=new Qe(.0075,.0075,.5,3);y.translate(0,.25,0);function x(Y,q){const Z=new Vs(Y,.0075,3,64,q*Math.PI*2);return Z.rotateY(Math.PI/2),Z.rotateX(Math.PI/2),Z}function v(){const Y=new Ze;return Y.setAttribute("position",new Ae([0,0,0,1,1,1],3)),Y}const D={X:[[new rt(_,r),[.5,0,0],[0,0,-Math.PI/2]],[new rt(_,r),[-.5,0,0],[0,0,Math.PI/2]],[new rt(y,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new rt(_,a),[0,.5,0]],[new rt(_,a),[0,-.5,0],[Math.PI,0,0]],[new rt(y,a)]],Z:[[new rt(_,o),[0,0,.5],[Math.PI/2,0,0]],[new rt(_,o),[0,0,-.5],[-Math.PI/2,0,0]],[new rt(y,o),null,[Math.PI/2,0,0]]],XYZ:[[new rt(new zr(.1,0),u.clone()),[0,0,0]]],XY:[[new rt(new me(.15,.15,.01),h.clone()),[.15,.15,0]]],YZ:[[new rt(new me(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new me(.15,.15,.01),c.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},w={X:[[new rt(new Qe(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new rt(new Qe(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new rt(new Qe(.2,0,.6,4),i),[0,.3,0]],[new rt(new Qe(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new rt(new Qe(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new rt(new Qe(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new rt(new zr(.2,0),i)]],XY:[[new rt(new me(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new rt(new me(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new me(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},T={START:[[new rt(new zr(.01,2),s),null,null,null,"helper"]],END:[[new rt(new zr(.01,2),s),null,null,null,"helper"]],DELTA:[[new Fi(v(),s),null,null,null,"helper"]],X:[[new Fi(f,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Fi(f,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Fi(f,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},R={XYZE:[[new rt(x(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new rt(x(.5,.5),r)]],Y:[[new rt(x(.5,.5),a),null,[0,0,-Math.PI/2]]],Z:[[new rt(x(.5,.5),o),null,[0,Math.PI/2,0]]],E:[[new rt(x(.75,1),d),null,[0,Math.PI/2,0]]]},M={AXIS:[[new Fi(f,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},S={XYZE:[[new rt(new Co(.25,10,8),i)]],X:[[new rt(new Vs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new rt(new Vs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new rt(new Vs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new rt(new Vs(.75,.1,2,24),i)]]},L={X:[[new rt(m,r),[.5,0,0],[0,0,-Math.PI/2]],[new rt(y,r),[0,0,0],[0,0,-Math.PI/2]],[new rt(m,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new rt(m,a),[0,.5,0]],[new rt(y,a)],[new rt(m,a),[0,-.5,0],[0,0,Math.PI]]],Z:[[new rt(m,o),[0,0,.5],[Math.PI/2,0,0]],[new rt(y,o),[0,0,0],[Math.PI/2,0,0]],[new rt(m,o),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new rt(new me(.15,.15,.01),h),[.15,.15,0]]],YZ:[[new rt(new me(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new me(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new rt(new me(.1,.1,.1),u.clone())]]},z={X:[[new rt(new Qe(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new rt(new Qe(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new rt(new Qe(.2,0,.6,4),i),[0,.3,0]],[new rt(new Qe(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new rt(new Qe(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new rt(new Qe(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new rt(new me(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new rt(new me(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new rt(new me(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new rt(new me(.2,.2,.2),i),[0,0,0]]]},O={X:[[new Fi(f,s.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Fi(f,s.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Fi(f,s.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function X(Y){const q=new Ie;for(const Z in Y)for(let W=Y[Z].length;W--;){const nt=Y[Z][W][0].clone(),_t=Y[Z][W][1],Tt=Y[Z][W][2],Xt=Y[Z][W][3],_e=Y[Z][W][4];nt.name=Z,nt.tag=_e,_t&&nt.position.set(_t[0],_t[1],_t[2]),Tt&&nt.rotation.set(Tt[0],Tt[1],Tt[2]),Xt&&nt.scale.set(Xt[0],Xt[1],Xt[2]),nt.updateMatrix();const j=nt.geometry.clone();j.applyMatrix4(nt.matrix),nt.geometry=j,nt.renderOrder=1/0,nt.position.set(0,0,0),nt.rotation.set(0,0,0),nt.scale.set(1,1,1),q.add(nt)}return q}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=X(D)),this.add(this.gizmo.rotate=X(R)),this.add(this.gizmo.scale=X(L)),this.add(this.picker.translate=X(w)),this.add(this.picker.rotate=X(S)),this.add(this.picker.scale=X(z)),this.add(this.helper.translate=X(T)),this.add(this.helper.rotate=X(M)),this.add(this.helper.scale=X(O)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){const i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Tl;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let s=[];s=s.concat(this.picker[this.mode].children),s=s.concat(this.gizmo[this.mode].children),s=s.concat(this.helper[this.mode].children);for(let r=0;r<s.length;r++){const a=s[r];a.visible=!0,a.rotation.set(0,0,0),a.position.copy(this.worldPosition);let o;if(this.camera.isOrthographicCamera?o=(this.camera.top-this.camera.bottom)/this.camera.zoom:o=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),a.scale.set(1,1,1).multiplyScalar(o*this.size/4),a.tag==="helper"){a.visible=!1,a.name==="AXIS"?(a.visible=!!this.axis,this.axis==="X"&&(ke.setFromEuler(pl.set(0,0,0)),a.quaternion.copy(i).multiply(ke),Math.abs(Ce.copy(za).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Y"&&(ke.setFromEuler(pl.set(0,0,Math.PI/2)),a.quaternion.copy(i).multiply(ke),Math.abs(Ce.copy(Is).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Z"&&(ke.setFromEuler(pl.set(0,Math.PI/2,0)),a.quaternion.copy(i).multiply(ke),Math.abs(Ce.copy(Ha).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="XYZE"&&(ke.setFromEuler(pl.set(0,Math.PI/2,0)),Ce.copy(this.rotationAxis),a.quaternion.setFromRotationMatrix(yp.lookAt(vp,Ce,Is)),a.quaternion.multiply(ke),a.visible=this.dragging),this.axis==="E"&&(a.visible=!1)):a.name==="START"?(a.position.copy(this.worldPositionStart),a.visible=this.dragging):a.name==="END"?(a.position.copy(this.worldPosition),a.visible=this.dragging):a.name==="DELTA"?(a.position.copy(this.worldPositionStart),a.quaternion.copy(this.worldQuaternionStart),mn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),mn.applyQuaternion(this.worldQuaternionStart.clone().invert()),a.scale.copy(mn),a.visible=this.dragging):(a.quaternion.copy(i),this.dragging?a.position.copy(this.worldPositionStart):a.position.copy(this.worldPosition),this.axis&&(a.visible=this.axis.search(a.name)!==-1));continue}a.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(a.name==="X"&&Math.abs(Ce.copy(za).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Y"&&Math.abs(Ce.copy(Is).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Z"&&Math.abs(Ce.copy(Ha).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XY"&&Math.abs(Ce.copy(Ha).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="YZ"&&Math.abs(Ce.copy(za).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XZ"&&Math.abs(Ce.copy(Is).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1)):this.mode==="rotate"&&(ml.copy(i),Ce.copy(this.eye).applyQuaternion(ke.copy(i).invert()),a.name.search("E")!==-1&&a.quaternion.setFromRotationMatrix(yp.lookAt(this.eye,vp,Is)),a.name==="X"&&(ke.setFromAxisAngle(za,Math.atan2(-Ce.y,Ce.z)),ke.multiplyQuaternions(ml,ke),a.quaternion.copy(ke)),a.name==="Y"&&(ke.setFromAxisAngle(Is,Math.atan2(Ce.x,Ce.z)),ke.multiplyQuaternions(ml,ke),a.quaternion.copy(ke)),a.name==="Z"&&(ke.setFromAxisAngle(Ha,Math.atan2(Ce.y,Ce.x)),ke.multiplyQuaternions(ml,ke),a.quaternion.copy(ke))),a.visible=a.visible&&(a.name.indexOf("X")===-1||this.showX),a.visible=a.visible&&(a.name.indexOf("Y")===-1||this.showY),a.visible=a.visible&&(a.name.indexOf("Z")===-1||this.showZ),a.visible=a.visible&&(a.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),a.material._color=a.material._color||a.material.color.clone(),a.material._opacity=a.material._opacity||a.material.opacity,a.material.color.copy(a.material._color),a.material.opacity=a.material._opacity,this.enabled&&this.axis&&(a.name===this.axis||this.axis.split("").some(function(l){return a.name===l}))&&(a.material.color.setHex(16776960),a.material.opacity=1)}super.updateMatrixWorld(t)}}class dE extends rt{constructor(){super(new bi(1e5,1e5,2,2),new fr({visible:!1,wireframe:!0,side:xi,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),gl.copy(za).applyQuaternion(e==="local"?this.worldQuaternion:Tl),La.copy(Is).applyQuaternion(e==="local"?this.worldQuaternion:Tl),Ia.copy(Ha).applyQuaternion(e==="local"?this.worldQuaternion:Tl),Ce.copy(La),this.mode){case"translate":case"scale":switch(this.axis){case"X":Ce.copy(this.eye).cross(gl),ui.copy(gl).cross(Ce);break;case"Y":Ce.copy(this.eye).cross(La),ui.copy(La).cross(Ce);break;case"Z":Ce.copy(this.eye).cross(Ia),ui.copy(Ia).cross(Ce);break;case"XY":ui.copy(Ia);break;case"YZ":ui.copy(gl);break;case"XZ":Ce.copy(Ia),ui.copy(La);break;case"XYZ":case"E":ui.set(0,0,0);break}break;case"rotate":default:ui.set(0,0,0)}ui.length()===0?this.quaternion.copy(this.cameraQuaternion):(xp.lookAt(mn.set(0,0,0),ui,Ce),this.quaternion.setFromRotationMatrix(xp)),super.updateMatrixWorld(t)}}const fE=[{name:"Institutional white",hex:"#F8F8F8"},{name:"Medium stone grey",hex:"#A3A2A5"},{name:"Dark stone grey",hex:"#635F62"},{name:"Really black",hex:"#111111"},{name:"Bright red",hex:"#C4281C"},{name:"Bright orange",hex:"#DA8541"},{name:"Bright yellow",hex:"#F5CD30"},{name:"Bright green",hex:"#4B974B"},{name:"Lime green",hex:"#00FF00"},{name:"Bright blue",hex:"#0D69AC"},{name:"Electric blue",hex:"#0989CF"},{name:"Toothpaste",hex:"#00FFFF"},{name:"Hot pink",hex:"#FF00BF"},{name:"Royal purple",hex:"#6225D1"},{name:"Reddish brown",hex:"#694028"},{name:"Brick yellow",hex:"#D7C59A"},{name:"Light orange",hex:"#EAB892"},{name:"Neon orange",hex:"#D5733D"}];function zm(n=1,t=1,e=!1){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d");r.fillStyle=e?"#c8c8c8":"#efefef",r.fillRect(0,0,128,128),r.strokeStyle="rgba(0,0,0,0.12)",r.lineWidth=3,r.strokeRect(1.5,1.5,125,125);const a=128/2,o=128/2,l=128*.28;r.beginPath(),r.arc(a+2,o+3,l+2,0,Math.PI*2),r.fillStyle="rgba(0,0,0,0.18)",r.fill(),r.beginPath(),r.arc(a,o,l,0,Math.PI*2),r.fillStyle=e?"#d6d6d6":"#ffffff",r.fill(),r.lineWidth=2,r.strokeStyle="rgba(255,255,255,0.6)",r.stroke();const c=new pr(s);return c.wrapS=mo,c.wrapT=mo,c.repeat.set(n,t),c.colorSpace=Ye,c.anisotropy=4,c}function Hm(n="smile"){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d");i.clearRect(0,0,256,256);const s=128,r=128;n==="smile"?(i.fillStyle="#111111",i.beginPath(),i.ellipse(s-42,r-26,12,22,0,0,Math.PI*2),i.ellipse(s+42,r-26,12,22,0,0,Math.PI*2),i.fill(),i.strokeStyle="#111111",i.lineWidth=12,i.lineCap="round",i.beginPath(),i.arc(s,r+6,48,.2*Math.PI,.8*Math.PI),i.stroke()):n==="shocked"?(i.fillStyle="#F2F2EE",i.strokeStyle="#111111",i.lineWidth=9,i.beginPath(),i.arc(s-44,r-26,24,0,Math.PI*2),i.fill(),i.stroke(),i.beginPath(),i.arc(s+44,r-26,24,0,Math.PI*2),i.fill(),i.stroke(),i.fillStyle="#111111",i.beginPath(),i.arc(s-44,r-26,9,0,Math.PI*2),i.arc(s+44,r-26,9,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(s,r+40,22,30,0,0,Math.PI*2),i.fill()):n==="angry"?(i.fillStyle="#111111",i.beginPath(),i.ellipse(s-40,r-16,12,18,0,0,Math.PI*2),i.ellipse(s+40,r-16,12,18,0,0,Math.PI*2),i.fill(),i.strokeStyle="#111111",i.lineWidth=12,i.lineCap="round",i.beginPath(),i.moveTo(s-66,r-54),i.lineTo(s-18,r-34),i.moveTo(s+66,r-54),i.lineTo(s+18,r-34),i.stroke(),i.beginPath(),i.arc(s,r+62,42,1.2*Math.PI,1.8*Math.PI),i.stroke()):n==="cool"&&(i.fillStyle="#111111",i.fillRect(s-82,r-46,68,38),i.fillRect(s+14,r-46,68,38),i.fillRect(s-16,r-36,32,10),i.strokeStyle="#111111",i.lineWidth=11,i.lineCap="round",i.beginPath(),i.arc(s,r+12,38,.15*Math.PI,.72*Math.PI),i.stroke());const a=new pr(e);return a.colorSpace=Ye,a.anisotropy=4,a}function pE(){const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d");t.fillStyle="#1E293B",t.fillRect(0,0,256,256),t.fillStyle="#94A3B8",t.beginPath(),t.moveTo(92,0),t.lineTo(164,0),t.lineTo(128,70),t.closePath(),t.fill(),t.fillStyle="#CBD5E1",t.fillRect(124,65,8,191),t.fillStyle="#0F172A",t.fillRect(36,150,56,10),t.fillRect(164,150,56,10),t.strokeStyle="#E2E8F0",t.lineWidth=4,t.strokeRect(156,48,26,26);const e=new pr(n);return e.colorSpace=Ye,e}function mE(n="#2E4057"){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle=n,e.fillRect(0,0,128,212),e.fillStyle="rgba(0,0,0,0.18)",e.fillRect(62,0,4,212),e.fillStyle="#111827",e.fillRect(0,212,128,28),e.fillStyle="#F8FAFC",e.fillRect(0,240,128,16);const i=new pr(t);return i.colorSpace=Ye,i}function Vm(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#A3A2A5",e.fillRect(0,0,256,256),e.strokeStyle="#FFFFFF",e.lineWidth=14,e.beginPath(),e.arc(128,128,86,0,Math.PI*2),e.stroke(),e.fillStyle="#FFFFFF",e.beginPath();for(let s=0;s<8;s++){const r=s*Math.PI/4,a=s%2===0?60:24,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;s===0?e.moveTo(o,l):e.lineTo(o,l)}e.closePath(),e.fill();const i=new pr(t);return i.colorSpace=Ye,i}function Gm(n="Subscribe!"){const t=document.createElement("canvas");t.width=512,t.height=160;const e=t.getContext("2d");e.clearRect(0,0,512,160);const i=16,s=16,r=480,a=104,o=24;e.fillStyle="#ffffff",e.strokeStyle="#1f2937",e.lineWidth=6,e.beginPath(),e.moveTo(i+o,s),e.lineTo(i+r-o,s),e.quadraticCurveTo(i+r,s,i+r,s+o),e.lineTo(i+r,s+a-o),e.quadraticCurveTo(i+r,s+a,i+r-o,s+a),e.lineTo(280,s+a),e.lineTo(256,s+a+28),e.lineTo(232,s+a),e.lineTo(i+o,s+a),e.quadraticCurveTo(i,s+a,i,s+a-o),e.lineTo(i,s+o),e.quadraticCurveTo(i,s,i+o,s),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#111827",e.font='bold 40px "Segoe UI", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n.slice(0,24),256,s+a/2);const l=new pr(t);return l.colorSpace=Ye,l}function nd(n="BLOX BURGERS",t="#C4281C",e="#F5CD30"){const i=document.createElement("canvas");i.width=512,i.height=128;const s=i.getContext("2d");s.fillStyle=t,s.fillRect(0,0,512,128),s.strokeStyle=e,s.lineWidth=8,s.strokeRect(6,6,500,116),s.fillStyle=e,s.font='900 54px "Segoe UI", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,256,66);const r=new pr(i);return r.colorSpace=Ye,r}const Sp={Block:{size:[4,1,2],color:"#A3A2A5"},Sphere:{size:[4,4,4],color:"#A3A2A5"},Wedge:{size:[4,2,4],color:"#A3A2A5"},Cylinder:{size:[2,4,2],color:"#A3A2A5"},CornerWedge:{size:[2,2,2],color:"#A3A2A5"}};function gE(){const n=new Ze,t=new Float32Array([-.5,-.5,-.5,.5,-.5,-.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,-.5,-.5,.5,-.5,.5,.5,-.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5,-.5,.5,-.5,.5,.5,.5,-.5,-.5,-.5,-.5,-.5,-.5,.5,-.5,.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5]);return n.setAttribute("position",new wn(t,3)),n.computeVertexNormals(),n}function _E(){const n=new Ze,t=new Float32Array([-.5,-.5,-.5,.5,-.5,-.5,.5,-.5,.5,-.5,-.5,-.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,-.5,.5,.5,-.5,.5,-.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,-.5,.5,-.5,-.5,.5,.5,-.5,.5,.5,.5,-.5,-.5,-.5,-.5,-.5,-.5,.5,.5,.5,-.5]);return n.setAttribute("position",new wn(t,3)),n.computeVertexNormals(),n}function Wm(n="#A3A2A5",t="Plastic",e=0,i=[2,2]){const s=new ht(n),r=Math.max(.05,1-e),a=e>0||t==="Glass";if(t==="Neon")return new Mn({color:s,emissive:s,emissiveIntensity:1.6,roughness:.25,metalness:0,transparent:!1,opacity:1});if(t==="Glass")return new PM({color:s,roughness:.1,metalness:0,transparent:!0,opacity:.35});if(t==="Metal")return new Mn({color:s,roughness:.35,metalness:.85,transparent:a,opacity:r});if(t==="SmoothPlastic")return new Mn({color:s,roughness:.28,metalness:0,transparent:a,opacity:r});const o=zm(i[0],i[1],!1);return new Mn({color:s,map:o,roughness:.55,metalness:0,transparent:a,opacity:r})}let Xm=1;function B(n="Block",t={}){const e=Sp[n]||Sp.Block,i=t.size||[...e.size],s=t.color||e.color,r=t.material||"Plastic",a=t.transparency??0;let o;n==="Sphere"?o=new Co(.5,28,20):n==="Cylinder"?o=new Qe(.5,.5,1,28):n==="Wedge"?o=gE():n==="CornerWedge"?o=_E():o=new me(1,1,1);const l=Wm(s,r,a,[Math.max(1,i[0]),Math.max(1,i[2])]),c=new rt(o,l);c.scale.set(i[0],i[1],i[2]),c.castShadow=!0,c.receiveShadow=!0;const h=t.name||`${n}${Xm++}`;return c.name=h,c.userData={isRobloxObject:!0,className:n==="Wedge"?"WedgePart":n==="CornerWedge"?"CornerWedgePart":"Part",shape:n,brickColor:s,materialType:r,transparency:a,anchored:t.anchored??!0,studSize:[...i]},t.position?c.position.set(t.position[0],t.position[1],t.position[2]):c.position.set(0,i[1]/2,0),c}function gc(n="Subscribe!",t=[0,6.5,0]){const e=Gm(n),i=new Um({map:e,transparent:!0}),s=new RM(i);return s.scale.set(4.5,1.4,1),s.position.set(t[0],t[1],t[2]),s.name=`TextBubble_${Xm++}`,s.userData={isRobloxObject:!0,className:"BillboardGui",shape:"TextBubble",bubbleText:n,brickColor:"#FFFFFF",materialType:"SmoothPlastic",transparency:0},s}let vE=1;const Ym=[{id:"none",label:"None (Bald)"},{id:"bacon",label:"Pal Hair (Bacon)"},{id:"short",label:"Classic Short"},{id:"swept",label:"Side Swept"},{id:"curly",label:"Curly Block"},{id:"ponytail",label:"Ponytail"},{id:"bun",label:"Top Bun"},{id:"long",label:"Long Hair"}],Mp={Default:{name:"OrangeTee",head:"#E8E6E0",torso:"#D97B3B",leftArm:"#F0F0EB",rightArm:"#F0F0EB",leftLeg:"#2D4D75",rightLeg:"#2D4D75",hairStyle:"short",hairColor:"#4A3321",clothing:"classic",face:"smile"},Noob:{name:"Noob",head:"#F5CD30",torso:"#0D69AC",leftArm:"#F5CD30",rightArm:"#F5CD30",leftLeg:"#A4BD47",rightLeg:"#A4BD47",hairStyle:"none",hairColor:"#4A3321",clothing:"classic",face:"smile"},Bacon:{name:"BaconHair",head:"#F5CD30",torso:"#2B3544",leftArm:"#2B3544",rightArm:"#2B3544",leftLeg:"#2E4057",rightLeg:"#2E4057",hairStyle:"bacon",hairColor:"#694028",clothing:"bacon",face:"smile"},Dummy:{name:"Dummy",head:"#A3A2A5",torso:"#A3A2A5",leftArm:"#A3A2A5",rightArm:"#A3A2A5",leftLeg:"#A3A2A5",rightLeg:"#A3A2A5",hairStyle:"none",hairColor:"#5D626B",clothing:"classic",face:"smile"},Alex:{name:"Alex",head:"#F5CD30",torso:"#B8453E",leftArm:"#B8453E",rightArm:"#B8453E",leftLeg:"#3A404D",rightLeg:"#3A404D",hairStyle:"swept",hairColor:"#3B281E",clothing:"classic",face:"cool"},Maya:{name:"Maya",head:"#E8E6E0",torso:"#4A9E86",leftArm:"#E8E6E0",rightArm:"#E8E6E0",leftLeg:"#2D3D5C",rightLeg:"#2D3D5C",hairStyle:"ponytail",hairColor:"#5E3A26",clothing:"classic",face:"smile"},Coach:{name:"Coach",head:"#F5CD30",torso:"#6B4C9A",leftArm:"#F5CD30",rightArm:"#F5CD30",leftLeg:"#333640",rightLeg:"#333640",hairStyle:"curly",hairColor:"#1E1D1C",clothing:"classic",face:"angry"},Luna:{name:"Luna",head:"#E8E6E0",torso:"#4A83BD",leftArm:"#4A83BD",rightArm:"#4A83BD",leftLeg:"#4D5566",rightLeg:"#4D5566",hairStyle:"bun",hairColor:"#7B5434",clothing:"classic",face:"shocked"}};function yE(){const n=[new yt(0,-.6),new yt(.42,-.6),new yt(.55,-.52),new yt(.6,-.36),new yt(.6,.36),new yt(.55,.52),new yt(.42,.6),new yt(0,.6)];return new Zu(n,32)}function xE(){return new Qe(.606,.606,.6969,24,1,!0,-1.15/2,1.15)}function SE(n="short",t="#4A3321"){if(!n||n==="none")return null;const e=new te;e.name="HairAccessory",e.userData={isHairAccessory:!0,hairStyle:n,hairColor:t};const i=new Mn({color:new ht(t),roughness:.35,metalness:0}),s=(r,a,o,l,c,h,u=0,d=0,p=0)=>{const g=new rt(new me(r,a,o),i);return g.position.set(l,c,h),g.rotation.set(u,d,p),g.castShadow=!0,g.userData={isHairMesh:!0},e.add(g),g};return n==="bacon"?(s(1.28,.36,1.28,0,.5,-.04),s(1.26,.72,.28,0,.16,-.54),s(.22,.52,.68,-.58,.28,-.18),s(.22,.52,.68,.58,.28,-.18),[{pos:[-.36,.74,.3],rot:[.35,0,.2],scale:[.36,.32,.46]},{pos:[0,.78,.34],rot:[.4,0,-.05],scale:[.38,.36,.5]},{pos:[.36,.73,.28],rot:[.3,0,-.22],scale:[.34,.3,.44]},{pos:[-.22,.76,-.15],rot:[-.2,0,.15],scale:[.42,.34,.46]},{pos:[.24,.75,-.18],rot:[-.25,0,-.15],scale:[.42,.32,.46]}].forEach(r=>{const a=new rt(new Ku(.5,1,4),i);a.position.set(...r.pos),a.rotation.set(...r.rot),a.scale.set(...r.scale),a.castShadow=!0,a.userData={isHairMesh:!0},e.add(a)})):n==="short"?(s(1.26,.34,1.26,0,.5,-.04),s(1.22,.52,.24,0,.22,-.55),s(.18,.38,.58,-.58,.32,-.2),s(.18,.38,.58,.58,.32,-.2),s(1.18,.18,.22,0,.44,.52)):n==="swept"?(s(1.28,.36,1.28,0,.5,-.04),s(1.24,.62,.26,0,.2,-.55),s(.2,.44,.65,-.58,.3,-.18),s(.2,.44,.65,.58,.3,-.18),s(.95,.28,.46,-.16,.58,.38,.15,0,-.18)):n==="curly"?(s(1.26,.34,1.24,0,.48,-.06),[[-.42,.66,.24],[0,.72,.28],[.42,.66,.22],[-.42,.68,-.22],[0,.72,-.24],[.42,.68,-.22],[-.58,.38,-.1],[.58,.38,-.1],[0,.34,-.58]].forEach(([r,a,o])=>s(.46,.38,.46,r,a,o))):n==="ponytail"?(s(1.26,.36,1.26,0,.5,-.04),s(1.24,.56,.28,0,.22,-.54),s(.18,.44,.62,-.58,.3,-.18),s(.18,.44,.62,.58,.3,-.18),s(.48,.92,.42,0,.04,-.82,.28,0,0)):n==="bun"?(s(1.26,.36,1.26,0,.5,-.04),s(1.24,.52,.26,0,.24,-.54),s(.2,.42,.62,-.58,.3,-.18),s(.2,.42,.62,.58,.3,-.18),s(.56,.48,.56,0,.86,-.14)):n==="long"&&(s(1.28,.36,1.28,0,.5,-.04),s(1.3,1.38,.32,0,-.16,-.56),s(.22,1.15,.56,-.6,-.08,-.22),s(.22,1.15,.56,.6,-.08,-.22),s(1.18,.2,.22,0,.44,.52)),e}function ls(n,t=null){return new Mn({color:t?16777215:new ht(n),map:t||null,roughness:.28,metalness:0})}function $m(n,t="smile"){var i;if(!((i=n==null?void 0:n.userData)!=null&&i.isR6Rig))return;n.userData.faceType=t,n.userData.customFaceDataUrl=null;const e=n.userData.faceDecalMesh;e&&(e.material.map=Hm(t),e.material.needsUpdate=!0)}function Zr(n,t="none",e=null){var l,c;if(!((l=n==null?void 0:n.userData)!=null&&l.isR6Rig))return;const i=(c=n.userData.limbs)==null?void 0:c.Head;if(!i)return;const s=Ym.some(h=>h.id===t)?t:"none",r=e||n.userData.hairColor||"#4A3321";i.children.filter(h=>{var u;return((u=h.userData)==null?void 0:u.isHairAccessory)||h.name==="PalHair"}).forEach(h=>i.remove(h)),n.userData.hairStyle=s,n.userData.hairColor=r;const o=SE(s,r);o&&i.add(o)}function qm(n,t,e){var s,r;if(!((s=n==null?void 0:n.userData)!=null&&s.isR6Rig)||!e)return;const i=(r=n.userData.limbs)==null?void 0:r[t];if(i){if(n.userData.limbColors||(n.userData.limbColors={}),n.userData.limbColors[t]=e,i.userData.brickColor=e,t==="Head")i.material.color.set(e),i.material.needsUpdate=!0;else if(t==="Torso")n.userData.customShirtDataUrl||(i.material=ls(e));else if(i.isGroup){const a=t==="LeftArm"||t==="RightArm",o=t==="LeftLeg"||t==="RightLeg";if(!(a&&n.userData.customShirtDataUrl||o&&n.userData.customPantsDataUrl)){const c=i.children.find(h=>{var u;return h.isMesh&&!((u=h.userData)!=null&&u.isHairMesh)});c&&(c.material=ls(e))}}}}function zn(n="Noob",t=[0,0,0]){const e=Mp[n]||Mp.Noob,i=new te;i.name=`${e.name}_${vE++}`,i.position.set(t[0],t[1],t[2]),i.userData={isRobloxObject:!0,isR6Rig:!0,className:"Model",rigPreset:n,faceType:e.face||"smile",hairStyle:e.hairStyle||"none",hairColor:e.hairColor||"#4A3321",limbColors:{Head:e.head,Torso:e.torso,LeftArm:e.leftArm,RightArm:e.rightArm,LeftLeg:e.leftLeg,RightLeg:e.rightLeg},activeAnim:"idle",animSpeed:1,limbs:{},faceDecalMesh:null};let s;if(e.clothing==="bacon"){const p=pE(),g=ls(e.torso),_=ls("#ffffff",p);s=[g,g,g,g,_,g]}else s=ls(e.torso);const r=new rt(new me(2,2,1),s);r.position.set(0,3,0),r.name="Torso",r.castShadow=!0,r.receiveShadow=!0,r.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.torso,materialType:"SmoothPlastic"},i.add(r),i.userData.limbs.Torso=r;const a=new Mn({color:new ht(e.head),roughness:.28,metalness:0}),o=new rt(yE(),a);o.position.set(0,4.6,0),o.name="Head",o.castShadow=!0,o.receiveShadow=!0,o.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:e.head,materialType:"SmoothPlastic"};const l=new Mn({map:Hm(e.face||"smile"),transparent:!0,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,roughness:.45,metalness:0,side:Yi}),c=new rt(xE(),l);c.name="FaceDecal",c.userData={redirectSelect:o,isFaceDecal:!0},o.add(c),i.userData.faceDecalMesh=c,i.add(o),i.userData.limbs.Head=o,e.hairStyle&&e.hairStyle!=="none"&&Zr(i,e.hairStyle,e.hairColor);const h=(p,g,_)=>{const m=new te;m.position.set(g,3.85,0),m.name=p,m.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:_,materialType:"SmoothPlastic"};const f=new rt(new me(1,2,1),ls(_));if(f.position.set(0,-.85,0),f.castShadow=!0,f.receiveShadow=!0,f.userData={redirectSelect:m},m.add(f),e.clothing==="bacon"){const y=new rt(new me(1.01,.45,1.01),ls(e.head));y.position.set(0,-1.65,0),y.userData={redirectSelect:m,isHandOverlay:!0},m.add(y)}i.add(m),i.userData.limbs[p]=m};h("LeftArm",-1.5,e.leftArm),h("RightArm",1.5,e.rightArm);const u=e.clothing==="bacon"?mE(e.leftLeg):null,d=(p,g,_)=>{const m=new te;m.position.set(g,2,0),m.name=p,m.userData={isRobloxLimb:!0,parentRig:i,className:"Part",brickColor:_,materialType:"SmoothPlastic"};const f=new rt(new me(1,2,1),ls(_,u));f.position.set(0,-1,0),f.castShadow=!0,f.receiveShadow=!0,f.userData={redirectSelect:m},m.add(f),i.add(m),i.userData.limbs[p]=m};return d("LeftLeg",-.5,e.leftLeg),d("RightLeg",.5,e.rightLeg),i}function id(n,t,e=null){var d;if(!((d=n==null?void 0:n.userData)!=null&&d.isR6Rig))return;const i=n.userData.activeAnim||"idle";if(i==="custom")return;const{Head:s,Torso:r,LeftArm:a,RightArm:o,LeftLeg:l,RightLeg:c}=n.userData.limbs,h=p=>!e||!e.has(p.uuid);h(s)&&s.rotation.set(0,0,0),h(r)&&(r.rotation.set(0,0,0),r.position.y=3),h(a)&&a.rotation.set(0,0,0),h(o)&&o.rotation.set(0,0,0),h(l)&&l.rotation.set(0,0,0),h(c)&&c.rotation.set(0,0,0);const u=Math.PI/180;if(i==="idle"){const p=t/2*Math.PI*2;h(a)&&(a.rotation.x=Math.sin(p)*(3*u)),h(o)&&(o.rotation.x=-Math.sin(p)*(3*u)),h(s)&&(s.rotation.y=Math.sin(p)*(10*u))}else if(i==="walk"){const p=Math.sin(t/.8*Math.PI*2);h(l)&&(l.rotation.x=p*(30*u)),h(c)&&(c.rotation.x=-p*(30*u)),h(a)&&(a.rotation.x=-p*(25*u)),h(o)&&(o.rotation.x=p*(25*u))}else if(i==="run"){const p=Math.sin(t/.5*Math.PI*2);h(l)&&(l.rotation.x=p*(45*u)),h(c)&&(c.rotation.x=-p*(45*u)),h(a)&&(a.rotation.x=-p*(45*u)),h(o)&&(o.rotation.x=p*(45*u)),h(r)&&(r.rotation.x=12*u)}else if(i==="hold")h(o)&&(o.rotation.x=-88*u),h(a)&&(a.rotation.x=-12*u),h(s)&&(s.rotation.x=4*u);else if(i==="jump"){const p=Math.abs(Math.sin(t*4));h(r)&&(r.position.y=3+p*1.2),h(s)&&(s.position.y=4.6+p*1.2),h(a)&&(a.rotation.x=-2.4*p),h(o)&&(o.rotation.x=-2.4*p),h(l)&&(l.rotation.x=.35*p),h(c)&&(c.rotation.x=-.25*p)}else if(i==="wave")h(o)&&(o.rotation.z=2.6,o.rotation.x=Math.sin(t*8)*.35),h(s)&&(s.rotation.z=.12);else if(i==="dance"){const p=Math.sin(t*8);h(r)&&(r.rotation.y=p*.35,r.position.y=3+Math.abs(p)*.25),h(a)&&(a.rotation.z=-1.2+p*.6),h(o)&&(o.rotation.z=1.2+p*.6),h(l)&&(l.rotation.x=p*.4),h(c)&&(c.rotation.x=-p*.4)}else i==="ragdoll"&&(h(r)&&(r.rotation.x=1.45,r.position.y=.8),h(s)&&(s.position.y=1.2),h(a)&&(a.rotation.z=-1.2),h(o)&&(o.rotation.z=1.1),h(l)&&(l.rotation.x=1.3),h(c)&&(c.rotation.x=1.5));i!=="jump"&&i!=="ragdoll"&&h(s)&&(s.position.y=4.6+(r.position.y-3))}let ei=1;function Ni(n,t=[0,0,0]){const[e,i,s]=t;if(n==="kill-brick")return B("Block",{name:`KillBrick_${ei++}`,size:[8,1,4],color:"#FF0000",material:"Neon",position:[e,i+.5,s]});if(n==="spawn-pad"){const a=B("Block",{name:`SpawnLocation_${ei++}`,size:[12,1,12],color:"#A3A2A5",material:"SmoothPlastic",position:[e,i+.5,s]}),o=new Mn({map:Vm(),roughness:.4}),l=new rt(new bi(.92,.92),o);return l.rotation.x=-Math.PI/2,l.position.y=.505,a.add(l),a.userData.className="SpawnLocation",a}if(n==="obby-stage"){const a=new te;a.name=`ObbyStage_${ei++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=["#00A2FF","#F5CD30","#4B974B","#FF00BF"];for(let l=0;l<4;l++){const c=B("Block",{name:`Platform_${l+1}`,size:[6,1,6],color:o[l%o.length],material:"Plastic",position:[0,.5+l*1.5,-l*8]});a.add(c)}return a}if(n==="stairs"){const a=new te;a.name=`StudStairs_${ei++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};for(let o=0;o<6;o++){const l=B("Block",{name:`Step_${o+1}`,size:[6,1,2],color:"#A3A2A5",material:"Plastic",position:[0,.5+o*1,-o*2]});a.add(l)}return a}if(n==="tree-prop"){const a=new te;a.name=`ClassicTree_${ei++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=B("Block",{name:"Trunk",size:[2,6,2],color:"#694028",material:"Plastic",position:[0,3,0]}),l=B("Block",{name:"Leaves",size:[6,5,6],color:"#4B974B",material:"Plastic",position:[0,8.5,0]});return a.add(o,l),a}if(n==="house-prop"){const a=new te;a.name=`MiniHouse_${ei++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=B("Block",{name:"Floor",size:[14,1,12],color:"#A3A2A5",position:[0,.5,0]}),l=B("Block",{name:"BackWall",size:[14,8,1],color:"#F8F8F8",material:"SmoothPlastic",position:[0,5,-5.5]}),c=B("Block",{name:"LeftWall",size:[1,8,12],color:"#F8F8F8",material:"SmoothPlastic",position:[-6.5,5,0]}),h=B("Block",{name:"RightWall",size:[1,8,12],color:"#F8F8F8",material:"SmoothPlastic",position:[6.5,5,0]}),u=B("Wedge",{name:"Roof",size:[15,4,13],color:"#C4281C",material:"Plastic",position:[0,11,0]});return a.add(o,l,c,h,u),a}if(n==="car-prop"){const a=new te;a.name=`BlockyCar_${ei++}`,a.position.set(e,i,s),a.userData={isRobloxObject:!0,className:"Model"};const o=B("Block",{name:"Chassis",size:[5,1.5,9],color:"#0D69AC",material:"SmoothPlastic",position:[0,1.5,0]}),l=B("Block",{name:"Cabin",size:[4.4,2,4.5],color:"#A3A2A5",material:"Glass",position:[0,3.25,-.5]});return a.add(o,l),[[-2.6,1,2.8],[2.6,1,2.8],[-2.6,1,-2.8],[2.6,1,-2.8]].forEach((h,u)=>{const d=B("Cylinder",{name:`Wheel_${u+1}`,size:[2,.8,2],color:"#111111",material:"SmoothPlastic",position:h});d.rotation.z=Math.PI/2,a.add(d)}),a}const r=a=>{const o=new te;return o.name=`${a}_${ei++}`,o.position.set(e,i,s),o.userData={isRobloxObject:!0,className:"Model"},o};if(n==="prop-door"){const a=r("Door");a.add(B("Block",{name:"FrameL",size:[.35,5.7,.5],color:"#5E5349",material:"SmoothPlastic",position:[-1.675,2.85,0]})),a.add(B("Block",{name:"FrameR",size:[.35,5.7,.5],color:"#5E5349",material:"SmoothPlastic",position:[1.675,2.85,0]})),a.add(B("Block",{name:"FrameTop",size:[3.7,.35,.5],color:"#5E5349",material:"SmoothPlastic",position:[0,5.675,0]}));const o=B("Block",{name:"DoorPanel",size:[3,5.5,.3],color:"#8A5C3B",material:"SmoothPlastic",position:[0,2.75,0]}),l=B("Block",{name:"Handle",size:[.35,.16,.45],color:"#D4A857",material:"Metal",position:[1.05,2.6,.25]});return a.add(o,l),a}if(n==="prop-window"){const a=r("Window");a.add(B("Block",{name:"Frame",size:[3.4,3.4,.4],color:"#787169",material:"SmoothPlastic",position:[0,1.7,0]}));const o=B("Block",{name:"WindowGlass",size:[3,3,.2],color:"#9CB8D4",material:"Glass",transparency:.65,position:[0,1.7,0]});return o.userData.isPractical=!0,o.userData.practicalGroup="BUILDING",o.userData.isWindowPractical=!0,o.userData.practicalColor="#FFE29E",a.add(o),a}if(n==="prop-lamp"){const a=r("StreetLamp");a.add(B("Cylinder",{name:"Pole",size:[.5,16,.5],color:"#4A4D52",material:"Metal",position:[0,8,0]})),a.add(B("Block",{name:"Arm",size:[.4,.4,3],color:"#4A4D52",material:"Metal",position:[0,15.8,1.3]}));const o=B("Block",{name:"Bulb",size:[.9,.4,1.3],color:"#B8BDC4",material:"SmoothPlastic",position:[0,15.4,2.5]});return o.userData.isPractical=!0,o.userData.practicalGroup="STREET",o.userData.practicalColor="#FFE4A1",a.add(o),a}if(n==="prop-bin"){const a=r("Bin");return a.add(B("Block",{name:"Body",size:[1.8,2.8,1.8],color:"#4F5A4E",material:"SmoothPlastic",position:[0,1.4,0]})),a.add(B("Block",{name:"Lid",size:[1.95,.35,1.95],color:"#3E473D",material:"SmoothPlastic",position:[0,2.95,0]})),a}if(n==="prop-bench"){const a=r("Bench");return a.add(B("Block",{name:"Seat",size:[5.5,.35,1.8],color:"#8A6B4F",material:"SmoothPlastic",position:[0,1.4,0]})),a.add(B("Block",{name:"Back",size:[5.5,1.4,.3],color:"#785D45",material:"SmoothPlastic",position:[0,2.25,-.75]})),a.add(B("Block",{name:"LegL",size:[.35,1.4,1.6],color:"#383A40",material:"Metal",position:[-2.2,.7,0]})),a.add(B("Block",{name:"LegR",size:[.35,1.4,1.6],color:"#383A40",material:"Metal",position:[2.2,.7,0]})),a}if(n==="prop-hydrant"){const a=r("Hydrant");return a.add(B("Cylinder",{name:"Body",size:[1,2.4,1],color:"#B54A42",material:"SmoothPlastic",position:[0,1.2,0]})),a.add(B("Cylinder",{name:"Cap",size:[1.2,.45,1.2],color:"#9E3E37",material:"SmoothPlastic",position:[0,2.55,0]})),a}if(n==="prop-parking-sign"){const a=r("ParkingSign");return a.add(B("Cylinder",{name:"Pole",size:[.22,7.5,.22],color:"#5A5E63",material:"Metal",position:[0,3.75,0]})),a.add(B("Block",{name:"Plate",size:[1.6,2.1,.16],color:"#4A76A8",material:"SmoothPlastic",position:[0,7.5,0]})),a}if(n==="prop-bus-stop"){const a=r("BusStop");return a.add(B("Block",{name:"Roof",size:[10,.45,5],color:"#4674B8",material:"SmoothPlastic",position:[0,8.2,0]})),a.add(B("Block",{name:"BackGlass",size:[9.4,7.6,.25],color:"#9CB8D4",material:"Glass",transparency:.65,position:[0,4,-2.2]})),a.add(B("Block",{name:"PostL",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[-4.6,4,-2.2]})),a.add(B("Block",{name:"PostR",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[4.6,4,-2.2]})),a.add(B("Block",{name:"Seat",size:[6.4,.35,1.3],color:"#8A7E70",material:"SmoothPlastic",position:[0,1.6,-1.2]})),a}if(n==="prop-brick-wall")return B("Block",{name:`BrickWall_${ei++}`,size:[12,4.3,1],color:"#734233",material:"SmoothPlastic",position:[e,i+2.15,s]});if(n==="prop-fence"){const a=r("Fence");for(let o=-2;o<=2;o++)a.add(B("Block",{name:`Picket_${o+3}`,size:[.3,3.2,.2],color:"#B5AEA3",material:"SmoothPlastic",position:[o*1.6,1.6,0]}));return a.add(B("Block",{name:"RailTop",size:[7.6,.3,.22],color:"#9C9488",material:"SmoothPlastic",position:[0,2.5,0]})),a.add(B("Block",{name:"RailBot",size:[7.6,.3,.22],color:"#9C9488",material:"SmoothPlastic",position:[0,.9,0]})),a}if(n==="prop-ladder"){const a=r("Ladder");a.add(B("Block",{name:"RailL",size:[.25,8,.25],color:"#8A6B4F",material:"SmoothPlastic",position:[-.9,4,0]})),a.add(B("Block",{name:"RailR",size:[.25,8,.25],color:"#8A6B4F",material:"SmoothPlastic",position:[.9,4,0]}));for(let o=0;o<6;o++)a.add(B("Block",{name:`Rung_${o+1}`,size:[1.8,.2,.2],color:"#785D45",material:"SmoothPlastic",position:[0,1+o*1.2,0]}));return a}if(n==="prop-table"){const a=r("Table");return a.add(B("Block",{name:"Top",size:[6,.35,3.5],color:"#8A6B4F",material:"SmoothPlastic",position:[0,2.5,0]})),[[-2.6,-1.4],[2.6,-1.4],[-2.6,1.4],[2.6,1.4]].forEach(([o,l],c)=>{a.add(B("Block",{name:`Leg_${c+1}`,size:[.35,2.4,.35],color:"#6E553F",material:"SmoothPlastic",position:[o,1.2,l]}))}),a}if(n==="prop-chair"){const a=r("Chair");return a.add(B("Block",{name:"Seat",size:[1.8,.25,1.8],color:"#785D45",material:"SmoothPlastic",position:[0,1.4,0]})),a.add(B("Block",{name:"Back",size:[1.8,1.8,.25],color:"#6E553F",material:"SmoothPlastic",position:[0,2.4,-.78]})),[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]].forEach(([o,l],c)=>{a.add(B("Block",{name:`Leg_${c+1}`,size:[.22,1.35,.22],color:"#5E4835",material:"SmoothPlastic",position:[o,.675,l]}))}),a}if(n==="prop-bed"){const a=r("Bed");return a.add(B("Block",{name:"Frame",size:[3.2,.8,6.8],color:"#6E553F",material:"SmoothPlastic",position:[0,.4,0]})),a.add(B("Block",{name:"Mattress",size:[3,.7,6.5],color:"#E8E6E0",material:"SmoothPlastic",position:[0,1.15,0]})),a.add(B("Block",{name:"Pillow",size:[2.4,.45,1.3],color:"#D4D2CC",material:"SmoothPlastic",position:[0,1.72,-2.3]})),a.add(B("Block",{name:"Blanket",size:[3.08,.25,4.4],color:"#4674B8",material:"SmoothPlastic",position:[0,1.62,1]})),a}if(n==="prop-cabinet"){const a=r("Cabinet");return a.add(B("Block",{name:"Body",size:[3.6,5.2,1.8],color:"#7D6F63",material:"SmoothPlastic",position:[0,2.6,0]})),a.add(B("Block",{name:"DoorL",size:[1.65,4.8,.16],color:"#6B5F54",material:"SmoothPlastic",position:[-.88,2.6,.94]})),a.add(B("Block",{name:"DoorR",size:[1.65,4.8,.16],color:"#6B5F54",material:"SmoothPlastic",position:[.88,2.6,.94]})),a}if(n==="prop-tv"){const a=r("TV");return a.add(B("Block",{name:"Stand",size:[4.2,1.4,1.5],color:"#424247",material:"SmoothPlastic",position:[0,.7,0]})),a.add(B("Block",{name:"Screen",size:[4.6,2.8,.28],color:"#1A1A1F",material:"SmoothPlastic",position:[0,2.9,0]})),a}return n==="prop-box"?B("Block",{name:`Crate_${ei++}`,size:[2.2,2.2,2.2],color:"#A3835D",material:"SmoothPlastic",position:[e,i+1.1,s]}):n==="prop-barrel"?B("Cylinder",{name:`Barrel_${ei++}`,size:[2,3,2],color:"#5A6978",material:"Metal",position:[e,i+1.5,s]}):B("Block",{position:[e,i+.5,s]})}function sd(n,t,e,i=[10,2.5,.5],s=[0,8,0]){const r=B("Block",{name:`Sign_${n}`,size:i,color:t,material:"SmoothPlastic",position:s}),a=new rt(new bi(1,1),new fr({map:nd(n,t,e)}));return a.position.z=.51,r.add(a),r}function _l(n,t,e=0){const i=new te;i.name="StreetLight",i.position.set(n,0,t),i.rotation.y=e,i.userData={isRobloxObject:!0,className:"Model"};const s=B("Cylinder",{name:"Pole",size:[.6,12,.6],color:"#33363A",material:"Metal",position:[0,6,0]}),r=B("Block",{name:"Arm",size:[.5,.5,3],color:"#33363A",material:"Metal",position:[0,11.8,1.2]}),a=B("Block",{name:"Bulb",size:[.9,.4,1.2],color:"#FFF3B0",material:"Neon",position:[0,11.4,2.3]});return i.add(s,r,a),i}function Ep(n,t,e=0){const i=new te;i.name="TrafficLight",i.position.set(n,0,t),i.rotation.y=e,i.userData={isRobloxObject:!0,className:"Model"};const s=B("Cylinder",{name:"Pole",size:[.6,11,.6],color:"#222222",material:"Metal",position:[0,5.5,0]}),r=B("Block",{name:"Housing",size:[1.4,3.6,1.2],color:"#1A1A1A",material:"SmoothPlastic",position:[0,9.5,.8]}),a=B("Sphere",{name:"Red",size:[.7,.7,.4],color:"#FF0000",material:"Neon",position:[0,10.5,1.35]}),o=B("Sphere",{name:"Yellow",size:[.7,.7,.4],color:"#FFCC00",material:"Neon",position:[0,9.5,1.35]}),l=B("Sphere",{name:"Green",size:[.7,.7,.4],color:"#00FF44",material:"Neon",position:[0,8.5,1.35]});return i.add(s,r,a,o,l),i}function ME(n,t){const e=new te;e.name="BloxBurgers",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=B("Block",{name:"Foundation",size:[22,1,16],color:"#A3A2A5",position:[0,.5,0]}),s=B("Block",{name:"BackWall",size:[22,10,1],color:"#F5CD30",material:"SmoothPlastic",position:[0,6,-7.5]}),r=B("Block",{name:"LeftWall",size:[1,10,16],color:"#C4281C",material:"SmoothPlastic",position:[-10.5,6,0]}),a=B("Block",{name:"RightWall",size:[1,10,16],color:"#C4281C",material:"SmoothPlastic",position:[10.5,6,0]}),o=B("Block",{name:"Roof",size:[23,1.5,17],color:"#C4281C",material:"Plastic",position:[0,11.75,0]}),l=B("Block",{name:"GlassFront",size:[14,7,.4],color:"#93C5FD",material:"Glass",position:[-2.5,4.5,7.6]}),c=B("Block",{name:"Door",size:[4,7,.6],color:"#3B82F6",material:"Glass",position:[7,4.5,7.6]}),h=B("Block",{name:"Counter",size:[14,2.5,2],color:"#F8F8F8",material:"SmoothPlastic",position:[-2,2.25,-2]}),u=sd("BLOX BURGERS","#C4281C","#F5CD30",[14,3,.6],[0,14,8.2]);return e.add(i,s,r,a,o,l,c,h,u),e}function EE(n,t){const e=new te;e.name="RobloxBank",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=B("Block",{name:"TowerBody",size:[20,26,18],color:"#E2E8F0",material:"SmoothPlastic",position:[0,13,0]}),s=B("Block",{name:"RoofTrim",size:[21,1.5,19],color:"#F5CD30",material:"Metal",position:[0,26.5,0]}),r=B("Block",{name:"EntranceGlass",size:[8,7,1],color:"#38BDF8",material:"Glass",position:[0,3.5,9.1]}),a=sd("ROBLOX BANK","#1E293B","#F5CD30",[14,3,.6],[0,23,9.3]);e.add(i,s,r,a);for(let o=1;o<=3;o++)for(let l=-1;l<=1;l++){const c=B("Block",{name:`Window_${o}_${l}`,size:[4,3.2,.4],color:"#60A5FA",material:"Glass",position:[l*6,6+o*4.5,9.1]});e.add(c)}return e}function bE(n,t){const e=new te;e.name="PoliceStation",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=B("Block",{name:"Building",size:[20,12,16],color:"#F8FAFC",material:"SmoothPlastic",position:[0,6,0]}),s=B("Block",{name:"BlueStripe",size:[20.4,2,16.4],color:"#0D69AC",material:"SmoothPlastic",position:[0,10,0]}),r=B("Block",{name:"Door",size:[5,6.5,.5],color:"#38BDF8",material:"Glass",position:[0,3.25,8.1]}),a=sd("POLICE","#0D69AC","#FFFFFF",[10,2.5,.6],[0,13.5,7.5]),o=B("Block",{name:"SirenBlue",size:[1.5,1,1.5],color:"#0066FF",material:"Neon",position:[-2,12.5,6]}),l=B("Block",{name:"SirenRed",size:[1.5,1,1.5],color:"#FF0000",material:"Neon",position:[2,12.5,6]});return e.add(i,s,r,a,o,l),e}function wE(n,t){const e=new te;e.name="CityFountain",e.position.set(n,.4,t),e.userData={isRobloxObject:!0,className:"Model"};const i=B("Cylinder",{name:"Basin",size:[10,1.5,10],color:"#CBD5E1",material:"SmoothPlastic",position:[0,.75,0]}),s=B("Cylinder",{name:"Water",size:[8.8,1.2,8.8],color:"#00A2FF",material:"Glass",position:[0,1,0]}),r=B("Cylinder",{name:"Pillar",size:[2,5,2],color:"#E2E8F0",material:"SmoothPlastic",position:[0,2.5,0]}),a=B("Sphere",{name:"WaterOrb",size:[2.2,2.2,2.2],color:"#00FFFF",material:"Neon",position:[0,5.5,0]});return e.add(i,s,r,a),e}function jm(){const n=new te;n.name="RobloxCity",n.userData={isRobloxObject:!0,className:"Model",isSceneKit:!0};const t=B("Block",{name:"Road_NS",size:[16,.2,160],color:"#2B2D30",material:"SmoothPlastic",position:[0,.1,0]}),e=B("Block",{name:"Road_EW",size:[160,.2,16],color:"#2B2D30",material:"SmoothPlastic",position:[0,.11,0]});n.add(t,e);for(let l=-72;l<=72;l+=12)Math.abs(l)<12||(n.add(B("Block",{name:`LineNS_${l}`,size:[.5,.05,5],color:"#F8F8F8",material:"SmoothPlastic",position:[0,.23,l]})),n.add(B("Block",{name:`LineEW_${l}`,size:[5,.05,.5],color:"#F8F8F8",material:"SmoothPlastic",position:[l,.23,0]})));[{name:"Sidewalk_NW",x:-44,z:-44},{name:"Sidewalk_NE",x:44,z:-44},{name:"Sidewalk_SW",x:-44,z:44},{name:"Sidewalk_SE",x:44,z:44}].forEach(l=>{n.add(B("Block",{name:l.name,size:[70,.4,70],color:"#9CA3AF",material:"Plastic",position:[l.x,.2,l.z]}))}),n.add(ME(-26,-24)),n.add(EE(26,-26));const s=bE(-26,26);s.rotation.y=Math.PI,n.add(s);const r=Ni("house-prop",[26,.4,24]);r.rotation.y=Math.PI,n.add(r),n.add(wE(42,18)),n.add(Ni("spawn-pad",[0,.2,14])),n.add(_l(-10,-14,Math.PI/2)),n.add(_l(10,-14,-Math.PI/2)),n.add(_l(-10,14,Math.PI/2)),n.add(_l(10,14,-Math.PI/2)),n.add(Ep(-9.5,-9.5,0)),n.add(Ep(9.5,9.5,Math.PI));const a=Ni("car-prop",[5,.2,-22]);n.add(a);const o=Ni("car-prop",[-22,.2,-4.5]);return o.rotation.y=Math.PI/2,n.add(o),n.add(Ni("tree-prop",[-42,.4,-20])),n.add(Ni("tree-prop",[44,.4,-18])),n.add(Ni("tree-prop",[-42,.4,22])),n.add(Ni("tree-prop",[18,.4,40])),n}const ch=["linear","ease-in","ease-out","hold"];function TE(n,t="linear"){const e=Math.max(0,Math.min(1,n));return t==="hold"?0:t==="ease-in"?e*e:t==="ease-out"?1-(1-e)*(1-e):e}class AE{constructor(){this.tracks=new Map,this.objectMap=new Map,this.duration=30}setDuration(t){const e=Math.max(1,Math.min(600,Number(t)||30));return this.duration=Number(e.toFixed(2)),this.duration}hasTrack(t){if(!t)return!1;const e=this.tracks.get(t.uuid);return!!(e&&e.length>0)}addKeyframe(t,e,i={}){var m,f,y,x;if(!t)return null;this.objectMap.set(t.uuid,t);const s=this.tracks.get(t.uuid)||[],r=Number(Math.max(0,Math.min(this.duration,e)).toFixed(2)),a=s.findIndex(v=>Math.abs(v.time-r)<.03),o=a>=0?s[a].easing:"linear",l=ch.includes(i.easing)?i.easing:o,c=(m=t.userData)!=null&&m.isR6Rig?i.animState??t.userData.activeAnim??"idle":i.animState??null,h=i.visible!==void 0?!!i.visible:!!t.visible;let u=null,d=null,p=null;(f=t.userData)!=null&&f.isR6Rig&&t.userData.limbs&&(i.includeJoints||c==="custom")&&(u={},Object.entries(t.userData.limbs).forEach(([v,D])=>{u[v]=D.quaternion.toArray()}),d=((y=t.userData.limbs.Torso)==null?void 0:y.position.y)??3,p=((x=t.userData.limbs.Head)==null?void 0:x.position.y)??4.6);const g={time:r,pos:t.position.clone(),quat:t.quaternion.clone(),scale:t.scale.clone(),easing:l,animState:u?"custom":c,visible:h,jointRotations:u,torsoY:d,headY:p};let _;return a>=0?(s[a]=g,_=a):(s.push(g),s.sort((v,D)=>v.time-D.time),_=s.indexOf(g)),this.tracks.set(t.uuid,s),{key:g,index:_}}updateKeyframe(t,e,i={}){var a;if(!t)return null;const s=this.tracks.get(t.uuid);if(!s||!s[e])return null;const r=s[e];return i.easing&&ch.includes(i.easing)&&(r.easing=i.easing),i.visible!==void 0&&(r.visible=!!i.visible),i.animState!==void 0&&((a=t.userData)!=null&&a.isR6Rig)&&(r.animState=i.animState),i.time!==void 0?(r.time=Number(Math.max(0,Math.min(this.duration,Number(i.time)||0)).toFixed(2)),s.sort((o,l)=>o.time-l.time),s.indexOf(r)):e}deleteKeyframe(t,e){if(!t)return!1;const i=this.tracks.get(t.uuid);return!i||e<0||e>=i.length?!1:(i.splice(e,1),i.length===0&&this.tracks.delete(t.uuid),!0)}deleteKeyframeAt(t,e){if(!t)return!1;const i=this.tracks.get(t.uuid);if(!i)return!1;const s=i.findIndex(r=>Math.abs(r.time-e)<.03);return s<0?!1:this.deleteKeyframe(t,s)}getKeyframesFor(t){return t?this.tracks.get(t.uuid)||[]:[]}clearFor(t){t&&this.tracks.delete(t.uuid)}clearAll(){this.tracks.clear(),this.objectMap.clear()}removeObject(t){t&&(this.tracks.delete(t.uuid),this.objectMap.delete(t.uuid))}copyTrack(t,e,i=null){if(!t||!e)return 0;const s=this.tracks.get(t.uuid);if(!s||s.length===0)return 0;this.objectMap.set(e.uuid,e);const r=s.map(a=>{const o=a.pos.clone();return i&&o.add(i),{time:a.time,pos:o,quat:a.quat.clone(),scale:a.scale.clone(),easing:a.easing||"linear",animState:a.animState??null,visible:a.visible!==void 0?a.visible:!0,jointRotations:a.jointRotations?Object.fromEntries(Object.entries(a.jointRotations).map(([l,c])=>[l,[...c]])):null,torsoY:a.torsoY??null,headY:a.headY??null}});return this.tracks.set(e.uuid,r),r.length}_applyJointPose(t,e,i=null,s=0){var a;if(!((a=t==null?void 0:t.userData)!=null&&a.isR6Rig)||!t.userData.limbs)return;const r=t.userData.limbs;if(e!=null&&e.jointRotations&&(!i||!i.jointRotations)){Object.entries(e.jointRotations).forEach(([o,l])=>{r[o]&&Array.isArray(l)&&r[o].quaternion.fromArray(l)}),e.torsoY!==null&&e.torsoY!==void 0&&r.Torso&&(r.Torso.position.y=e.torsoY),e.headY!==null&&e.headY!==void 0&&r.Head&&(r.Head.position.y=e.headY);return}if(e!=null&&e.jointRotations&&(i!=null&&i.jointRotations)){const o=new $e,l=new $e;Object.keys(r).forEach(c=>{const h=e.jointRotations[c],u=i.jointRotations[c];h&&u?(o.fromArray(h),l.fromArray(u),r[c].quaternion.slerpQuaternions(o,l,s)):h&&r[c].quaternion.fromArray(h)}),r.Torso&&e.torsoY!==null&&i.torsoY!==null&&(r.Torso.position.y=Pn.lerp(e.torsoY,i.torsoY,s)),r.Head&&e.headY!==null&&i.headY!==null&&(r.Head.position.y=Pn.lerp(e.headY,i.headY,s))}}evaluate(t){var e,i,s,r;for(const[a,o]of this.tracks.entries()){const l=this.objectMap.get(a);if(!l||o.length===0)continue;if(o.length===1||t<=o[0].time){const h=o[0];l.position.copy(h.pos),l.quaternion.copy(h.quat),l.scale.copy(h.scale),l.visible=h.visible!==void 0?h.visible:!0,(e=l.userData)!=null&&e.isR6Rig&&h.animState&&(l.userData.activeAnim=h.animState),h.jointRotations&&this._applyJointPose(l,h);continue}const c=o[o.length-1];if(t>=c.time){l.position.copy(c.pos),l.quaternion.copy(c.quat),l.scale.copy(c.scale),l.visible=c.visible!==void 0?c.visible:!0,(i=l.userData)!=null&&i.isR6Rig&&c.animState&&(l.userData.activeAnim=c.animState),c.jointRotations&&this._applyJointPose(l,c);continue}for(let h=0;h<o.length-1;h++){const u=o[h],d=o[h+1];if(t>=u.time&&t<=d.time){const p=Math.max(1e-4,d.time-u.time),g=(t-u.time)/p,_=u.easing||"linear";if(_==="hold")t>=d.time-1e-4?(l.position.copy(d.pos),l.quaternion.copy(d.quat),l.scale.copy(d.scale),d.jointRotations&&this._applyJointPose(l,d)):(l.position.copy(u.pos),l.quaternion.copy(u.quat),l.scale.copy(u.scale),u.jointRotations&&this._applyJointPose(l,u));else{const f=TE(g,_);l.position.lerpVectors(u.pos,d.pos,f),l.quaternion.slerpQuaternions(u.quat,d.quat,f),l.scale.lerpVectors(u.scale,d.scale,f),(u.jointRotations||d.jointRotations)&&this._applyJointPose(l,u,d,f)}const m=t>=d.time-1e-4?d:u;l.visible=m.visible!==void 0?m.visible:!0,(s=l.userData)!=null&&s.isR6Rig&&u.jointRotations&&d.jointRotations?l.userData.activeAnim="custom":(r=l.userData)!=null&&r.isR6Rig&&m.animState&&(l.userData.activeAnim=m.animState);break}}}}serialize(t){const e=[];for(const[i,s]of this.tracks.entries()){const r=this.objectMap.get(i);if(!r||s.length===0)continue;const a=t(r);a&&e.push({target:a,keys:s.map(o=>{const l={time:o.time,pos:o.pos.toArray(),quat:o.quat.toArray(),scale:o.scale.toArray(),easing:o.easing||"linear",animState:o.animState??null,visible:o.visible!==void 0?o.visible:!0};return o.jointRotations&&(l.jointRotations=o.jointRotations,l.torsoY=o.torsoY,l.headY=o.headY),l})})}return{duration:this.duration,tracks:e}}deserialize(t,e){if(this.clearAll(),!t)return;t.duration!==void 0&&this.setDuration(t.duration);const i=t.tracks||[];for(const s of i){const r=e(s.target);if(!r||!Array.isArray(s.keys))continue;this.objectMap.set(r.uuid,r);const a=s.keys.map(o=>({time:Number(o.time)||0,pos:new P().fromArray(o.pos||[0,0,0]),quat:new $e().fromArray(o.quat||[0,0,0,1]),scale:new P().fromArray(o.scale||[1,1,1]),easing:ch.includes(o.easing)?o.easing:"linear",animState:o.animState??null,visible:o.visible!==void 0?!!o.visible:!0,jointRotations:o.jointRotations?Object.fromEntries(Object.entries(o.jointRotations).map(([l,c])=>[l,[...c]])):null,torsoY:o.torsoY??null,headY:o.headY??null}));a.sort((o,l)=>o.time-l.time),this.tracks.set(r.uuid,a)}}}let bp=1;const hh=["cut","linear","ease-in","ease-out","ease-in-out"];function CE(n,t){const e=Math.max(0,Math.min(1,n));return t==="ease-in"?e*e:t==="ease-out"?1-(1-e)*(1-e):t==="ease-in-out"?e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2:e}class _c{constructor(){this.shots=[],this.followShots=!0}getAll(){return this.shots}getSorted(){return[...this.shots].sort((t,e)=>t.inTime-e.inTime)}addShot(t){const e=t.id||`shot_${Date.now()}_${bp++}`,i=hh.includes(t.transition)?t.transition:"cut",s={id:e,name:t.name||`Shot ${this.shots.length+1}`,inTime:Number(Math.max(0,t.inTime??0).toFixed(2)),outTime:Number(Math.max(.1,t.outTime??(t.inTime??0)+3).toFixed(2)),type:t.type==="attached"?"attached":"free",position:t.position?[...t.position]:[16,12,20],target:t.target?[...t.target]:[0,3,0],attachedRef:t.attachedRef||null,attachedLabel:t.attachedLabel||"",localOffset:t.localOffset?[...t.localOffset]:[0,.15,.65],localLookAt:t.localLookAt?[...t.localLookAt]:[0,.15,10],fov:Number(t.fov??60),roll:Number(t.roll??0),transition:i,transitionFrames:Math.max(0,Math.round(Number(t.transitionFrames??0)||0))};return s.outTime<=s.inTime&&(s.outTime=Number((s.inTime+.5).toFixed(2))),this.shots.push(s),s}updateShot(t,e={}){const i=this.shots.find(s=>s.id===t);return i?(e.name!==void 0&&(i.name=e.name),e.inTime!==void 0&&(i.inTime=Number(Math.max(0,Number(e.inTime)||0).toFixed(2))),e.outTime!==void 0&&(i.outTime=Number(Math.max(.1,Number(e.outTime)||.1).toFixed(2))),e.type!==void 0&&(i.type=e.type==="attached"?"attached":"free"),e.position&&(i.position=[...e.position]),e.target&&(i.target=[...e.target]),e.attachedRef!==void 0&&(i.attachedRef=e.attachedRef),e.attachedLabel!==void 0&&(i.attachedLabel=e.attachedLabel),e.localOffset&&(i.localOffset=[...e.localOffset]),e.localLookAt&&(i.localLookAt=[...e.localLookAt]),e.fov!==void 0&&(i.fov=Number(e.fov)),e.roll!==void 0&&(i.roll=Number(e.roll)),e.transition!==void 0&&hh.includes(e.transition)&&(i.transition=e.transition),e.transitionFrames!==void 0&&(i.transitionFrames=Math.max(0,Math.min(300,Math.round(Number(e.transitionFrames)||0)))),i):null}deleteShot(t){const e=this.shots.findIndex(i=>i.id===t);return e<0?!1:(this.shots.splice(e,1),!0)}moveShot(t,e){const i=this.shots.findIndex(a=>a.id===t);if(i<0)return!1;const s=i+e;if(s<0||s>=this.shots.length)return!1;const[r]=this.shots.splice(i,1);return this.shots.splice(s,0,r),!0}getShotAtTime(t){const e=this.getSorted();let i=null;for(const s of e)t>=s.inTime&&t<s.outTime&&(i=s);if(!i&&e.length>0){const s=e[e.length-1];Math.abs(t-s.outTime)<.03&&(i=s)}return i}getShotContextAtTime(t){const e=this.getSorted();let i=-1;for(let s=0;s<e.length;s++){const r=e[s];t>=r.inTime&&t<r.outTime&&(i=s)}if(i<0&&e.length>0){const s=e.length-1;Math.abs(t-e[s].outTime)<.03&&(i=s)}return i<0?{shot:null,prevShot:null}:{shot:e[i],prevShot:i>0?e[i-1]:null}}getNextDefaultWindow(t){if(this.shots.length===0)return{inTime:0,outTime:Math.min(3,t)};const e=Math.max(...this.shots.map(r=>r.outTime)),i=Math.min(e,Math.max(0,t-1)),s=Math.min(t,i+3);return{inTime:Number(i.toFixed(2)),outTime:Number(Math.max(i+.5,s).toFixed(2))}}static computeAttachedPose(t,e,i){if(!t)return null;t.updateWorldMatrix(!0,!1);const s=new P,r=new $e;t.getWorldPosition(s),t.getWorldQuaternion(r);const a=new P(...e||[0,.15,.65]).applyQuaternion(r),o=new P(...i||[0,.15,10]).applyQuaternion(r),l=new P(0,1,0).applyQuaternion(r);return{position:s.clone().add(a),lookAt:s.clone().add(o),up:l}}computeShotPose(t,e){const i=new Sn(t.fov||60,.5625,.2,1e3);if(t.type==="attached"&&t.attachedRef&&e){const o=e(t.attachedRef);if(o){const l=_c.computeAttachedPose(o,t.localOffset,t.localLookAt);if(l)return i.position.copy(l.position),i.up.copy(l.up),i.lookAt(l.lookAt),t.roll&&i.rotateZ(t.roll),{position:i.position.clone(),quaternion:i.quaternion.clone(),lookAt:l.lookAt.clone(),up:l.up.clone(),fov:t.fov||60}}}const s=new P(t.position[0],t.position[1],t.position[2]),r=new P(t.target[0],t.target[1],t.target[2]),a=new P(0,1,0);return i.position.copy(s),i.up.copy(a),i.lookAt(r),t.roll&&i.rotateZ(t.roll),{position:s,quaternion:i.quaternion.clone(),lookAt:r,up:a,fov:t.fov||60}}applyShotToCamera(t,e,i,s,r=null,a=null,o=30){if(!t)return!1;if(r&&a!==null&&t.transition&&t.transition!=="cut"&&t.transitionFrames>0){const c=Math.min(t.transitionFrames/o,Math.max(.01,t.outTime-t.inTime)),h=a-t.inTime;if(h>=0&&h<c){const u=h/c,d=CE(u,t.transition),p=this.computeShotPose(r,s),g=this.computeShotPose(t,s);return e.position.lerpVectors(p.position,g.position,d),e.quaternion.slerpQuaternions(p.quaternion,g.quaternion,d),e.fov=Pn.lerp(p.fov,g.fov,d),e.updateProjectionMatrix(),i&&i.lerpVectors(p.lookAt,g.lookAt,d),!0}}const l=this.computeShotPose(t,s);return e.fov=l.fov,e.updateProjectionMatrix(),e.position.copy(l.position),e.quaternion.copy(l.quaternion),i&&i.copy(l.lookAt),!0}serialize(){return{followShots:this.followShots,shots:this.shots.map(t=>({...t,position:[...t.position],target:[...t.target],localOffset:[...t.localOffset],localLookAt:[...t.localLookAt],attachedRef:t.attachedRef?{...t.attachedRef}:null,transition:t.transition||"cut",transitionFrames:t.transitionFrames||0}))}}deserialize(t){if(!t){this.shots=[];return}this.followShots=t.followShots!==void 0?!!t.followShots:!0,this.shots=(t.shots||[]).map(e=>({id:e.id||`shot_${Date.now()}_${bp++}`,name:e.name||"Shot",inTime:Number(e.inTime)||0,outTime:Number(e.outTime)||3,type:e.type==="attached"?"attached":"free",position:Array.isArray(e.position)?[...e.position]:[16,12,20],target:Array.isArray(e.target)?[...e.target]:[0,3,0],attachedRef:e.attachedRef?{...e.attachedRef}:null,attachedLabel:e.attachedLabel||"",localOffset:Array.isArray(e.localOffset)?[...e.localOffset]:[0,.15,.65],localLookAt:Array.isArray(e.localLookAt)?[...e.localLookAt]:[0,.15,10],fov:Number(e.fov??60),roll:Number(e.roll??0),transition:hh.includes(e.transition)?e.transition:"cut",transitionFrames:Math.max(0,Math.round(Number(e.transitionFrames??0)||0))}))}}let uh=1;const Yn=["voice","effects","music"];function RE(n){const t=new Uint8Array(n),e=32768;let i="";for(let s=0;s<t.length;s+=e)i+=String.fromCharCode.apply(null,t.subarray(s,s+e));return btoa(i)}function PE(n){const t=atob(n),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.charCodeAt(s);return i.buffer}class DE{constructor(){this.ctx=null,this.masterGain=null,this.mediaStreamDest=null,this.trackGains={},this.trackVolumes={voice:1,effects:1,music:.7},this.trackMuted={voice:!1,effects:!1,music:!1},this.duckingEnabled=!0,this.duckLevel=.25,this.clips=[],this.buffers=new Map,this.rawBase64=new Map,this.waveformPeaks=new Map,this.activeSources=[],this.isPlaying=!1}ensureContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1,this.mediaStreamDest=this.ctx.createMediaStreamDestination(),this.masterGain.connect(this.ctx.destination),this.masterGain.connect(this.mediaStreamDest),Yn.forEach(e=>{const i=this.ctx.createGain();i.gain.value=this.trackMuted[e]?0:this.trackVolumes[e],i.connect(this.masterGain),this.trackGains[e]=i})}return this.ctx}async resume(){const t=this.ensureContext();t.state==="suspended"&&await t.resume()}getAudioStream(){return this.ensureContext(),this.mediaStreamDest.stream}computePeaks(t,e=48){const i=t.getChannelData(0),s=Math.max(1,Math.floor(i.length/e)),r=[];for(let a=0;a<e;a++){let o=0;const l=a*s,c=Math.min(i.length,l+s);for(let h=l;h<c;h++){const u=Math.abs(i[h]);u>o&&(o=u)}r.push(Number(Math.min(1,o).toFixed(2)))}return r}async importFile(t,e="voice",i=0){const s=Yn.includes(e)?e:"voice",r=this.ensureContext();await this.resume();const a=await t.arrayBuffer(),o=RE(a),l=await r.decodeAudioData(a.slice(0)),c=`aud_${Date.now()}_${uh++}`,h=Number(l.duration.toFixed(2)),u={id:c,name:t.name||`clip-${uh}`,track:s,mimeType:t.type||"audio/mpeg",duration:h,startTime:Number(Math.max(0,i).toFixed(2)),volume:1,trimStart:0,trimEnd:h};return this.clips.push(u),this.buffers.set(c,l),this.rawBase64.set(c,o),this.waveformPeaks.set(c,this.computePeaks(l)),u}getClipsForTrack(t){return this.clips.filter(e=>e.track===t).sort((e,i)=>e.startTime-i.startTime)}getEffectiveDuration(t){const e=Math.min(t.duration,Math.max(t.trimStart+.05,t.trimEnd));return Math.max(0,e-t.trimStart)}updateClip(t,e={}){const i=this.clips.find(s=>s.id===t);return i?(e.name!==void 0&&(i.name=String(e.name)),e.track&&Yn.includes(e.track)&&(i.track=e.track),e.startTime!==void 0&&(i.startTime=Number(Math.max(0,Number(e.startTime)||0).toFixed(2))),e.volume!==void 0&&(i.volume=Number(Math.max(0,Math.min(2,Number(e.volume)||0)).toFixed(2))),e.trimStart!==void 0&&(i.trimStart=Number(Math.max(0,Math.min(i.duration-.05,Number(e.trimStart)||0)).toFixed(2)),i.trimEnd<=i.trimStart+.05&&(i.trimEnd=Number(Math.min(i.duration,i.trimStart+.05).toFixed(2)))),e.trimEnd!==void 0&&(i.trimEnd=Number(Math.max(i.trimStart+.05,Math.min(i.duration,Number(e.trimEnd)||i.duration)).toFixed(2))),i):null}deleteClip(t){const e=this.clips.findIndex(i=>i.id===t);return e<0?!1:(this.clips.splice(e,1),!0)}setTrackVolume(t,e){Yn.includes(t)&&(this.trackVolumes[t]=Math.max(0,Math.min(1.5,Number(e)||0)),this.trackGains[t]&&this.ctx&&!this.isPlaying&&this.trackGains[t].gain.setValueAtTime(this.trackMuted[t]?0:this.trackVolumes[t],this.ctx.currentTime))}setTrackMuted(t,e){Yn.includes(t)&&(this.trackMuted[t]=!!e,this.trackGains[t]&&this.ctx&&this.trackGains[t].gain.setValueAtTime(this.trackMuted[t]?0:this.trackVolumes[t],this.ctx.currentTime))}getMergedVoiceIntervals(t=0,e=600){if(this.trackMuted.voice)return[];const i=[];for(const r of this.clips){if(r.track!=="voice"||r.volume<=0)continue;const a=this.getEffectiveDuration(r);if(a<=0)continue;const o=Math.max(t,r.startTime),l=Math.min(e,r.startTime+a);l>o&&i.push([o,l])}if(i.length===0)return[];i.sort((r,a)=>r[0]-a[0]);const s=[i[0]];for(let r=1;r<i.length;r++){const a=s[s.length-1],o=i[r];o[0]<=a[1]+.12?a[1]=Math.max(a[1],o[1]):s.push(o)}return s}async playFrom(t=0,e=300){this.stop();const i=this.ensureContext();await this.resume();const s=i.currentTime+.02;if(this.isPlaying=!0,Yn.forEach(r=>{const a=this.trackGains[r].gain;a.cancelScheduledValues(i.currentTime);const o=this.trackMuted[r]?0:this.trackVolumes[r];a.setValueAtTime(o,i.currentTime)}),this.duckingEnabled&&!this.trackMuted.music){const r=this.trackGains.music.gain,a=this.trackVolumes.music,o=a*Math.max(.02,Math.min(1,this.duckLevel)),l=this.getMergedVoiceIntervals(t,e),c=.08,h=.25;r.cancelScheduledValues(i.currentTime);let u=l.length>0&&l[0][0]<=t+.01;r.setValueAtTime(u?o:a,i.currentTime);for(const[d,p]of l){const g=d-t,_=p-t;if(_<=0)continue;const m=s+Math.max(0,g-c),f=s+Math.max(0,g),y=s+Math.max(0,_),x=s+Math.max(0,_+h);g>.01&&(r.setValueAtTime(a,m),r.linearRampToValueAtTime(o,f)),r.setValueAtTime(o,y),r.linearRampToValueAtTime(a,x)}}for(const r of this.clips){const a=this.buffers.get(r.id);if(!a)continue;const o=this.getEffectiveDuration(r);if(o<=0||r.startTime+o<=t||r.startTime>=e)continue;const c=i.createBufferSource();c.buffer=a;const h=i.createGain();h.gain.value=r.volume,c.connect(h),h.connect(this.trackGains[r.track]);let u=s,d=r.trimStart,p=o;if(r.startTime>=t)u=s+(r.startTime-t),p=Math.min(o,e-r.startTime);else{const g=t-r.startTime;d=r.trimStart+g,p=Math.min(o-g,e-t)}p>.01&&d<a.duration&&(c.start(u,d,Math.min(p,a.duration-d)),this.activeSources.push({source:c,clipGain:h}))}}async renderOffline(t,e=48e3){if(!this.clips.some(l=>this.buffers.has(l.id)&&!this.trackMuted[l.track]&&l.volume>0)||t<=0)return null;const s=Math.max(1,Math.ceil(t*e)),r=new OfflineAudioContext(2,s,e),a=r.createGain();a.gain.value=1,a.connect(r.destination);const o={};if(Yn.forEach(l=>{const c=r.createGain();c.gain.value=this.trackMuted[l]?0:this.trackVolumes[l],c.connect(a),o[l]=c}),this.duckingEnabled&&!this.trackMuted.music){const l=o.music.gain,c=this.trackVolumes.music,h=c*Math.max(.02,Math.min(1,this.duckLevel)),u=this.getMergedVoiceIntervals(0,t),d=.08,p=.25,g=u.length>0&&u[0][0]<=.01;l.setValueAtTime(g?h:c,0);for(const[_,m]of u)m<=0||(_>.01&&(l.setValueAtTime(c,Math.max(0,_-d)),l.linearRampToValueAtTime(h,Math.max(0,_))),l.setValueAtTime(h,Math.min(t,m)),l.linearRampToValueAtTime(c,Math.min(t,m+p)))}for(const l of this.clips){const c=this.buffers.get(l.id);if(!c||this.trackMuted[l.track])continue;const h=this.getEffectiveDuration(l);if(h<=0||l.startTime>=t)continue;const u=r.createBufferSource();u.buffer=c;const d=r.createGain();d.gain.value=l.volume,u.connect(d),d.connect(o[l.track]);const p=Math.min(h,t-l.startTime,c.duration-l.trimStart);p>.005&&u.start(l.startTime,l.trimStart,p)}return r.startRendering()}stop(){this.isPlaying=!1;for(const t of this.activeSources)try{t.source.stop(),t.source.disconnect(),t.clipGain.disconnect()}catch{}this.activeSources=[],this.ctx&&Yn.forEach(t=>{var i;const e=(i=this.trackGains[t])==null?void 0:i.gain;e&&(e.cancelScheduledValues(this.ctx.currentTime),e.setValueAtTime(this.trackMuted[t]?0:this.trackVolumes[t],this.ctx.currentTime))})}serialize(){return{duckingEnabled:this.duckingEnabled,duckLevel:this.duckLevel,trackVolumes:{...this.trackVolumes},trackMuted:{...this.trackMuted},clips:this.clips.map(t=>({id:t.id,name:t.name,filename:t.filename||t.name,track:t.track,mimeType:t.mimeType,duration:t.duration,startTime:t.startTime,volume:t.volume,trimStart:t.trimStart,trimEnd:t.trimEnd}))}}async deserialize(t){if(this.stop(),!t){this.clips=[];return}this.duckingEnabled=t.duckingEnabled!==void 0?!!t.duckingEnabled:!0,this.duckLevel=t.duckLevel!==void 0?Number(t.duckLevel):.25,t.trackVolumes&&Yn.forEach(i=>{t.trackVolumes[i]!==void 0&&(this.trackVolumes[i]=Number(t.trackVolumes[i]))}),t.trackMuted&&Yn.forEach(i=>{t.trackMuted[i]!==void 0&&(this.trackMuted[i]=!!t.trackMuted[i])});const e=[];for(const i of t.clips||[]){const s=i.id||`aud_${Date.now()}_${uh++}`,r=i.filename||i.name||"Audio Clip",a={id:s,name:r,filename:r,track:Yn.includes(i.track)?i.track:"voice",mimeType:i.mimeType||"audio/mpeg",duration:Number(i.duration)||1,startTime:Number(i.startTime)||0,volume:i.volume!==void 0?Number(i.volume):1,trimStart:Number(i.trimStart)||0,trimEnd:i.trimEnd!==void 0?Number(i.trimEnd):Number(i.duration)||1};if(i.dataBase64&&!this.buffers.has(s))try{const o=this.ensureContext(),l=PE(i.dataBase64),c=await o.decodeAudioData(l.slice(0));a.duration=Number(c.duration.toFixed(2)),a.trimEnd>a.duration&&(a.trimEnd=a.duration),this.buffers.set(s,c),this.rawBase64.set(s,i.dataBase64),this.waveformPeaks.set(s,this.computePeaks(c))}catch(o){console.warn("Failed to decode saved audio clip:",a.name,o)}e.push(a)}this.clips=e}restoreMetadata(t){this.stop(),t&&(this.duckingEnabled=t.duckingEnabled!==void 0?!!t.duckingEnabled:!0,this.duckLevel=t.duckLevel!==void 0?Number(t.duckLevel):.25,t.trackVolumes&&(this.trackVolumes={...t.trackVolumes}),t.trackMuted&&(this.trackMuted={...t.trackMuted}),this.clips=(t.clips||[]).map(e=>({...e})))}}let wp=1;class Zm{constructor(){this.captions=[]}getAll(){return this.captions}getSorted(){return[...this.captions].sort((t,e)=>t.inTime-e.inTime)}addCaption(t,e,i){const s=String(t||"").trim().split(/\s+/)[0]||"WORD",r=Number(Math.max(0,Number(e)||0).toFixed(2)),a=Number(Math.max(r+.05,Number(i)||r+.45).toFixed(2)),o={id:`cap_${Date.now()}_${wp++}`,word:s,inTime:r,outTime:a};return this.captions.push(o),this.captions.sort((l,c)=>l.inTime-c.inTime),o}updateCaption(t,e={}){const i=this.captions.find(s=>s.id===t);if(!i)return null;if(e.word!==void 0){const s=String(e.word).trim().split(/\s+/)[0];s!==void 0&&(i.word=s)}return e.inTime!==void 0&&(i.inTime=Number(Math.max(0,Number(e.inTime)||0).toFixed(2))),e.outTime!==void 0&&(i.outTime=Number(Math.max(i.inTime+.05,Number(e.outTime)||.1).toFixed(2))),this.captions.sort((s,r)=>s.inTime-r.inTime),i}deleteCaption(t){const e=this.captions.findIndex(i=>i.id===t);return e<0?!1:(this.captions.splice(e,1),!0)}getActiveWord(t){let e="";for(const i of this.captions)t>=i.inTime&&t<i.outTime&&(e=i.word);return e}static drawOnCanvas(t,e,i,s){if(!s)return;const r=Math.round(i*.058),a=Math.max(4,Math.round(r*.17)),o=Math.round(i*.67),l=Math.round(e/2);t.save(),t.font=`900 ${r}px "Arial Black", "Impact", "Segoe UI", system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.miterLimit=2,t.shadowColor="rgba(0, 0, 0, 0.55)",t.shadowBlur=Math.round(r*.18),t.shadowOffsetX=0,t.shadowOffsetY=Math.round(r*.06),t.strokeStyle="#000000",t.lineWidth=a,t.strokeText(s.toUpperCase(),l,o),t.shadowColor="transparent",t.fillStyle="#FFFFFF",t.fillText(s.toUpperCase(),l,o),t.restore()}serialize(){return this.captions.map(t=>({...t}))}deserialize(t){this.captions=Array.isArray(t)?t.map(e=>({id:e.id||`cap_${Date.now()}_${wp++}`,word:String(e.word||"").trim().split(/\s+/)[0]||"",inTime:Number(e.inTime)||0,outTime:Number(e.outTime)||.45})):[],this.captions.sort((e,i)=>e.inTime-i.inTime)}}class LE{constructor(t=50){this.maxDepth=t,this.undoStack=[],this.redoStack=[]}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}push(t){if(!t)return;const e=typeof t=="string"?t:JSON.stringify(t);this.undoStack[this.undoStack.length-1]!==e&&(this.undoStack.push(e),this.undoStack.length>this.maxDepth&&this.undoStack.shift(),this.redoStack.length=0)}undo(t){if(!this.canUndo)return null;const e=typeof t=="string"?t:JSON.stringify(t);this.redoStack.push(e);const i=this.undoStack.pop();return JSON.parse(i)}redo(t){if(!this.canRedo)return null;const e=typeof t=="string"?t:JSON.stringify(t);this.undoStack.push(e);const i=this.redoStack.pop();return JSON.parse(i)}clear(){this.undoStack.length=0,this.redoStack.length=0}}var rd=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},I=(n,t,e)=>(rd(n,t,"read from private field"),e?e.call(n):t.get(n)),Jt=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},ln=(n,t,e,i)=>(rd(n,t,"write to private field"),t.set(n,e),e),IE=(n,t,e,i)=>({set _(s){ln(n,t,s)},get _(){return I(n,t,i)}}),ne=(n,t,e)=>(rd(n,t,"access private method"),e),ae=new Uint8Array(8),wi=new DataView(ae.buffer),tn=n=>[(n%256+256)%256],de=n=>(wi.setUint16(0,n,!1),[ae[0],ae[1]]),UE=n=>(wi.setInt16(0,n,!1),[ae[0],ae[1]]),Km=n=>(wi.setUint32(0,n,!1),[ae[1],ae[2],ae[3]]),xt=n=>(wi.setUint32(0,n,!1),[ae[0],ae[1],ae[2],ae[3]]),FE=n=>(wi.setInt32(0,n,!1),[ae[0],ae[1],ae[2],ae[3]]),or=n=>(wi.setUint32(0,Math.floor(n/2**32),!1),wi.setUint32(4,n,!1),[ae[0],ae[1],ae[2],ae[3],ae[4],ae[5],ae[6],ae[7]]),ad=n=>(wi.setInt16(0,2**8*n,!1),[ae[0],ae[1]]),yi=n=>(wi.setInt32(0,2**16*n,!1),[ae[0],ae[1],ae[2],ae[3]]),dh=n=>(wi.setInt32(0,2**30*n,!1),[ae[0],ae[1],ae[2],ae[3]]),$n=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},Yl=n=>n&&n[n.length-1],od=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},Ei=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},Jm=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},Qm=Jm(0),t0=n=>[yi(n[0]),yi(n[1]),dh(n[2]),yi(n[3]),yi(n[4]),dh(n[5]),yi(n[6]),yi(n[7]),dh(n[8])],Ka=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Ka):Object.fromEntries(Object.entries(n).map(([t,e])=>[t,Ka(e)])),fa=n=>n>=0&&n<2**32,Ke=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),Be=(n,t,e,i,s)=>Ke(n,[tn(t),Km(e),i??[]],s),NE=n=>{let t=512;return n.fragmented?Ke("ftyp",[$n("iso5"),xt(t),$n("iso5"),$n("iso6"),$n("mp41")]):Ke("ftyp",[$n("isom"),xt(t),$n("isom"),n.holdsAvc?$n("avc1"):[],$n("mp41")])},ou=n=>({type:"mdat",largeSize:n}),BE=n=>({type:"free",size:n}),Al=(n,t,e=!1)=>Ke("moov",null,[kE(t,n),...n.map(i=>OE(i,t)),e?gb(n):null]),kE=(n,t)=>{let e=Ei(Math.max(0,...t.filter(a=>a.samples.length>0).map(a=>{const o=od(a.samples);return o.presentationTimestamp+o.duration})),hu),i=Math.max(...t.map(a=>a.id))+1,s=!fa(n)||!fa(e),r=s?or:xt;return Be("mvhd",+s,0,[r(n),r(n),xt(hu),r(e),yi(1),ad(1),Array(10).fill(0),t0(Qm),Array(24).fill(0),xt(i)])},OE=(n,t)=>Ke("trak",null,[zE(n,t),HE(n,t)]),zE=(n,t)=>{let e=od(n.samples),i=Ei(e?e.presentationTimestamp+e.duration:0,hu),s=!fa(t)||!fa(i),r=s?or:xt,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?Jm(n.info.rotation):n.info.rotation:a=Qm,Be("tkhd",+s,3,[r(t),r(t),xt(n.id),xt(0),r(i),Array(8).fill(0),de(0),de(0),ad(n.info.type==="audio"?1:0),de(0),t0(a),yi(n.info.type==="video"?n.info.width:0),yi(n.info.type==="video"?n.info.height:0)])},HE=(n,t)=>Ke("mdia",null,[VE(n,t),GE(n.info.type==="video"?"vide":"soun"),WE(n)]),VE=(n,t)=>{let e=od(n.samples),i=Ei(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!fa(t)||!fa(i),r=s?or:xt;return Be("mdhd",+s,0,[r(t),r(t),xt(n.timescale),r(i),de(21956),de(0)])},GE=n=>Be("hdlr",0,0,[$n("mhlr"),$n(n),xt(0),xt(0),xt(0),$n("mp4-muxer-hdlr",!0)]),WE=n=>Ke("minf",null,[n.info.type==="video"?XE():YE(),$E(),ZE(n)]),XE=()=>Be("vmhd",0,1,[de(0),de(0),de(0),de(0)]),YE=()=>Be("smhd",0,0,[de(0),de(0)]),$E=()=>Ke("dinf",null,[qE()]),qE=()=>Be("dref",0,0,[xt(1)],[jE()]),jE=()=>Be("url ",0,1),ZE=n=>{const t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return Ke("stbl",null,[KE(n),hb(n),ub(n),db(n),fb(n),pb(n),t?mb(n):null])},KE=n=>Be("stsd",0,0,[xt(1)],[n.info.type==="video"?JE(Tb[n.info.codec],n):ob(Cb[n.info.codec],n)]),JE=(n,t)=>Ke(n,[Array(6).fill(0),de(1),de(0),de(0),Array(12).fill(0),de(t.info.width),de(t.info.height),xt(4718592),xt(4718592),xt(0),de(1),Array(32).fill(0),de(24),UE(65535)],[Ab[t.info.codec](t),t.info.decoderConfig.colorSpace?nb(t):null]),QE={bt709:1,bt470bg:5,smpte170m:6},tb={bt709:1,smpte170m:6,"iec61966-2-1":13},eb={rgb:0,bt709:1,bt470bg:5,smpte170m:6},nb=n=>Ke("colr",[$n("nclx"),de(QE[n.info.decoderConfig.colorSpace.primaries]),de(tb[n.info.decoderConfig.colorSpace.transfer]),de(eb[n.info.decoderConfig.colorSpace.matrix]),tn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),ib=n=>n.info.decoderConfig&&Ke("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),sb=n=>n.info.decoderConfig&&Ke("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),rb=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),o=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return Be("vpcC",1,0,[tn(i),tn(s),tn(o),tn(2),tn(2),tn(2),de(0)])},ab=()=>{let e=(1<<7)+1;return Ke("av1C",[e,0,0,0])},ob=(n,t)=>Ke(n,[Array(6).fill(0),de(1),de(0),de(0),xt(0),de(t.info.numberOfChannels),de(16),de(0),de(0),yi(t.info.sampleRate)],[Rb[t.info.codec](t)]),lb=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return Be("esds",0,0,[xt(58753152),tn(32+t.byteLength),de(1),tn(0),xt(75530368),tn(18+t.byteLength),tn(64),tn(21),Km(0),xt(130071),xt(130071),xt(92307584),tn(t.byteLength),...t,xt(109084800),tn(1),tn(2)])},cb=n=>{var s;let t=3840,e=0;const i=(s=n.info.decoderConfig)==null?void 0:s.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");const r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=r.getUint16(10,!0),e=r.getInt16(14,!0)}return Ke("dOps",[tn(0),tn(n.info.numberOfChannels),de(t),xt(n.info.sampleRate),ad(e),tn(0)])},hb=n=>Be("stts",0,0,[xt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[xt(t.sampleCount),xt(t.sampleDelta)])]),ub=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return Be("stss",0,0,[xt(t.length),t.map(([e])=>xt(e+1))])},db=n=>Be("stsc",0,0,[xt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[xt(t.firstChunk),xt(t.samplesPerChunk),xt(1)])]),fb=n=>Be("stsz",0,0,[xt(0),xt(n.samples.length),n.samples.map(t=>xt(t.size))]),pb=n=>n.finalizedChunks.length>0&&Yl(n.finalizedChunks).offset>=2**32?Be("co64",0,0,[xt(n.finalizedChunks.length),n.finalizedChunks.map(t=>or(t.offset))]):Be("stco",0,0,[xt(n.finalizedChunks.length),n.finalizedChunks.map(t=>xt(t.offset))]),mb=n=>Be("ctts",0,0,[xt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[xt(t.sampleCount),xt(t.sampleCompositionTimeOffset)])]),gb=n=>Ke("mvex",null,n.map(_b)),_b=n=>Be("trex",0,0,[xt(n.id),xt(1),xt(0),xt(0),xt(0)]),Tp=(n,t)=>Ke("moof",null,[vb(n),...t.map(yb)]),vb=n=>Be("mfhd",0,0,[xt(n)]),e0=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},yb=n=>Ke("traf",null,[xb(n),Sb(n),Mb(n)]),xb=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:e0(e)};return Be("tfhd",0,t,[xt(n.id),xt(i.duration),xt(i.size),xt(i.flags)])},Sb=n=>Be("tfdt",1,0,[or(Ei(n.currentChunk.startTimestamp,n.timescale))]),Mb=n=>{let t=n.currentChunk.samples.map(_=>_.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(_=>_.size),i=n.currentChunk.samples.map(e0),s=n.currentChunk.samples.map(_=>Ei(_.presentationTimestamp-_.decodeTimestamp,n.timescale)),r=new Set(t),a=new Set(e),o=new Set(i),l=new Set(s),c=o.size===2&&i[0]!==i[1],h=r.size>1,u=a.size>1,d=!c&&o.size>1,p=l.size>1||[...l].some(_=>_!==0),g=0;return g|=1,g|=4*+c,g|=256*+h,g|=512*+u,g|=1024*+d,g|=2048*+p,Be("trun",1,g,[xt(n.currentChunk.samples.length),xt(n.currentChunk.offset-n.currentChunk.moofOffset||0),c?xt(i[0]):[],n.currentChunk.samples.map((_,m)=>[h?xt(t[m]):[],u?xt(e[m]):[],d?xt(i[m]):[],p?FE(s[m]):[]])])},Eb=n=>Ke("mfra",null,[...n.map(bb),wb()]),bb=(n,t)=>Be("tfra",1,0,[xt(n.id),xt(63),xt(n.finalizedChunks.length),n.finalizedChunks.map(i=>[or(Ei(i.startTimestamp,n.timescale)),or(i.moofOffset),xt(t+1),xt(1),xt(1)])]),wb=()=>Be("mfro",0,0,[xt(0)]),Tb={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},Ab={avc:ib,hevc:sb,vp9:rb,av1:ab},Cb={aac:"mp4a",opus:"Opus"},Rb={aac:lb,opus:cb},vc=class{},n0=class extends vc{constructor(){super(...arguments),this.buffer=null}},i0=class extends vc{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Pb=class extends vc{constructor(t,e){if(super(),this.stream=t,this.options=e,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Us,Nr,s0=class{constructor(){this.pos=0,Jt(this,Us,new Uint8Array(8)),Jt(this,Nr,new DataView(I(this,Us).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){I(this,Nr).setUint32(0,t,!1),this.write(I(this,Us).subarray(0,4))}writeU64(t){I(this,Nr).setUint32(0,Math.floor(t/2**32),!1),I(this,Nr).setUint32(4,t,!1),this.write(I(this,Us).subarray(0,8))}writeAscii(t){for(let e=0;e<t.length;e++)I(this,Nr).setUint8(e%8,t.charCodeAt(e)),e%8===7&&this.write(I(this,Us));t.length%8!==0&&this.write(I(this,Us).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let e=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let r of t.children)r&&this.writeBox(r);let i=this.pos,s=t.size??i-e;this.seek(e),this.writeBoxHeader(t,s),this.seek(i)}}writeBoxHeader(t,e){this.writeU32(t.largeSize?1:e),this.writeAscii(t.type),t.largeSize&&this.writeU64(e)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let e=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(e)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let e=this.measureBoxHeader(t);if(t.contents&&(e+=t.contents.byteLength),t.children)for(let i of t.children)i&&(e+=this.measureBox(i));return e}}};Us=new WeakMap;Nr=new WeakMap;var Cl,Qs,vo,Va,Rl,lu,Db=class extends s0{constructor(t){super(),Jt(this,Rl),Jt(this,Cl,void 0),Jt(this,Qs,new ArrayBuffer(2**16)),Jt(this,vo,new Uint8Array(I(this,Qs))),Jt(this,Va,0),ln(this,Cl,t)}write(t){ne(this,Rl,lu).call(this,this.pos+t.byteLength),I(this,vo).set(t,this.pos),this.pos+=t.byteLength,ln(this,Va,Math.max(I(this,Va),this.pos))}finalize(){ne(this,Rl,lu).call(this,this.pos),I(this,Cl).buffer=I(this,Qs).slice(0,Math.max(I(this,Va),this.pos))}};Cl=new WeakMap;Qs=new WeakMap;vo=new WeakMap;Va=new WeakMap;Rl=new WeakSet;lu=function(n){let t=I(this,Qs).byteLength;for(;t<n;)t*=2;if(t===I(this,Qs).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(I(this,vo),0),ln(this,Qs,e),ln(this,vo,i)};var Lb=2**24,Ib=2,Ja,Fs,Ga,Wi,kn,$l,cu,ld,r0,cd,a0,Qa,ql,hd=class extends s0{constructor(t){var e,i;super(),Jt(this,$l),Jt(this,ld),Jt(this,cd),Jt(this,Qa),Jt(this,Ja,void 0),Jt(this,Fs,[]),Jt(this,Ga,void 0),Jt(this,Wi,void 0),Jt(this,kn,[]),ln(this,Ja,t),ln(this,Ga,((e=t.options)==null?void 0:e.chunked)??!1),ln(this,Wi,((i=t.options)==null?void 0:i.chunkSize)??Lb)}write(t){I(this,Fs).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){var i,s;if(I(this,Fs).length===0)return;let t=[],e=[...I(this,Fs)].sort((r,a)=>r.start-a.start);t.push({start:e[0].start,size:e[0].data.byteLength});for(let r=1;r<e.length;r++){let a=t[t.length-1],o=e[r];o.start<=a.start+a.size?a.size=Math.max(a.size,o.start+o.data.byteLength-a.start):t.push({start:o.start,size:o.data.byteLength})}for(let r of t){r.data=new Uint8Array(r.size);for(let a of I(this,Fs))r.start<=a.start&&a.start<r.start+r.size&&r.data.set(a.data,a.start-r.start);I(this,Ga)?(ne(this,$l,cu).call(this,r.data,r.start),ne(this,Qa,ql).call(this)):(s=(i=I(this,Ja).options).onData)==null||s.call(i,r.data,r.start)}I(this,Fs).length=0}finalize(){I(this,Ga)&&ne(this,Qa,ql).call(this,!0)}};Ja=new WeakMap;Fs=new WeakMap;Ga=new WeakMap;Wi=new WeakMap;kn=new WeakMap;$l=new WeakSet;cu=function(n,t){let e=I(this,kn).findIndex(o=>o.start<=t&&t<o.start+I(this,Wi));e===-1&&(e=ne(this,cd,a0).call(this,t));let i=I(this,kn)[e],s=t-i.start,r=n.subarray(0,Math.min(I(this,Wi)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(ne(this,ld,r0).call(this,i,a),i.written[0].start===0&&i.written[0].end===I(this,Wi)&&(i.shouldFlush=!0),I(this,kn).length>Ib){for(let o=0;o<I(this,kn).length-1;o++)I(this,kn)[o].shouldFlush=!0;ne(this,Qa,ql).call(this)}r.byteLength<n.byteLength&&ne(this,$l,cu).call(this,n.subarray(r.byteLength),t+r.byteLength)};ld=new WeakSet;r0=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};cd=new WeakSet;a0=function(n){let e={start:Math.floor(n/I(this,Wi))*I(this,Wi),data:new Uint8Array(I(this,Wi)),written:[],shouldFlush:!1};return I(this,kn).push(e),I(this,kn).sort((i,s)=>i.start-s.start),I(this,kn).indexOf(e)};Qa=new WeakSet;ql=function(n=!1){var t,e;for(let i=0;i<I(this,kn).length;i++){let s=I(this,kn)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written)(e=(t=I(this,Ja).options).onData)==null||e.call(t,s.data.subarray(r.start,r.end),s.start+r.start);I(this,kn).splice(i--,1)}}};var Ub=class extends hd{constructor(t){var e;super(new i0({onData:(i,s)=>t.stream.write({type:"write",data:i,position:s}),chunked:!0,chunkSize:(e=t.options)==null?void 0:e.chunkSize}))}},hu=1e3,Fb=["avc","hevc","vp9","av1"],Nb=["aac","opus"],Bb=2082844800,kb=["strict","offset","cross-track-offset"],Ut,Ot,jl,Nn,cn,an,Hr,Kr,ud,Ns,Bs,to,uu,o0,du,l0,dd,c0,fu,h0,fd,u0,Pl,pu,fi,Bi,pd,d0,eo,Zl,Kl,md,pa,Ro,Dl,mu,Ob=class{constructor(t){if(Jt(this,uu),Jt(this,du),Jt(this,dd),Jt(this,fu),Jt(this,fd),Jt(this,Pl),Jt(this,fi),Jt(this,pd),Jt(this,eo),Jt(this,Kl),Jt(this,pa),Jt(this,Dl),Jt(this,Ut,void 0),Jt(this,Ot,void 0),Jt(this,jl,void 0),Jt(this,Nn,void 0),Jt(this,cn,null),Jt(this,an,null),Jt(this,Hr,Math.floor(Date.now()/1e3)+Bb),Jt(this,Kr,[]),Jt(this,ud,1),Jt(this,Ns,[]),Jt(this,Bs,[]),Jt(this,to,!1),ne(this,uu,o0).call(this,t),t.video=Ka(t.video),t.audio=Ka(t.audio),t.fastStart=Ka(t.fastStart),this.target=t.target,ln(this,Ut,{firstTimestampBehavior:"strict",...t}),t.target instanceof n0)ln(this,Ot,new Db(t.target));else if(t.target instanceof i0)ln(this,Ot,new hd(t.target));else if(t.target instanceof Pb)ln(this,Ot,new Ub(t.target));else throw new Error(`Invalid target: ${t.target}`);ne(this,fu,h0).call(this),ne(this,du,l0).call(this)}addVideoChunk(t,e,i,s){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(i!==void 0&&(!Number.isFinite(i)||i<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(t.byteLength);t.copyTo(r),this.addVideoChunkRaw(r,t.type,i??t.timestamp,t.duration,e,s)}addVideoChunkRaw(t,e,i,s,r,a){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(s)||s<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(a!==void 0&&!Number.isFinite(a))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(ne(this,Dl,mu).call(this),!I(this,Ut).video)throw new Error("No video track declared.");if(typeof I(this,Ut).fastStart=="object"&&I(this,cn).samples.length===I(this,Ut).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${I(this,Ut).fastStart.expectedVideoChunks}).`);let o=ne(this,Pl,pu).call(this,I(this,cn),t,e,i,s,r,a);if(I(this,Ut).fastStart==="fragmented"&&I(this,an)){for(;I(this,Bs).length>0&&I(this,Bs)[0].decodeTimestamp<=o.decodeTimestamp;){let l=I(this,Bs).shift();ne(this,fi,Bi).call(this,I(this,an),l)}o.decodeTimestamp<=I(this,an).lastDecodeTimestamp?ne(this,fi,Bi).call(this,I(this,cn),o):I(this,Ns).push(o)}else ne(this,fi,Bi).call(this,I(this,cn),o)}addAudioChunk(t,e,i){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(i!==void 0&&(!Number.isFinite(i)||i<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let s=new Uint8Array(t.byteLength);t.copyTo(s),this.addAudioChunkRaw(s,t.type,i??t.timestamp,t.duration,e)}addAudioChunkRaw(t,e,i,s,r){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(s)||s<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(ne(this,Dl,mu).call(this),!I(this,Ut).audio)throw new Error("No audio track declared.");if(typeof I(this,Ut).fastStart=="object"&&I(this,an).samples.length===I(this,Ut).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${I(this,Ut).fastStart.expectedAudioChunks}).`);let a=ne(this,Pl,pu).call(this,I(this,an),t,e,i,s,r);if(I(this,Ut).fastStart==="fragmented"&&I(this,cn)){for(;I(this,Ns).length>0&&I(this,Ns)[0].decodeTimestamp<=a.decodeTimestamp;){let o=I(this,Ns).shift();ne(this,fi,Bi).call(this,I(this,cn),o)}a.decodeTimestamp<=I(this,cn).lastDecodeTimestamp?ne(this,fi,Bi).call(this,I(this,an),a):I(this,Bs).push(a)}else ne(this,fi,Bi).call(this,I(this,an),a)}finalize(){if(I(this,to))throw new Error("Cannot finalize a muxer more than once.");if(I(this,Ut).fastStart==="fragmented"){for(let e of I(this,Ns))ne(this,fi,Bi).call(this,I(this,cn),e);for(let e of I(this,Bs))ne(this,fi,Bi).call(this,I(this,an),e);ne(this,Kl,md).call(this,!1)}else I(this,cn)&&ne(this,eo,Zl).call(this,I(this,cn)),I(this,an)&&ne(this,eo,Zl).call(this,I(this,an));let t=[I(this,cn),I(this,an)].filter(Boolean);if(I(this,Ut).fastStart==="in-memory"){let e;for(let s=0;s<2;s++){let r=Al(t,I(this,Hr)),a=I(this,Ot).measureBox(r);e=I(this,Ot).measureBox(I(this,Nn));let o=I(this,Ot).pos+a+e;for(let l of I(this,Kr)){l.offset=o;for(let{data:c}of l.samples)o+=c.byteLength,e+=c.byteLength}if(o<2**32)break;e>=2**32&&(I(this,Nn).largeSize=!0)}let i=Al(t,I(this,Hr));I(this,Ot).writeBox(i),I(this,Nn).size=e,I(this,Ot).writeBox(I(this,Nn));for(let s of I(this,Kr))for(let r of s.samples)I(this,Ot).write(r.data),r.data=null}else if(I(this,Ut).fastStart==="fragmented"){let e=I(this,Ot).pos,i=Eb(t);I(this,Ot).writeBox(i);let s=I(this,Ot).pos-e;I(this,Ot).seek(I(this,Ot).pos-4),I(this,Ot).writeU32(s)}else{let e=I(this,Ot).offsets.get(I(this,Nn)),i=I(this,Ot).pos-e;I(this,Nn).size=i,I(this,Nn).largeSize=i>=2**32,I(this,Ot).patchBox(I(this,Nn));let s=Al(t,I(this,Hr));if(typeof I(this,Ut).fastStart=="object"){I(this,Ot).seek(I(this,jl)),I(this,Ot).writeBox(s);let r=e-I(this,Ot).pos;I(this,Ot).writeBox(BE(r))}else I(this,Ot).writeBox(s)}ne(this,pa,Ro).call(this),I(this,Ot).finalize(),ln(this,to,!0)}};Ut=new WeakMap;Ot=new WeakMap;jl=new WeakMap;Nn=new WeakMap;cn=new WeakMap;an=new WeakMap;Hr=new WeakMap;Kr=new WeakMap;ud=new WeakMap;Ns=new WeakMap;Bs=new WeakMap;to=new WeakMap;uu=new WeakSet;o0=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof vc))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!Fb.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);const t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!Nb.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!kb.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};du=new WeakSet;l0=function(){var n;if(I(this,Ot).writeBox(NE({holdsAvc:((n=I(this,Ut).video)==null?void 0:n.codec)==="avc",fragmented:I(this,Ut).fastStart==="fragmented"})),ln(this,jl,I(this,Ot).pos),I(this,Ut).fastStart==="in-memory")ln(this,Nn,ou(!1));else if(I(this,Ut).fastStart!=="fragmented"){if(typeof I(this,Ut).fastStart=="object"){let t=ne(this,dd,c0).call(this);I(this,Ot).seek(I(this,Ot).pos+t)}ln(this,Nn,ou(!0)),I(this,Ot).writeBox(I(this,Nn))}ne(this,pa,Ro).call(this)};dd=new WeakSet;c0=function(){if(typeof I(this,Ut).fastStart!="object")return;let n=0,t=[I(this,Ut).fastStart.expectedVideoChunks,I(this,Ut).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};fu=new WeakSet;h0=function(){if(I(this,Ut).video&&ln(this,cn,{id:1,info:{type:"video",codec:I(this,Ut).video.codec,width:I(this,Ut).video.width,height:I(this,Ut).video.height,rotation:I(this,Ut).video.rotation??0,decoderConfig:null},timescale:I(this,Ut).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),I(this,Ut).audio&&(ln(this,an,{id:I(this,Ut).video?2:1,info:{type:"audio",codec:I(this,Ut).audio.codec,numberOfChannels:I(this,Ut).audio.numberOfChannels,sampleRate:I(this,Ut).audio.sampleRate,decoderConfig:null},timescale:I(this,Ut).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),I(this,Ut).audio.codec==="aac")){let n=ne(this,fd,u0).call(this,2,I(this,Ut).audio.sampleRate,I(this,Ut).audio.numberOfChannels);I(this,an).info.decoderConfig={codec:I(this,Ut).audio.codec,description:n,numberOfChannels:I(this,Ut).audio.numberOfChannels,sampleRate:I(this,Ut).audio.sampleRate}}};fd=new WeakSet;u0=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,a="";a+=n.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=t.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let c=0;c<a.length;c+=8)l[c/8]=parseInt(a.slice(c,c+8),2);return l};Pl=new WeakSet;pu=function(n,t,e,i,s,r,a){let o=i/1e6,l=(i-(a??0))/1e6,c=s/1e6,h=ne(this,pd,d0).call(this,o,l,n);return o=h.presentationTimestamp,l=h.decodeTimestamp,r!=null&&r.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:c,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:Ei(c,n.timescale)}};fi=new WeakSet;Bi=function(n,t){I(this,Ut).fastStart!=="fragmented"&&n.samples.push(t);const e=Ei(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=Ei(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,I(this,Ut).fastStart!=="fragmented"){let a=Yl(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));const o=Yl(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===e?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,I(this,Ut).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:Ei(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(I(this,Ut).fastStart==="fragmented"){let r=I(this,cn)??I(this,an);const a=I(this,Ut).minFragmentDuration??1;n===r&&t.type==="key"&&s>=a&&(i=!0,ne(this,Kl,md).call(this))}else i=s>=.5}i&&(n.currentChunk&&ne(this,eo,Zl).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};pd=new WeakSet;d0=function(n,t,e){var a,o;const i=I(this,Ut).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(I(this,Ut).firstTimestampBehavior==="offset"||I(this,Ut).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let l;I(this,Ut).firstTimestampBehavior==="offset"?l=e.firstDecodeTimestamp:l=Math.min(((a=I(this,cn))==null?void 0:a.firstDecodeTimestamp)??1/0,((o=I(this,an))==null?void 0:o.firstDecodeTimestamp)??1/0),t-=l,n-=l}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};eo=new WeakSet;Zl=function(n){if(I(this,Ut).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),I(this,Kr).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||Yl(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),I(this,Ut).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=I(this,Ot).pos;for(let t of n.currentChunk.samples)I(this,Ot).write(t.data),t.data=null;ne(this,pa,Ro).call(this)}};Kl=new WeakSet;md=function(n=!0){if(I(this,Ut).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[I(this,cn),I(this,an)].filter(o=>o&&o.currentChunk);if(t.length===0)return;let e=IE(this,ud)._++;if(e===1){let o=Al(t,I(this,Hr),!0);I(this,Ot).writeBox(o)}let i=I(this,Ot).pos,s=Tp(e,t);I(this,Ot).writeBox(s);{let o=ou(!1),l=0;for(let h of t)for(let u of h.currentChunk.samples)l+=u.size;let c=I(this,Ot).measureBox(o)+l;c>=2**32&&(o.largeSize=!0,c=I(this,Ot).measureBox(o)+l),o.size=c,I(this,Ot).writeBox(o)}for(let o of t){o.currentChunk.offset=I(this,Ot).pos,o.currentChunk.moofOffset=i;for(let l of o.currentChunk.samples)I(this,Ot).write(l.data),l.data=null}let r=I(this,Ot).pos;I(this,Ot).seek(I(this,Ot).offsets.get(s));let a=Tp(e,t);I(this,Ot).writeBox(a),I(this,Ot).seek(r);for(let o of t)o.finalizedChunks.push(o.currentChunk),I(this,Kr).push(o.currentChunk),o.currentChunk=null;n&&ne(this,pa,Ro).call(this)};pa=new WeakSet;Ro=function(){I(this,Ot)instanceof hd&&I(this,Ot).flush()};Dl=new WeakSet;mu=function(){if(I(this,to))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var gd=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},A=(n,t,e)=>(gd(n,t,"read from private field"),e?e.call(n):t.get(n)),lt=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},Wt=(n,t,e,i)=>(gd(n,t,"write to private field"),t.set(n,e),e),bt=(n,t,e)=>(gd(n,t,"access private method"),e),f0=class{constructor(n){this.value=n}},_d=class{constructor(n){this.value=n}},p0=n=>n<256?1:n<65536?2:n<1<<24?3:n<2**32?4:n<2**40?5:6,zb=n=>{if(n<127)return 1;if(n<16383)return 2;if(n<(1<<21)-1)return 3;if(n<(1<<28)-1)return 4;if(n<2**35-1)return 5;if(n<2**42-1)return 6;throw new Error("EBML VINT size not supported "+n)},Fr=(n,t,e)=>{let i=0;for(let s=t;s<e;s++){let r=Math.floor(s/8),a=n[r],o=7-(s&7),l=(a&1<<o)>>o;i<<=1,i|=l}return i},Hb=(n,t,e,i)=>{for(let s=t;s<e;s++){let r=Math.floor(s/8),a=n[r],o=7-(s&7);a&=~(1<<o),a|=(i&1<<e-s-1)>>e-s-1<<o,n[r]=a}},yc=class{},m0=class extends yc{constructor(){super(...arguments),this.buffer=null}},g0=class extends yc{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.onHeader&&typeof n.onHeader!="function")throw new TypeError("options.onHeader, when provided, must be a function.");if(n.onCluster&&typeof n.onCluster!="function")throw new TypeError("options.onCluster, when provided, must be a function.");if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},Vb=class extends yc{constructor(n,t){if(super(),this.stream=n,this.options=t,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},vs,ue,gu,_0,_u,v0,vu,y0,Ll,yu,xu,x0,S0=class{constructor(){lt(this,gu),lt(this,_u),lt(this,vu),lt(this,Ll),lt(this,xu),this.pos=0,lt(this,vs,new Uint8Array(8)),lt(this,ue,new DataView(A(this,vs).buffer)),this.offsets=new WeakMap,this.dataOffsets=new WeakMap}seek(n){this.pos=n}writeEBMLVarInt(n,t=zb(n)){let e=0;switch(t){case 1:A(this,ue).setUint8(e++,128|n);break;case 2:A(this,ue).setUint8(e++,64|n>>8),A(this,ue).setUint8(e++,n);break;case 3:A(this,ue).setUint8(e++,32|n>>16),A(this,ue).setUint8(e++,n>>8),A(this,ue).setUint8(e++,n);break;case 4:A(this,ue).setUint8(e++,16|n>>24),A(this,ue).setUint8(e++,n>>16),A(this,ue).setUint8(e++,n>>8),A(this,ue).setUint8(e++,n);break;case 5:A(this,ue).setUint8(e++,8|n/2**32&7),A(this,ue).setUint8(e++,n>>24),A(this,ue).setUint8(e++,n>>16),A(this,ue).setUint8(e++,n>>8),A(this,ue).setUint8(e++,n);break;case 6:A(this,ue).setUint8(e++,4|n/2**40&3),A(this,ue).setUint8(e++,n/2**32|0),A(this,ue).setUint8(e++,n>>24),A(this,ue).setUint8(e++,n>>16),A(this,ue).setUint8(e++,n>>8),A(this,ue).setUint8(e++,n);break;default:throw new Error("Bad EBML VINT size "+t)}this.write(A(this,vs).subarray(0,e))}writeEBML(n){if(n!==null)if(n instanceof Uint8Array)this.write(n);else if(Array.isArray(n))for(let t of n)this.writeEBML(t);else if(this.offsets.set(n,this.pos),bt(this,Ll,yu).call(this,n.id),Array.isArray(n.data)){let t=this.pos,e=n.size===-1?1:n.size??4;n.size===-1?bt(this,gu,_0).call(this,255):this.seek(this.pos+e);let i=this.pos;if(this.dataOffsets.set(n,i),this.writeEBML(n.data),n.size!==-1){let s=this.pos-i,r=this.pos;this.seek(t),this.writeEBMLVarInt(s,e),this.seek(r)}}else if(typeof n.data=="number"){let t=n.size??p0(n.data);this.writeEBMLVarInt(t),bt(this,Ll,yu).call(this,n.data,t)}else typeof n.data=="string"?(this.writeEBMLVarInt(n.data.length),bt(this,xu,x0).call(this,n.data)):n.data instanceof Uint8Array?(this.writeEBMLVarInt(n.data.byteLength,n.size),this.write(n.data)):n.data instanceof f0?(this.writeEBMLVarInt(4),bt(this,_u,v0).call(this,n.data.value)):n.data instanceof _d&&(this.writeEBMLVarInt(8),bt(this,vu,y0).call(this,n.data.value))}};vs=new WeakMap;ue=new WeakMap;gu=new WeakSet;_0=function(n){A(this,ue).setUint8(0,n),this.write(A(this,vs).subarray(0,1))};_u=new WeakSet;v0=function(n){A(this,ue).setFloat32(0,n,!1),this.write(A(this,vs).subarray(0,4))};vu=new WeakSet;y0=function(n){A(this,ue).setFloat64(0,n,!1),this.write(A(this,vs))};Ll=new WeakSet;yu=function(n,t=p0(n)){let e=0;switch(t){case 6:A(this,ue).setUint8(e++,n/2**40|0);case 5:A(this,ue).setUint8(e++,n/2**32|0);case 4:A(this,ue).setUint8(e++,n>>24);case 3:A(this,ue).setUint8(e++,n>>16);case 2:A(this,ue).setUint8(e++,n>>8);case 1:A(this,ue).setUint8(e++,n);break;default:throw new Error("Bad UINT size "+t)}this.write(A(this,vs).subarray(0,e))};xu=new WeakSet;x0=function(n){this.write(new Uint8Array(n.split("").map(t=>t.charCodeAt(0))))};var Il,tr,yo,Ul,Su,Gb=class extends S0{constructor(n){super(),lt(this,Ul),lt(this,Il,void 0),lt(this,tr,new ArrayBuffer(2**16)),lt(this,yo,new Uint8Array(A(this,tr))),Wt(this,Il,n)}write(n){bt(this,Ul,Su).call(this,this.pos+n.byteLength),A(this,yo).set(n,this.pos),this.pos+=n.byteLength}finalize(){bt(this,Ul,Su).call(this,this.pos),A(this,Il).buffer=A(this,tr).slice(0,this.pos)}};Il=new WeakMap;tr=new WeakMap;yo=new WeakMap;Ul=new WeakSet;Su=function(n){let t=A(this,tr).byteLength;for(;t<n;)t*=2;if(t===A(this,tr).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(A(this,yo),0),Wt(this,tr,e),Wt(this,yo,i)};var Br,pi,mi,ks,Po=class extends S0{constructor(n){super(),this.target=n,lt(this,Br,!1),lt(this,pi,void 0),lt(this,mi,void 0),lt(this,ks,void 0)}write(n){if(!A(this,Br))return;let t=this.pos;if(t<A(this,mi)){if(t+n.byteLength<=A(this,mi))return;n=n.subarray(A(this,mi)-t),t=0}let e=t+n.byteLength-A(this,mi),i=A(this,pi).byteLength;for(;i<e;)i*=2;if(i!==A(this,pi).byteLength){let s=new Uint8Array(i);s.set(A(this,pi),0),Wt(this,pi,s)}A(this,pi).set(n,t-A(this,mi)),Wt(this,ks,Math.max(A(this,ks),t+n.byteLength))}startTrackingWrites(){Wt(this,Br,!0),Wt(this,pi,new Uint8Array(2**10)),Wt(this,mi,this.pos),Wt(this,ks,this.pos)}getTrackedWrites(){if(!A(this,Br))throw new Error("Can't get tracked writes since nothing was tracked.");let t={data:A(this,pi).subarray(0,A(this,ks)-A(this,mi)),start:A(this,mi),end:A(this,ks)};return Wt(this,pi,void 0),Wt(this,Br,!1),t}};Br=new WeakMap;pi=new WeakMap;mi=new WeakMap;ks=new WeakMap;var Wb=2**24,Xb=2,Os,Jr,no,Wa,Xi,On,Jl,Mu,vd,M0,yd,E0,io,Ql,xd=class extends Po{constructor(n,t){var e,i;super(n),lt(this,Jl),lt(this,vd),lt(this,yd),lt(this,io),lt(this,Os,[]),lt(this,Jr,0),lt(this,no,void 0),lt(this,Wa,void 0),lt(this,Xi,void 0),lt(this,On,[]),Wt(this,no,t),Wt(this,Wa,((e=n.options)==null?void 0:e.chunked)??!1),Wt(this,Xi,((i=n.options)==null?void 0:i.chunkSize)??Wb)}write(n){super.write(n),A(this,Os).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){var e,i;if(A(this,Os).length===0)return;let n=[],t=[...A(this,Os)].sort((s,r)=>s.start-r.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let s=1;s<t.length;s++){let r=n[n.length-1],a=t[s];a.start<=r.start+r.size?r.size=Math.max(r.size,a.start+a.data.byteLength-r.start):n.push({start:a.start,size:a.data.byteLength})}for(let s of n){s.data=new Uint8Array(s.size);for(let r of A(this,Os))s.start<=r.start&&r.start<s.start+s.size&&s.data.set(r.data,r.start-s.start);if(A(this,Wa))bt(this,Jl,Mu).call(this,s.data,s.start),bt(this,io,Ql).call(this);else{if(A(this,no)&&s.start<A(this,Jr))throw new Error("Internal error: Monotonicity violation.");(i=(e=this.target.options).onData)==null||i.call(e,s.data,s.start),Wt(this,Jr,s.start+s.data.byteLength)}}A(this,Os).length=0}finalize(){A(this,Wa)&&bt(this,io,Ql).call(this,!0)}};Os=new WeakMap;Jr=new WeakMap;no=new WeakMap;Wa=new WeakMap;Xi=new WeakMap;On=new WeakMap;Jl=new WeakSet;Mu=function(n,t){let e=A(this,On).findIndex(o=>o.start<=t&&t<o.start+A(this,Xi));e===-1&&(e=bt(this,yd,E0).call(this,t));let i=A(this,On)[e],s=t-i.start,r=n.subarray(0,Math.min(A(this,Xi)-s,n.byteLength));i.data.set(r,s);let a={start:s,end:s+r.byteLength};if(bt(this,vd,M0).call(this,i,a),i.written[0].start===0&&i.written[0].end===A(this,Xi)&&(i.shouldFlush=!0),A(this,On).length>Xb){for(let o=0;o<A(this,On).length-1;o++)A(this,On)[o].shouldFlush=!0;bt(this,io,Ql).call(this)}r.byteLength<n.byteLength&&bt(this,Jl,Mu).call(this,n.subarray(r.byteLength),t+r.byteLength)};vd=new WeakSet;M0=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};yd=new WeakSet;E0=function(n){let e={start:Math.floor(n/A(this,Xi))*A(this,Xi),data:new Uint8Array(A(this,Xi)),written:[],shouldFlush:!1};return A(this,On).push(e),A(this,On).sort((i,s)=>i.start-s.start),A(this,On).indexOf(e)};io=new WeakSet;Ql=function(n=!1){var t,e;for(let i=0;i<A(this,On).length;i++){let s=A(this,On)[i];if(!(!s.shouldFlush&&!n)){for(let r of s.written){if(A(this,no)&&s.start+r.start<A(this,Jr))throw new Error("Internal error: Monotonicity violation.");(e=(t=this.target.options).onData)==null||e.call(t,s.data.subarray(r.start,r.end),s.start+r.start),Wt(this,Jr,s.start+r.end)}A(this,On).splice(i--,1)}}};var Yb=class extends xd{constructor(n,t){var e;super(new g0({onData:(i,s)=>n.stream.write({type:"write",data:i,position:s}),chunked:!0,chunkSize:(e=n.options)==null?void 0:e.chunkSize}),t)}},ma=1,xo=2,tc=3,$b=1,qb=2,jb=17,Zb=2**15,so=2**13,Ap="https://github.com/Vanilagy/webm-muxer",b0=6,w0=5,Kb=["strict","offset","permissive"],Bt,wt,So,Mo,Oi,ga,Vr,er,_a,ys,Qr,ta,Mi,Do,ea,rs,as,Gs,ro,ao,na,ia,ec,Eo,oo,Eu,T0,bu,A0,Sd,C0,Md,R0,Ed,P0,bd,D0,wd,L0,xc,Td,Sc,Ad,Cd,I0,Ws,Gr,Xs,Wr,wu,U0,Tu,F0,Xa,Fl,Ya,Nl,Rd,N0,gi,ki,sa,bo,lo,nc,Pd,B0,ic,Dd,$a,Bl,Jb=class{constructor(n){lt(this,Eu),lt(this,bu),lt(this,Sd),lt(this,Md),lt(this,Ed),lt(this,bd),lt(this,wd),lt(this,xc),lt(this,Sc),lt(this,Cd),lt(this,Ws),lt(this,Xs),lt(this,wu),lt(this,Tu),lt(this,Xa),lt(this,Ya),lt(this,Rd),lt(this,gi),lt(this,sa),lt(this,lo),lt(this,Pd),lt(this,ic),lt(this,$a),lt(this,Bt,void 0),lt(this,wt,void 0),lt(this,So,void 0),lt(this,Mo,void 0),lt(this,Oi,void 0),lt(this,ga,void 0),lt(this,Vr,void 0),lt(this,er,void 0),lt(this,_a,void 0),lt(this,ys,void 0),lt(this,Qr,void 0),lt(this,ta,void 0),lt(this,Mi,void 0),lt(this,Do,void 0),lt(this,ea,0),lt(this,rs,[]),lt(this,as,[]),lt(this,Gs,[]),lt(this,ro,void 0),lt(this,ao,void 0),lt(this,na,-1),lt(this,ia,-1),lt(this,ec,-1),lt(this,Eo,void 0),lt(this,oo,!1),bt(this,Eu,T0).call(this,n),Wt(this,Bt,{type:"webm",firstTimestampBehavior:"strict",...n}),this.target=n.target;let t=!!A(this,Bt).streaming;if(n.target instanceof m0)Wt(this,wt,new Gb(n.target));else if(n.target instanceof g0)Wt(this,wt,new xd(n.target,t));else if(n.target instanceof Vb)Wt(this,wt,new Yb(n.target,t));else throw new Error(`Invalid target: ${n.target}`);bt(this,bu,A0).call(this)}addVideoChunk(n,t,e){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (chunk) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addVideoChunkRaw(i,n.type,e??n.timestamp,t)}addVideoChunkRaw(n,t,e,i){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fourth argument (meta), when provided, must be an object.");if(bt(this,$a,Bl).call(this),!A(this,Bt).video)throw new Error("No video track declared.");A(this,ro)===void 0&&Wt(this,ro,e),i&&bt(this,wu,U0).call(this,i);let s=bt(this,Ya,Nl).call(this,n,t,e,ma);for(A(this,Bt).video.codec==="V_VP9"&&bt(this,Tu,F0).call(this,s),Wt(this,na,s.timestamp);A(this,as).length>0&&A(this,as)[0].timestamp<=s.timestamp;){let r=A(this,as).shift();bt(this,gi,ki).call(this,r,!1)}!A(this,Bt).audio||s.timestamp<=A(this,ia)?bt(this,gi,ki).call(this,s,!0):A(this,rs).push(s),bt(this,Xa,Fl).call(this),bt(this,Ws,Gr).call(this)}addAudioChunk(n,t,e){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (chunk) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,e??n.timestamp,t)}addAudioChunkRaw(n,t,e,i){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fourth argument (meta), when provided, must be an object.");if(bt(this,$a,Bl).call(this),!A(this,Bt).audio)throw new Error("No audio track declared.");A(this,ao)===void 0&&Wt(this,ao,e),i!=null&&i.decoderConfig&&(A(this,Bt).streaming?Wt(this,ys,bt(this,sa,bo).call(this,i.decoderConfig.description)):bt(this,lo,nc).call(this,A(this,ys),i.decoderConfig.description));let s=bt(this,Ya,Nl).call(this,n,t,e,xo);for(Wt(this,ia,s.timestamp);A(this,rs).length>0&&A(this,rs)[0].timestamp<=s.timestamp;){let r=A(this,rs).shift();bt(this,gi,ki).call(this,r,!0)}!A(this,Bt).video||s.timestamp<=A(this,na)?bt(this,gi,ki).call(this,s,!A(this,Bt).video):A(this,as).push(s),bt(this,Xa,Fl).call(this),bt(this,Ws,Gr).call(this)}addSubtitleChunk(n,t,e){if(typeof n!="object"||!n)throw new TypeError("addSubtitleChunk's first argument (chunk) must be an object.");if(!(n.body instanceof Uint8Array))throw new TypeError("body must be an instance of Uint8Array.");if(!Number.isFinite(n.timestamp)||n.timestamp<0)throw new TypeError("timestamp must be a non-negative real number.");if(!Number.isFinite(n.duration)||n.duration<0)throw new TypeError("duration must be a non-negative real number.");if(n.additions&&!(n.additions instanceof Uint8Array))throw new TypeError("additions, when present, must be an instance of Uint8Array.");if(typeof t!="object")throw new TypeError("addSubtitleChunk's second argument (meta) must be an object.");if(bt(this,$a,Bl).call(this),!A(this,Bt).subtitles)throw new Error("No subtitle track declared.");t!=null&&t.decoderConfig&&(A(this,Bt).streaming?Wt(this,Qr,bt(this,sa,bo).call(this,t.decoderConfig.description)):bt(this,lo,nc).call(this,A(this,Qr),t.decoderConfig.description));let i=bt(this,Ya,Nl).call(this,n.body,"key",e??n.timestamp,tc,n.duration,n.additions);Wt(this,ec,i.timestamp),A(this,Gs).push(i),bt(this,Xa,Fl).call(this),bt(this,Ws,Gr).call(this)}finalize(){if(A(this,oo))throw new Error("Cannot finalize a muxer more than once.");for(;A(this,rs).length>0;)bt(this,gi,ki).call(this,A(this,rs).shift(),!0);for(;A(this,as).length>0;)bt(this,gi,ki).call(this,A(this,as).shift(),!0);for(;A(this,Gs).length>0&&A(this,Gs)[0].timestamp<=A(this,ea);)bt(this,gi,ki).call(this,A(this,Gs).shift(),!1);if(A(this,Mi)&&bt(this,ic,Dd).call(this),A(this,wt).writeEBML(A(this,ta)),!A(this,Bt).streaming){let n=A(this,wt).pos,t=A(this,wt).pos-A(this,Xs,Wr);A(this,wt).seek(A(this,wt).offsets.get(A(this,So))+4),A(this,wt).writeEBMLVarInt(t,b0),A(this,Vr).data=new _d(A(this,ea)),A(this,wt).seek(A(this,wt).offsets.get(A(this,Vr))),A(this,wt).writeEBML(A(this,Vr)),A(this,Oi).data[0].data[1].data=A(this,wt).offsets.get(A(this,ta))-A(this,Xs,Wr),A(this,Oi).data[1].data[1].data=A(this,wt).offsets.get(A(this,Mo))-A(this,Xs,Wr),A(this,Oi).data[2].data[1].data=A(this,wt).offsets.get(A(this,ga))-A(this,Xs,Wr),A(this,wt).seek(A(this,wt).offsets.get(A(this,Oi))),A(this,wt).writeEBML(A(this,Oi)),A(this,wt).seek(n)}bt(this,Ws,Gr).call(this),A(this,wt).finalize(),Wt(this,oo,!0)}};Bt=new WeakMap;wt=new WeakMap;So=new WeakMap;Mo=new WeakMap;Oi=new WeakMap;ga=new WeakMap;Vr=new WeakMap;er=new WeakMap;_a=new WeakMap;ys=new WeakMap;Qr=new WeakMap;ta=new WeakMap;Mi=new WeakMap;Do=new WeakMap;ea=new WeakMap;rs=new WeakMap;as=new WeakMap;Gs=new WeakMap;ro=new WeakMap;ao=new WeakMap;na=new WeakMap;ia=new WeakMap;ec=new WeakMap;Eo=new WeakMap;oo=new WeakMap;Eu=new WeakSet;T0=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof yc))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(typeof n.video.codec!="string")throw new TypeError(`Invalid video codec: ${n.video.codec}. Must be a string.`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);if(n.video.frameRate!==void 0&&(!Number.isFinite(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive number.`);if(n.video.alpha!==void 0&&typeof n.video.alpha!="boolean")throw new TypeError(`Invalid video alpha: ${n.video.alpha}. Must be a boolean.`)}if(n.audio){if(typeof n.audio.codec!="string")throw new TypeError(`Invalid audio codec: ${n.audio.codec}. Must be a string.`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`);if(n.audio.bitDepth!==void 0&&(!Number.isInteger(n.audio.bitDepth)||n.audio.bitDepth<=0))throw new TypeError(`Invalid audio bit depth: ${n.audio.bitDepth}. Must be a positive integer.`)}if(n.subtitles&&typeof n.subtitles.codec!="string")throw new TypeError(`Invalid subtitles codec: ${n.subtitles.codec}. Must be a string.`);if(n.type!==void 0&&!["webm","matroska"].includes(n.type))throw new TypeError(`Invalid type: ${n.type}. Must be 'webm' or 'matroska'.`);if(n.firstTimestampBehavior&&!Kb.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(n.streaming!==void 0&&typeof n.streaming!="boolean")throw new TypeError(`Invalid streaming option: ${n.streaming}. Must be a boolean.`)};bu=new WeakSet;A0=function(){A(this,wt)instanceof Po&&A(this,wt).target.options.onHeader&&A(this,wt).startTrackingWrites(),bt(this,Sd,C0).call(this),A(this,Bt).streaming||bt(this,bd,D0).call(this),bt(this,wd,L0).call(this),bt(this,Md,R0).call(this),bt(this,Ed,P0).call(this),A(this,Bt).streaming||(bt(this,xc,Td).call(this),bt(this,Sc,Ad).call(this)),bt(this,Cd,I0).call(this),bt(this,Ws,Gr).call(this)};Sd=new WeakSet;C0=function(){let n={id:440786851,data:[{id:17030,data:1},{id:17143,data:1},{id:17138,data:4},{id:17139,data:8},{id:17026,data:A(this,Bt).type??"webm"},{id:17031,data:2},{id:17029,data:2}]};A(this,wt).writeEBML(n)};Md=new WeakSet;R0=function(){Wt(this,_a,{id:236,size:4,data:new Uint8Array(so)}),Wt(this,ys,{id:236,size:4,data:new Uint8Array(so)}),Wt(this,Qr,{id:236,size:4,data:new Uint8Array(so)})};Ed=new WeakSet;P0=function(){Wt(this,er,{id:21936,data:[{id:21937,data:2},{id:21946,data:2},{id:21947,data:2},{id:21945,data:0}]})};bd=new WeakSet;D0=function(){const n=new Uint8Array([28,83,187,107]),t=new Uint8Array([21,73,169,102]),e=new Uint8Array([22,84,174,107]);Wt(this,Oi,{id:290298740,data:[{id:19899,data:[{id:21419,data:n},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:t},{id:21420,size:5,data:0}]},{id:19899,data:[{id:21419,data:e},{id:21420,size:5,data:0}]}]})};wd=new WeakSet;L0=function(){let n={id:17545,data:new _d(0)};Wt(this,Vr,n);let t={id:357149030,data:[{id:2807729,data:1e6},{id:19840,data:Ap},{id:22337,data:Ap},A(this,Bt).streaming?null:n]};Wt(this,Mo,t)};xc=new WeakSet;Td=function(){let n={id:374648427,data:[]};Wt(this,ga,n),A(this,Bt).video&&n.data.push({id:174,data:[{id:215,data:ma},{id:29637,data:ma},{id:131,data:$b},{id:134,data:A(this,Bt).video.codec},A(this,_a),A(this,Bt).video.frameRate?{id:2352003,data:1e9/A(this,Bt).video.frameRate}:null,{id:224,data:[{id:176,data:A(this,Bt).video.width},{id:186,data:A(this,Bt).video.height},A(this,Bt).video.alpha?{id:21440,data:1}:null,A(this,er)]}]}),A(this,Bt).audio&&(Wt(this,ys,A(this,Bt).streaming?A(this,ys)||null:{id:236,size:4,data:new Uint8Array(so)}),n.data.push({id:174,data:[{id:215,data:xo},{id:29637,data:xo},{id:131,data:qb},{id:134,data:A(this,Bt).audio.codec},A(this,ys),{id:225,data:[{id:181,data:new f0(A(this,Bt).audio.sampleRate)},{id:159,data:A(this,Bt).audio.numberOfChannels},A(this,Bt).audio.bitDepth?{id:25188,data:A(this,Bt).audio.bitDepth}:null]}]})),A(this,Bt).subtitles&&n.data.push({id:174,data:[{id:215,data:tc},{id:29637,data:tc},{id:131,data:jb},{id:134,data:A(this,Bt).subtitles.codec},A(this,Qr)]})};Sc=new WeakSet;Ad=function(){let n={id:408125543,size:A(this,Bt).streaming?-1:b0,data:[A(this,Bt).streaming?null:A(this,Oi),A(this,Mo),A(this,ga)]};if(Wt(this,So,n),A(this,wt).writeEBML(n),A(this,wt)instanceof Po&&A(this,wt).target.options.onHeader){let{data:t,start:e}=A(this,wt).getTrackedWrites();A(this,wt).target.options.onHeader(t,e)}};Cd=new WeakSet;I0=function(){Wt(this,ta,{id:475249515,data:[]})};Ws=new WeakSet;Gr=function(){A(this,wt)instanceof xd&&A(this,wt).flush()};Xs=new WeakSet;Wr=function(){return A(this,wt).dataOffsets.get(A(this,So))};wu=new WeakSet;U0=function(n){if(n.decoderConfig){if(n.decoderConfig.colorSpace){let t=n.decoderConfig.colorSpace;if(Wt(this,Eo,t),A(this,er).data=[{id:21937,data:{rgb:1,bt709:1,bt470bg:5,smpte170m:6}[t.matrix]},{id:21946,data:{bt709:1,smpte170m:6,"iec61966-2-1":13}[t.transfer]},{id:21947,data:{bt709:1,bt470bg:5,smpte170m:6}[t.primaries]},{id:21945,data:[1,2][Number(t.fullRange)]}],!A(this,Bt).streaming){let e=A(this,wt).pos;A(this,wt).seek(A(this,wt).offsets.get(A(this,er))),A(this,wt).writeEBML(A(this,er)),A(this,wt).seek(e)}}n.decoderConfig.description&&(A(this,Bt).streaming?Wt(this,_a,bt(this,sa,bo).call(this,n.decoderConfig.description)):bt(this,lo,nc).call(this,A(this,_a),n.decoderConfig.description))}};Tu=new WeakSet;F0=function(n){if(n.type!=="key"||!A(this,Eo))return;let t=0;if(Fr(n.data,0,2)!==2)return;t+=2;let e=(Fr(n.data,t+1,t+2)<<1)+Fr(n.data,t+0,t+1);t+=2,e===3&&t++;let i=Fr(n.data,t+0,t+1);if(t++,i)return;let s=Fr(n.data,t+0,t+1);if(t++,s!==0)return;t+=2;let r=Fr(n.data,t+0,t+24);if(t+=24,r!==4817730)return;e>=2&&t++;let a={rgb:7,bt709:2,bt470bg:1,smpte170m:3}[A(this,Eo).matrix];Hb(n.data,t+0,t+3,a)};Xa=new WeakSet;Fl=function(){let n=Math.min(A(this,Bt).video?A(this,na):1/0,A(this,Bt).audio?A(this,ia):1/0),t=A(this,Gs);for(;t.length>0&&t[0].timestamp<=n;)bt(this,gi,ki).call(this,t.shift(),!A(this,Bt).video&&!A(this,Bt).audio)};Ya=new WeakSet;Nl=function(n,t,e,i,s,r){let a=bt(this,Rd,N0).call(this,e,i);return{data:n,additions:r,type:t,timestamp:a,duration:s,trackNumber:i}};Rd=new WeakSet;N0=function(n,t){let e=t===ma?A(this,na):t===xo?A(this,ia):A(this,ec);if(t!==tc){let i=t===ma?A(this,ro):A(this,ao);if(A(this,Bt).firstTimestampBehavior==="strict"&&e===-1&&n!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received ${n}). Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of the document, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
If you want to allow non-zero first timestamps, set firstTimestampBehavior: 'permissive'.
`);A(this,Bt).firstTimestampBehavior==="offset"&&(n-=i)}if(n<e)throw new Error(`Timestamps must be monotonically increasing (went from ${e} to ${n}).`);if(n<0)throw new Error(`Timestamps must be non-negative (received ${n}).`);return n};gi=new WeakSet;ki=function(n,t){A(this,Bt).streaming&&!A(this,ga)&&(bt(this,xc,Td).call(this),bt(this,Sc,Ad).call(this));let e=Math.floor(n.timestamp/1e3),i=e-A(this,Do),s=t&&n.type==="key"&&i>=1e3,r=i>=Zb;if((!A(this,Mi)||s||r)&&(bt(this,Pd,B0).call(this,e),i=0),i<0)return;let a=new Uint8Array(4),o=new DataView(a.buffer);if(o.setUint8(0,128|n.trackNumber),o.setInt16(1,i,!1),n.duration===void 0&&!n.additions){o.setUint8(3,+(n.type==="key")<<7);let l={id:163,data:[a,n.data]};A(this,wt).writeEBML(l)}else{let l=Math.floor(n.duration/1e3),c={id:160,data:[{id:161,data:[a,n.data]},n.duration!==void 0?{id:155,data:l}:null,n.additions?{id:30113,data:n.additions}:null]};A(this,wt).writeEBML(c)}Wt(this,ea,Math.max(A(this,ea),e))};sa=new WeakSet;bo=function(n){return{id:25506,size:4,data:new Uint8Array(n)}};lo=new WeakSet;nc=function(n,t){let e=A(this,wt).pos;A(this,wt).seek(A(this,wt).offsets.get(n));let i=6+t.byteLength,s=so-i;if(s<0){let r=t.byteLength+s;t instanceof ArrayBuffer?t=t.slice(0,r):t=t.buffer.slice(0,r),s=0}n=[bt(this,sa,bo).call(this,t),{id:236,size:4,data:new Uint8Array(s)}],A(this,wt).writeEBML(n),A(this,wt).seek(e)};Pd=new WeakSet;B0=function(n){A(this,Mi)&&bt(this,ic,Dd).call(this),A(this,wt)instanceof Po&&A(this,wt).target.options.onCluster&&A(this,wt).startTrackingWrites(),Wt(this,Mi,{id:524531317,size:A(this,Bt).streaming?-1:w0,data:[{id:231,data:n}]}),A(this,wt).writeEBML(A(this,Mi)),Wt(this,Do,n);let t=A(this,wt).offsets.get(A(this,Mi))-A(this,Xs,Wr);A(this,ta).data.push({id:187,data:[{id:179,data:n},A(this,Bt).video?{id:183,data:[{id:247,data:ma},{id:241,data:t}]}:null,A(this,Bt).audio?{id:183,data:[{id:247,data:xo},{id:241,data:t}]}:null]})};ic=new WeakSet;Dd=function(){if(!A(this,Bt).streaming){let n=A(this,wt).pos-A(this,wt).dataOffsets.get(A(this,Mi)),t=A(this,wt).pos;A(this,wt).seek(A(this,wt).offsets.get(A(this,Mi))+4),A(this,wt).writeEBMLVarInt(n,w0),A(this,wt).seek(t)}if(A(this,wt)instanceof Po&&A(this,wt).target.options.onCluster){let{data:n,start:t}=A(this,wt).getTrackedWrites();A(this,wt).target.options.onCluster(n,t,A(this,Do))}};$a=new WeakSet;Bl=function(){if(A(this,oo))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};new TextEncoder;const ni=1080,ii=1920,_i=30,Au=12e6,Cu=192e3,co=48e3;async function Qb(){if(typeof VideoEncoder<"u"&&typeof VideoFrame<"u"){const n=["avc1.64002a","avc1.4d002a","avc1.42002a","avc1.640028","avc1.4d0028","avc1.420028","avc1.42E01E"];for(const t of n)try{if((await VideoEncoder.isConfigSupported({codec:t,width:ni,height:ii,bitrate:Au,framerate:_i})).supported){let i=null;if(typeof AudioEncoder<"u")for(const s of["mp4a.40.2","opus"])try{if((await AudioEncoder.isConfigSupported({codec:s,sampleRate:co,numberOfChannels:2,bitrate:Cu})).supported){i=s;break}}catch{}return{container:"mp4",ext:"mp4",mime:"video/mp4",videoCodec:t,muxerVideoCodec:"avc",audioCodec:i,muxerAudioCodec:i==="mp4a.40.2"?"aac":i==="opus"?"opus":null,label:`MP4 (H.264${i?i==="mp4a.40.2"?" + AAC":" + Opus":""})`}}}catch{}for(const t of["vp09.00.40.08","vp09.00.10.08","vp8"])try{if((await VideoEncoder.isConfigSupported({codec:t,width:ni,height:ii,bitrate:Au,framerate:_i})).supported){let i=null;if(typeof AudioEncoder<"u")try{(await AudioEncoder.isConfigSupported({codec:"opus",sampleRate:co,numberOfChannels:2,bitrate:Cu})).supported&&(i="opus")}catch{}return{container:"webm",ext:"webm",mime:"video/webm",videoCodec:t,muxerVideoCodec:t.startsWith("vp09")?"V_VP9":"V_VP8",audioCodec:i,muxerAudioCodec:i?"A_OPUS":null,label:`WebM (${t.startsWith("vp09")?"VP9":"VP8"}${i?" + Opus":""})`}}}catch{}}return{container:"unsupported",ext:"mp4",mime:"video/mp4",label:"WebCodecs Unavailable"}}function tw(){const n=typeof VideoEncoder<"u"&&typeof VideoFrame<"u";return{mime:n?"video/mp4":"video/webm",ext:n?"mp4":"webm",label:n?"MP4 (H.264 fixed-step 30fps)":"WebM"}}async function ew(n,t,e){const i=Math.min(2,n.numberOfChannels),s=n.sampleRate,r=n.length,a=1024,o=n.getChannelData(0),l=i>1?n.getChannelData(1):o;for(let c=0;c<r;c+=a){const h=Math.min(a,r-c),u=new Float32Array(h*2);u.set(o.subarray(c,c+h),0),u.set(l.subarray(c,c+h),h);const d=new AudioData({format:"f32-planar",sampleRate:s,numberOfFrames:h,numberOfChannels:2,timestamp:Math.round(c/s*1e6),data:u});e.encode(d),d.close(),e.encodeQueueSize>16&&await new Promise(p=>setTimeout(p,0))}}class nw{constructor(t,e){this.renderer=t,this.scene=e,this.isRecording=!1,this.cancelRequested=!1,this.offscreen=document.createElement("canvas"),this.offscreen.width=ni,this.offscreen.height=ii,this.ctx=this.offscreen.getContext("2d"),this.lastResult=null}async start({duration:t=30,audioBuffer:e=null,prepareFrame:i=null,onTick:s=null,onStop:r=null,beforeRender:a=null,afterRender:o=null,cameraSource:l=null,autoDownload:c=!0}){if(this.isRecording)return null;const h=await Qb();if(h.container==="unsupported")return alert("This browser does not support WebCodecs fixed-step MP4 encoding. Please use Chrome, Edge, or Safari."),null;this.isRecording=!0,this.cancelRequested=!1,this.offscreen.width=ni,this.offscreen.height=ii;const u=this.renderer.getPixelRatio(),d=Math.max(1,Math.round(t*_i)),p=d/_i,g=1e6/_i,_=!!(e&&h.audioCodec&&h.muxerAudioCodec);let m,f;h.container==="mp4"?(f=new n0,m=new Ob({target:f,video:{codec:h.muxerVideoCodec,width:ni,height:ii},audio:_?{codec:h.muxerAudioCodec,sampleRate:co,numberOfChannels:2}:void 0,fastStart:"in-memory"})):(f=new m0,m=new Jb({target:f,video:{codec:h.muxerVideoCodec,width:ni,height:ii},audio:_?{codec:h.muxerAudioCodec,sampleRate:co,numberOfChannels:2}:void 0}));let y=null;const x=new VideoEncoder({output:(T,R)=>m.addVideoChunk(T,R),error:T=>{y=T,console.error("VideoEncoder error:",T)}});x.configure({codec:h.videoCodec,width:ni,height:ii,bitrate:Au,framerate:_i,latencyMode:"quality"});let v=null;_&&(v=new AudioEncoder({output:(T,R)=>m.addAudioChunk(T,R),error:T=>{y=T,console.error("AudioEncoder error:",T)}}),v.configure({codec:h.audioCodec,sampleRate:co,numberOfChannels:2,bitrate:Cu})),a&&a(),this.renderer.setPixelRatio(1),this.renderer.setSize(ni,ii,!1);const D=l.clone();D.aspect=ni/ii,D.updateProjectionMatrix();let w=0;try{for(let T=0;T<d&&!(this.cancelRequested||y);T++){const R=T/_i;let M="";if(i){const O=i(R,D);O&&O.captionWord&&(M=O.captionWord)}this.renderer.render(this.scene,D),this.ctx.drawImage(this.renderer.domElement,0,0,ni,ii),M&&Zm.drawOnCanvas(this.ctx,ni,ii,M);const S=Math.round(T*g),L=Math.round((T+1)*g)-S,z=new VideoFrame(this.offscreen,{timestamp:S,duration:L});for(x.encode(z,{keyFrame:T%_i===0}),z.close(),w++;x.encodeQueueSize>8&&!y&&!this.cancelRequested;)await new Promise(O=>setTimeout(O,4));s&&s(R,p,w,d),await new Promise(O=>setTimeout(O,0))}if(y)throw y;if(await x.flush(),x.close(),_&&v&&!this.cancelRequested)await ew(e,h.audioCodec,v),await v.flush(),v.close();else if(v)try{v.close()}catch{}if(!this.cancelRequested){m.finalize();const T=new Blob([f.buffer],{type:h.mime}),R=w/_i,M=R>0?T.size*8/(R*1e6):0;if(this.lastResult={blob:T,ext:h.ext,mime:h.mime,label:h.label,sizeBytes:T.size,frameCount:w,duration:R,fps:_i,measuredMbps:M},c){const S=URL.createObjectURL(T),L=document.createElement("a");L.href=S,L.download=`roblox-short-1080x1920-${Date.now()}.${h.ext}`,L.click(),setTimeout(()=>URL.revokeObjectURL(S),1e4)}return r&&r(this.lastResult),this.lastResult}return null}finally{this.isRecording=!1,this.cancelRequested=!1;try{x.state!=="closed"&&x.close()}catch{}try{v&&v.state!=="closed"&&v.close()}catch{}this.renderer.setPixelRatio(u),o&&o()}}stop(){this.isRecording&&(this.cancelRequested=!0)}}const iw="roblox-studio-web-autosave",Ss="scratch",Ld="latest",nr="roblox-studio-web:autosave-meta";function Id(){return new Promise((n,t)=>{const e=indexedDB.open(iw,1);e.onupgradeneeded=()=>{const i=e.result;i.objectStoreNames.contains(Ss)||i.createObjectStore(Ss)},e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function k0(n){const t=new Date().toISOString(),e={savedAt:t,snapshot:n};try{const i=await Id();return await new Promise((s,r)=>{const a=i.transaction(Ss,"readwrite");a.objectStore(Ss).put(e,Ld),a.oncomplete=()=>s(),a.onerror=()=>r(a.error)}),i.close(),localStorage.setItem(nr,JSON.stringify({savedAt:t})),t}catch(i){try{return localStorage.setItem(`${nr}:fallback`,JSON.stringify(e)),localStorage.setItem(nr,JSON.stringify({savedAt:t})),t}catch{return console.warn("Autosave failed:",i),null}}}function sw(){try{const n=localStorage.getItem(nr);return n?JSON.parse(n):null}catch{return null}}async function rw(){try{const n=await Id(),t=await new Promise((e,i)=>{const r=n.transaction(Ss,"readonly").objectStore(Ss).get(Ld);r.onsuccess=()=>e(r.result||null),r.onerror=()=>i(r.error)});if(n.close(),t)return t}catch{}try{const n=localStorage.getItem(`${nr}:fallback`);return n?JSON.parse(n):null}catch{return null}}async function sc(){try{localStorage.removeItem(nr),localStorage.removeItem(`${nr}:fallback`);const n=await Id();await new Promise((t,e)=>{const i=n.transaction(Ss,"readwrite");i.objectStore(Ss).delete(Ld),i.oncomplete=()=>t(),i.onerror=()=>e(i.error)}),n.close()}catch{}}function Cp(n,t,e){return new ht().copy(n).lerp(t,Math.max(0,Math.min(1,e)))}const rn={sunIntensity:2.2,sunColor:[1,.97,.9],sunElevationDeg:55,skyHorizon:[.55,.72,.92],skyTop:[.32,.55,.88],ambientIntensity:.45,fogDensity:.01,exposure:1},je={moonIntensity:1.85,moonColor:[.68,.78,1],moonElevationDeg:40,skyHorizon:[.22,.3,.5],skyTop:[.12,.18,.36],ambientIntensity:.92,fogDensity:.007,exposure:1.75,windowEmissive:1.1,neonEmissive:1.6},O0=["STREET","BUILDING","VEHICLE"];function aw(){const n=new Co(460,24,16),t=new qi({side:bn,depthWrite:!1,uniforms:{uHorizon:{value:new ht(...rn.skyHorizon)},uTop:{value:new ht(...rn.skyTop)}},vertexShader:`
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
    `}),e=new rt(n,t);return e.name="SkyGradientDome",e.userData={isSkyDome:!0},e}class ow{constructor({scene:t,renderer:e,sunLight:i,hemiLight:s,skyDome:r,workspace:a}){this.scene=t,this.renderer=e,this.sunLight=i,this.hemiLight=s,this.skyDome=r,this.workspace=a,this.mode="day",this.hour=14,this.fogEnabled=!0,this.groupOverrides={STREET:null,BUILDING:null,VEHICLE:null},this.lightOverrides=new Map,this.events=[],this.practicals=[],this.activePointLights=[],this._currentSunElevDeg=55,this._currentWindowEmissive=0,this._currentNeonEmissive=0,this._currentPracticalsDefaultOn=!1,this._eventCounter=1}get sunElevationDeg(){return this._currentSunElevDeg}computeAutoState(t){const e=(t%24+24)%24,i=(e-6)/12*Math.PI,r=Math.sin(i)*55,a=r<4,o=Math.max(0,Math.min(1,(r+4)/22)),l=Math.max(0,1-Math.abs(r-4)/14)*(r>-8?1:0),c=new ht(...rn.skyHorizon),h=new ht(...rn.skyTop),u=new ht(...je.skyHorizon),d=new ht(...je.skyTop),p=new ht(.86,.56,.36),g=Cp(u,c,o).lerp(p,l*.65),_=Cp(d,h,o),m=new ht(...rn.sunColor).lerp(new ht(1,.66,.38),l*.7),f=new ht(...je.moonColor),y=r>=2,x=y?Pn.lerp(.6,rn.sunIntensity,o):je.moonIntensity,v=y?m:f,D=y?Math.max(6,r):je.moonElevationDeg,w=(e-6)/12*Math.PI*.8-.6;return{sunElevDeg:r,isDayLight:y,lightIntensity:x,lightColor:v,lightElevDeg:D,azimuthRad:w,skyHorizon:g,skyTop:_,ambientIntensity:Pn.lerp(je.ambientIntensity,rn.ambientIntensity,o),fogDensity:Pn.lerp(je.fogDensity,rn.fogDensity,o),exposure:Pn.lerp(je.exposure,rn.exposure,o),practicalsOn:a,windowEmissive:a?je.windowEmissive:0,neonEmissive:a?je.neonEmissive:0}}applyDay(){this.mode="day",this.hour=13,this.groupOverrides={STREET:null,BUILDING:null,VEHICLE:null},this._applyPresetValues({sunElevDeg:rn.sunElevationDeg,isDayLight:!0,lightIntensity:rn.sunIntensity,lightColor:new ht(...rn.sunColor),lightElevDeg:rn.sunElevationDeg,azimuthRad:.68,skyHorizon:new ht(...rn.skyHorizon),skyTop:new ht(...rn.skyTop),ambientIntensity:rn.ambientIntensity,fogDensity:rn.fogDensity,exposure:rn.exposure,practicalsOn:!1,windowEmissive:0,neonEmissive:0})}applyNight(){this.mode="night",this.hour=22,this.groupOverrides={STREET:null,BUILDING:null,VEHICLE:null},this._applyPresetValues({sunElevDeg:-35,isDayLight:!1,lightIntensity:je.moonIntensity,lightColor:new ht(...je.moonColor),lightElevDeg:je.moonElevationDeg,azimuthRad:-.9,skyHorizon:new ht(...je.skyHorizon),skyTop:new ht(...je.skyTop),ambientIntensity:je.ambientIntensity,fogDensity:je.fogDensity,exposure:je.exposure,practicalsOn:!0,windowEmissive:je.windowEmissive,neonEmissive:je.neonEmissive})}applyHour(t){this.mode="auto",this.hour=Math.max(0,Math.min(24,Number(t)||0));const e=this.computeAutoState(this.hour);return this._applyPresetValues(e),e}_applyPresetValues(t){var s,r;this._currentSunElevDeg=t.sunElevDeg,this._currentPracticalsDefaultOn=t.practicalsOn,this._currentWindowEmissive=t.windowEmissive,this._currentNeonEmissive=t.neonEmissive,(r=(s=this.skyDome)==null?void 0:s.material)!=null&&r.uniforms&&(this.skyDome.material.uniforms.uHorizon.value.copy(t.skyHorizon),this.skyDome.material.uniforms.uTop.value.copy(t.skyTop)),this.scene.background=t.skyHorizon.clone(),this.fogEnabled?this.scene.fog=new Ao(t.skyHorizon.getHex(),t.fogDensity):this.scene.fog=null;const e=95,i=Pn.degToRad(t.lightElevDeg);this.sunLight.position.set(Math.cos(i)*Math.sin(t.azimuthRad)*e,Math.sin(i)*e,Math.cos(i)*Math.cos(t.azimuthRad)*e),this.sunLight.intensity=t.lightIntensity,this.sunLight.color.copy(t.lightColor),this.sunLight.castShadow=!0,this.hemiLight.color.copy(t.skyHorizon),this.hemiLight.groundColor.copy(t.skyHorizon).multiplyScalar(.55),this.hemiLight.intensity=t.ambientIntensity,this.renderer.toneMappingExposure=t.exposure,this.applyPracticalStates()}scanPracticals(){const t=[];let e=1;return this.workspace.traverse(i=>{var f,y,x,v,D,w,T,R;if(!i.isMesh)return;const s=(i.name||"").toLowerCase(),r=(((f=i.parent)==null?void 0:f.name)||"").toLowerCase(),a=((y=i.userData)==null?void 0:y.materialType)||"";let o=((x=i.userData)==null?void 0:x.practicalGroup)||null,l=!1,c=a==="Neon",h=!!((v=i.userData)!=null&&v.isPractical);if(h?l=!!((D=i.userData)!=null&&D.isWindowPractical)||s.includes("window")||s.includes("glass"):r.includes("streetlight")&&s.includes("bulb")||r.includes("lamp")&&s.includes("bulb")||r.includes("trafficlight")&&(s==="red"||s==="yellow"||s==="green")?(h=!0,o="STREET"):s.includes("headlight")||s.includes("taillight")||(r.includes("car")||r.includes("bus"))&&c?(h=!0,o="VEHICLE"):(s.includes("window")||s.includes("glassfront")||s.includes("entranceglass")||s.includes("siren")||s.includes("bulb")||c)&&(h=!0,o="BUILDING",l=s.includes("window")||s.includes("glass")),!h)return;const u=((w=i.userData)==null?void 0:w.practicalColor)||((T=i.userData)==null?void 0:T.brickColor)||"#FFF3B0",d=((R=i.userData)==null?void 0:R.practicalId)||`${o.toLowerCase()}_${r||"root"}_${i.name}_${e++}`;i.userData.practicalId=d,i.userData.isPractical=!0,i.userData.practicalGroup=o,i.userData.practicalColor=u,i.userData.isWindowPractical=l,i.material&&!i.userData._matCloned&&(i.material=i.material.clone(),i.userData._matCloned=!0);const p=o==="STREET"&&(s.includes("bulb")||r.includes("lamp")||r.includes("light"));let g=i.userData._pointLightRef||null;!l&&!g&&(g=new OM(new ht(u),0,12,2),g.castShadow=!1,g.visible=!1,i.add(g),i.userData._pointLightRef=g);let _=i.userData._poolLightRef||null;if(p&&!_){_=new BM(new ht(u),0,26,Math.PI*.34,.55,1),_.position.set(0,-.25,0),_.castShadow=!1,_.visible=!1;const M=new Ie;M.position.set(0,-14,0),i.add(M),_.target=M,i.add(_),i.userData._poolLightRef=_}const m=i.parent&&i.parent!==this.workspace?`${i.parent.name} · ${i.name}`:i.name;t.push({id:d,label:m,group:o,mesh:i,baseColor:u,isWindow:l,isNeon:c,isStreetLampBulb:p,pointLight:g,poolLight:_})}),this.practicals=t,this.applyPracticalStates(this._lastEvalTime??null),this.practicals}getEffectiveState(t,e=null){let i=this._currentPracticalsDefaultOn;this.groupOverrides[t.group]!==null&&this.groupOverrides[t.group]!==void 0&&(i=this.groupOverrides[t.group]);const s=this.lightOverrides.get(t.id);if(s&&s.on!==null&&s.on!==void 0&&(i=s.on),e!==null&&this.events.length>0){const a=[...this.events].sort((o,l)=>o.time-l.time);for(const o of a)o.time<=e+.001&&(o.targetType==="group"&&o.targetId===t.group||o.targetType==="light"&&o.targetId===t.id)&&(i=o.state)}const r=(s==null?void 0:s.intensity)!==void 0?s.intensity:1.2;return{on:i,intensity:r}}applyPracticalStates(t=null){var e,i;t!==null&&(this._lastEvalTime=t);for(const s of this.practicals){const{on:r,intensity:a}=this.getEffectiveState(s,t),o=s.mesh.material;if(o)if(r){const l=new ht(s.baseColor);if(s.isWindow){const c=new ht(1,.86,.56);o.color.copy(c),o.emissive=c,o.emissiveIntensity=Math.max(.4,Math.min(1.6,this._currentWindowEmissive||1)),o.roughness=.1,o.opacity=.85}else o.color.copy(l),o.emissive=l,o.emissiveIntensity=1.6,o.roughness=.25;o.needsUpdate=!0,s.pointLight&&(s.pointLight.color.copy(l),s.pointLight.intensity=a,s.pointLight.distance=12,s.pointLight.decay=2,s.pointLight.visible=a>.01),s.poolLight&&(s.poolLight.color.copy(l),s.poolLight.intensity=a*32,s.poolLight.visible=a>.01)}else o.emissive&&(o.emissive.setHex(0),o.emissiveIntensity=0),s.isWindow?(o.color.set(((e=s.mesh.userData)==null?void 0:e.brickColor)||"#9CB8D4"),o.roughness=.1,o.opacity=((i=s.mesh.userData)==null?void 0:i.transparency)!==void 0?Math.max(.15,1-s.mesh.userData.transparency):.35):(o.color.set("#B8BDC4"),o.roughness=.4),o.needsUpdate=!0,s.pointLight&&(s.pointLight.intensity=0,s.pointLight.visible=!1),s.poolLight&&(s.poolLight.intensity=0,s.poolLight.visible=!1)}}setGroupOverride(t,e){O0.includes(t)&&(this.groupOverrides[t]=e,this.applyPracticalStates(this._lastEvalTime??null))}setLightOverride(t,e={}){const i=this.lightOverrides.get(t)||{on:null,intensity:1.2};e.on!==void 0&&(i.on=e.on),e.intensity!==void 0&&(i.intensity=Math.max(0,Math.min(4,Number(e.intensity)||0))),this.lightOverrides.set(t,i),this.applyPracticalStates(this._lastEvalTime??null)}addEvent(t,e,i,s){const r=Number(Math.max(0,i).toFixed(2)),a=this.events.findIndex(l=>l.targetType===t&&l.targetId===e&&Math.abs(l.time-r)<.05),o={id:`lev_${Date.now()}_${this._eventCounter++}`,targetType:t,targetId:e,time:r,state:!!s};return a>=0?this.events[a]=o:(this.events.push(o),this.events.sort((l,c)=>l.time-c.time)),this.applyPracticalStates(r),o}deleteEvent(t){const e=this.events.findIndex(i=>i.id===t);return e>=0?(this.events.splice(e,1),this.applyPracticalStates(),!0):!1}serialize(){const t={};for(const[e,i]of this.lightOverrides.entries())t[e]={...i};return{mode:this.mode,hour:this.hour,fogEnabled:this.fogEnabled,groupOverrides:{...this.groupOverrides},lightOverrides:t,events:this.events.map(e=>({...e}))}}deserialize(t){t&&(this.fogEnabled=t.fogEnabled!==void 0?!!t.fogEnabled:!0,this.groupOverrides=t.groupOverrides?{...t.groupOverrides}:{STREET:null,BUILDING:null,VEHICLE:null},this.lightOverrides=new Map,t.lightOverrides&&Object.entries(t.lightOverrides).forEach(([e,i])=>{this.lightOverrides.set(e,{...i})}),this.events=Array.isArray(t.events)?t.events.map(e=>({...e})):[],t.mode==="night"?this.applyNight():t.mode==="auto"?this.applyHour(t.hour??14):this.applyDay())}}const We={torso:{front:[196,64,120,120],back:[380,64,120,120],left:[132,64,60,120],right:[318,64,60,120],top:[196,12,120,48],bottom:[196,188,120,48]},leftArm:{front:[24,290,56,120],back:[84,290,56,120],left:[144,290,48,120],right:[196,290,48,120],top:[24,246,56,40],bottom:[24,414,56,40]},rightArm:{front:[268,290,56,120],back:[328,290,56,120],left:[388,290,48,120],right:[440,290,48,120],top:[268,246,56,40],bottom:[268,414,56,40]}},Rn={leftLeg:{front:[24,80,56,140],back:[84,80,56,140],left:[144,80,48,140],right:[196,80,48,140],top:[24,34,56,42],bottom:[24,224,56,42]},rightLeg:{front:[268,80,56,140],back:[328,80,56,140],left:[388,80,48,140],right:[440,80,48,140],top:[268,34,56,42],bottom:[268,224,56,42]}};function Ru(n,t,e=512){const i=n.attributes.uv;if(!i||i.count<24)return n;const s=["right","left","top","bottom","front","back"];for(let r=0;r<6;r++){const a=t[s[r]];if(!a)continue;const[o,l,c,h]=a,u=o/e,d=(o+c)/e,p=1-l/e,g=1-(l+h)/e,_=r*4;i.setXY(_+0,u,p),i.setXY(_+1,d,p),i.setXY(_+2,u,g),i.setXY(_+3,d,g)}return i.needsUpdate=!0,n}function lw(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d");t.fillStyle="#E8E8E4",t.fillRect(0,0,512,512);const e=([i,s,r,a],o,l,c="#141417")=>{t.fillStyle=o,t.fillRect(i,s,r,a),t.strokeStyle="#141417",t.lineWidth=3,t.strokeRect(i,s,r,a),t.fillStyle=c,t.font=r<60?"bold 11px sans-serif":"bold 14px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(l,i+r/2,s+a/2)};return e(We.torso.front,"#D98245","TORSO F"),e(We.torso.back,"#C9753C","TORSO B"),e(We.torso.left,"#B96B35","L"),e(We.torso.right,"#B96B35","R"),e(We.torso.top,"#D98245","TOP"),e(We.torso.bottom,"#B96B35","BOT"),e(We.leftArm.front,"#4A83BD","LA F","#F0F0EB"),e(We.leftArm.back,"#3E6E9E","LA B","#F0F0EB"),e(We.leftArm.left,"#36618C","L","#F0F0EB"),e(We.leftArm.right,"#36618C","R","#F0F0EB"),e(We.leftArm.top,"#4A83BD","T","#F0F0EB"),e(We.leftArm.bottom,"#E6E4DE","HAND"),e(We.rightArm.front,"#4A83BD","RA F","#F0F0EB"),e(We.rightArm.back,"#3E6E9E","RA B","#F0F0EB"),e(We.rightArm.left,"#36618C","L","#F0F0EB"),e(We.rightArm.right,"#36618C","R","#F0F0EB"),e(We.rightArm.top,"#4A83BD","T","#F0F0EB"),e(We.rightArm.bottom,"#E6E4DE","HAND"),n.toDataURL("image/png")}function cw(){const n=document.createElement("canvas");n.width=512,n.height=512;const t=n.getContext("2d");t.fillStyle="#E8E8E4",t.fillRect(0,0,512,512);const e=([i,s,r,a],o,l)=>{t.fillStyle=o,t.fillRect(i,s,r,a),t.strokeStyle="#141417",t.lineWidth=3,t.strokeRect(i,s,r,a),t.fillStyle="#F0F0EB",t.font=r<60?"bold 11px sans-serif":"bold 14px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(l,i+r/2,s+a/2)};return e(Rn.leftLeg.front,"#2E4F7C","LL F"),e(Rn.leftLeg.back,"#264268","LL B"),e(Rn.leftLeg.left,"#1F3656","L"),e(Rn.leftLeg.right,"#1F3656","R"),e(Rn.leftLeg.top,"#2E4F7C","T"),e(Rn.leftLeg.bottom,"#1C1E22","SHOE"),e(Rn.rightLeg.front,"#2E4F7C","RL F"),e(Rn.rightLeg.back,"#264268","RL B"),e(Rn.rightLeg.left,"#1F3656","L"),e(Rn.rightLeg.right,"#1F3656","R"),e(Rn.rightLeg.top,"#2E4F7C","T"),e(Rn.rightLeg.bottom,"#1C1E22","SHOE"),n.toDataURL("image/png")}function hw(){const n=document.createElement("canvas");n.width=256,n.height=256;const t=n.getContext("2d");return t.clearRect(0,0,256,256),t.fillStyle="#111111",t.beginPath(),t.ellipse(86,102,12,22,0,0,Math.PI*2),t.ellipse(170,102,12,22,0,0,Math.PI*2),t.fill(),t.strokeStyle="#111111",t.lineWidth=12,t.lineCap="round",t.beginPath(),t.arc(128,134,48,.2*Math.PI,.8*Math.PI),t.stroke(),n.toDataURL("image/png")}function uw(n,t){const e=document.createElement("a");e.href=n,e.download=t,e.click()}function Ud(n,t){new UM().load(n,i=>{i.colorSpace=Ye,i.anisotropy=4,t(i)})}function z0(n,t){var e;!((e=n==null?void 0:n.userData)!=null&&e.isR6Rig)||!t||(n.userData.customShirtDataUrl=t,Ud(t,i=>{const{Torso:s,LeftArm:r,RightArm:a}=n.userData.limbs;if(s){const l=new me(2,2,1);Ru(l,We.torso,512),s.geometry.dispose(),s.geometry=l,s.material=new Mn({map:i,roughness:.28,metalness:0})}const o=(l,c)=>{if(!l)return;const h=l.children.find(d=>{var p;return d.isMesh&&!((p=d.userData)!=null&&p.isHairMesh)});if(!h)return;const u=new me(1,2,1);Ru(u,c,512),h.geometry.dispose(),h.geometry=u,h.material=new Mn({map:i,roughness:.28,metalness:0})};o(r,We.leftArm),o(a,We.rightArm)}))}function H0(n,t){var e;!((e=n==null?void 0:n.userData)!=null&&e.isR6Rig)||!t||(n.userData.customPantsDataUrl=t,Ud(t,i=>{const{LeftLeg:s,RightLeg:r}=n.userData.limbs,a=(o,l)=>{if(!o)return;const c=o.children.find(u=>u.isMesh);if(!c)return;const h=new me(1,2,1);Ru(h,l,512),c.geometry.dispose(),c.geometry=h,c.material=new Mn({map:i,roughness:.28,metalness:0})};a(s,Rn.leftLeg),a(r,Rn.rightLeg)}))}function V0(n,t){var e;!((e=n==null?void 0:n.userData)!=null&&e.isR6Rig)||!t||(n.userData.customFaceDataUrl=t,Ud(t,i=>{const s=n.userData.faceDecalMesh;s&&(s.material.map=i,s.material.needsUpdate=!0)}))}const Le=3.57;function Rp(n,t,e,i,s,r=0){const a=B("Block",{name:`Sign_${n}`,size:i,color:t,material:"SmoothPlastic",position:s});a.rotation.y=r;const o=new rt(new bi(.96,.9),new fr({map:nd(n,t,e)}));return o.position.z=.52,a.add(o),a.userData.isPractical=!0,a.userData.practicalGroup="BUILDING",a.userData.practicalColor=e,a}function di(n,t,e,i,s,r,a,o=1){const l=new te;l.name=t,l.position.set(s,r,a),l.userData={isRobloxObject:!0,className:"Model"};const c="#504C47",h=B("Block",{name:`${t}_Glass`,size:[.22,i,e],color:"#9CB8D4",material:"Glass",transparency:.62,position:[0,0,0]});h.userData.isPractical=!0,h.userData.practicalGroup="BUILDING",h.userData.isWindowPractical=!0,h.userData.practicalColor="#FFE29E",l.add(h);const u=.32,d=.42,p=o*.14;l.add(B("Block",{name:"FrameTop",size:[d,u,e+u*2],color:c,material:"SmoothPlastic",position:[p,i/2+u/2,0]})),l.add(B("Block",{name:"FrameSill",size:[d+.25,u+.08,e+u*2+.3],color:"#635E58",material:"SmoothPlastic",position:[p+o*.1,-i/2-u/2,0]})),l.add(B("Block",{name:"FrameL",size:[d,i,u],color:c,material:"SmoothPlastic",position:[p,0,-e/2-u/2]})),l.add(B("Block",{name:"FrameR",size:[d,i,u],color:c,material:"SmoothPlastic",position:[p,0,e/2+u/2]})),l.add(B("Block",{name:"MullionV",size:[.28,i,.18],color:c,material:"SmoothPlastic",position:[o*.1,0,0]})),l.add(B("Block",{name:"MullionH",size:[.28,.18,e],color:c,material:"SmoothPlastic",position:[o*.1,0,0]})),n.add(l)}function Ua(n,t,e,i,s,r,a,o=1){const l=new te;l.name=t,l.position.set(r,0,a),l.userData={isRobloxObject:!0,className:"Model"};const c="#47433E",h=o*.18;l.add(B("Block",{name:"Step",size:[1.8,.45,e+1.4],color:"#787570",material:"SmoothPlastic",position:[o*.75,.22,0]})),l.add(B("Block",{name:"DoorSlab",size:[.28,i,e],color:s,material:"SmoothPlastic",position:[h*.6,i/2+.35,0]})),l.add(B("Block",{name:"DoorTop",size:[.46,.42,e+.84],color:c,material:"SmoothPlastic",position:[h,i+.56,0]})),l.add(B("Block",{name:"DoorJambL",size:[.46,i+.4,.42],color:c,material:"SmoothPlastic",position:[h,i/2+.35,-e/2-.21]})),l.add(B("Block",{name:"DoorJambR",size:[.46,i+.4,.42],color:c,material:"SmoothPlastic",position:[h,i/2+.35,e/2+.21]})),l.add(B("Block",{name:"Handle",size:[.22,.28,.22],color:"#C9B472",material:"Metal",position:[h+o*.12,i*.48+.35,e*.34]})),n.add(l)}function Fa(n,t,e,i,s=2,r="#615B54"){n.add(B("Block",{name:"BasePlinth",size:[t+.5,1.1,e+.5],color:"#58534E",material:"SmoothPlastic",position:[0,.55,0]})),n.add(B("Block",{name:"RoofTrim",size:[t+.9,.9,e+.9],color:r,material:"SmoothPlastic",position:[0,i+.35,0]}));for(let a=1;a<s;a++){const o=i/s*a;n.add(B("Block",{name:`StoreyLine_${a}`,size:[t+.6,.55,e+.6],color:r,material:"SmoothPlastic",position:[0,o,0]}))}}function dw(n,t,e=0,i=1){const s=new te;s.name=`StreetLamp_${i}`,s.position.set(n,0,t),s.rotation.y=e,s.userData={isRobloxObject:!0,className:"Model"};const r=10.5,a=B("Block",{name:"Base",size:[1.1,.9,1.1],color:"#3E4147",material:"Metal",position:[0,.45,0]}),o=B("Cylinder",{name:"Pole",size:[.46,r,.46],color:"#4A4D52",material:"Metal",position:[0,r/2,0]}),l=B("Block",{name:"Arm",size:[.42,.42,3],color:"#4A4D52",material:"Metal",position:[0,r-.25,1.3]}),c=B("Block",{name:"Hood",size:[1.35,.28,1.8],color:"#36393F",material:"Metal",position:[0,r-.42,2.55]}),h=B("Block",{name:"Bulb",size:[1,.36,1.35],color:"#B8BDC4",material:"SmoothPlastic",position:[0,r-.68,2.55]});return h.userData.isPractical=!0,h.userData.practicalGroup="STREET",h.userData.practicalColor="#FFE4A1",s.add(a,o,l,c,h),s}function Pp(n,t,e=1){const i=new te;i.name=`Hydrant_${e}`,i.position.set(n,.25,t),i.userData={isRobloxObject:!0,className:"Model"};const s=B("Cylinder",{name:"Body",size:[1,2.4,1],color:"#B54A42",material:"SmoothPlastic",position:[0,1.2,0]}),r=B("Cylinder",{name:"Cap",size:[1.2,.45,1.2],color:"#9E3E37",material:"SmoothPlastic",position:[0,2.55,0]});return i.add(s,r),i}function fw(n,t,e=1){const i=new te;i.name=`ParkingSign_${e}`,i.position.set(n,.25,t),i.userData={isRobloxObject:!0,className:"Model"};const s=B("Cylinder",{name:"Pole",size:[.22,7.5,.22],color:"#5A5E63",material:"Metal",position:[0,3.75,0]}),r=B("Block",{name:"Plate",size:[1.6,2.1,.16],color:"#4A76A8",material:"SmoothPlastic",position:[0,7.5,0]});return i.add(s,r),i}function fh(n,t,e=1){const i=new te;i.name=`StreetBin_${e}`,i.position.set(n,.25,t),i.userData={isRobloxObject:!0,className:"Model"};const s=B("Block",{name:"Body",size:[1.8,2.8,1.8],color:"#4F5A4E",material:"SmoothPlastic",position:[0,1.4,0]}),r=B("Block",{name:"Lid",size:[1.95,.35,1.95],color:"#3E473D",material:"SmoothPlastic",position:[0,2.95,0]});return i.add(s,r),i}function pw(n,t,e,i=1){const s=new te;s.name=`ParkedCar_${i}`,s.position.set(n,0,t),s.userData={isRobloxObject:!0,className:"Model"};const r=4.2*Le,a=1.9*Le,o=B("Block",{name:"Chassis",size:[a,2,r],color:e,material:"Metal",position:[0,1.9,0]}),l=B("Block",{name:"Cabin",size:[a*.88,2.1,r*.5],color:"#9CB8D4",material:"Glass",transparency:.65,position:[0,3.9,-.5]}),c=B("Block",{name:"Roof",size:[a*.9,.35,r*.48],color:e,material:"Metal",position:[0,5.05,-.5]}),h=B("Block",{name:"Headlight_L",size:[1.1,.6,.25],color:"#B8BDC4",material:"SmoothPlastic",position:[-a*.3,2,r/2+.05]}),u=B("Block",{name:"Headlight_R",size:[1.1,.6,.25],color:"#B8BDC4",material:"SmoothPlastic",position:[a*.3,2,r/2+.05]});return[h,u].forEach(d=>{d.userData.isPractical=!0,d.userData.practicalGroup="VEHICLE",d.userData.practicalColor="#FFF2C2"}),s.add(o,l,c,h,u),[[-a*.48,1,r*.3],[a*.48,1,r*.3],[-a*.48,1,-r*.3],[a*.48,1,-r*.3]].forEach((d,p)=>{const g=B("Cylinder",{name:`Wheel_${p+1}`,size:[2,.8,2],color:"#1A1B1F",material:"SmoothPlastic",position:d});g.rotation.z=Math.PI/2,s.add(g)}),s}function mw(){const n=new te;n.name="StoryStreet",n.userData={isRobloxObject:!0,className:"Model",isSceneKit:!0};const t=43,e=11,i=214;n.add(B("Block",{name:"Road_Main",size:[t,.3,i],color:"#45464C",material:"SmoothPlastic",position:[0,0,0]})),n.add(B("Block",{name:"Road_TJunc_Far",size:[120,.3,t],color:"#45464C",material:"SmoothPlastic",position:[0,0,-i/2-t/2+1]})),n.add(B("Block",{name:"Road_TJunc_Near",size:[120,.3,t],color:"#45464C",material:"SmoothPlastic",position:[0,0,i/2+t/2-1]}));for(let c=-88;c<=88;c+=18)n.add(B("Block",{name:`Dash_${c}`,size:[.6,.04,6.5],color:"#CFCFC8",material:"SmoothPlastic",position:[0,.17,c]}));const s=-t/2-e/2,r=t/2+e/2;n.add(B("Block",{name:"Sidewalk_Left",size:[e,.5,i],color:"#94928D",material:"SmoothPlastic",position:[s,.05,0]})),n.add(B("Block",{name:"Sidewalk_Right",size:[e,.5,i],color:"#94928D",material:"SmoothPlastic",position:[r,.05,0]})),n.add(B("Block",{name:"Curb_Left",size:[.6,.56,i],color:"#A6A49E",material:"SmoothPlastic",position:[-t/2-.3,.08,0]})),n.add(B("Block",{name:"Curb_Right",size:[.6,.56,i],color:"#A6A49E",material:"SmoothPlastic",position:[t/2+.3,.08,0]}));for(let c=0;c<8;c++){const h=-t/2+3.2+c*5.2;n.add(B("Block",{name:`ZebraBar_${c+1}`,size:[3.2,.06,8],color:"#F0F0EB",material:"SmoothPlastic",position:[h,.18,-i/2+14]}))}const a=-t/2-e;{const c=6*Le,h=8*Le,u=6*Le,d=new te;d.name="CornerShop",d.position.set(a-c/2,.25,18),d.userData={isRobloxObject:!0,className:"Model"},d.add(B("Block",{name:"Body",size:[c,u,h],color:"#8F8173",material:"SmoothPlastic",position:[0,u/2,0]})),Fa(d,c,h,u,2,"#63594F"),Ua(d,"ShopDoor",3.8,5.5,"#4674B8",c/2+.05,0,1),[-8.8,8.8].forEach((p,g)=>{di(d,`ShopPane_${g+1}`,6.4,6.2,c/2+.06,4.9,p,1)}),di(d,"ShopPane_3",4.6,2.2,c/2+.06,7.6,0,1),[-8,0,8].forEach((p,g)=>{di(d,`ShopUpperWin_${g+1}`,4.4,4.2,c/2+.06,15.8,p,1)}),d.add(Rp("SHOP","#4674B8","#F0F0EB",[10.5,2.7,.5],[c/2+.55,11.4,0],Math.PI/2)),n.add(d)}{const c=5*Le,h=7*Le,u=5.6*Le,d=new te;d.name="RowHouse",d.position.set(a-c/2,.25,-16),d.userData={isRobloxObject:!0,className:"Model"},d.add(B("Block",{name:"Body",size:[c,u,h],color:"#7D6F63",material:"SmoothPlastic",position:[0,u/2,0]})),Fa(d,c,h,u,2,"#5A5047"),Ua(d,"RowDoor",3.6,5.5,"#9E463F",c/2+.05,-6.5,1),[[-5.5,14.5],[5.5,14.5],[.2,5.2],[7.2,5.2]].forEach(([p,g],_)=>{di(d,`Window_${_+1}`,4.4,4.6,c/2+.06,g,p,1)}),n.add(d)}{const h=6*Le,u=new te;u.name="EmptyLot",u.position.set(a-16/2,.25,-45),u.userData={isRobloxObject:!0,className:"Model"},u.add(B("Block",{name:"Ground",size:[16,.2,h],color:"#6E6659",material:"SmoothPlastic",position:[0,.1,0]})),u.add(B("Block",{name:"BackBrickWall",size:[.8,1.2*Le,h],color:"#734233",material:"SmoothPlastic",position:[-16/2+.4,.6*Le,0]})),u.add(B("Block",{name:"WallCap",size:[1.05,.35,h+.2],color:"#8A847A",material:"SmoothPlastic",position:[-16/2+.4,1.2*Le+.17,0]}));for(let d=0;d<6;d++)u.add(B("Block",{name:`WeedCard_${d+1}`,size:[.12,1.6,1.3],color:"#5A754E",material:"SmoothPlastic",position:[-2+d%3*3.5,.9,-6+Math.floor(d/3)*10]}));n.add(u)}{const c=6*Le,h=9*Le,u=6.4*Le,d=new te;d.name="PitchedHouse",d.position.set(a-c/2,.25,-80),d.userData={isRobloxObject:!0,className:"Model"},d.add(B("Block",{name:"Body",size:[c,u,h],color:"#948678",material:"SmoothPlastic",position:[0,u/2,0]})),Fa(d,c,h,u,2,"#6A5F55"),Ua(d,"HouseDoor",3.8,5.5,"#4B7A58",c/2+.05,0,1);const p=c/2+.8,g=Math.tan(Math.PI/6)*p,_=B("Wedge",{name:"Roof_Front_30deg",size:[h+1.6,g,p],color:"#5E5349",material:"SmoothPlastic",position:[p/2,u+g/2+.2,0]});_.rotation.y=Math.PI/2;const m=B("Wedge",{name:"Roof_Back_30deg",size:[h+1.6,g,p],color:"#5E5349",material:"SmoothPlastic",position:[-p/2,u+g/2+.2,0]});m.rotation.y=-Math.PI/2,d.add(_,m),[-9.2,9.2].forEach((f,y)=>{di(d,`Window_${y+1}`,4.8,4.6,c/2+.06,5.8,f,1),di(d,`UpperWin_${y+1}`,4.8,4.2,c/2+.06,15.8,f,1)}),n.add(d)}const o=t/2+e;{const c=7*Le,h=10*Le,u=4.2*Le,d=new te;d.name="Grocery",d.position.set(o+c/2,.25,24),d.userData={isRobloxObject:!0,className:"Model"},d.add(B("Block",{name:"Body",size:[c,u,h],color:"#877B6F",material:"SmoothPlastic",position:[0,u/2,0]})),Fa(d,c,h,u,1,"#5E554D");const p=1.5*Le;d.add(B("Block",{name:"Awning_Accent",size:[p,.75,h-2],color:"#548C62",material:"SmoothPlastic",position:[-c/2-p/2,9.2,0]})),di(d,"GroceryGlass",14,6.2,-c/2-.06,4.6,-2.5,-1),Ua(d,"GroceryDoor",4,5.5,"#548C62",-c/2-.05,9,-1),d.add(Rp("MARKET","#548C62","#F0F0EB",[12.5,2.7,.5],[-c/2-.55,12.6,0],-Math.PI/2)),n.add(d)}const l=["#4B688A","#8C524B","#5E7561"];for(let c=0;c<3;c++){const h=-12-c*(4.2*Le+5*Le*.45);n.add(pw(t/2-4.4,h,l[c],c+1))}{const c=8*Le,h=12*Le,u=9*Le,d=new te;d.name="ApartmentBlock",d.position.set(o+c/2,.25,-72),d.userData={isRobloxObject:!0,className:"Model"},d.add(B("Block",{name:"Body",size:[c,u,h],color:"#787169",material:"SmoothPlastic",position:[0,u/2,0]})),Fa(d,c,h,u,3,"#544F4A"),Ua(d,"AptDoor",4.2,5.5,"#B57B42",-c/2-.05,0,-1);for(let p=0;p<3;p++)for(let g=0;g<4;g++){const _=6.2+p*10.6;if(p===0&&(g===1||g===2))continue;const m=-h/2+5.5+g*((h-11)/3);di(d,`AptWin_${p+1}_${g+1}`,4.6,4.6,-c/2-.06,_,m,-1)}di(d,"AptWin_Foyer_1",3.4,2.2,-c/2-.06,8.2,-3.5,-1),di(d,"AptWin_Foyer_2",3.4,2.2,-c/2-.06,8.2,3.5,-1),n.add(d)}{const c=new te;c.name="BusStopShelter",c.position.set(o-4,.25,58),c.userData={isRobloxObject:!0,className:"Model"};const h=1.5*Le,u=3*Le;c.add(B("Block",{name:"Roof_Accent",size:[h,.45,u],color:"#4674B8",material:"SmoothPlastic",position:[0,8.2,0]})),c.add(B("Block",{name:"BackGlass",size:[.25,7.6,u-.5],color:"#9CB8D4",material:"Glass",transparency:.65,position:[h/2-.2,4,0]})),c.add(B("Block",{name:"Post_1",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[h/2-.2,4,-u/2+.3]})),c.add(B("Block",{name:"Post_2",size:[.35,8,.35],color:"#4A4D52",material:"Metal",position:[h/2-.2,4,u/2-.3]})),c.add(B("Block",{name:"Seat",size:[1.3,.35,u-2.2],color:"#8A7E70",material:"SmoothPlastic",position:[h/2-1.1,1.6,0]})),n.add(c)}for(let c=0;c<6;c++){const h=-90+c*36,u=c%2===0,d=u?-t/2-1.5:t/2+1.5;n.add(dw(d,h,u?Math.PI/2:-Math.PI/2,c+1))}[-60,-18,22,66].forEach((c,h)=>{n.add(B("Cylinder",{name:`Manhole_${h+1}`,size:[3.2,.08,3.2],color:"#52555E",material:"SmoothPlastic",position:[h%2===0?-6:6,.16,c]}))}),n.add(Pp(-t/2-2,38,1)),n.add(Pp(t/2+2,-34,2));for(let c=0;c<9;c++){const h=c<4,u=h?-70+c*44:-82+(c-4)*38,d=h?-t/2-2.2:t/2+2.2;n.add(fw(d,u,c+1))}{const c=new te;c.name="StreetBench_1",c.position.set(-t/2-6,.25,2),c.userData={isRobloxObject:!0,className:"Model"},c.add(B("Block",{name:"Seat",size:[1.8,.35,6],color:"#8A6B4F",material:"SmoothPlastic",position:[0,1.5,0]})),c.add(B("Block",{name:"Back",size:[.3,1.5,6],color:"#785D45",material:"SmoothPlastic",position:[-.8,2.3,0]})),c.add(B("Block",{name:"Leg_1",size:[1.6,1.5,.35],color:"#383A40",material:"Metal",position:[0,.75,-2.4]})),c.add(B("Block",{name:"Leg_2",size:[1.6,1.5,.35],color:"#383A40",material:"Metal",position:[0,.75,2.4]})),n.add(c)}return n.add(fh(-t/2-2.6,10,1)),n.add(fh(t/2+2.6,48,2)),n.add(fh(-t/2-2.6,-54,3)),n}let ho=1;function xs(n){return n?(n.userData||(n.userData={}),n.userData.placeId||(n.userData.placeId=`obj_${ho++}`),n.userData.placeId):null}function rc(n){var i,s,r,a;if(!n)return null;if((i=n.userData)!=null&&i.isRobloxLimb&&((s=n.userData)!=null&&s.parentRig))return{rootId:xs(n.userData.parentRig),limbName:n.name,childPath:null};const t=[];let e=n;for(;e&&e.parent&&e.parent!==we;){if((r=e.userData)!=null&&r.isRobloxLimb&&((a=e.userData)!=null&&a.parentRig))return{rootId:xs(e.userData.parentRig),limbName:e.name,childPath:t.length>0?t:null};t.unshift(e.name),e=e.parent}return!e||e.parent!==we?null:{rootId:xs(e),limbName:null,childPath:t.length>0?t:null}}function lr(n){var i,s;if(!n)return null;const t=we.children.find(r=>{var a;return((a=r.userData)==null?void 0:a.placeId)===n.rootId})||we.children.find(r=>r.name===n.rootId);if(!t)return null;let e=t;if(n.limbName&&((s=(i=t.userData)==null?void 0:i.limbs)!=null&&s[n.limbName])&&(e=t.userData.limbs[n.limbName]),Array.isArray(n.childPath)&&n.childPath.length>0)for(const r of n.childPath){const a=e.children.find(o=>o.name===r);if(!a)return null;e=a}return e}const ac=document.getElementById("studio-canvas"),cs=document.getElementById("viewport-wrapper"),Dn=new TM({canvas:ac,antialias:!0,preserveDrawingBuffer:!0});Dn.setPixelRatio(Math.min(window.devicePixelRatio,2));Dn.outputColorSpace=Ye;Dn.toneMapping=sm;Dn.toneMappingExposure=1;Dn.shadowMap.enabled=!0;Dn.shadowMap.type=nm;const Tn=new AM;Tn.background=new ht(.55,.72,.92);Tn.fog=new Ao(new ht(.55,.72,.92).getHex(),.01);const Ys=aw();Tn.add(Ys);const Ht=new Sn(60,16/9,.2,1e3);Ht.position.set(16,12,20);const Fd=new FM(new ht(.55,.72,.92),new ht(.32,.36,.42),.45);Tn.add(Fd);const _n=new HM(new ht(1,.97,.9),2.2);_n.position.set(45,75,35);_n.castShadow=!0;_n.shadow.mapSize.set(2048,2048);_n.shadow.bias=-5e-4;_n.shadow.normalBias=.02;_n.shadow.radius=1.2;_n.shadow.camera.near=5;_n.shadow.camera.far=260;const Mc=90;_n.shadow.camera.left=-Mc;_n.shadow.camera.right=Mc;_n.shadow.camera.top=Mc;_n.shadow.camera.bottom=-Mc;Tn.add(_n);const gw=zm(256,256,!0),_w=new Mn({color:"#635F62",map:gw,roughness:.72,metalness:.05}),Lo=new rt(new me(256,20,256),_w);Lo.position.set(0,-10,0);Lo.receiveShadow=!0;Lo.name="Baseplate";Lo.userData={isBaseplate:!0};Tn.add(Lo);const Ms=new VM(256,256,0,0);Ms.position.y=.01;Ms.material.opacity=.14;Ms.material.transparent=!0;Tn.add(Ms);const we=new te;we.name="Workspace";Tn.add(we);const Se=new XM(Ht,Dn.domElement);Se.enableDamping=!0;Se.dampingFactor=.12;Se.target.set(0,2.5,0);Se.mouseButtons={LEFT:null,MIDDLE:ms.PAN,RIGHT:ms.ROTATE};const hn=new sE(Ht,Dn.domElement);hn.setSpace("world");Tn.add(hn.getHelper());const Qt=new AE,ge=new _c,Re=new DE,ri=new Zm,Bn=new LE(50),ir=new nw(Dn,Tn),Pt=new ow({scene:Tn,renderer:Dn,sunLight:_n,hemiLight:Fd,skyDome:Ys,workspace:we});let wo=!1,et=null,xe=-1,Io="viewport",G0="select",ss=1,oc=!1,fs=!1,ft=0,sr="day",xn=null,Oe=null,Xr=null,W0="voice",ps=null,Uo=!1,Dp="";function Nd(){Uo=!0;const n=document.getElementById("btn-export-json");n&&n.classList.add("dirty")}function Ec(){Uo=!1;const n=document.getElementById("btn-export-json");n&&n.classList.remove("dirty")}window.addEventListener("beforeunload",n=>{if(Uo)return n.preventDefault(),n.returnValue="",""});const Lp=tw(),Zs=document.getElementById("rec-format-badge");Zs&&(Zs.textContent=`1080×1920 · 30fps · ${Lp.ext.toUpperCase()}`,Zs.title=`Recording Format: ${Lp.label}`);const En=new GM(new Ie,41727);En.visible=!1;Tn.add(En);hn.addEventListener("dragging-changed",n=>{n.value?(ps=Es(),Se.enabled=!1):(Oe||(Se.enabled=!0),ps&&(Bn.push(ps),ps=null,Nd(),Fo()))});hn.addEventListener("objectChange",()=>{var n;et&&((n=et.userData)!=null&&n.studSize&&(et.userData.studSize=[Number(et.scale.x.toFixed(2)),Number(et.scale.y.toFixed(2)),Number(et.scale.z.toFixed(2))]),mr())});function Bd(){const n=document.getElementById("hud-mount");n&&(Oe?(n.textContent=`📷 Mounted: ${Oe.label}`,n.classList.remove("hidden")):n.classList.add("hidden"))}function uo(n){const t=document.getElementById("hud-shot");t&&(n?(t.textContent=`🎬 ${n.name}`,t.classList.remove("hidden")):t.classList.add("hidden"))}function X0(){var r,a,o,l;if(!et){alert("Select a character (R6 Rig) or any part first, then press Camera From Here.");return}let n=et,t=et.name,e=[0,.25,.55],i=[0,.25,10];(r=et.userData)!=null&&r.isR6Rig&&((a=et.userData.limbs)!=null&&a.Head)?(n=et.userData.limbs.Head,t=`${et.name}.Head`,e=[0,.15,.65],i=[0,.15,12]):et.name==="Head"&&((o=et.userData)!=null&&o.isRobloxLimb)?(t=`${((l=et.userData.parentRig)==null?void 0:l.name)||"Rig"}.Head`,e=[0,.15,.65],i=[0,.15,12]):et.isMesh&&(e=[0,.35,.65],i=[0,.35,12]);const s=rc(n);s&&(xn=null,Oe={targetRef:s,label:t,localOffset:e,localLookAt:i},Se.enabled=!1,va(Ht,Se.target),Bd())}function Y0(){Oe=null,Ht.up.set(0,1,0),Se.enabled=!0,Bd()}function va(n,t=null){if(!Oe)return!1;const e=lr(Oe.targetRef);if(!e)return Y0(),!1;const i=_c.computeAttachedPose(e,Oe.localOffset,Oe.localLookAt);return i?(n.position.copy(i.position),n.up.copy(i.up),n.lookAt(i.lookAt),t&&t.copy(i.lookAt),!0):!1}function Yr(n){var e,i,s,r,a,o,l,c,h,u,d,p,g,_,m,f,y,x,v,D;xs(n);const t={placeId:n.userData.placeId,name:n.name,className:((e=n.userData)==null?void 0:e.className)||"Part",shape:((i=n.userData)==null?void 0:i.shape)||null,isR6Rig:!!((s=n.userData)!=null&&s.isR6Rig),rigPreset:((r=n.userData)==null?void 0:r.rigPreset)||null,isSceneKit:!!((a=n.userData)!=null&&a.isSceneKit),faceType:((o=n.userData)==null?void 0:o.faceType)||"smile",hairStyle:((l=n.userData)==null?void 0:l.hairStyle)||"none",hairColor:((c=n.userData)==null?void 0:c.hairColor)||"#4A3321",limbColors:(h=n.userData)!=null&&h.limbColors?{...n.userData.limbColors}:null,activeAnim:((u=n.userData)==null?void 0:u.activeAnim)||"idle",customShirtDataUrl:((d=n.userData)==null?void 0:d.customShirtDataUrl)||null,customPantsDataUrl:((p=n.userData)==null?void 0:p.customPantsDataUrl)||null,customFaceDataUrl:((g=n.userData)==null?void 0:g.customFaceDataUrl)||null,bubbleText:((_=n.userData)==null?void 0:_.bubbleText)||null,brickColor:((m=n.userData)==null?void 0:m.brickColor)||"#A3A2A5",materialType:((f=n.userData)==null?void 0:f.materialType)||"Plastic",transparency:((y=n.userData)==null?void 0:y.transparency)??0,visible:n.visible,position:n.position.toArray(),rotation:[n.rotation.x,n.rotation.y,n.rotation.z],scale:n.scale.toArray()};if(!t.isR6Rig&&((x=n.userData)==null?void 0:x.className)==="Model"&&n.children.length>0&&(t.children=n.children.filter(w=>{var T,R;return((T=w.userData)==null?void 0:T.isRobloxObject)||((R=w.userData)==null?void 0:R.className)}).map(w=>Yr(w))),t.isR6Rig&&((v=n.userData)!=null&&v.limbs)){const w=[];n.children.forEach(T=>{var R,M;!((R=T.userData)!=null&&R.isRobloxLimb)&&((M=T.userData)!=null&&M.isRobloxObject)&&w.push({limbName:null,node:Yr(T)})}),Object.entries(n.userData.limbs).forEach(([T,R])=>{R.children.forEach(M=>{var S;(S=M.userData)!=null&&S.isRobloxObject&&w.push({limbName:T,node:Yr(M)})})}),w.length>0&&(t.attachedProps=w)}if(!t.isR6Rig&&n.isMesh&&n.children.length>0){const w=n.children.filter(T=>{var R;return(R=T.userData)==null?void 0:R.isRobloxObject}).map(T=>Yr(T));w.length>0&&(t.children=w)}return n.name.startsWith("Sign_")&&(t.isSign=!0,t.signText=n.name.replace(/^Sign_/,"")),((D=n.userData)==null?void 0:D.className)==="SpawnLocation"&&(t.isSpawnLocation=!0),t}function fo(n){let t;if(n.isR6Rig)t=zn(n.rigPreset||"Noob",n.position||[0,0,0]),t.userData.activeAnim=n.activeAnim||"idle",n.faceType&&$m(t,n.faceType),n.limbColors&&typeof n.limbColors=="object"&&Object.entries(n.limbColors).forEach(([i,s])=>{s&&qm(t,i,s)}),n.hairStyle!==void 0&&Zr(t,n.hairStyle||"none",n.hairColor||t.userData.hairColor),n.customShirtDataUrl&&z0(t,n.customShirtDataUrl),n.customPantsDataUrl&&H0(t,n.customPantsDataUrl),n.customFaceDataUrl&&V0(t,n.customFaceDataUrl),Array.isArray(n.attachedProps)&&n.attachedProps.forEach(i=>{var r;const s=fo(i.node);s&&(s.userData.isAttachedProp=!0,i.limbName&&((r=t.userData.limbs)!=null&&r[i.limbName])?t.userData.limbs[i.limbName].add(s):t.add(s))});else if(n.shape==="TextBubble")t=gc(n.bubbleText||"Hello!",n.position||[0,6,0]);else if(n.className==="Model"&&Array.isArray(n.children))t=new te,t.name=n.name||"Model",t.position.set(...n.position||[0,0,0]),t.userData={isRobloxObject:!0,className:"Model",isSceneKit:!!n.isSceneKit},n.children.forEach(i=>{const s=fo(i);s&&t.add(s)});else{if(t=B(n.shape||"Block",{name:n.name,size:n.scale||[4,1,2],color:n.brickColor||"#A3A2A5",material:n.materialType||"Plastic",transparency:n.transparency??0,position:n.position||[0,.5,0]}),n.isSpawnLocation||n.className==="SpawnLocation"){const i=new Mn({map:Vm(),roughness:.4}),s=new rt(new bi(.92,.92),i);s.rotation.x=-Math.PI/2,s.position.y=.505,t.add(s),t.userData.className="SpawnLocation"}if(n.isSign&&n.signText){const i=new rt(new bi(1,1),new fr({map:nd(n.signText,n.brickColor||"#C4281C","#F5CD30")}));i.position.z=.51,t.add(i)}Array.isArray(n.children)&&n.children.forEach(i=>{const s=fo(i);s&&(s.userData.isAttachedProp=!0,t.add(s))})}t.name=n.name||t.name,n.rotation&&t.rotation.set(n.rotation[0],n.rotation[1],n.rotation[2]),n.scale&&t.scale.set(n.scale[0],n.scale[1],n.scale[2]),n.visible!==void 0&&(t.visible=!!n.visible),t.userData.placeId=n.placeId||`obj_${ho++}`;const e=/^obj_(\d+)$/.exec(t.userData.placeId);if(e){const i=Number(e[1]);i>=ho&&(ho=i+1)}return t}function Es(){return{version:3,units:"studs",sky:sr,gridVisible:Ms.visible,loop:document.getElementById("tl-loop-chk").checked,stepped15Fps:wo,lighting:Pt.serialize(),items:we.children.map(n=>Yr(n)),timeline:Qt.serialize(rc),shots:ge.serialize(),audio:Re.serialize(),captions:ri.serialize(),camera:{position:Ht.position.toArray(),target:Se.target.toArray(),fov:Ht.fov,mount:Oe?{...Oe}:null},selectedRef:et?rc(et):null}}function pt(){Bn.push(Es()),Nd(),Fo()}function Fo(){const n=document.getElementById("btn-undo"),t=document.getElementById("btn-redo");n&&(n.disabled=!Bn.canUndo,n.title=Bn.canUndo?`Undo (${Bn.undoStack.length}) — Ctrl+Z`:"Nothing to undo"),t&&(t.disabled=!Bn.canRedo,t.title=Bn.canRedo?`Redo (${Bn.redoStack.length}) — Ctrl+Y`:"Nothing to redo")}async function No(n,{decodeAudio:t=!1}={}){if(n){for(ci(null);we.children.length>0;)we.remove(we.children[0]);if((n.items||[]).forEach(e=>{const i=fo(e);i&&we.add(i)}),n.timeline?Qt.deserialize(n.timeline,lr):Qt.clearAll(),ge.deserialize(n.shots),ri.deserialize(n.captions),t?await Re.deserialize(n.audio):Re.restoreMetadata(n.audio),n.loop!==void 0&&(document.getElementById("tl-loop-chk").checked=!!n.loop),n.stepped15Fps!==void 0){wo=!!n.stepped15Fps;const e=document.getElementById("tl-stepped-15-chk");e&&(e.checked=wo)}if(Pt.scanPracticals(),n.lighting?(Pt.deserialize(n.lighting),cr()):n.sky&&lg(n.sky),n.gridVisible!==void 0&&(Ms.visible=!!n.gridVisible),n.camera&&(n.camera.mount?(Oe={...n.camera.mount},Se.enabled=!1):(Oe=null,Se.enabled=!0,Array.isArray(n.camera.position)&&Ht.position.fromArray(n.camera.position),Array.isArray(n.camera.target)&&Se.target.fromArray(n.camera.target)),n.camera.fov)){Ht.fov=Number(n.camera.fov),Ht.updateProjectionMatrix();const e=document.getElementById("cam-fov-slider"),i=document.getElementById("cam-fov-val");e&&i&&(e.value=String(Ht.fov),i.textContent=`${Math.round(Ht.fov)}°`)}if(Hd(),Bd(),document.getElementById("tl-follow-shots-chk").checked=ge.followShots,document.getElementById("shots-follow-chk").checked=ge.followShots,document.getElementById("audio-duck-chk").checked=Re.duckingEnabled,document.getElementById("audio-duck-level").value=String(Re.duckLevel),document.getElementById("audio-duck-val").textContent=`${Math.round(Re.duckLevel*100)}%`,ft>Qt.duration&&(ft=Qt.duration),xe=-1,jn(),ds(),Xe(),ra(),Js(),Vn(),un(),n.selectedRef){const e=lr(n.selectedRef);e&&ci(e)}Fo()}}function $0(){if(!Bn.canUndo)return;const n=Bn.undo(Es());n&&No(n,{decodeAudio:!1})}function q0(){if(!Bn.canRedo)return;const n=Bn.redo(Es());n&&No(n,{decodeAudio:!1})}document.getElementById("btn-undo").onclick=$0;document.getElementById("btn-redo").onclick=q0;function ci(n){et=n||null,xe=-1,et?(En.setFromObject(et),En.visible=!0,G0!=="select"?hn.attach(et):hn.detach()):(En.visible=!1,hn.detach()),jn(),mr(),Ln()}function qa(n){if(G0=n,document.querySelectorAll(".tool-btn").forEach(t=>{t.classList.toggle("active",t.dataset.tool===n)}),document.getElementById("hud-tool").textContent=`Tool: ${n.charAt(0).toUpperCase()+n.slice(1)}`,n==="select")hn.detach();else{const t={move:"translate",rotate:"rotate",scale:"scale"};hn.setMode(t[n]||"translate"),et&&hn.attach(et)}}function j0(n){ss=Number(n),hn.setTranslationSnap(ss>0?ss:null),hn.setScaleSnap(ss>0?ss:null),hn.setRotationSnap(ss>0?Pn.degToRad(15):null),document.getElementById("hud-snap").textContent=ss>0?`Snap: ${ss} Stud`:"Snap: Off"}j0(1);const Ip=new Bm,ph=new yt;let Pu={x:0,y:0};ac.addEventListener("pointerdown",n=>{Io="viewport",Pu={x:n.clientX,y:n.clientY}});ac.addEventListener("pointerup",n=>{var r;if(n.button!==0||Math.hypot(n.clientX-Pu.x,n.clientY-Pu.y)>5||hn.dragging)return;const e=ac.getBoundingClientRect();ph.x=(n.clientX-e.left)/e.width*2-1,ph.y=-((n.clientY-e.top)/e.height)*2+1,Ip.setFromCamera(ph,Ht);const i=Ip.intersectObjects(we.children,!0);if(i.length===0){ci(null);return}let s=i[0].object;if((r=s.userData)!=null&&r.redirectSelect&&(s=s.userData.redirectSelect),!n.shiftKey){let a=s;for(;a.parent&&a.parent!==we;)a=a.parent;s=a}ci(s)});function vw(n){var t,e,i,s,r,a,o;return(t=n.userData)!=null&&t.isR6Rig?"🧑":((e=n.userData)==null?void 0:e.shape)==="TextBubble"?"💬":((i=n.userData)==null?void 0:i.className)==="SpawnLocation"?"🌀":((s=n.userData)==null?void 0:s.className)==="Model"?"📦":((r=n.userData)==null?void 0:r.shape)==="Sphere"?"⚪":((a=n.userData)==null?void 0:a.shape)==="Wedge"?"◢":((o=n.userData)==null?void 0:o.shape)==="Cylinder"?"⬭":"🟦"}function jn(){const n=document.getElementById("explorer-list");n.innerHTML="";const t=(e,i=0)=>{var u,d;const s=i>0,r=document.createElement("div");r.className=`exp-item${s?" child":""}${et===e?" selected":""}`,i>1&&(r.style.paddingLeft=`${10+i*12}px`);const a=document.createElement("div");a.className="exp-left";const o=Qt.hasTrack(e)?" ◆":"",l=(u=e.userData)!=null&&u.isAttachedProp?"🔗 ":"";a.innerHTML=`<span>${vw(e)}</span><span>${l}${e.name}${o}</span>`,r.appendChild(a);const c=document.createElement("div");c.className="exp-actions";const h=document.createElement("button");if(h.textContent=e.visible?"👁":"🚫",h.title="Toggle Visibility",h.onclick=p=>{p.stopPropagation(),pt(),e.visible=!e.visible,jn(),et===e&&mr()},c.appendChild(h),!((d=e.userData)!=null&&d.isRobloxLimb)){const p=document.createElement("button");p.textContent="✕",p.title="Delete",p.onclick=g=>{g.stopPropagation(),kd(e)},c.appendChild(p)}r.appendChild(c),r.onclick=()=>ci(e),n.appendChild(r),e.children.forEach(p=>{var g,_;((g=p.userData)!=null&&g.isRobloxLimb||(_=p.userData)!=null&&_.isRobloxObject)&&t(p,i+1)})};we.children.forEach(e=>t(e,0))}function mr(){var u,d,p,g,_;const n=document.getElementById("properties-body"),t=document.getElementById("prop-type");if(!et){t.textContent="No Selection",n.innerHTML='<div class="empty-props">Click any Part, Rig, or Limb in the 3D Viewport or Explorer to edit its exact Stud dimensions &amp; properties.</div>';return}const e=et;t.textContent=((u=e.userData)==null?void 0:u.className)||"Instance",n.innerHTML="";const i=(m,f)=>{const y=document.createElement("div");y.className="prop-row";const x=document.createElement("div");x.className="prop-label",x.textContent=m,y.appendChild(x),y.appendChild(f),n.appendChild(y)},s=document.createElement("input");s.className="prop-input",s.value=e.name,s.onchange=()=>{pt(),e.name=s.value||"Part",jn(),Ln()},i("Name",s);const r=document.createElement("label");r.className="tl-loop";const a=document.createElement("input");a.type="checkbox",a.checked=e.visible,a.onchange=()=>{pt(),e.visible=a.checked,jn()};const o=document.createElement("span");if(o.textContent=e.visible?"Shown":"Hidden",a.addEventListener("change",()=>{o.textContent=a.checked?"Shown":"Hidden"}),r.appendChild(a),r.appendChild(o),i("Visible",r),!((d=e.userData)!=null&&d.isRobloxLimb)){const m=document.createElement("select");m.className="prop-select",m.id="prop-attach-select";const f=document.createElement("option");f.value="",f.textContent="None (Workspace)",m.appendChild(f);const y=(D,w)=>{let T=D;for(;T;){if(T===w)return!0;T=T.parent}return!1},x=e.parent&&e.parent!==we?rc(e.parent):null,v=x?JSON.stringify(x):"";we.children.forEach(D=>{var w,T;if(!(D===e||y(D,e))){if(xs(D),(w=D.userData)!=null&&w.isR6Rig&&D.userData.limbs){const R=JSON.stringify({rootId:D.userData.placeId,limbName:null,childPath:null}),M=document.createElement("option");M.value=R,M.textContent=`${D.name} (Rig Root)`,v===R&&(M.selected=!0),m.appendChild(M),["Head","Torso","LeftArm","RightArm","LeftLeg","RightLeg"].forEach(S=>{if(!D.userData.limbs[S])return;const L=JSON.stringify({rootId:D.userData.placeId,limbName:S,childPath:null}),z=document.createElement("option");z.value=L,z.textContent=`${D.name} → ${S}`,v===L&&(z.selected=!0),m.appendChild(z)})}else if((T=D.userData)!=null&&T.isRobloxObject){const R=JSON.stringify({rootId:D.userData.placeId,limbName:null,childPath:null}),M=document.createElement("option");M.value=R,M.textContent=D.name,v===R&&(M.selected=!0),m.appendChild(M)}}}),m.onchange=()=>{if(pt(),!m.value)we.attach(e),e.userData.isAttachedProp=!1;else{const D=JSON.parse(m.value),w=lr(D);w&&!y(w,e)&&(w.attach(e),e.userData.isAttachedProp=!0)}En.update(),jn(),mr()},i("Attach To",m)}const l=document.createElement("div");l.className="prop-vec3",["x","y","z"].forEach(m=>{const f=document.createElement("input");f.type="number",f.step="0.5",f.value=e.position[m].toFixed(2),f.onchange=()=>{pt(),e.position[m]=parseFloat(f.value)||0,En.update()},l.appendChild(f)}),i("Position (Studs)",l);const c=document.createElement("div");c.className="prop-vec3",["x","y","z"].forEach(m=>{const f=document.createElement("input");f.type="number",f.step="0.5",f.min="0.1",f.value=e.scale[m].toFixed(2),f.onchange=()=>{pt(),e.scale[m]=Math.max(.1,parseFloat(f.value)||1),En.update()},c.appendChild(f)}),i("Size (Studs)",c);const h=document.createElement("div");if(h.className="prop-vec3",["x","y","z"].forEach(m=>{const f=document.createElement("input");f.type="number",f.step="15",f.value=Pn.radToDeg(e.rotation[m]).toFixed(0),f.onchange=()=>{pt(),e.rotation[m]=Pn.degToRad(parseFloat(f.value)||0),En.update()},h.appendChild(f)}),i("Orientation",h),(p=e.userData)!=null&&p.isR6Rig){const m=document.createElement("select");m.className="prop-select",["idle","walk","run","hold","jump","wave","dance","ragdoll","custom"].forEach(R=>{const M=document.createElement("option");M.value=R,M.textContent=R==="custom"?"Custom Pose (Joints)":R.charAt(0).toUpperCase()+R.slice(1),e.userData.activeAnim===R&&(M.selected=!0),m.appendChild(M)}),m.onchange=()=>{pt(),e.userData.activeAnim=m.value,id(e,ft,Od(e))},i("R6 Animation",m);const f=document.createElement("select");f.className="prop-select",["smile","shocked","angry","cool"].forEach(R=>{const M=document.createElement("option");M.value=R,M.textContent=R.charAt(0).toUpperCase()+R.slice(1),e.userData.faceType===R&&(M.selected=!0),f.appendChild(M)}),f.onchange=()=>{pt(),$m(e,f.value)},i("Face",f);const y=document.createElement("div");y.className="clothing-slot-row";const x=document.createElement("select");x.className="prop-select",x.style.flex="1",Ym.forEach(R=>{const M=document.createElement("option");M.value=R.id,M.textContent=R.label,(e.userData.hairStyle||"none")===R.id&&(M.selected=!0),x.appendChild(M)}),x.onchange=()=>{pt(),Zr(e,x.value,e.userData.hairColor||"#4A3321")};const v=document.createElement("input");v.type="color",v.className="prop-color",v.style.width="28px",v.value=e.userData.hairColor||"#4A3321",v.oninput=()=>Zr(e,e.userData.hairStyle||"none",v.value),v.onchange=()=>pt();const D=document.createElement("button");D.type="button",D.className="tl-btn mini",D.textContent="×",D.title="Remove Hair",D.onclick=()=>{pt(),Zr(e,"none"),x.value="none"},y.append(x,v,D),i("Hair",y);const w=document.createElement("div");w.style.display="grid",w.style.gridTemplateColumns="repeat(3, 1fr)",w.style.gap="4px",[["Head","Head"],["Torso","Torso"],["LeftArm","L Arm"],["RightArm","R Arm"],["LeftLeg","L Leg"],["RightLeg","R Leg"]].forEach(([R,M])=>{var O,X,Y,q;const S=document.createElement("label");S.style.display="flex",S.style.alignItems="center",S.style.gap="3px",S.style.fontSize="10px",S.style.color="#c5cbd6";const L=document.createElement("input");L.type="color",L.className="prop-color",L.style.width="22px",L.style.height="18px",L.dataset.limbColor=R,L.value=((O=e.userData.limbColors)==null?void 0:O[R])||((q=(Y=(X=e.userData.limbs)==null?void 0:X[R])==null?void 0:Y.userData)==null?void 0:q.brickColor)||"#A3A2A5",L.oninput=()=>qm(e,R,L.value),L.onchange=()=>pt();const z=document.createElement("span");z.textContent=M,S.append(L,z),w.appendChild(S)}),i("Limb Colours",w);const T=(R,M,S,L)=>{const z=document.createElement("div");z.className="clothing-slot-row";const O=document.createElement("button");O.type="button",O.className="tl-btn mini",O.textContent="UV Template",O.onclick=()=>uw(M(),S);const X=document.createElement("button");X.type="button",X.className="tl-btn mini accent",X.textContent="Upload";const Y=document.createElement("input");Y.type="file",Y.accept="image/*",Y.style.display="none",Y.onchange=()=>{var W;const q=(W=Y.files)==null?void 0:W[0];if(!q)return;const Z=new FileReader;Z.onload=()=>{typeof Z.result=="string"&&(pt(),L(e,Z.result))},Z.readAsDataURL(q),Y.value=""},X.onclick=()=>Y.click(),z.append(O,X,Y),i(R,z)};T("Shirt (512)",lw,"r6_shirt_uv_512.png",z0),T("Pants (512)",cw,"r6_pants_uv_512.png",H0),T("Face (256)",()=>{var R,M,S;return hw(((S=(M=(R=e.userData.limbs)==null?void 0:R.Head)==null?void 0:M.userData)==null?void 0:S.brickColor)||"#E6E4DE")},"r6_face_256.png",V0)}if(((g=e.userData)==null?void 0:g.shape)==="TextBubble"){const m=document.createElement("input");m.className="prop-input",m.value=e.userData.bubbleText||"Subscribe!",m.onfocus=()=>{ps=Es()},m.oninput=()=>{e.userData.bubbleText=m.value,e.material.map=Gm(m.value),e.material.needsUpdate=!0},m.onblur=()=>{ps&&(Bn.push(ps),ps=null,Fo())},i("Bubble Text",m)}if(e.isMesh&&((_=e.userData)==null?void 0:_.shape)!=="TextBubble"){const m=document.createElement("select");m.className="prop-select",["Plastic","SmoothPlastic","Neon","Metal","Glass"].forEach(x=>{const v=document.createElement("option");v.value=x,v.textContent=x,e.userData.materialType===x&&(v.selected=!0),m.appendChild(v)}),m.onchange=()=>{pt(),e.userData.materialType=m.value,mh(e)},i("Material",m);const f=document.createElement("input");f.type="range",f.min="0",f.max="0.95",f.step="0.05",f.value=e.userData.transparency??0,f.oninput=()=>{e.userData.transparency=parseFloat(f.value),mh(e)},f.onchange=()=>pt(),i("Transparency",f);const y=document.createElement("div");y.className="brick-palette",fE.forEach(x=>{const v=document.createElement("div");v.className="brick-swatch",v.style.background=x.hex,v.title=x.name,v.onclick=()=>{pt(),e.userData.brickColor=x.hex,mh(e)},y.appendChild(v)}),i("BrickColor",y)}}function mh(n){const t=n.userData.brickColor||"#A3A2A5",e=n.userData.materialType||"Plastic",i=n.userData.transparency??0;n.material=Wm(t,e,i,[Math.max(1,n.scale.x),Math.max(1,n.scale.z)])}function He(n){pt(),xs(n),we.add(n),Pt.scanPracticals(),Pt.applyPracticalStates(ft),Xe(),Vn(),ci(n)}function kd(n){var t,e;n&&(pt(),Qt.removeObject(n),(t=n.userData)!=null&&t.isR6Rig&&n.userData.limbs&&Object.values(n.userData.limbs).forEach(i=>Qt.removeObject(i)),n===et&&ci(null),(e=n.parent)==null||e.remove(n),Pt.scanPracticals(),Pt.applyPracticalStates(ft),jn(),Ln(),Xe(),Vn())}function Du(n){n.placeId=`obj_${ho++}`,Array.isArray(n.children)&&n.children.forEach(t=>Du(t)),Array.isArray(n.attachedProps)&&n.attachedProps.forEach(t=>{t.node&&Du(t.node)})}function Lu(n,t,e=!1){var s,r;if(!n||!t)return;const i=e?new P(2,0,0):null;Qt.copyTrack(n,t,i),(s=n.userData)!=null&&s.isR6Rig&&((r=t.userData)!=null&&r.limbs)?Object.entries(n.userData.limbs).forEach(([a,o])=>{const l=t.userData.limbs[a];l&&Lu(o,l,!1)}):n.children.forEach(a=>{var l;if(!((l=a.userData)!=null&&l.isRobloxObject))return;const o=t.children.find(c=>c.name===a.name);o&&Lu(a,o,!1)})}function Z0(){if(!et||et.parent!==we)return;pt();const n=Yr(et);Du(n),n.name=`${et.name}_Copy`,n.position[0]+=2;const t=fo(n);Lu(et,t,!0),we.add(t),Pt.scanPracticals(),Pt.applyPracticalStates(ft),Xe(),Vn(),ci(t)}function Od(n){var e;if(!((e=n==null?void 0:n.userData)!=null&&e.limbs))return null;let t=null;for(const i of Object.values(n.userData.limbs))Qt.hasTrack(i)&&(t||(t=new Set),t.add(i.uuid));return t}document.querySelectorAll(".dock-tab").forEach(n=>{n.onclick=()=>{document.querySelectorAll(".dock-tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),document.querySelectorAll(".dock-pane").forEach(t=>t.classList.remove("active")),document.getElementById(`dock-${n.dataset.dock}`).classList.add("active"),Io="timeline"}});document.getElementById("studio-dock").addEventListener("pointerdown",()=>{Io="timeline"});function Vn(){document.getElementById("badge-shots").textContent=String(ge.getAll().length);const n=document.getElementById("badge-lights");n&&(n.textContent=String(Pt.practicals.length)),document.getElementById("badge-audio").textContent=String(Re.clips.length),document.getElementById("badge-captions").textContent=String(ri.getAll().length)}const Hn=document.getElementById("tl-scrubber"),zd=document.getElementById("tl-time-readout"),Iu=document.getElementById("tl-duration-input"),gh=document.getElementById("tl-ruler"),Up=document.getElementById("tl-keyframes-bar"),Fp=document.getElementById("tl-shots-strip"),Np=document.getElementById("tl-selected-info"),po=document.getElementById("tl-easing-select"),kl=document.getElementById("ribbon-easing-select"),_h=document.getElementById("kf-inspector"),yw=document.getElementById("kf-insp-label"),lc=document.getElementById("kf-insp-time"),Ol=document.getElementById("kf-insp-easing"),Uu=document.getElementById("kf-insp-visible"),Bp=document.getElementById("kf-insp-anim-wrap"),Fu=document.getElementById("kf-insp-anim"),zl=document.getElementById("tl-del-key");function bc(n){po.value=n,kl.value=n}po.onchange=()=>{bc(po.value),et&&xe>=0&&(pt(),Qt.updateKeyframe(et,xe,{easing:po.value}),Ln(),un())};kl.onchange=()=>{bc(kl.value),et&&xe>=0&&(pt(),Qt.updateKeyframe(et,xe,{easing:kl.value}),Ln(),un())};function xw(){gh.innerHTML="";const n=Qt.duration;let t=5;n<=10?t=1:n<=20?t=2:n<=45?t=5:n<=90?t=10:n<=180?t=20:t=30;for(let e=0;e<=n+.001;e+=t){const i=Math.min(n,e),s=document.createElement("span");s.className="tl-ruler-tick",s.style.left=`${i/n*100}%`,s.textContent=`${Math.round(i)}s`,gh.appendChild(s)}if(Math.floor(n)%t!==0){const e=document.createElement("span");e.className="tl-ruler-tick",e.style.left="100%",e.textContent=`${Math.round(n)}s`,gh.appendChild(e)}}function Hd(){Hn.max=String(Qt.duration),Iu.value=String(Qt.duration),lc.max=String(Qt.duration),zd.textContent=`${ft.toFixed(2)}s / ${Qt.duration.toFixed(2)}s`,xw(),Ln(),$s()}function K0(n){pt();const t=Qt.setDuration(n);ft>t&&(ft=t,Hn.value=String(ft)),Hd(),un()}Iu.onchange=()=>K0(Iu.value);document.querySelectorAll(".dur-chip").forEach(n=>{n.onclick=()=>K0(Number(n.dataset.dur))});function $s(){Fp.innerHTML="";const n=Qt.duration;ge.getSorted().forEach(t=>{const e=Math.max(0,Math.min(100,t.inTime/n*100)),i=Math.max(1,Math.min(100-e,(t.outTime-t.inTime)/n*100)),s=document.createElement("div");s.className=`shot-strip-block${t.type==="attached"?" attached":""}`,s.style.left=`${e}%`,s.style.width=`${i}%`,s.textContent=t.name,s.title=`${t.name} (${t.inTime}s – ${t.outTime}s) · ${t.type==="attached"?"Head-Cam":"Free Cam"}`,s.onclick=()=>{ft=t.inTime,Hn.value=String(ft),un()},Fp.appendChild(s)})}function Ln(){var e;Up.innerHTML="";const n=Qt.duration;if(!et){Np.textContent="Select a Part or R6 Rig limb to keyframe",xe=-1,_h.classList.add("hidden"),zl.disabled=!0;return}const t=Qt.getKeyframesFor(et);if(Np.textContent=`Keyframing: ${et.name} (${t.length} key${t.length===1?"":"s"})`,xe>=t.length&&(xe=t.length-1),t.forEach((i,s)=>{const r=document.createElement("div"),a=i.easing||"linear";r.className=`kf-diamond easing-${a}${s===xe?" selected":""}`,r.style.left=`${Math.max(0,Math.min(100,i.time/n*100))}%`;const o=i.animState?` · ${i.animState}`:"",l=i.visible===!1?" · HIDDEN":"";r.title=`Key @ ${i.time.toFixed(2)}s · ${a}${o}${l}`,r.onclick=c=>{c.stopPropagation(),Io="timeline",xe=s,ft=i.time,Hn.value=String(ft),bc(a),Ln(),un()},Up.appendChild(r)}),xe>=0&&t[xe]){const i=t[xe];_h.classList.remove("hidden"),zl.disabled=!1,yw.textContent=`${et.name} Key @ ${i.time.toFixed(2)}s`,lc.value=String(i.time),Ol.value=i.easing||"linear",Uu.checked=i.visible!==void 0?i.visible:!0,(e=et.userData)!=null&&e.isR6Rig?(Bp.classList.remove("hidden"),Fu.value=i.animState||et.userData.activeAnim||"idle"):Bp.classList.add("hidden")}else _h.classList.add("hidden"),zl.disabled=!0}lc.onchange=()=>{if(!et||xe<0)return;pt();const n=Qt.updateKeyframe(et,xe,{time:parseFloat(lc.value)||0});n!==null&&(xe=n),Ln(),un()};Ol.onchange=()=>{!et||xe<0||(pt(),Qt.updateKeyframe(et,xe,{easing:Ol.value}),bc(Ol.value),Ln(),un())};Uu.onchange=()=>{!et||xe<0||(pt(),Qt.updateKeyframe(et,xe,{visible:Uu.checked}),Ln(),un())};Fu.onchange=()=>{!et||xe<0||(pt(),Qt.updateKeyframe(et,xe,{animState:Fu.value}),Ln(),un())};const wc=()=>{!et||xe<0||(pt(),Qt.deleteKeyframe(et,xe),xe=-1,Ln(),jn(),un())};zl.onclick=wc;document.getElementById("kf-insp-delete").onclick=wc;document.getElementById("btn-delete-keyframe").onclick=wc;const Vd=(n={})=>{var s,r,a,o;if(!et)return;const t=n.includeJoints&&((s=et.userData)!=null&&s.isRobloxLimb)&&et.userData.parentRig?et.userData.parentRig:et,e=!!(n.includeJoints||(r=t.userData)!=null&&r.isR6Rig&&t.userData.activeAnim==="custom");pt(),e&&((a=t.userData)!=null&&a.isR6Rig)&&(t.userData.activeAnim="custom");const i=Qt.addKeyframe(t,ft,{easing:po.value,visible:t.visible,animState:(o=t.userData)!=null&&o.isR6Rig?t.userData.activeAnim||"idle":null,includeJoints:e});i&&(xe=i.index),Ln(),jn(),mr()};document.getElementById("tl-add-key").onclick=()=>Vd({includeJoints:!1});document.getElementById("btn-add-keyframe").onclick=()=>Vd({includeJoints:!1});const kp=document.getElementById("tl-key-pose-btn");kp&&(kp.onclick=()=>Vd({includeJoints:!0}));document.getElementById("btn-clear-keyframes").onclick=()=>{et&&(pt(),Qt.clearFor(et),xe=-1,Ln(),jn())};const Sw=document.getElementById("caption-preview-box"),Mw=document.getElementById("caption-preview-word");function Ks(n){const t=ri.getActiveWord(n);Mw.textContent=t?t.toUpperCase():"",Sw.classList.toggle("shorts-bounded",oc),document.getElementById("caption-preview-layer").classList.toggle("shorts-active",oc)}function Gd(n){const t=wo?Math.floor(n*15)/15:n;Qt.evaluate(t),we.children.forEach(e=>{var i;(i=e.userData)!=null&&i.isR6Rig&&id(e,t,Od(e))}),Pt.applyPracticalStates(t)}function un({forceFollowShots:n=!1}={}){if(zd.textContent=`${ft.toFixed(2)}s / ${Qt.duration.toFixed(2)}s`,Gd(ft),n||ge.followShots&&fs&&ge.getAll().length>0){const{shot:e,prevShot:i}=ge.getShotContextAtTime(ft);e?(e.id!==Xr&&(Xr=e.id),ge.applyShotToCamera(e,Ht,Se.target,lr,i,ft,30),uo(e)):(Xr=null,uo(null),Oe&&va(Ht,Se.target))}else Xr=null,uo(null),Oe&&va(Ht,Se.target);Ks(ft),et&&En.update()}Hn.addEventListener("input",()=>{ft=parseFloat(Hn.value),fs&&Re.playFrom(ft,Qt.duration),un({forceFollowShots:ge.followShots&&ge.getAll().length>0})});function Tc(n){fs=n;const t=document.getElementById("btn-play-anim"),e=document.getElementById("tl-play");t.innerHTML=fs?'<span class="icon">⏸</span><span>Pause</span>':'<span class="icon">▶</span><span>Play</span>',e.textContent=fs?"⏸ Pause":"▶ Play",fs?(ft>=Qt.duration&&(ft=0),Re.playFrom(ft,Qt.duration)):Re.stop()}function Wd(){Tc(!fs)}document.getElementById("btn-play-anim").onclick=Wd;document.getElementById("tl-play").onclick=Wd;document.getElementById("tl-stop").onclick=()=>{Tc(!1),ft=0,Hn.value="0",un()};const Nu=document.getElementById("tl-follow-shots-chk"),Bu=document.getElementById("shots-follow-chk");function J0(n){ge.followShots=n,Nu.checked=n,Bu.checked=n}Nu.onchange=()=>J0(Nu.checked);Bu.onchange=()=>J0(Bu.checked);function Q0(n=null){const t=ge.getNextDefaultWindow(Qt.duration),e=n||`Shot ${ge.getAll().length+1}`;return Oe?{name:e,inTime:t.inTime,outTime:t.outTime,type:"attached",attachedRef:{...Oe.targetRef},attachedLabel:Oe.label,localOffset:[...Oe.localOffset],localLookAt:[...Oe.localLookAt],fov:Ht.fov,roll:Ht.rotation.z}:{name:e,inTime:t.inTime,outTime:t.outTime,type:"free",position:Ht.position.toArray().map(i=>Number(i.toFixed(2))),target:Se.target.toArray().map(i=>Number(i.toFixed(2))),fov:Ht.fov,roll:Ht.rotation.z}}document.getElementById("btn-save-shot").onclick=()=>{pt();const n=document.getElementById("shot-new-name"),t=Q0(n.value.trim()||null);n.value="",ge.addShot(t),ds(),$s(),Vn()};function ds(){const n=document.getElementById("shots-list"),t=ge.getAll();if(n.innerHTML="",t.length===0){n.innerHTML=`<div class="dock-empty">No shots saved yet. Frame an angle (or press Camera From Here on a character's Head), then click Save Current Cam as Shot.</div>`;return}t.forEach((e,i)=>{const s=document.createElement("div");s.className=`shot-row${Xr===e.id?" active":""}`;const r=document.createElement("span");r.className=`shot-type-badge${e.type==="attached"?" attached":""}`,r.textContent=e.type==="attached"?`Head-Cam: ${e.attachedLabel||"Part"}`:"Free Cam",s.appendChild(r);const a=document.createElement("input");a.className="tl-text-input",a.value=e.name,a.onchange=()=>{pt(),ge.updateShot(e.id,{name:a.value.trim()||`Shot ${i+1}`}),$s()},s.appendChild(a);const o=document.createElement("label");o.className="tl-inline-label",o.textContent="In ";const l=document.createElement("input");l.type="number",l.className="tl-num-input",l.min="0",l.step="0.1",l.value=String(e.inTime),l.onchange=()=>{pt(),ge.updateShot(e.id,{inTime:parseFloat(l.value)||0}),$s()},o.appendChild(l),s.appendChild(o);const c=document.createElement("label");c.className="tl-inline-label",c.textContent="Out ";const h=document.createElement("input");h.type="number",h.className="tl-num-input",h.min="0.1",h.step="0.1",h.value=String(e.outTime),h.onchange=()=>{pt(),ge.updateShot(e.id,{outTime:parseFloat(h.value)||1}),$s()},c.appendChild(h),s.appendChild(c);const u=document.createElement("label");u.className="tl-inline-label",u.title="Transition from previous shot into this shot";const d=document.createElement("select");d.className="tl-select",[{v:"cut",l:"Cut"},{v:"linear",l:"Linear"},{v:"ease-in",l:"Ease In"},{v:"ease-out",l:"Ease Out"},{v:"ease-in-out",l:"Ease In-Out"}].forEach(({v:x,l:v})=>{const D=document.createElement("option");D.value=x,D.textContent=v,(e.transition||"cut")===x&&(D.selected=!0),d.appendChild(D)});const p=document.createElement("input");p.type="number",p.className="tl-num-input",p.style.width="44px",p.min="0",p.max="300",p.step="1",p.value=String(e.transitionFrames||0),p.title="Transition duration in frames (at 30 fps)",p.disabled=(e.transition||"cut")==="cut",d.onchange=()=>{pt();const x=d.value,v=x==="cut"?0:e.transitionFrames>0?e.transitionFrames:15;ge.updateShot(e.id,{transition:x,transitionFrames:v}),p.value=String(v),p.disabled=x==="cut"},p.onchange=()=>{pt(),ge.updateShot(e.id,{transitionFrames:parseInt(p.value,10)||0})},u.appendChild(d),u.appendChild(p),s.appendChild(u);const g=document.createElement("button");g.className="tl-btn mini",g.textContent="👁 View",g.title="Jump playhead & preview this shot",g.onclick=()=>{ft=e.inTime,Hn.value=String(ft),Gd(ft),ge.applyShotToCamera(e,Ht,Se.target,lr),Xr=e.id,uo(e),ds()},s.appendChild(g);const _=document.createElement("button");_.className="tl-btn mini",_.textContent="↻ Update",_.title="Overwrite this shot with the current camera",_.onclick=()=>{pt();const x=Q0(e.name);ge.updateShot(e.id,{...x,inTime:e.inTime,outTime:e.outTime}),ds(),$s()},s.appendChild(_);const m=document.createElement("button");m.className="tl-btn mini",m.textContent="↑",m.disabled=i===0,m.onclick=()=>{pt(),ge.moveShot(e.id,-1),ds()},s.appendChild(m);const f=document.createElement("button");f.className="tl-btn mini",f.textContent="↓",f.disabled=i===t.length-1,f.onclick=()=>{pt(),ge.moveShot(e.id,1),ds()},s.appendChild(f);const y=document.createElement("button");y.className="tl-btn mini danger",y.textContent="✕",y.onclick=()=>{pt(),ge.deleteShot(e.id),ds(),$s(),Vn()},s.appendChild(y),n.appendChild(s)})}const tg=document.getElementById("file-import-audio"),Op=document.getElementById("audio-duck-chk"),ku=document.getElementById("audio-duck-level"),Ew=document.getElementById("audio-duck-val");Op.onchange=()=>{pt(),Re.duckingEnabled=Op.checked};ku.oninput=()=>{const n=parseFloat(ku.value);Re.duckLevel=n,Ew.textContent=`${Math.round(n*100)}%`};ku.onchange=()=>pt();tg.onchange=async n=>{var e;const t=(e=n.target.files)==null?void 0:e[0];if(n.target.value="",!!t)try{pt(),await Re.importFile(t,W0,ft),ra(),Vn()}catch(i){alert(`Could not import audio file: ${i.message||i}`)}};function ra(){const n=document.getElementById("audio-tracks-container");n.innerHTML="";const t={voice:"Voice",effects:"Effects",music:"Music"};Yn.forEach(e=>{const i=document.createElement("div");i.className=`audio-track-lane track-${e}`;const s=document.createElement("div");s.className="audio-track-head";const r=document.createElement("span");r.className="audio-track-name",r.textContent=t[e],s.appendChild(r);const a=document.createElement("button");a.className="tl-btn mini",a.textContent=Re.trackMuted[e]?"🔇":"🔊",a.title=`Mute/Unmute ${t[e]}`,a.onclick=()=>{pt(),Re.setTrackMuted(e,!Re.trackMuted[e]),ra()},s.appendChild(a);const o=document.createElement("input");o.type="range",o.className="mini-range",o.min="0",o.max="1.5",o.step="0.05",o.value=String(Re.trackVolumes[e]),o.title=`${t[e]} track volume`,o.oninput=()=>Re.setTrackVolume(e,o.value),o.onchange=()=>pt(),s.appendChild(o);const l=document.createElement("button");l.className="tl-btn mini accent",l.textContent="+",l.title=`Import mp3/wav/ogg to ${t[e]}`,l.onclick=()=>{W0=e,tg.click()},s.appendChild(l),i.appendChild(s);const c=document.createElement("div");c.className="audio-clips-row";const h=Re.getClipsForTrack(e);if(h.length===0){const u=document.createElement("span");u.style.color="#777",u.style.fontSize="10px",u.textContent=`No ${t[e].toLowerCase()} clips — click + to import .mp3 / .wav / .ogg`,c.appendChild(u)}else h.forEach(u=>{const d=document.createElement("div");d.className="audio-clip-card";const p=Re.waveformPeaks.get(u.id);if(p&&p.length>0){const f=document.createElement("div");f.className="clip-waveform",p.slice(0,16).forEach(y=>{const x=document.createElement("span");x.style.height=`${Math.max(2,Math.round(y*14))}px`,f.appendChild(x)}),d.appendChild(f)}const g=document.createElement("span");g.className="clip-name",g.textContent=u.name,g.title=`${u.name} (${u.duration.toFixed(2)}s)`,d.appendChild(g);const _=(f,y,x,v)=>{const D=document.createElement("label");D.className="tl-inline-label",D.style.fontSize="9px",D.title=v,D.textContent=f;const w=document.createElement("input");return w.type="number",w.className="clip-num",w.step="0.1",w.value=String(y),w.onchange=()=>{pt(),x(parseFloat(w.value)||0),ra()},D.appendChild(w),D};d.appendChild(_("Start ",u.startTime,f=>Re.updateClip(u.id,{startTime:f}),"Clip start time on timeline (s)")),d.appendChild(_("Vol ",u.volume,f=>Re.updateClip(u.id,{volume:f}),"Clip volume multiplier (0–2)")),d.appendChild(_("In ",u.trimStart,f=>Re.updateClip(u.id,{trimStart:f}),"Trim start offset into clip (s)")),d.appendChild(_("Out ",u.trimEnd,f=>Re.updateClip(u.id,{trimEnd:f}),"Trim end point in clip (s)"));const m=document.createElement("button");m.className="tl-btn mini danger",m.textContent="✕",m.onclick=()=>{pt(),Re.deleteClip(u.id),ra(),Vn()},d.appendChild(m),c.appendChild(d)});i.appendChild(c),n.appendChild(i)})}const Hl=document.getElementById("cap-word-input"),zp=document.getElementById("cap-in-input"),Hp=document.getElementById("cap-out-input"),eg=()=>{const n=Hl.value.trim();if(!n)return;pt();const t=parseFloat(zp.value),e=parseFloat(Hp.value),i=ri.addCaption(n,isNaN(t)?ft:t,isNaN(e)?ft+.45:e);Hl.value="",zp.value=String(i.outTime.toFixed(2)),Hp.value=String((i.outTime+.45).toFixed(2)),Hl.focus(),Js(),Vn(),Ks(ft)};document.getElementById("btn-add-caption").onclick=eg;Hl.addEventListener("keydown",n=>{n.key==="Enter"&&eg()});function Js(){const n=document.getElementById("captions-list"),t=ri.getSorted();if(n.innerHTML="",t.length===0){n.innerHTML='<div class="dock-empty" style="grid-column:1/-1">No captions yet. Type a word, set its In and Out time, and press + Add Word.</div>';return}t.forEach(e=>{const i=document.createElement("div"),s=ft>=e.inTime&&ft<e.outTime;i.className=`cap-row${s?" active":""}`;const r=document.createElement("input");r.className="cap-word-edit",r.value=e.word,r.onchange=()=>{pt(),ri.updateCaption(e.id,{word:r.value}),Ks(ft)},i.appendChild(r);const a=document.createElement("input");a.type="number",a.className="clip-num",a.step="0.05",a.min="0",a.value=String(e.inTime),a.title="In time (s)",a.onchange=()=>{pt(),ri.updateCaption(e.id,{inTime:parseFloat(a.value)||0}),Js(),Ks(ft)},i.appendChild(a);const o=document.createElement("input");o.type="number",o.className="clip-num",o.step="0.05",o.min="0.05",o.value=String(e.outTime),o.title="Out time (s)",o.onchange=()=>{pt(),ri.updateCaption(e.id,{outTime:parseFloat(o.value)||.45}),Js(),Ks(ft)},i.appendChild(o);const l=document.createElement("button");l.className="tl-btn mini",l.textContent="→",l.title="Jump playhead to this caption",l.onclick=()=>{ft=e.inTime,Hn.value=String(ft),un(),Js()},i.appendChild(l);const c=document.createElement("button");c.className="tl-btn mini danger",c.textContent="✕",c.onclick=()=>{pt(),ri.deleteCaption(e.id),Js(),Vn(),Ks(ft)},i.appendChild(c),n.appendChild(i)})}document.querySelectorAll(".ribbon-tab").forEach(n=>{n.onclick=()=>{document.querySelectorAll(".ribbon-tab").forEach(t=>t.classList.remove("active")),n.classList.add("active"),document.querySelectorAll(".ribbon-bar").forEach(t=>t.classList.add("hidden")),document.getElementById(`ribbon-${n.dataset.tab}`).classList.remove("hidden")}});document.querySelectorAll(".tool-btn").forEach(n=>{n.onclick=()=>qa(n.dataset.tool)});document.getElementById("select-snap").onchange=n=>j0(n.target.value);document.getElementById("btn-add-block").onclick=()=>He(B("Block"));document.getElementById("tb-block").onclick=()=>He(B("Block"));document.getElementById("btn-add-sphere").onclick=()=>He(B("Sphere"));document.getElementById("tb-sphere").onclick=()=>He(B("Sphere"));document.getElementById("btn-add-wedge").onclick=()=>He(B("Wedge"));document.getElementById("tb-wedge").onclick=()=>He(B("Wedge"));document.getElementById("btn-add-cylinder").onclick=()=>He(B("Cylinder"));document.getElementById("tb-cylinder").onclick=()=>He(B("Cylinder"));document.getElementById("btn-add-cornerwedge").onclick=()=>He(B("CornerWedge"));document.getElementById("tb-cornerwedge").onclick=()=>He(B("CornerWedge"));let vh=0;function ng(){const e=vh%4,i=Math.floor(vh/4);vh++;const s=new P;Ht.getWorldDirection(s),s.y=0,s.lengthSq()<.001&&s.set(0,0,-1),s.normalize();const r=new P().crossVectors(s,new P(0,1,0)).normalize(),a=Se.target.clone();a.y=0;const o=(e-3/2)*7,l=(i-.5)*7,c=a.addScaledVector(r,o).addScaledVector(s,-l);return[Number(c.x.toFixed(2)),0,Number(c.z.toFixed(2))]}function Ti(){const n=ng();return[n[0],.25,n[2]]}document.getElementById("btn-add-noob").onclick=()=>He(zn("Noob",Ti()));document.getElementById("tb-noob").onclick=()=>He(zn("Noob",Ti()));document.getElementById("btn-add-dummy").onclick=()=>He(zn("Dummy",Ti()));document.getElementById("tb-dummy").onclick=()=>He(zn("Dummy",Ti()));document.getElementById("tb-bacon").onclick=()=>He(zn("Bacon",Ti()));var Xp;(Xp=document.getElementById("tb-default"))==null||Xp.addEventListener("click",()=>He(zn("Default",Ti())));var Yp;(Yp=document.getElementById("tb-alex"))==null||Yp.addEventListener("click",()=>He(zn("Alex",Ti())));var $p;($p=document.getElementById("tb-maya"))==null||$p.addEventListener("click",()=>He(zn("Maya",Ti())));var qp;(qp=document.getElementById("tb-coach"))==null||qp.addEventListener("click",()=>He(zn("Coach",Ti())));var jp;(jp=document.getElementById("tb-luna"))==null||jp.addEventListener("click",()=>He(zn("Luna",Ti())));document.getElementById("btn-add-bubble").onclick=()=>He(gc("Wait what?!",[0,6.2,0]));document.getElementById("tb-bubble").onclick=()=>He(gc("Subscribe!",[0,6.2,0]));document.querySelectorAll("[data-hair]").forEach(n=>{n.onclick=()=>{var e,i;const t=(e=et==null?void 0:et.userData)!=null&&e.isR6Rig?et:(i=et==null?void 0:et.userData)!=null&&i.isRobloxLimb?et.userData.parentRig:null;if(!t){alert("Select an R6 character first to attach or remove hair.");return}pt(),Zr(t,n.dataset.hair,t.userData.hairColor||"#4A3321"),mr()}});function ig(n,t,e=null){const i=we.children.filter(d=>{var p;return((p=d.userData)==null?void 0:p.isSceneKit)||d.name==="RobloxCity"||d.name==="StoryStreet"}),s=d=>{pt(),d&&i.forEach(g=>{Qt.removeObject(g),et===g&&ci(null),we.remove(g)});const p=t();xs(p),we.add(p),Pt.scanPracticals(),Pt.applyPracticalStates(ft),jn(),Xe(),Vn(),ci(p),e&&e(p)};if(i.length===0){s(!1);return}const r=document.getElementById("scene-replace-modal"),a=document.getElementById("scene-modal-title"),o=document.getElementById("scene-modal-desc"),l=document.getElementById("btn-scene-replace"),c=document.getElementById("btn-scene-add"),h=document.getElementById("btn-scene-cancel");if(!r||!l||!c||!h){s(!0);return}a.textContent=`Load ${n}`,o.textContent=`Replace existing set (${i.map(d=>d.name).join(", ")}) or add ${n} alongside it?`,r.classList.remove("hidden");const u=()=>r.classList.add("hidden");l.onclick=()=>{u(),s(!0)},c.onclick=()=>{u(),s(!1)},h.onclick=u}const sg=()=>ig("Premade City",()=>jm(),()=>{Ht.position.set(16,13,28),Se.target.set(0,3,2),Se.update()});document.getElementById("btn-load-city").onclick=sg;document.getElementById("tb-city").onclick=sg;const rg=()=>ig("Story Street",()=>mw(),()=>{Ht.position.set(14,7.5,42),Se.target.set(0,3.5,0),Se.update()}),Vp=document.getElementById("btn-load-story-street");Vp&&(Vp.onclick=rg);const Gp=document.getElementById("tb-story-street");Gp&&(Gp.onclick=rg);const yh=document.getElementById("tl-stepped-15-chk");yh&&(yh.onchange=()=>{pt(),wo=yh.checked,un()});document.querySelectorAll("[data-preset]").forEach(n=>{n.onclick=()=>He(Ni(n.dataset.preset,ng()))});document.querySelectorAll("[data-rig-anim]").forEach(n=>{n.onclick=()=>{var t;(t=et==null?void 0:et.userData)!=null&&t.isR6Rig&&(pt(),et.userData.activeAnim=n.dataset.rigAnim,id(et,ft,Od(et)),mr())}});function bw(n){const t=(Number(n)%24+24)%24,e=Math.floor(t),i=Math.round((t-e)*60)%60;return`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function cr(){const n=document.getElementById("light-hour-slider"),t=document.getElementById("light-hour-readout");if(n&&(n.value=String(Pt.hour)),t){const e=Math.round(Pt.sunElevationDeg),i=Pt.mode==="day"?"DAY":Pt.mode==="night"?"NIGHT":e<4?"DUSK/NIGHT":"AUTO",s=e<4||Pt.mode==="night"?"Lights ON":"Lights OFF";t.textContent=`${bw(Pt.hour)} · ${i} (${e}°) · ${s}`}}function Xe(){const n=document.getElementById("lights-panel-body");if(!n)return;n.innerHTML="";const t=document.createElement("div");t.className="light-events-strip";const e=document.createElement("span");if(e.className="light-group-title",e.textContent=`Events (${Pt.events.length})`,t.appendChild(e),Pt.events.length===0){const i=document.createElement("span");i.className="tl-time",i.textContent='Click "ON @" or "OFF @" on a group or light to add a single switch event at playhead.',t.appendChild(i)}else Pt.events.forEach(i=>{const s=document.createElement("span");s.className="light-event-chip";const r=i.targetType==="light"?Pt.practicals.find(c=>c.id===i.targetId):null,a=i.targetType==="group"?i.targetId:(r==null?void 0:r.label)||i.targetId,o=document.createElement("button");o.type="button",o.className="tl-btn mini",o.textContent=`${i.time.toFixed(2)}s ${a}: ${i.state?"ON":"OFF"}`,o.onclick=()=>{ft=Math.min(Qt.duration,Math.max(0,i.time)),Hn.value=String(ft),un()};const l=document.createElement("button");l.type="button",l.className="tl-btn mini danger",l.textContent="×",l.title="Delete light event",l.onclick=()=>{pt(),Pt.deleteEvent(i.id),Pt.applyPracticalStates(ft),Xe()},s.append(o,l),t.appendChild(s)});n.appendChild(t),O0.forEach(i=>{const s=Pt.practicals.filter(u=>u.group===i),r=document.createElement("div");r.className="light-group-card";const a=document.createElement("div");a.className="light-group-head";const o=document.createElement("span");o.className="light-group-title",o.textContent=`${i} (${s.length})`,a.appendChild(o);const l=Pt.groupOverrides[i],c=(u,d,p,g)=>{const _=document.createElement("button");return _.type="button",_.className=`tl-btn mini ${p||""} ${d?"active":""}`.trim(),_.textContent=u,_.onclick=g,_},h=document.createElement("div");if(h.style.display="flex",h.style.gap="3px",h.style.flexWrap="wrap",h.append(c("ON",l===!0,"accent",()=>{pt(),Pt.setGroupOverride(i,!0),Pt.applyPracticalStates(ft),Xe()}),c("OFF",l===!1,"",()=>{pt(),Pt.setGroupOverride(i,!1),Pt.applyPracticalStates(ft),Xe()}),c("Auto",l===null,"",()=>{pt(),Pt.setGroupOverride(i,null),Pt.applyPracticalStates(ft),Xe()}),c("ON @",!1,"",()=>{pt(),Pt.addEvent("group",i,ft,!0),Pt.applyPracticalStates(ft),Xe()}),c("OFF @",!1,"",()=>{pt(),Pt.addEvent("group",i,ft,!1),Pt.applyPracticalStates(ft),Xe()})),a.appendChild(h),r.appendChild(a),s.length===0){const u=document.createElement("div");u.className="tl-time",u.textContent="No fixtures in workspace.",r.appendChild(u)}else if(s.slice(0,24).forEach(u=>{const d=document.createElement("div");d.className="light-row";const p=document.createElement("span");p.className="light-row-name",p.title=u.label,p.textContent=u.label;const g=Pt.lightOverrides.get(u.id)||{on:null,intensity:1.2},_=c(g.on===!0?"ON":g.on===!1?"OFF":"Auto",g.on!==null,g.on===!0?"accent":"",()=>{pt();const x=g.on===null?!0:g.on===!0?!1:null;Pt.setLightOverride(u.id,{on:x}),Pt.applyPracticalStates(ft),Xe()}),m=document.createElement("input");m.type="range",m.min="0",m.max="4",m.step="0.1",m.value=String(g.intensity),m.className="mini-range",m.style.width="56px",m.title=`Intensity: ${g.intensity.toFixed(1)}`,m.oninput=()=>{const x=parseFloat(m.value)||0;Pt.setLightOverride(u.id,{intensity:x}),Pt.applyPracticalStates(ft),m.title=`Intensity: ${x.toFixed(1)}`},m.onchange=()=>pt();const f=c("ON@",!1,"",()=>{pt(),Pt.addEvent("light",u.id,ft,!0),Pt.applyPracticalStates(ft),Xe()}),y=c("OFF@",!1,"",()=>{pt(),Pt.addEvent("light",u.id,ft,!1),Pt.applyPracticalStates(ft),Xe()});d.append(p,_,m,f,y),r.appendChild(d)}),s.length>24){const u=document.createElement("div");u.className="tl-time",u.textContent=`+${s.length-24} more fixtures (controlled via group switch)`,r.appendChild(u)}n.appendChild(r)})}const ag=()=>{pt(),sr="day",Pt.applyDay(),Pt.applyPracticalStates(ft),cr(),Xe()},og=()=>{pt(),sr="night",Pt.applyNight(),Pt.applyPracticalStates(ft),cr(),Xe()};var Zp;(Zp=document.getElementById("btn-preset-day"))==null||Zp.addEventListener("click",ag);var Kp;(Kp=document.getElementById("dock-btn-day"))==null||Kp.addEventListener("click",ag);var Jp;(Jp=document.getElementById("btn-preset-night"))==null||Jp.addEventListener("click",og);var Qp;(Qp=document.getElementById("dock-btn-night"))==null||Qp.addEventListener("click",og);const vl=document.getElementById("light-hour-slider");vl&&(vl.oninput=()=>{sr="auto",Pt.applyHour(parseFloat(vl.value)),Pt.applyPracticalStates(ft),cr()},vl.onchange=()=>{pt(),Xe()});var tm;(tm=document.getElementById("btn-rescan-lights"))==null||tm.addEventListener("click",()=>{Pt.scanPracticals(),Pt.applyPracticalStates(ft),Xe(),Vn()});const ww={sunset:{hor:"#e08952",top:"#4a5588",hemi:"#fed7aa",sun:"#fb923c",intensity:1.5,fog:.011,exp:1.05},neon:{hor:"#16092a",top:"#070210",hemi:"#4c1d95",sun:"#c084fc",intensity:.85,fog:.014,exp:1.25}};function lg(n){var e;if(n==="day"){sr="day",Pt.applyDay(),cr(),Xe();return}if(n==="night"){sr="night",Pt.applyNight(),cr(),Xe();return}const t=ww[n];t&&(sr=n,(e=Ys==null?void 0:Ys.material)!=null&&e.uniforms&&(Ys.material.uniforms.uHorizon.value.set(t.hor),Ys.material.uniforms.uTop.value.set(t.top)),Tn.background=new ht(t.hor),Tn.fog=new Ao(new ht(t.hor).getHex(),t.fog),Fd.color.set(t.hemi),_n.color.set(t.sun),_n.intensity=t.intensity,Dn.toneMappingExposure=t.exp)}document.querySelectorAll("[data-sky]").forEach(n=>{n.onclick=()=>{pt(),lg(n.dataset.sky)}});function Tw(n=!1){const t=new ur;n||!et?we.children.length>0?t.setFromObject(we):t.set(new P(-12,0,-12),new P(12,10,12)):t.setFromObject(et);const e=new P,i=new P;t.getCenter(e),t.getSize(i);const s=Math.max(1.8,i.length()*.5);return{box:t,center:e,size:i,radius:s}}function Xd(n){var f,y;Y0();const t={hero:{dir:[.55,.28,.78],fov:50,mult:1.35,roll:0},closeup:{dir:[.16,.08,.98],fov:42,mult:.72,roll:0,focusHead:!0},low:{dir:[.35,-.18,.92],fov:62,mult:1.25,roll:0},ots:{dir:[.52,.25,-.82],fov:50,mult:1.05,roll:0},side:{dir:[.99,.12,.08],fov:48,mult:1.45,roll:0},top:{dir:[0,.99,.08],fov:55,mult:1.65,roll:0},citywide:{dir:[.52,.42,.74],fov:60,mult:1.15,roll:0,wholeScene:!0},dutch:{dir:[.55,.2,.81],fov:62,mult:1.25,roll:.2}},e=t[n]||t.hero,{center:i,size:s,radius:r}=Tw(!!e.wholeScene),a=i.clone();e.focusHead&&((f=et==null?void 0:et.userData)!=null&&f.isR6Rig)&&((y=et.userData.limbs)!=null&&y.Head)?et.userData.limbs.Head.getWorldPosition(a):e.focusHead&&(a.y+=s.y*.25);const o=e.focusHead?Math.max(1.2,s.y*.34):r,l=Pn.degToRad(e.fov*.5),c=Math.max(.4,Ht.aspect||9/16),h=Math.atan(Math.tan(l)*c),u=Math.sin(Math.min(l,h)),d=o/Math.max(.2,u)*e.mult,p=new P(...e.dir).normalize(),g=a.clone().addScaledVector(p,d);g.y<1&&(g.y=1),xn={startPos:Ht.position.clone(),endPos:g,startTarget:Se.target.clone(),endTarget:a,startFov:Ht.fov,endFov:e.fov,startRoll:0,endRoll:e.roll,progress:0},document.querySelectorAll(".cam-pill[data-cam]").forEach(x=>{x.classList.toggle("active",x.dataset.cam===n)});const _=document.getElementById("cam-fov-slider"),m=document.getElementById("cam-fov-val");_&&m&&(_.value=String(e.fov),m.textContent=`${e.fov}°`)}document.querySelectorAll("[data-cam]").forEach(n=>{n.onclick=()=>Xd(n.dataset.cam)});document.getElementById("cam-fov-slider").oninput=n=>{const t=Number(n.target.value);Ht.fov=t,Ht.updateProjectionMatrix(),document.getElementById("cam-fov-val").textContent=`${t}°`};document.getElementById("btn-toggle-grid").onclick=()=>{Ms.visible=!Ms.visible};document.getElementById("btn-cam-from-here").onclick=X0;document.getElementById("btn-quick-cam-from-here").onclick=X0;document.getElementById("btn-reset-cam").onclick=()=>Xd("hero");document.getElementById("btn-duplicate").onclick=Z0;document.getElementById("btn-delete").onclick=()=>kd(et);let hs=!1;const yl=document.getElementById("btn-shorts-mode");yl&&(yl.classList.add("active"),yl.textContent="9:16 Viewport",yl.onclick=n=>{hs=!hs,oc=!hs,cs.classList.toggle("wide-view",hs),n.currentTarget.classList.toggle("active",!hs),n.currentTarget.textContent=hs?"Wide Viewport":"9:16 Viewport",document.getElementById("shorts-overlay").classList.add("hidden"),Bo(),Ks(ft)});oc=!0;const Na=document.getElementById("btn-record-video"),Ba=document.getElementById("hud-rec");Na.onclick=async()=>{var n;if(ir.isRecording)ir.stop();else{Tc(!1);const t=Qt.duration,e=ge.getAll().length>0,i=En.visible,s=hn.getHelper().visible,r=document.getElementById("caption-preview-layer").style.display,a=Math.max(1,Math.round(t*30));Na.classList.add("recording"),Na.textContent="⏹ Cancel Export",Ba.classList.remove("hidden"),Ba.textContent="● Preparing audio...",Zs.textContent=`Rendering 0/${a}f @ 30fps`;const o=((n=document.getElementById("rec-include-audio-chk"))==null?void 0:n.checked)!==!1;let l=null;if(o)try{l=await Re.renderOffline(t,48e3)}catch(c){console.warn("Offline audio render skipped:",c)}else Ba.textContent="● Preparing silent H.264 MP4...";ft=0,Hn.value="0",await ir.start({duration:t,audioBuffer:l,cameraSource:Ht,beforeRender:()=>{En.visible=!1,hn.getHelper().visible=!1,document.getElementById("caption-preview-layer").style.display="none"},afterRender:()=>{En.visible=i&&!!et,hn.getHelper().visible=s,document.getElementById("caption-preview-layer").style.display=r,Bo(),Na.classList.remove("recording"),Na.textContent="⏺ Record Video",Ba.classList.add("hidden")},prepareFrame:(c,h)=>{if(ft=c,Hn.value=String(c),zd.textContent=`${c.toFixed(2)}s / ${t.toFixed(2)}s`,Gd(c),e){const{shot:u,prevShot:d}=ge.getShotContextAtTime(c);u?(ge.applyShotToCamera(u,h,null,lr,d,c,30),h.aspect=1080/1920,h.updateProjectionMatrix(),uo(u)):Oe?va(h,null):(h.position.copy(Ht.position),h.quaternion.copy(Ht.quaternion),h.fov=Ht.fov,h.aspect=1080/1920,h.updateProjectionMatrix())}else Oe?va(h,null):(h.position.copy(Ht.position),h.quaternion.copy(Ht.quaternion),h.fov=Ht.fov,h.aspect=1080/1920,h.updateProjectionMatrix());return{captionWord:ri.getActiveWord(c)}},onTick:(c,h,u,d)=>{const p=Math.round(u/d*100);Ba.textContent=`● RENDER 1080×1920 · ${u}/${d}f (${p}%)`,Zs.textContent=`Exporting ${c.toFixed(1)}s / ${h.toFixed(1)}s · 30fps`},onStop:({ext:c,sizeBytes:h,frameCount:u,fps:d,measuredMbps:p})=>{const g=(h/1048576).toFixed(2),_=p.toFixed(2);Dp=`Saved .${c} · ${g} MB · ${_} Mbps · ${u}f @ ${d}fps`,Zs.textContent=Dp,Zs.title=`Measured output: ${g} MB, ${u} frames, ${(u/d).toFixed(2)}s, ${_} Mbps`}})}};document.getElementById("btn-export-json").onclick=async()=>{const n=Es(),t=new Blob([JSON.stringify(n,null,2)],{type:"application/json"}),e=URL.createObjectURL(t),i=document.createElement("a");i.href=e,i.download="roblox-place.json",i.click(),setTimeout(()=>URL.revokeObjectURL(e),3e3),Ec(),await sc()};document.getElementById("btn-import-json").onclick=()=>document.getElementById("file-import-json").click();document.getElementById("file-import-json").onchange=async n=>{var e;const t=(e=n.target.files)==null?void 0:e[0];if(n.target.value="",!!t)try{const i=JSON.parse(await t.text());pt(),await No(i,{decodeAudio:!0}),Ec(),await sc()}catch(i){alert(`Failed to load place file: ${i.message||i}`)}};setInterval(()=>{Uo&&!ir.isRecording&&k0(Es())},3e4);window.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Uo&&!ir.isRecording&&k0(Es())});async function Aw(){const n=new URLSearchParams(window.location.search),t=n.get("scene")||n.get("place");if(!t)return!1;try{const e=await fetch(t);if(!e.ok)throw new Error(`HTTP ${e.status}`);const i=await e.json();return await No(i,{decodeAudio:!0}),Ec(),!0}catch(e){return console.error("Failed to load scene from URL:",t,e),alert(`Could not load scene from link: ${e.message||e}`),!1}}async function Cw(){if(await Aw())return;const t=sw();if(!t||!t.savedAt)return;const e=await rw();if(!e||!e.snapshot||!Array.isArray(e.snapshot.items)||e.snapshot.items.length===0){await sc();return}const i=document.getElementById("autosave-banner"),s=document.getElementById("autosave-banner-text"),r=document.getElementById("btn-autosave-restore"),a=document.getElementById("btn-autosave-dismiss");if(!i||!s||!r||!a)return;const o=new Date(e.savedAt).toLocaleString();s.textContent=`Recovered unsaved autosave from ${o}.`,i.classList.remove("hidden"),r.onclick=async()=>{await No(e.snapshot,{decodeAudio:!0}),Nd(),i.classList.add("hidden")},a.onclick=async()=>{await sc(),i.classList.add("hidden")}}window.addEventListener("keydown",n=>{const t=n.target.tagName,e=n.key.toLowerCase(),i=(n.ctrlKey||n.metaKey)&&(e==="z"||e==="y");if(!(t==="INPUT"&&!(i&&n.target.type==="checkbox")||t==="SELECT"||t==="TEXTAREA"))if((n.ctrlKey||n.metaKey)&&e==="z"&&!n.shiftKey)n.preventDefault(),$0();else if((n.ctrlKey||n.metaKey)&&(e==="y"||e==="z"&&n.shiftKey))n.preventDefault(),q0();else if((n.ctrlKey||n.metaKey)&&e==="d")n.preventDefault(),Z0();else if(e==="q")qa("select");else if(e==="w")qa("move");else if(e==="e")qa("rotate");else if(e==="r")qa("scale");else if(e==="delete"||e==="backspace")xe>=0&&(n.shiftKey||Io==="timeline")?wc():kd(et);else if(e===" ")n.preventDefault(),Wd();else{const s={1:"hero",2:"closeup",3:"low",4:"ots",5:"side",6:"top",7:"citywide",8:"dutch"};s[e]&&Xd(s[e])}});function Rw(){const n=jm(),t=zn("Noob",[-2.5,1.2,12]);t.userData.activeAnim="wave";const e=zn("Bacon",[2.5,1.2,12]);e.userData.activeAnim="dance";const i=gc("WAIT FOR THE END! 😱",[-2.5,7.5,12]);[n,t,e,i].forEach(s=>{xs(s),we.add(s)}),Ht.position.set(16,13,28),Se.target.set(0,3,2),Hd(),Pt.scanPracticals(),Pt.applyDay(),cr(),jn(),ds(),Xe(),ra(),Js(),Vn(),ci(e),Fo(),Ec()}Rw();Cw();function Bo(){if(ir.isRecording)return;const n=Dn.domElement;let t=n.clientWidth,e=n.clientHeight;if((t<=0||e<=0)&&(e=cs.clientHeight,t=hs?cs.clientWidth:Math.round(e*(9/16))),!hs&&cs.clientWidth>0&&cs.clientHeight>0){const i=cs.clientHeight,s=cs.clientWidth;i*(9/16)<=s?(e=i,t=Math.round(i*(9/16))):(t=s,e=Math.round(s*(16/9)))}t>0&&e>0&&(Ht.aspect=t/e,Ht.updateProjectionMatrix(),Dn.setSize(t,e,!1))}window.addEventListener("resize",Bo);new ResizeObserver(Bo).observe(cs);Bo();let Wp=performance.now();function cg(n){requestAnimationFrame(cg);const t=Math.min(.05,(n-Wp)/1e3);if(Wp=n,!ir.isRecording){if(fs?(ft+=t,ft>Qt.duration&&(document.getElementById("tl-loop-chk").checked?(ft=0,Re.playFrom(0,Qt.duration)):(ft=Qt.duration,Tc(!1))),Hn.value=String(ft),un()):(Oe&&va(Ht,Se.target),et&&En.update()),xn){xn.progress=Math.min(1,xn.progress+t*3.5);const e=xn.progress,i=e*e*(3-2*e);Ht.position.lerpVectors(xn.startPos,xn.endPos,i),Se.target.lerpVectors(xn.startTarget,xn.endTarget,i),Ht.fov=Pn.lerp(xn.startFov,xn.endFov,i),Ht.updateProjectionMatrix(),Se.update(),xn.endRoll!==0&&Ht.rotateZ(xn.endRoll*i),e>=1&&(xn=null)}else Oe||Se.update();Dn.render(Tn,Ht)}}requestAnimationFrame(cg);
