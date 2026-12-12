var Sm=Object.defineProperty;var Em=(n,e,t)=>e in n?Sm(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Xr=(n,e,t)=>Em(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sh="160",bm=0,tf=1,Tm=2,Rd=1,Cd=2,Ai=3,fr=0,yn=1,ei=2,or=0,ys=1,nf=2,rf=3,sf=4,wm=5,Rr=100,Am=101,Rm=102,of=103,af=104,Cm=200,Lm=201,Pm=202,Dm=203,Tc=204,wc=205,Um=206,Im=207,Nm=208,Fm=209,Om=210,km=211,Bm=212,zm=213,Hm=214,Gm=0,Vm=1,Wm=2,Na=3,Xm=4,qm=5,Ym=6,$m=7,Ld=0,jm=1,Km=2,ar=0,Zm=1,Jm=2,Qm=3,Pd=4,e0=5,t0=6,Dd=300,Cs=301,Ls=302,Ac=303,Rc=304,il=306,Cc=1e3,ti=1001,Lc=1002,vn=1003,lf=1004,bl=1005,zn=1006,n0=1007,Mo=1008,lr=1009,i0=1010,r0=1011,oh=1012,Ud=1013,er=1014,tr=1015,yo=1016,Id=1017,Nd=1018,Dr=1020,s0=1021,ni=1023,o0=1024,a0=1025,Ur=1026,Ps=1027,l0=1028,Fd=1029,c0=1030,Od=1031,kd=1033,Tl=33776,wl=33777,Al=33778,Rl=33779,cf=35840,hf=35841,ff=35842,uf=35843,Bd=36196,df=37492,pf=37496,mf=37808,gf=37809,_f=37810,vf=37811,xf=37812,Mf=37813,yf=37814,Sf=37815,Ef=37816,bf=37817,Tf=37818,wf=37819,Af=37820,Rf=37821,Cl=36492,Cf=36494,Lf=36495,h0=36283,Pf=36284,Df=36285,Uf=36286,zd=3e3,Ir=3001,f0=3200,u0=3201,Hd=0,d0=1,Wn="",$t="srgb",Oi="srgb-linear",ah="display-p3",rl="display-p3-linear",Fa="linear",St="srgb",Oa="rec709",ka="p3",qr=7680,If=519,p0=512,m0=513,g0=514,Gd=515,_0=516,v0=517,x0=518,M0=519,Pc=35044,Nf="300 es",Dc=1035,Ui=2e3,Ba=2001;class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ll=Math.PI/180,Uc=180/Math.PI;function cr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function bn(n,e,t){return Math.max(e,Math.min(t,n))}function y0(n,e){return(n%e+e)%e}function Pl(n,e,t){return(1-t)*n+t*e}function Ff(n){return(n&n-1)===0&&n!==0}function Ic(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,i,r,s,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],g=i[8],_=r[0],p=r[3],f=r[6],x=r[1],v=r[4],S=r[7],R=r[2],A=r[5],w=r[8];return s[0]=o*_+a*x+l*R,s[3]=o*p+a*v+l*A,s[6]=o*f+a*S+l*w,s[1]=c*_+h*x+d*R,s[4]=c*p+h*v+d*A,s[7]=c*f+h*S+d*w,s[2]=u*_+m*x+g*R,s[5]=u*p+m*v+g*A,s[8]=u*f+m*S+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,m=c*s-o*l,g=t*d+i*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Dl=new et;function Vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function za(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S0(){const n=za("canvas");return n.style.display="block",n}const Of={};function ho(n){n in Of||(Of[n]=!0,console.warn(n))}const kf=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bf=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ko={[Oi]:{transfer:Fa,primaries:Oa,toReference:n=>n,fromReference:n=>n},[$t]:{transfer:St,primaries:Oa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[rl]:{transfer:Fa,primaries:ka,toReference:n=>n.applyMatrix3(Bf),fromReference:n=>n.applyMatrix3(kf)},[ah]:{transfer:St,primaries:ka,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Bf),fromReference:n=>n.applyMatrix3(kf).convertLinearToSRGB()}},E0=new Set([Oi,rl]),pt={enabled:!0,_workingColorSpace:Oi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!E0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=ko[e].toReference,r=ko[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ko[n].primaries},getTransfer:function(n){return n===Wn?Fa:ko[n].transfer}};function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ul(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Yr;class Wd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yr===void 0&&(Yr=za("canvas")),Yr.width=e.width,Yr.height=e.height;const i=Yr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ss(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ss(t[i]/255)*255):t[i]=Ss(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let b0=0;class Xd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=cr(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Il(r[o].image)):s.push(Il(r[o]))}else s=Il(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let T0=0;class wn extends zs{constructor(e=wn.DEFAULT_IMAGE,t=wn.DEFAULT_MAPPING,i=ti,r=ti,s=zn,o=Mo,a=ni,l=lr,c=wn.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=cr(),this.name="",this.source=new Xd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ho("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ir?$t:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cc:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cc:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ho("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===$t?Ir:zd}set encoding(e){ho("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ir?$t:Wn}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Dd;wn.DEFAULT_ANISOTROPY=1;class Kt{constructor(e=0,t=0,i=0,r=1){Kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],_=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,S=(m+1)/2,R=(f+1)/2,A=(h+u)/4,w=(d+_)/4,U=(g+p)/4;return v>S&&v>R?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=A/i,s=w/i):S>R?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=U/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=w/s,r=U/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class w0 extends zs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(ho("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ir?$t:Wn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new wn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Or extends w0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qd extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class A0 extends wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3];const u=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==m||h!==g){let p=1-a;const f=l*u+c*m+h*g+d*_,x=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){const R=Math.sqrt(v),A=Math.atan2(R,f*x);p=Math.sin(p*A)/R,a=Math.sin(a*A)/R}const S=a*x;if(l=l*p+u*S,c=c*p+m*S,h=h*p+g*S,d=d*p+_*S,p===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o],u=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+h*d+l*m-c*u,e[t+1]=l*g+h*u+c*d-a*m,e[t+2]=c*g+h*m+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),d=a(s/2),u=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>d){const m=2*Math.sqrt(1+i-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-i-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bn(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nl=new P,zf=new qn;class Hr{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bo.copy(i.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),zo.subVectors(this.max,Ys),$r.subVectors(e.a,Ys),jr.subVectors(e.b,Ys),Kr.subVectors(e.c,Ys),zi.subVectors(jr,$r),Hi.subVectors(Kr,jr),_r.subVectors($r,Kr);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-_r.z,_r.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,_r.z,0,-_r.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-_r.y,_r.x,0];return!Fl(t,$r,jr,Kr,zo)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,$r,jr,Kr,zo))?!1:(Ho.crossVectors(zi,Hi),t=[Ho.x,Ho.y,Ho.z],Fl(t,$r,jr,Kr,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mi=[new P,new P,new P,new P,new P,new P,new P,new P],Yn=new P,Bo=new Hr,$r=new P,jr=new P,Kr=new P,zi=new P,Hi=new P,_r=new P,Ys=new P,zo=new P,Ho=new P,vr=new P;function Fl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vr.fromArray(n,s);const a=r.x*Math.abs(vr.x)+r.y*Math.abs(vr.y)+r.z*Math.abs(vr.z),l=e.dot(vr),c=t.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const R0=new Hr,$s=new P,Ol=new P;class Po{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):R0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);const t=$s.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(Ol)),this.expandByPoint($s.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new P,kl=new P,Go=new P,Gi=new P,Bl=new P,Vo=new P,zl=new P;class Yd{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(kl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=Gi.dot(this.direction),l=-Gi.dot(Go),c=Gi.lengthSq(),h=Math.abs(1-o*o);let d,u,m,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(kl).addScaledVector(Go,u),m}intersectSphere(e,t){yi.subVectors(e.center,this.origin);const i=yi.dot(this.direction),r=yi.dot(yi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,i,r,s){Bl.subVectors(t,e),Vo.subVectors(i,e),zl.crossVectors(Bl,Vo);let o=this.direction.dot(zl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,e);const l=a*this.direction.dot(Vo.crossVectors(Gi,Vo));if(l<0)return null;const c=a*this.direction.dot(Bl.cross(Gi));if(c<0||l+c>o)return null;const h=-a*Gi.dot(zl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,i,r,s,o,a,l,c,h,d,u,m,g,_,p){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,d,u,m,g,_,p)}set(e,t,i,r,s,o,a,l,c,h,d,u,m,g,_,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),s=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=o*h,m=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,m=l*d,g=c*h,_=c*d;t[0]=u+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,m=l*d,g=c*h,_=c*d;t[0]=u-_*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,m=o*d,g=a*h,_=a*d;t[0]=l*h,t[4]=g*c-m,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=o*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,L0)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Vi.crossVectors(i,Rn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Vi.crossVectors(i,Rn)),Vi.normalize(),Wo.crossVectors(Rn,Vi),r[0]=Vi.x,r[4]=Wo.x,r[8]=Rn.x,r[1]=Vi.y,r[5]=Wo.y,r[9]=Rn.y,r[2]=Vi.z,r[6]=Wo.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],g=i[2],_=i[6],p=i[10],f=i[14],x=i[3],v=i[7],S=i[11],R=i[15],A=r[0],w=r[4],U=r[8],M=r[12],b=r[1],O=r[5],V=r[9],ie=r[13],D=r[2],G=r[6],q=r[10],K=r[14],$=r[3],j=r[7],Z=r[11],oe=r[15];return s[0]=o*A+a*b+l*D+c*$,s[4]=o*w+a*O+l*G+c*j,s[8]=o*U+a*V+l*q+c*Z,s[12]=o*M+a*ie+l*K+c*oe,s[1]=h*A+d*b+u*D+m*$,s[5]=h*w+d*O+u*G+m*j,s[9]=h*U+d*V+u*q+m*Z,s[13]=h*M+d*ie+u*K+m*oe,s[2]=g*A+_*b+p*D+f*$,s[6]=g*w+_*O+p*G+f*j,s[10]=g*U+_*V+p*q+f*Z,s[14]=g*M+_*ie+p*K+f*oe,s[3]=x*A+v*b+S*D+R*$,s[7]=x*w+v*O+S*G+R*j,s[11]=x*U+v*V+S*q+R*Z,s[15]=x*M+v*ie+S*K+R*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14],g=e[3],_=e[7],p=e[11],f=e[15];return g*(+s*l*d-r*c*d-s*a*u+i*c*u+r*a*m-i*l*m)+_*(+t*l*m-t*c*u+s*o*u-r*o*m+r*c*h-s*l*h)+p*(+t*c*d-t*a*m-s*o*d+i*o*m+s*a*h-i*c*h)+f*(-r*a*h-t*l*d+t*a*u+r*o*d-i*o*u+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],g=e[12],_=e[13],p=e[14],f=e[15],x=d*p*c-_*u*c+_*l*m-a*p*m-d*l*f+a*u*f,v=g*u*c-h*p*c-g*l*m+o*p*m+h*l*f-o*u*f,S=h*_*c-g*d*c+g*a*m-o*_*m-h*a*f+o*d*f,R=g*d*l-h*_*l-g*a*u+o*_*u+h*a*p-o*d*p,A=t*x+i*v+r*S+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=x*w,e[1]=(_*u*s-d*p*s-_*r*m+i*p*m+d*r*f-i*u*f)*w,e[2]=(a*p*s-_*l*s+_*r*c-i*p*c-a*r*f+i*l*f)*w,e[3]=(d*l*s-a*u*s-d*r*c+i*u*c+a*r*m-i*l*m)*w,e[4]=v*w,e[5]=(h*p*s-g*u*s+g*r*m-t*p*m-h*r*f+t*u*f)*w,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*f-t*l*f)*w,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*m+t*l*m)*w,e[8]=S*w,e[9]=(g*d*s-h*_*s-g*i*m+t*_*m+h*i*f-t*d*f)*w,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*f+t*a*f)*w,e[11]=(h*a*s-o*d*s-h*i*c+t*d*c+o*i*m-t*a*m)*w,e[12]=R*w,e[13]=(h*_*r-g*d*r+g*i*u-t*_*u-h*i*p+t*d*p)*w,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*p-t*a*p)*w,e[15]=(o*d*r-h*a*r+h*i*l-t*d*l-o*i*u+t*a*u)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,m=s*h,g=s*d,_=o*h,p=o*d,f=a*d,x=l*c,v=l*h,S=l*d,R=i.x,A=i.y,w=i.z;return r[0]=(1-(_+f))*R,r[1]=(m+S)*R,r[2]=(g-v)*R,r[3]=0,r[4]=(m-S)*A,r[5]=(1-(u+f))*A,r[6]=(p+x)*A,r[7]=0,r[8]=(g+v)*w,r[9]=(p-x)*w,r[10]=(1-(u+_))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Zr.set(r[0],r[1],r[2]).length();const o=Zr.set(r[4],r[5],r[6]).length(),a=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$n.copy(this);const c=1/s,h=1/o,d=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ui){const l=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r);let m,g;if(a===Ui)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ba)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ui){const l=this.elements,c=1/(t-e),h=1/(i-r),d=1/(o-s),u=(t+e)*c,m=(i+r)*h;let g,_;if(a===Ui)g=(o+s)*d,_=-2*d;else if(a===Ba)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Zr=new P,$n=new yt,C0=new P(0,0,0),L0=new P(1,1,1),Vi=new P,Wo=new P,Rn=new P,Hf=new yt,Gf=new qn;class Do{constructor(e=0,t=0,i=0,r=Do.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(bn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(bn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-bn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-bn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Do.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let P0=0;const Vf=new P,Jr=new qn,Si=new yt,Xo=new P,js=new P,D0=new P,U0=new qn,Wf=new P(1,0,0),Xf=new P(0,1,0),qf=new P(0,0,1),I0={type:"added"},N0={type:"removed"};class Zt extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new P,t=new Do,i=new qn,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new et}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xo.copy(e):Xo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(js,Xo,this.up):Si.lookAt(Xo,js,this.up),this.quaternion.setFromRotationMatrix(Si),r&&(Si.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(Si),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(I0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,D0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Zt.DEFAULT_UP=new P(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new P,Ei=new P,Hl=new P,bi=new P,Qr=new P,es=new P,Yf=new P,Gl=new P,Vl=new P,Wl=new P;let qo=!1;class Hn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),jn.subVectors(e,t),r.cross(jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){jn.subVectors(r,t),Ei.subVectors(i,t),Hl.subVectors(e,t);const o=jn.dot(jn),a=jn.dot(Ei),l=jn.dot(Hl),c=Ei.dot(Ei),h=Ei.dot(Hl),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const u=1/d,m=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getUV(e,t,i,r,s,o,a,l){return qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qo=!0),this.getInterpolation(e,t,i,r,s,o,a,l)}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static isFrontFacing(e,t,i,r){return jn.subVectors(i,t),Ei.subVectors(e,t),jn.cross(Ei).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),jn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return qo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),qo=!0),Hn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return Hn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Qr.subVectors(r,i),es.subVectors(s,i),Gl.subVectors(e,i);const l=Qr.dot(Gl),c=es.dot(Gl);if(l<=0&&c<=0)return t.copy(i);Vl.subVectors(e,r);const h=Qr.dot(Vl),d=es.dot(Vl);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Qr,o);Wl.subVectors(e,s);const m=Qr.dot(Wl),g=es.dot(Wl);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(es,a);const p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return Yf.subVectors(s,r),a=(d-h)/(d-h+(m-g)),t.copy(r).addScaledVector(Yf,a);const f=1/(p+_+u);return o=_*f,a=u*f,t.copy(i).addScaledVector(Qr,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function Xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=y0(e,1),t=bn(t,0,1),i=bn(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Xl(o,s,e+1/3),this.g=Xl(o,s,e),this.b=Xl(o,s,e-1/3)}return pt.toWorkingColorSpace(this,r),this}setStyle(e,t=$t){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=$d[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=Ul(e.r),this.g=Ul(e.g),this.b=Ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return pt.fromWorkingColorSpace(cn.copy(this),e),Math.round(bn(cn.r*255,0,255))*65536+Math.round(bn(cn.g*255,0,255))*256+Math.round(bn(cn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(cn.copy(this),t);const i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=$t){pt.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,r=cn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Yo);const i=Pl(Wi.h,Yo.h,t),r=Pl(Wi.s,Yo.s,t),s=Pl(Wi.l,Yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Te;Te.NAMES=$d;let F0=0;class Hs extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ys,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=If,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(i.blending=this.blending),this.side!==fr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tc&&(i.blendSrc=this.blendSrc),this.blendDst!==wc&&(i.blendDst=this.blendDst),this.blendEquation!==Rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==If&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pr extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new P,$o=new Ie;class Fn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$o.fromBufferAttribute(this,t),$o.applyMatrix3(e),this.setXY(t,$o.x,$o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}}class jd extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kd extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let O0=0;const Bn=new yt,ql=new Zt,ts=new P,Cn=new Hr,Ks=new Hr,Yt=new P;class sn extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Kd:jd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ft(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Cn.min,Ks.min),Cn.expandByPoint(Yt),Yt.addVectors(Cn.max,Ks.max),Cn.expandByPoint(Yt)):(Cn.expandByPoint(Ks.min),Cn.expandByPoint(Ks.max))}Cn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(e,c),Yt.add(ts)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],h=[];for(let b=0;b<a;b++)c[b]=new P,h[b]=new P;const d=new P,u=new P,m=new P,g=new Ie,_=new Ie,p=new Ie,f=new P,x=new P;function v(b,O,V){d.fromArray(r,b*3),u.fromArray(r,O*3),m.fromArray(r,V*3),g.fromArray(o,b*2),_.fromArray(o,O*2),p.fromArray(o,V*2),u.sub(d),m.sub(d),_.sub(g),p.sub(g);const ie=1/(_.x*p.y-p.x*_.y);isFinite(ie)&&(f.copy(u).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ie),x.copy(m).multiplyScalar(_.x).addScaledVector(u,-p.x).multiplyScalar(ie),c[b].add(f),c[O].add(f),c[V].add(f),h[b].add(x),h[O].add(x),h[V].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let b=0,O=S.length;b<O;++b){const V=S[b],ie=V.start,D=V.count;for(let G=ie,q=ie+D;G<q;G+=3)v(i[G+0],i[G+1],i[G+2])}const R=new P,A=new P,w=new P,U=new P;function M(b){w.fromArray(s,b*3),U.copy(w);const O=c[b];R.copy(O),R.sub(w.multiplyScalar(w.dot(O))).normalize(),A.crossVectors(U,O);const ie=A.dot(h[b])<0?-1:1;l[b*4]=R.x,l[b*4+1]=R.y,l[b*4+2]=R.z,l[b*4+3]=ie}for(let b=0,O=S.length;b<O;++b){const V=S[b],ie=V.start,D=V.count;for(let G=ie,q=ie+D;G<q;G+=3)M(i[G+0]),M(i[G+1]),M(i[G+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);const r=new P,s=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(e)for(let u=0,m=e.count;u<m;u+=3){const g=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new Fn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $f=new yt,xr=new Yd,jo=new Po,jf=new P,ns=new P,is=new P,rs=new P,Yl=new P,Ko=new P,Zo=new Ie,Jo=new Ie,Qo=new Ie,Kf=new P,Zf=new P,Jf=new P,ea=new P,ta=new P;class ke extends Zt{constructor(e=new sn,t=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],d=s[l];h!==0&&(Yl.fromBufferAttribute(d,e),o?Ko.addScaledVector(Yl,h):Ko.addScaledVector(Yl.sub(t),h))}t.add(Ko)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),xr.copy(e.ray).recast(e.near),!(jo.containsPoint(xr.origin)===!1&&(xr.intersectSphere(jo,jf)===null||xr.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&($f.copy(s).invert(),xr.copy(e.ray).applyMatrix4($f),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],f=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,R=v;S<R;S+=3){const A=a.getX(S),w=a.getX(S+1),U=a.getX(S+2);r=na(this,f,e,i,c,h,d,A,w,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,f=_;p<f;p+=3){const x=a.getX(p),v=a.getX(p+1),S=a.getX(p+2);r=na(this,o,e,i,c,h,d,x,v,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const p=u[g],f=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,R=v;S<R;S+=3){const A=S,w=S+1,U=S+2;r=na(this,f,e,i,c,h,d,A,w,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,f=_;p<f;p+=3){const x=p,v=p+1,S=p+2;r=na(this,o,e,i,c,h,d,x,v,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function k0(n,e,t,i,r,s,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===fr,a),l===null)return null;ta.copy(a),ta.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:n}}function na(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,ns),n.getVertexPosition(l,is),n.getVertexPosition(c,rs);const h=k0(n,e,t,i,ns,is,rs,ea);if(h){r&&(Zo.fromBufferAttribute(r,a),Jo.fromBufferAttribute(r,l),Qo.fromBufferAttribute(r,c),h.uv=Hn.getInterpolation(ea,ns,is,rs,Zo,Jo,Qo,new Ie)),s&&(Zo.fromBufferAttribute(s,a),Jo.fromBufferAttribute(s,l),Qo.fromBufferAttribute(s,c),h.uv1=Hn.getInterpolation(ea,ns,is,rs,Zo,Jo,Qo,new Ie),h.uv2=h.uv1),o&&(Kf.fromBufferAttribute(o,a),Zf.fromBufferAttribute(o,l),Jf.fromBufferAttribute(o,c),h.normal=Hn.getInterpolation(ea,ns,is,rs,Kf,Zf,Jf,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};Hn.getNormal(ns,is,rs,d.normal),h.face=d}return h}class Lt extends sn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(d,2));function g(_,p,f,x,v,S,R,A,w,U,M){const b=S/w,O=R/U,V=S/2,ie=R/2,D=A/2,G=w+1,q=U+1;let K=0,$=0;const j=new P;for(let Z=0;Z<q;Z++){const oe=Z*O-ie;for(let ae=0;ae<G;ae++){const X=ae*b-V;j[_]=X*x,j[p]=oe*v,j[f]=D,c.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[f]=A>0?1:-1,h.push(j.x,j.y,j.z),d.push(ae/w),d.push(1-Z/U),K+=1}}for(let Z=0;Z<U;Z++)for(let oe=0;oe<w;oe++){const ae=u+oe+G*Z,X=u+oe+G*(Z+1),Q=u+(oe+1)+G*(Z+1),de=u+(oe+1)+G*Z;l.push(ae,X,de),l.push(X,Q,de),$+=6}a.addGroup(m,$,M),m+=$,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ds(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function _n(n){const e={};for(let t=0;t<n.length;t++){const i=Ds(n[t]);for(const r in i)e[r]=i[r]}return e}function B0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zd(n){return n.getRenderTarget()===null?n.outputColorSpace:pt.workingColorSpace}const z0={clone:Ds,merge:_n};var H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=B0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Jd extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Gn extends Jd{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Uc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ll*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ss=-90,os=1;class V0 extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(ss,os,e,t);r.layers=this.layers,this.add(r);const s=new Gn(ss,os,e,t);s.layers=this.layers,this.add(s);const o=new Gn(ss,os,e,t);o.layers=this.layers,this.add(o);const a=new Gn(ss,os,e,t);a.layers=this.layers,this.add(a);const l=new Gn(ss,os,e,t);l.layers=this.layers,this.add(l);const c=new Gn(ss,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Qd extends wn{constructor(e,t,i,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Cs,super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class W0 extends Or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(ho("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ir?$t:Wn),this.texture=new Qd(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lt(5,5,5),s=new kr({name:"CubemapFromEquirect",uniforms:Ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:or});s.uniforms.tEquirect.value=t;const o=new ke(r,s),a=t.minFilter;return t.minFilter===Mo&&(t.minFilter=zn),new V0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const $l=new P,X0=new P,q0=new et;class br{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=$l.subVectors(i,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta($l),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||q0.getNormalMatrix(e),r=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mr=new Po,ia=new P;class ch{constructor(e=new br,t=new br,i=new br,r=new br,s=new br,o=new br){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],m=r[8],g=r[9],_=r[10],p=r[11],f=r[12],x=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-s,u-c,p-m,S-f).normalize(),i[1].setComponents(l+s,u+c,p+m,S+f).normalize(),i[2].setComponents(l+o,u+h,p+g,S+x).normalize(),i[3].setComponents(l-o,u-h,p-g,S-x).normalize(),i[4].setComponents(l-a,u-d,p-_,S-v).normalize(),t===Ui)i[5].setComponents(l+a,u+d,p+_,S+v).normalize();else if(t===Ba)i[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){return Mr.center.set(0,0,0),Mr.radius=.7071067811865476,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ia.x=r.normal.x>0?e.max.x:e.min.x,ia.y=r.normal.y>0?e.max.y:e.min.y,ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ep(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Y0(n,e){const t=e.isWebGL2,i=new WeakMap;function r(c,h){const d=c.array,u=c.usage,m=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function s(c,h,d){const u=h.array,m=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,c),m.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let _=0,p=g.length;_<p;_++){const f=g[_];t?n.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count):n.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):n.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){const u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const d=i.get(c);if(d===void 0)i.set(c,r(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,c,h),d.version=c.version}}return{get:o,remove:a,update:l}}class Uo extends sn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,m=[],g=[],_=[],p=[];for(let f=0;f<h;f++){const x=f*u-o;for(let v=0;v<c;v++){const S=v*d-s;g.push(S,-x,0),_.push(0,0,1),p.push(v/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){const v=x+c*f,S=x+c*(f+1),R=x+1+c*(f+1),A=x+1+c*f;m.push(v,S,A),m.push(S,R,A)}this.setIndex(m),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.width,e.height,e.widthSegments,e.heightSegments)}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_g=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,wg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Hg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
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
#endif`,Yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,$g=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,e_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,c_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,f_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,P_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,U_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,G_=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,tv=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ov=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_v=`#define STANDARD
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
}`,vv=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,xv=`#define TOON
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
}`,Mv=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ev=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,bv=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,wv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,qe={alphahash_fragment:$0,alphahash_pars_fragment:j0,alphamap_fragment:K0,alphamap_pars_fragment:Z0,alphatest_fragment:J0,alphatest_pars_fragment:Q0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:rg,beginnormal_vertex:sg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:fg,clipping_planes_vertex:ug,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:_g,cube_uv_reflection_fragment:vg,defaultnormal_vertex:xg,displacementmap_pars_vertex:Mg,displacementmap_vertex:yg,emissivemap_fragment:Sg,emissivemap_pars_fragment:Eg,colorspace_fragment:bg,colorspace_pars_fragment:Tg,envmap_fragment:wg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:Hg,envmap_vertex:Lg,fog_vertex:Pg,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Ig,gradientmap_pars_fragment:Ng,lightmap_fragment:Fg,lightmap_pars_fragment:Og,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:$g,lights_fragment_maps:jg,lights_fragment_end:Kg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:e_,map_fragment:t_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:r_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:o_,morphcolor_vertex:a_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:f_,normal_fragment_maps:u_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:M_,opaque_fragment:y_,packing:S_,premultiplied_alpha_fragment:E_,project_vertex:b_,dithering_fragment:T_,dithering_pars_fragment:w_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:L_,shadowmap_vertex:P_,shadowmask_pars_fragment:D_,skinbase_vertex:U_,skinning_pars_vertex:I_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:O_,specularmap_pars_fragment:k_,tonemapping_fragment:B_,tonemapping_pars_fragment:z_,transmission_fragment:H_,transmission_pars_fragment:G_,uv_pars_fragment:V_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:Y_,background_frag:$_,backgroundCube_vert:j_,backgroundCube_frag:K_,cube_vert:Z_,cube_frag:J_,depth_vert:Q_,depth_frag:ev,distanceRGBA_vert:tv,distanceRGBA_frag:nv,equirect_vert:iv,equirect_frag:rv,linedashed_vert:sv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:hv,meshmatcap_vert:fv,meshmatcap_frag:uv,meshnormal_vert:dv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:_v,meshphysical_frag:vv,meshtoon_vert:xv,meshtoon_frag:Mv,points_vert:yv,points_frag:Sv,shadow_vert:Ev,shadow_frag:bv,sprite_vert:Tv,sprite_frag:wv},ce={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},fi={basic:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Te(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:_n([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:_n([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Te(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:_n([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:_n([ce.points,ce.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:_n([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:_n([ce.common,ce.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:_n([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:_n([ce.sprite,ce.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:_n([ce.common,ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:_n([ce.lights,ce.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};fi.physical={uniforms:_n([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const ra={r:0,b:0,g:0};function Av(n,e,t,i,r,s,o){const a=new Te(0);let l=s===!0?0:1,c,h,d=null,u=0,m=null;function g(p,f){let x=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),x=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===il)?(h===void 0&&(h=new ke(new Lt(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:Ds(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=pt.getTransfer(v.colorSpace)!==St,(d!==v||u!==v.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ke(new Uo(2,2),new kr({name:"BackgroundMaterial",uniforms:Ds(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=pt.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,f){p.getRGB(ra,Zd(n)),i.buffers.color.setClear(ra.r,ra.g,ra.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),l=f,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function Rv(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=p(null);let c=l,h=!1;function d(D,G,q,K,$){let j=!1;if(o){const Z=_(K,q,G);c!==Z&&(c=Z,m(c.object)),j=f(D,K,q,$),j&&x(D,K,q,$)}else{const Z=G.wireframe===!0;(c.geometry!==K.id||c.program!==q.id||c.wireframe!==Z)&&(c.geometry=K.id,c.program=q.id,c.wireframe=Z,j=!0)}$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,U(D,G,q,K),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function m(D){return i.isWebGL2?n.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function _(D,G,q){const K=q.wireframe===!0;let $=a[D.id];$===void 0&&($={},a[D.id]=$);let j=$[G.id];j===void 0&&(j={},$[G.id]=j);let Z=j[K];return Z===void 0&&(Z=p(u()),j[K]=Z),Z}function p(D){const G=[],q=[],K=[];for(let $=0;$<r;$++)G[$]=0,q[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:q,attributeDivisors:K,object:D,attributes:{},index:null}}function f(D,G,q,K){const $=c.attributes,j=G.attributes;let Z=0;const oe=q.getAttributes();for(const ae in oe)if(oe[ae].location>=0){const Q=$[ae];let de=j[ae];if(de===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),Q===void 0||Q.attribute!==de||de&&Q.data!==de.data)return!0;Z++}return c.attributesNum!==Z||c.index!==K}function x(D,G,q,K){const $={},j=G.attributes;let Z=0;const oe=q.getAttributes();for(const ae in oe)if(oe[ae].location>=0){let Q=j[ae];Q===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));const de={};de.attribute=Q,Q&&Q.data&&(de.data=Q.data),$[ae]=de,Z++}c.attributes=$,c.attributesNum=Z,c.index=K}function v(){const D=c.newAttributes;for(let G=0,q=D.length;G<q;G++)D[G]=0}function S(D){R(D,0)}function R(D,G){const q=c.newAttributes,K=c.enabledAttributes,$=c.attributeDivisors;q[D]=1,K[D]===0&&(n.enableVertexAttribArray(D),K[D]=1),$[D]!==G&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,G),$[D]=G)}function A(){const D=c.newAttributes,G=c.enabledAttributes;for(let q=0,K=G.length;q<K;q++)G[q]!==D[q]&&(n.disableVertexAttribArray(q),G[q]=0)}function w(D,G,q,K,$,j,Z){Z===!0?n.vertexAttribIPointer(D,G,q,$,j):n.vertexAttribPointer(D,G,q,K,$,j)}function U(D,G,q,K){if(i.isWebGL2===!1&&(D.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const $=K.attributes,j=q.getAttributes(),Z=G.defaultAttributeValues;for(const oe in j){const ae=j[oe];if(ae.location>=0){let X=$[oe];if(X===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){const Q=X.normalized,de=X.itemSize,Se=t.get(X);if(Se===void 0)continue;const ye=Se.buffer,Ge=Se.type,We=Se.bytesPerElement,Pe=i.isWebGL2===!0&&(Ge===n.INT||Ge===n.UNSIGNED_INT||X.gpuType===Ud);if(X.isInterleavedBufferAttribute){const ot=X.data,k=ot.stride,dn=X.offset;if(ot.isInstancedInterleavedBuffer){for(let we=0;we<ae.locationSize;we++)R(ae.location+we,ot.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let we=0;we<ae.locationSize;we++)S(ae.location+we);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let we=0;we<ae.locationSize;we++)w(ae.location+we,de/ae.locationSize,Ge,Q,k*We,(dn+de/ae.locationSize*we)*We,Pe)}else{if(X.isInstancedBufferAttribute){for(let ot=0;ot<ae.locationSize;ot++)R(ae.location+ot,X.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ot=0;ot<ae.locationSize;ot++)S(ae.location+ot);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let ot=0;ot<ae.locationSize;ot++)w(ae.location+ot,de/ae.locationSize,Ge,Q,de*We,de/ae.locationSize*ot*We,Pe)}}else if(Z!==void 0){const Q=Z[oe];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(ae.location,Q);break;case 3:n.vertexAttrib3fv(ae.location,Q);break;case 4:n.vertexAttrib4fv(ae.location,Q);break;default:n.vertexAttrib1fv(ae.location,Q)}}}}A()}function M(){V();for(const D in a){const G=a[D];for(const q in G){const K=G[q];for(const $ in K)g(K[$].object),delete K[$];delete G[q]}delete a[D]}}function b(D){if(a[D.id]===void 0)return;const G=a[D.id];for(const q in G){const K=G[q];for(const $ in K)g(K[$].object),delete K[$];delete G[q]}delete a[D.id]}function O(D){for(const G in a){const q=a[G];if(q[D.id]===void 0)continue;const K=q[D.id];for(const $ in K)g(K[$].object),delete K[$];delete q[D.id]}}function V(){ie(),h=!0,c!==l&&(c=l,m(c.object))}function ie(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:V,resetDefaultState:ie,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:O,initAttributes:v,enableAttribute:S,disableUnusedAttributes:A}}function Cv(n,e,t,i){const r=i.isWebGL2;let s;function o(h){s=h}function a(h,d){n.drawArrays(s,h,d),t.update(d,s,1)}function l(h,d,u){if(u===0)return;let m,g;if(r)m=n,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,h,d,u),t.update(d,s,u)}function c(h,d,u){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(s,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Lv(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,S=o||e.has("OES_texture_float"),R=v&&S,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:R,maxSamples:A}}function Pv(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new br,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||i!==0||r;return r=u,i=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,f=n.get(d);if(!r||g===null||g.length===0||s&&!p)s?h(null):c();else{const x=s?0:i,v=x*4;let S=f.clippingState||null;l.value=S,S=h(g,u,v,m);for(let R=0;R!==v;++R)S[R]=t[R];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,m,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const f=m+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,S=m;v!==_;++v,S+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function Dv(n){let e=new WeakMap;function t(o,a){return a===Ac?o.mapping=Cs:a===Rc&&(o.mapping=Ls),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ac||a===Rc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new W0(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class tp extends Jd{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const _s=4,Qf=[.125,.215,.35,.446,.526,.582],Cr=20,jl=new tp,eu=new Te;let Kl=null,Zl=0,Jl=0;const Tr=(1+Math.sqrt(5))/2,as=1/Tr,tu=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,Tr,as),new P(0,Tr,-as),new P(as,0,Tr),new P(-as,0,Tr),new P(Tr,as,0),new P(-Tr,as,0)];class nu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Kl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,Zl,Jl),e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:yo,format:ni,colorSpace:Oi,depthBuffer:!1},r=iu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uv(s)),this._blurMaterial=Iv(s,e,t)}return r}_compileMaterial(e){const t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,jl)}_sceneToCubeUV(e,t,i,r){const a=new Gn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(eu),h.toneMapping=ar,h.autoClear=!1;const m=new pr({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new ke(new Lt,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(eu),_=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):x===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const v=this._cubeSize;sa(r,x*v,f>2?v:0,v,v),h.setRenderTarget(r),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Cs||e.mapping===Ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;sa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,jl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=tu[(r-1)%tu.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ke(this._lodPlanes[r],c),u=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Cr-1),_=s/g,p=isFinite(s)?1+Math.floor(h*_):Cr;p>Cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Cr}`);const f=[];let x=0;for(let w=0;w<Cr;++w){const U=w/_,M=Math.exp(-U*U/2);f.push(M),w===0?x+=M:w<p&&(x+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/x;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-i;const S=this._sizeLods[r],R=3*S*(r>v-_s?r-v+_s:0),A=4*(this._cubeSize-S);sa(t,R,A,3*S,2*S),l.setRenderTarget(t),l.render(d,jl)}}function Uv(n){const e=[],t=[],i=[];let r=n;const s=n-_s+1+Qf.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-_s?l=Qf[o-n+_s-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,_=3,p=2,f=1,x=new Float32Array(_*g*m),v=new Float32Array(p*g*m),S=new Float32Array(f*g*m);for(let A=0;A<m;A++){const w=A%3*2/3-1,U=A>2?0:-1,M=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];x.set(M,_*g*A),v.set(u,p*g*A);const b=[A,A,A,A,A,A];S.set(b,f*g*A)}const R=new sn;R.setAttribute("position",new Fn(x,_)),R.setAttribute("uv",new Fn(v,p)),R.setAttribute("faceIndex",new Fn(S,f)),e.push(R),r>_s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function iu(n,e,t){const i=new Or(n,e,t);return i.texture.mapping=il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Iv(n,e,t){const i=new Float32Array(Cr),r=new P(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hh(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function ru(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function su(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Nv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ac||l===Rc,h=l===Cs||l===Ls;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=e.get(a);return t===null&&(t=new nu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),e.set(a,d),d.texture}else{if(e.has(a))return e.get(a).texture;{const d=a.image;if(c&&d&&d.height>0||h&&d&&r(d)){t===null&&(t=new nu(n));const u=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",s),u.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Fv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ov(n,e,t,i){const r={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let p=0,f=_.length;p<f;p++)e.remove(_[p])}u.removeEventListener("dispose",o),delete r[u.id];const m=s.get(u);m&&(e.remove(m),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)e.update(u[g],n.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const _=m[g];for(let p=0,f=_.length;p<f;p++)e.update(_[p],n.ARRAY_BUFFER)}}function c(d){const u=[],m=d.index,g=d.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let v=0,S=x.length;v<S;v+=3){const R=x[v+0],A=x[v+1],w=x[v+2];u.push(R,A,A,w,w,R)}}else if(g!==void 0){const x=g.array;_=g.version;for(let v=0,S=x.length/3-1;v<S;v+=3){const R=v+0,A=v+1,w=v+2;u.push(R,A,A,w,w,R)}}else return;const p=new(Vd(u)?Kd:jd)(u,1);p.version=_;const f=s.get(d);f&&e.remove(f),s.set(d,p)}function h(d){const u=s.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function kv(n,e,t,i){const r=i.isWebGL2;let s;function o(m){s=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){n.drawElements(s,g,a,m*l),t.update(g,s,1)}function d(m,g,_){if(_===0)return;let p,f;if(r)p=n,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](s,g,a,m*l,_),t.update(g,s,_)}function u(m,g,_){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<_;f++)this.render(m[f]/l,g[f]);else{p.multiDrawElementsWEBGL(s,g,0,a,m,0,_);let f=0;for(let x=0;x<_;x++)f+=g[x];t.update(f,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Bv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zv(n,e){return n[0]-e[0]}function Hv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Gv(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,o=new Kt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,d){const u=c.morphTargetInfluences;if(e.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let p=s.get(h);if(p===void 0||p.count!==_){let G=function(){ie.dispose(),s.delete(h),h.removeEventListener("dispose",G)};var m=G;p!==void 0&&p.texture.dispose();const v=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let M=0;v===!0&&(M=1),S===!0&&(M=2),R===!0&&(M=3);let b=h.attributes.position.count*M,O=1;b>e.maxTextureSize&&(O=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const V=new Float32Array(b*O*4*_),ie=new qd(V,b,O,_);ie.type=tr,ie.needsUpdate=!0;const D=M*4;for(let q=0;q<_;q++){const K=A[q],$=w[q],j=U[q],Z=b*O*4*q;for(let oe=0;oe<K.count;oe++){const ae=oe*D;v===!0&&(o.fromBufferAttribute(K,oe),V[Z+ae+0]=o.x,V[Z+ae+1]=o.y,V[Z+ae+2]=o.z,V[Z+ae+3]=0),S===!0&&(o.fromBufferAttribute($,oe),V[Z+ae+4]=o.x,V[Z+ae+5]=o.y,V[Z+ae+6]=o.z,V[Z+ae+7]=0),R===!0&&(o.fromBufferAttribute(j,oe),V[Z+ae+8]=o.x,V[Z+ae+9]=o.y,V[Z+ae+10]=o.z,V[Z+ae+11]=j.itemSize===4?o.w:1)}}p={count:_,texture:ie,size:new Ie(b,O)},s.set(h,p),h.addEventListener("dispose",G)}let f=0;for(let v=0;v<u.length;v++)f+=u[v];const x=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(n,"morphTargetBaseInfluence",x),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const g=u===void 0?0:u.length;let _=i[h.id];if(_===void 0||_.length!==g){_=[];for(let S=0;S<g;S++)_[S]=[S,0];i[h.id]=_}for(let S=0;S<g;S++){const R=_[S];R[0]=S,R[1]=u[S]}_.sort(Hv);for(let S=0;S<8;S++)S<g&&_[S][1]?(a[S][0]=_[S][0],a[S][1]=_[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(zv);const p=h.morphAttributes.position,f=h.morphAttributes.normal;let x=0;for(let S=0;S<8;S++){const R=a[S],A=R[0],w=R[1];A!==Number.MAX_SAFE_INTEGER&&w?(p&&h.getAttribute("morphTarget"+S)!==p[A]&&h.setAttribute("morphTarget"+S,p[A]),f&&h.getAttribute("morphNormal"+S)!==f[A]&&h.setAttribute("morphNormal"+S,f[A]),r[S]=w,x+=w):(p&&h.hasAttribute("morphTarget"+S)===!0&&h.deleteAttribute("morphTarget"+S),f&&h.hasAttribute("morphNormal"+S)===!0&&h.deleteAttribute("morphNormal"+S),r[S]=0)}const v=h.morphTargetsRelative?1:1-x;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Vv(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class np extends wn{constructor(e,t,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:Ur,h!==Ur&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ur&&(i=er),i===void 0&&h===Ps&&(i=Dr),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ip=new wn,rp=new np(1,1);rp.compareFunction=Gd;const sp=new qd,op=new A0,ap=new Qd,ou=[],au=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function Gs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=ou[r];if(s===void 0&&(s=new Float32Array(r),ou[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sl(n,e){let t=au[e];t===void 0&&(t=new Int32Array(e),au[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function $v(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;hu.set(i),n.uniformMatrix2fv(this.addr,!1,hu),Wt(t,i)}}function jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;cu.set(i),n.uniformMatrix3fv(this.addr,!1,cu),Wt(t,i)}}function Kv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,i))return;lu.set(i),n.uniformMatrix4fv(this.addr,!1,lu),Wt(t,i)}}function Zv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function tx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function sx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);const s=this.type===n.SAMPLER_2D_SHADOW?rp:ip;t.setTexture2D(e||s,r)}function ox(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||op,r)}function ax(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ap,r)}function lx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||sp,r)}function cx(n){switch(n){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return $v;case 35675:return jv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return lx}}function hx(n,e){n.uniform1fv(this.addr,e)}function fx(n,e){const t=Gs(e,this.size,2);n.uniform2fv(this.addr,t)}function ux(n,e){const t=Gs(e,this.size,3);n.uniform3fv(this.addr,t)}function dx(n,e){const t=Gs(e,this.size,4);n.uniform4fv(this.addr,t)}function px(n,e){const t=Gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function mx(n,e){const t=Gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function gx(n,e){const t=Gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _x(n,e){n.uniform1iv(this.addr,e)}function vx(n,e){n.uniform2iv(this.addr,e)}function xx(n,e){n.uniform3iv(this.addr,e)}function Mx(n,e){n.uniform4iv(this.addr,e)}function yx(n,e){n.uniform1uiv(this.addr,e)}function Sx(n,e){n.uniform2uiv(this.addr,e)}function Ex(n,e){n.uniform3uiv(this.addr,e)}function bx(n,e){n.uniform4uiv(this.addr,e)}function Tx(n,e,t){const i=this.cache,r=e.length,s=sl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ip,s[o])}function wx(n,e,t){const i=this.cache,r=e.length,s=sl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||op,s[o])}function Ax(n,e,t){const i=this.cache,r=e.length,s=sl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ap,s[o])}function Rx(n,e,t){const i=this.cache,r=e.length,s=sl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||sp,s[o])}function Cx(n){switch(n){case 5126:return hx;case 35664:return fx;case 35665:return ux;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return _x;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return Mx;case 5125:return yx;case 36294:return Sx;case 36295:return Ex;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}class Lx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cx(t.type)}}class Px{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cx(t.type)}}class Dx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function fu(n,e){n.seq.push(e),n.map[e.id]=e}function Ux(n,e,t){const i=n.name,r=i.length;for(Ql.lastIndex=0;;){const s=Ql.exec(i),o=Ql.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){fu(t,c===void 0?new Lx(a,n,e):new Px(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Dx(a),fu(t,d)),t=d}}}class Ea{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ux(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function uu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ix=37297;let Nx=0;function Fx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Ox(n){const e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(n);let i;switch(e===t?i="":e===ka&&t===Oa?i="LinearDisplayP3ToLinearSRGB":e===Oa&&t===ka&&(i="LinearSRGBToLinearDisplayP3"),n){case Oi:case rl:return[i,"LinearTransferOETF"];case $t:case ah:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function du(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Fx(n.getShaderSource(e),o)}else return r}function kx(n,e){const t=Ox(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Bx(n,e){let t;switch(e){case Zm:t="Linear";break;case Jm:t="Reinhard";break;case Qm:t="OptimizedCineon";break;case Pd:t="ACESFilmic";break;case t0:t="AgX";break;case e0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function zx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vs).join(`
`)}function Hx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vs).join(`
`)}function Gx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Vx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function vs(n){return n!==""}function pu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(n){return n.replace(Wx,qx)}const Xx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function qx(n,e){let t=qe[e];if(t===void 0){const i=Xx.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}const Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(n){return n.replace(Yx,$x)}function $x(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _u(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Kx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Ls:e="ENVMAP_TYPE_CUBE";break;case il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ls:e="ENVMAP_MODE_REFRACTION";break}return e}function Jx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ld:e="ENVMAP_BLENDING_MULTIPLY";break;case jm:e="ENVMAP_BLENDING_MIX";break;case Km:e="ENVMAP_BLENDING_ADD";break}return e}function Qx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function eM(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=jx(t),c=Kx(t),h=Zx(t),d=Jx(t),u=Qx(t),m=t.isWebGL2?"":zx(t),g=Hx(t),_=Gx(s),p=r.createProgram();let f,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),f.length>0&&(f+=`
`),x=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(vs).join(`
`),x.length>0&&(x+=`
`)):(f=[_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),x=[m,_u(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?qe.tonemapping_pars_fragment:"",t.toneMapping!==ar?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,kx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),o=Nc(o),o=pu(o,t),o=mu(o,t),a=Nc(a),a=pu(a,t),a=mu(a,t),o=gu(o),a=gu(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const S=v+f+o,R=v+x+a,A=uu(r,r.VERTEX_SHADER,S),w=uu(r,r.FRAGMENT_SHADER,R);r.attachShader(p,A),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function U(V){if(n.debug.checkShaderErrors){const ie=r.getProgramInfoLog(p).trim(),D=r.getShaderInfoLog(A).trim(),G=r.getShaderInfoLog(w).trim();let q=!0,K=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,A,w);else{const $=du(r,A,"vertex"),j=du(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+$+`
`+j)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(D===""||G==="")&&(K=!1);K&&(V.diagnostics={runnable:q,programLog:ie,vertexShader:{log:D,prefix:f},fragmentShader:{log:G,prefix:x}})}r.deleteShader(A),r.deleteShader(w),M=new Ea(r,p),b=Vx(r,p)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(p,Ix)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=w,this}let tM=0;class nM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new iM(e),t.set(e,i)),i}}class iM{constructor(e){this.id=tM++,this.code=e,this.usedTimes=0}}function rM(n,e,t,i,r,s,o){const a=new lh,l=new nM,c=[],h=r.isWebGL2,d=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,b,O,V,ie){const D=V.fog,G=ie.geometry,q=M.isMeshStandardMaterial?V.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),$=K&&K.mapping===il?K.image.height:null,j=g[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const Z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,oe=Z!==void 0?Z.length:0;let ae=0;G.morphAttributes.position!==void 0&&(ae=1),G.morphAttributes.normal!==void 0&&(ae=2),G.morphAttributes.color!==void 0&&(ae=3);let X,Q,de,Se;if(j){const pn=fi[j];X=pn.vertexShader,Q=pn.fragmentShader}else X=M.vertexShader,Q=M.fragmentShader,l.update(M),de=l.getVertexShaderID(M),Se=l.getFragmentShaderID(M);const ye=n.getRenderTarget(),Ge=ie.isInstancedMesh===!0,We=ie.isBatchedMesh===!0,Pe=!!M.map,ot=!!M.matcap,k=!!K,dn=!!M.aoMap,we=!!M.lightMap,ze=!!M.bumpMap,_e=!!M.normalMap,Et=!!M.displacementMap,Ye=!!M.emissiveMap,T=!!M.metalnessMap,y=!!M.roughnessMap,z=M.anisotropy>0,re=M.clearcoat>0,ne=M.iridescence>0,se=M.sheen>0,xe=M.transmission>0,ue=z&&!!M.anisotropyMap,me=re&&!!M.clearcoatMap,Le=re&&!!M.clearcoatNormalMap,$e=re&&!!M.clearcoatRoughnessMap,ee=ne&&!!M.iridescenceMap,dt=ne&&!!M.iridescenceThicknessMap,tt=se&&!!M.sheenColorMap,Oe=se&&!!M.sheenRoughnessMap,be=!!M.specularMap,ge=!!M.specularColorMap,Xe=!!M.specularIntensityMap,ht=xe&&!!M.transmissionMap,wt=xe&&!!M.thicknessMap,Ze=!!M.gradientMap,le=!!M.alphaMap,L=M.alphaTest>0,he=!!M.alphaHash,fe=!!M.extensions,De=!!G.attributes.uv1,Ae=!!G.attributes.uv2,vt=!!G.attributes.uv3;let xt=ar;return M.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(xt=n.toneMapping),{isWebGL2:h,shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:Q,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:We,instancing:Ge,instancingColor:Ge&&ie.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Oi,map:Pe,matcap:ot,envMap:k,envMapMode:k&&K.mapping,envMapCubeUVHeight:$,aoMap:dn,lightMap:we,bumpMap:ze,normalMap:_e,displacementMap:u&&Et,emissiveMap:Ye,normalMapObjectSpace:_e&&M.normalMapType===d0,normalMapTangentSpace:_e&&M.normalMapType===Hd,metalnessMap:T,roughnessMap:y,anisotropy:z,anisotropyMap:ue,clearcoat:re,clearcoatMap:me,clearcoatNormalMap:Le,clearcoatRoughnessMap:$e,iridescence:ne,iridescenceMap:ee,iridescenceThicknessMap:dt,sheen:se,sheenColorMap:tt,sheenRoughnessMap:Oe,specularMap:be,specularColorMap:ge,specularIntensityMap:Xe,transmission:xe,transmissionMap:ht,thicknessMap:wt,gradientMap:Ze,opaque:M.transparent===!1&&M.blending===ys,alphaMap:le,alphaTest:L,alphaHash:he,combine:M.combine,mapUv:Pe&&_(M.map.channel),aoMapUv:dn&&_(M.aoMap.channel),lightMapUv:we&&_(M.lightMap.channel),bumpMapUv:ze&&_(M.bumpMap.channel),normalMapUv:_e&&_(M.normalMap.channel),displacementMapUv:Et&&_(M.displacementMap.channel),emissiveMapUv:Ye&&_(M.emissiveMap.channel),metalnessMapUv:T&&_(M.metalnessMap.channel),roughnessMapUv:y&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(M.sheenRoughnessMap.channel),specularMapUv:be&&_(M.specularMap.channel),specularColorMapUv:ge&&_(M.specularColorMap.channel),specularIntensityMapUv:Xe&&_(M.specularIntensityMap.channel),transmissionMapUv:ht&&_(M.transmissionMap.channel),thicknessMapUv:wt&&_(M.thicknessMap.channel),alphaMapUv:le&&_(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(_e||z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:De,vertexUv2s:Ae,vertexUv3s:vt,pointsUvs:ie.isPoints===!0&&!!G.attributes.uv&&(Pe||le),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:ie.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&pt.getTransfer(M.map.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ei,flipSided:M.side===yn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:fe&&M.extensions.derivatives===!0,extensionFragDepth:fe&&M.extensions.fragDepth===!0,extensionDrawBuffers:fe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:fe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fe&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const O in M.defines)b.push(O),b.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(x(b,M),v(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function S(M){const b=g[M.type];let O;if(b){const V=fi[b];O=z0.clone(V.uniforms)}else O=M.uniforms;return O}function R(M,b){let O;for(let V=0,ie=c.length;V<ie;V++){const D=c[V];if(D.cacheKey===b){O=D,++O.usedTimes;break}}return O===void 0&&(O=new eM(n,b,M,s),c.push(O)),O}function A(M){if(--M.usedTimes===0){const b=c.indexOf(M);c[b]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:S,acquireProgram:R,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:U}}function sM(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function oM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,u,m,g,_,p){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},n[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=p),e++,f}function a(d,u,m,g,_,p){const f=o(d,u,m,g,_,p);m.transmission>0?i.push(f):m.transparent===!0?r.push(f):t.push(f)}function l(d,u,m,g,_,p){const f=o(d,u,m,g,_,p);m.transmission>0?i.unshift(f):m.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||oM),i.length>1&&i.sort(u||vu),r.length>1&&r.sort(u||vu)}function h(){for(let d=e,u=n.length;d<u;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function aM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new xu,n.set(i,[o])):r>=s.length?(o=new xu,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function lM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Te};break;case"SpotLight":t={position:new P,direction:new P,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function cM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hM=0;function fM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uM(n,e){const t=new lM,i=cM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new P);const s=new P,o=new yt,a=new yt;function l(h,d){let u=0,m=0,g=0;for(let V=0;V<9;V++)r.probe[V].set(0,0,0);let _=0,p=0,f=0,x=0,v=0,S=0,R=0,A=0,w=0,U=0,M=0;h.sort(fM);const b=d===!0?Math.PI:1;for(let V=0,ie=h.length;V<ie;V++){const D=h[V],G=D.color,q=D.intensity,K=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=G.r*q*b,m+=G.g*q*b,g+=G.b*q*b;else if(D.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(D.sh.coefficients[j],q);M++}else if(D.isDirectionalLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*b),D.castShadow){const Z=D.shadow,oe=i.get(D);oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize=Z.mapSize,r.directionalShadow[_]=oe,r.directionalShadowMap[_]=$,r.directionalShadowMatrix[_]=D.shadow.matrix,S++}r.directional[_]=j,_++}else if(D.isSpotLight){const j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(G).multiplyScalar(q*b),j.distance=K,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,r.spot[f]=j;const Z=D.shadow;if(D.map&&(r.spotLightMap[w]=D.map,w++,Z.updateMatrices(D),D.castShadow&&U++),r.spotLightMatrix[f]=Z.matrix,D.castShadow){const oe=i.get(D);oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize=Z.mapSize,r.spotShadow[f]=oe,r.spotShadowMap[f]=$,A++}f++}else if(D.isRectAreaLight){const j=t.get(D);j.color.copy(G).multiplyScalar(q),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),r.rectArea[x]=j,x++}else if(D.isPointLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*b),j.distance=D.distance,j.decay=D.decay,D.castShadow){const Z=D.shadow,oe=i.get(D);oe.shadowBias=Z.bias,oe.shadowNormalBias=Z.normalBias,oe.shadowRadius=Z.radius,oe.shadowMapSize=Z.mapSize,oe.shadowCameraNear=Z.camera.near,oe.shadowCameraFar=Z.camera.far,r.pointShadow[p]=oe,r.pointShadowMap[p]=$,r.pointShadowMatrix[p]=D.shadow.matrix,R++}r.point[p]=j,p++}else if(D.isHemisphereLight){const j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(q*b),j.groundColor.copy(D.groundColor).multiplyScalar(q*b),r.hemi[v]=j,v++}}x>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=m,r.ambient[2]=g;const O=r.hash;(O.directionalLength!==_||O.pointLength!==p||O.spotLength!==f||O.rectAreaLength!==x||O.hemiLength!==v||O.numDirectionalShadows!==S||O.numPointShadows!==R||O.numSpotShadows!==A||O.numSpotMaps!==w||O.numLightProbes!==M)&&(r.directional.length=_,r.spot.length=f,r.rectArea.length=x,r.point.length=p,r.hemi.length=v,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=A+w-U,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=M,O.directionalLength=_,O.pointLength=p,O.spotLength=f,O.rectAreaLength=x,O.hemiLength=v,O.numDirectionalShadows=S,O.numPointShadows=R,O.numSpotShadows=A,O.numSpotMaps=w,O.numLightProbes=M,r.version=hM++)}function c(h,d){let u=0,m=0,g=0,_=0,p=0;const f=d.matrixWorldInverse;for(let x=0,v=h.length;x<v;x++){const S=h[x];if(S.isDirectionalLight){const R=r.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),u++}else if(S.isSpotLight){const R=r.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),g++}else if(S.isRectAreaLight){const R=r.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(f),a.identity(),o.copy(S.matrixWorld),o.premultiply(f),a.extractRotation(o),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const R=r.point[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){const R=r.hemi[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:r}}function Mu(n,e){const t=new uM(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(d){i.push(d)}function a(d){r.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dM(n,e){let t=new WeakMap;function i(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new Mu(n,e),t.set(s,[l])):o>=a.length?(l=new Mu(n,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:i,dispose:r}}class pM extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class mM extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`;function vM(n,e,t){let i=new ch;const r=new Ie,s=new Ie,o=new Kt,a=new pM({depthPacking:u0}),l=new mM,c={},h=t.maxTextureSize,d={[fr]:yn,[yn]:fr,[ei]:ei},u=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:gM,fragmentShader:_M}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ke(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let f=this.type;this.render=function(A,w,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),V=n.state;V.setBlending(or),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const ie=f!==Ai&&this.type===Ai,D=f===Ai&&this.type!==Ai;for(let G=0,q=A.length;G<q;G++){const K=A[G],$=K.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const j=$.getFrameExtents();if(r.multiply(j),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/j.x),r.x=s.x*j.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/j.y),r.y=s.y*j.y,$.mapSize.y=s.y)),$.map===null||ie===!0||D===!0){const oe=this.type!==Ai?{minFilter:vn,magFilter:vn}:{};$.map!==null&&$.map.dispose(),$.map=new Or(r.x,r.y,oe),$.map.texture.name=K.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const Z=$.getViewportCount();for(let oe=0;oe<Z;oe++){const ae=$.getViewport(oe);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),V.viewport(o),$.updateMatrices(K,oe),i=$.getFrustum(),S(w,U,$.camera,K,this.type)}$.isPointLightShadow!==!0&&this.type===Ai&&x($,U),$.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(M,b,O)};function x(A,w){const U=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Or(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,U,u,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,U,m,_,null)}function v(A,w,U,M){let b=null;const O=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)b=O;else if(b=U.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const V=b.uuid,ie=w.uuid;let D=c[V];D===void 0&&(D={},c[V]=D);let G=D[ie];G===void 0&&(G=b.clone(),D[ie]=G,w.addEventListener("dispose",R)),b=G}if(b.visible=w.visible,b.wireframe=w.wireframe,M===Ai?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const V=n.properties.get(b);V.light=U}return b}function S(A,w,U,M,b){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Ai)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const ie=e.update(A),D=A.material;if(Array.isArray(D)){const G=ie.groups;for(let q=0,K=G.length;q<K;q++){const $=G[q],j=D[$.materialIndex];if(j&&j.visible){const Z=v(A,j,M,b);A.onBeforeShadow(n,A,w,U,ie,Z,$),n.renderBufferDirect(U,null,ie,Z,A,$),A.onAfterShadow(n,A,w,U,ie,Z,$)}}}else if(D.visible){const G=v(A,D,M,b);A.onBeforeShadow(n,A,w,U,ie,G,null),n.renderBufferDirect(U,null,ie,G,A,null),A.onAfterShadow(n,A,w,U,ie,G,null)}}const V=A.children;for(let ie=0,D=V.length;ie<D;ie++)S(V[ie],w,U,M,b)}function R(A){A.target.removeEventListener("dispose",R);for(const U in c){const M=c[U],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function xM(n,e,t){const i=t.isWebGL2;function r(){let L=!1;const he=new Kt;let fe=null;const De=new Kt(0,0,0,0);return{setMask:function(Ae){fe!==Ae&&!L&&(n.colorMask(Ae,Ae,Ae,Ae),fe=Ae)},setLocked:function(Ae){L=Ae},setClear:function(Ae,vt,xt,Xt,pn){pn===!0&&(Ae*=Xt,vt*=Xt,xt*=Xt),he.set(Ae,vt,xt,Xt),De.equals(he)===!1&&(n.clearColor(Ae,vt,xt,Xt),De.copy(he))},reset:function(){L=!1,fe=null,De.set(-1,0,0,0)}}}function s(){let L=!1,he=null,fe=null,De=null;return{setTest:function(Ae){Ae?We(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(Ae){he!==Ae&&!L&&(n.depthMask(Ae),he=Ae)},setFunc:function(Ae){if(fe!==Ae){switch(Ae){case Gm:n.depthFunc(n.NEVER);break;case Vm:n.depthFunc(n.ALWAYS);break;case Wm:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case Xm:n.depthFunc(n.EQUAL);break;case qm:n.depthFunc(n.GEQUAL);break;case Ym:n.depthFunc(n.GREATER);break;case $m:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){De!==Ae&&(n.clearDepth(Ae),De=Ae)},reset:function(){L=!1,he=null,fe=null,De=null}}}function o(){let L=!1,he=null,fe=null,De=null,Ae=null,vt=null,xt=null,Xt=null,pn=null;return{setTest:function(Mt){L||(Mt?We(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(Mt){he!==Mt&&!L&&(n.stencilMask(Mt),he=Mt)},setFunc:function(Mt,mn,hi){(fe!==Mt||De!==mn||Ae!==hi)&&(n.stencilFunc(Mt,mn,hi),fe=Mt,De=mn,Ae=hi)},setOp:function(Mt,mn,hi){(vt!==Mt||xt!==mn||Xt!==hi)&&(n.stencilOp(Mt,mn,hi),vt=Mt,xt=mn,Xt=hi)},setLocked:function(Mt){L=Mt},setClear:function(Mt){pn!==Mt&&(n.clearStencil(Mt),pn=Mt)},reset:function(){L=!1,he=null,fe=null,De=null,Ae=null,vt=null,xt=null,Xt=null,pn=null}}}const a=new r,l=new s,c=new o,h=new WeakMap,d=new WeakMap;let u={},m={},g=new WeakMap,_=[],p=null,f=!1,x=null,v=null,S=null,R=null,A=null,w=null,U=null,M=new Te(0,0,0),b=0,O=!1,V=null,ie=null,D=null,G=null,q=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,j=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=j>=2);let oe=null,ae={};const X=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),de=new Kt().fromArray(X),Se=new Kt().fromArray(Q);function ye(L,he,fe,De){const Ae=new Uint8Array(4),vt=n.createTexture();n.bindTexture(L,vt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<fe;xt++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(he,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(he+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return vt}const Ge={};Ge[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ge[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),We(n.DEPTH_TEST),l.setFunc(Na),Ye(!1),T(tf),We(n.CULL_FACE),_e(or);function We(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Pe(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function ot(L,he){return m[L]!==he?(n.bindFramebuffer(L,he),m[L]=he,i&&(L===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=he),L===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=he)),!0):!1}function k(L,he){let fe=_,De=!1;if(L)if(fe=g.get(he),fe===void 0&&(fe=[],g.set(he,fe)),L.isWebGLMultipleRenderTargets){const Ae=L.texture;if(fe.length!==Ae.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,xt=Ae.length;vt<xt;vt++)fe[vt]=n.COLOR_ATTACHMENT0+vt;fe.length=Ae.length,De=!0}}else fe[0]!==n.COLOR_ATTACHMENT0&&(fe[0]=n.COLOR_ATTACHMENT0,De=!0);else fe[0]!==n.BACK&&(fe[0]=n.BACK,De=!0);De&&(t.isWebGL2?n.drawBuffers(fe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(fe))}function dn(L){return p!==L?(n.useProgram(L),p=L,!0):!1}const we={[Rr]:n.FUNC_ADD,[Am]:n.FUNC_SUBTRACT,[Rm]:n.FUNC_REVERSE_SUBTRACT};if(i)we[of]=n.MIN,we[af]=n.MAX;else{const L=e.get("EXT_blend_minmax");L!==null&&(we[of]=L.MIN_EXT,we[af]=L.MAX_EXT)}const ze={[Cm]:n.ZERO,[Lm]:n.ONE,[Pm]:n.SRC_COLOR,[Tc]:n.SRC_ALPHA,[Om]:n.SRC_ALPHA_SATURATE,[Nm]:n.DST_COLOR,[Um]:n.DST_ALPHA,[Dm]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[Fm]:n.ONE_MINUS_DST_COLOR,[Im]:n.ONE_MINUS_DST_ALPHA,[km]:n.CONSTANT_COLOR,[Bm]:n.ONE_MINUS_CONSTANT_COLOR,[zm]:n.CONSTANT_ALPHA,[Hm]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(L,he,fe,De,Ae,vt,xt,Xt,pn,Mt){if(L===or){f===!0&&(Pe(n.BLEND),f=!1);return}if(f===!1&&(We(n.BLEND),f=!0),L!==wm){if(L!==x||Mt!==O){if((v!==Rr||A!==Rr)&&(n.blendEquation(n.FUNC_ADD),v=Rr,A=Rr),Mt)switch(L){case ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nf:n.blendFunc(n.ONE,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,R=null,w=null,U=null,M.set(0,0,0),b=0,x=L,O=Mt}return}Ae=Ae||he,vt=vt||fe,xt=xt||De,(he!==v||Ae!==A)&&(n.blendEquationSeparate(we[he],we[Ae]),v=he,A=Ae),(fe!==S||De!==R||vt!==w||xt!==U)&&(n.blendFuncSeparate(ze[fe],ze[De],ze[vt],ze[xt]),S=fe,R=De,w=vt,U=xt),(Xt.equals(M)===!1||pn!==b)&&(n.blendColor(Xt.r,Xt.g,Xt.b,pn),M.copy(Xt),b=pn),x=L,O=!1}function Et(L,he){L.side===ei?Pe(n.CULL_FACE):We(n.CULL_FACE);let fe=L.side===yn;he&&(fe=!fe),Ye(fe),L.blending===ys&&L.transparent===!1?_e(or):_e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),a.setMask(L.colorWrite);const De=L.stencilWrite;c.setTest(De),De&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),z(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?We(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){V!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),V=L)}function T(L){L!==bm?(We(n.CULL_FACE),L!==ie&&(L===tf?n.cullFace(n.BACK):L===Tm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),ie=L}function y(L){L!==D&&($&&n.lineWidth(L),D=L)}function z(L,he,fe){L?(We(n.POLYGON_OFFSET_FILL),(G!==he||q!==fe)&&(n.polygonOffset(he,fe),G=he,q=fe)):Pe(n.POLYGON_OFFSET_FILL)}function re(L){L?We(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function ne(L){L===void 0&&(L=n.TEXTURE0+K-1),oe!==L&&(n.activeTexture(L),oe=L)}function se(L,he,fe){fe===void 0&&(oe===null?fe=n.TEXTURE0+K-1:fe=oe);let De=ae[fe];De===void 0&&(De={type:void 0,texture:void 0},ae[fe]=De),(De.type!==L||De.texture!==he)&&(oe!==fe&&(n.activeTexture(fe),oe=fe),n.bindTexture(L,he||Ge[L]),De.type=L,De.texture=he)}function xe(){const L=ae[oe];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ue(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $e(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xe(L){de.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),de.copy(L))}function ht(L){Se.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Se.copy(L))}function wt(L,he){let fe=d.get(he);fe===void 0&&(fe=new WeakMap,d.set(he,fe));let De=fe.get(L);De===void 0&&(De=n.getUniformBlockIndex(he,L.name),fe.set(L,De))}function Ze(L,he){const De=d.get(he).get(L);h.get(he)!==De&&(n.uniformBlockBinding(he,De,L.__bindingPointIndex),h.set(he,De))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,ae={},m={},g=new WeakMap,_=[],p=null,f=!1,x=null,v=null,S=null,R=null,A=null,w=null,U=null,M=new Te(0,0,0),b=0,O=!1,V=null,ie=null,D=null,G=null,q=null,de.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:We,disable:Pe,bindFramebuffer:ot,drawBuffers:k,useProgram:dn,setBlending:_e,setMaterial:Et,setFlipSided:Ye,setCullFace:T,setLineWidth:y,setPolygonOffset:z,setScissorTest:re,activeTexture:ne,bindTexture:se,unbindTexture:xe,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:be,texImage3D:ge,updateUBOMapping:wt,uniformBlockBinding:Ze,texStorage2D:tt,texStorage3D:Oe,texSubImage2D:Le,texSubImage3D:$e,compressedTexSubImage2D:ee,compressedTexSubImage3D:dt,scissor:Xe,viewport:ht,reset:le}}function MM(n,e,t,i,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return m?new OffscreenCanvas(T,y):za("canvas")}function _(T,y,z,re){let ne=1;if((T.width>re||T.height>re)&&(ne=re/Math.max(T.width,T.height)),ne<1||y===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const se=y?Ic:Math.floor,xe=se(ne*T.width),ue=se(ne*T.height);d===void 0&&(d=g(xe,ue));const me=z?g(xe,ue):d;return me.width=xe,me.height=ue,me.getContext("2d").drawImage(T,0,0,xe,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+xe+"x"+ue+")."),me}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return Ff(T.width)&&Ff(T.height)}function f(T){return a?!1:T.wrapS!==ti||T.wrapT!==ti||T.minFilter!==vn&&T.minFilter!==zn}function x(T,y){return T.generateMipmaps&&y&&T.minFilter!==vn&&T.minFilter!==zn}function v(T){n.generateMipmap(T)}function S(T,y,z,re,ne=!1){if(a===!1)return y;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se=y;if(y===n.RED&&(z===n.FLOAT&&(se=n.R32F),z===n.HALF_FLOAT&&(se=n.R16F),z===n.UNSIGNED_BYTE&&(se=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(se=n.R8UI),z===n.UNSIGNED_SHORT&&(se=n.R16UI),z===n.UNSIGNED_INT&&(se=n.R32UI),z===n.BYTE&&(se=n.R8I),z===n.SHORT&&(se=n.R16I),z===n.INT&&(se=n.R32I)),y===n.RG&&(z===n.FLOAT&&(se=n.RG32F),z===n.HALF_FLOAT&&(se=n.RG16F),z===n.UNSIGNED_BYTE&&(se=n.RG8)),y===n.RGBA){const xe=ne?Fa:pt.getTransfer(re);z===n.FLOAT&&(se=n.RGBA32F),z===n.HALF_FLOAT&&(se=n.RGBA16F),z===n.UNSIGNED_BYTE&&(se=xe===St?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function R(T,y,z){return x(T,z)===!0||T.isFramebufferTexture&&T.minFilter!==vn&&T.minFilter!==zn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){return T===vn||T===lf||T===bl?n.NEAREST:n.LINEAR}function w(T){const y=T.target;y.removeEventListener("dispose",w),M(y),y.isVideoTexture&&h.delete(y)}function U(T){const y=T.target;y.removeEventListener("dispose",U),O(y)}function M(T){const y=i.get(T);if(y.__webglInit===void 0)return;const z=T.source,re=u.get(z);if(re){const ne=re[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(T),Object.keys(re).length===0&&u.delete(z)}i.remove(T)}function b(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const z=T.source,re=u.get(z);delete re[y.__cacheKey],o.memory.textures--}function O(T){const y=T.texture,z=i.get(T),re=i.get(y);if(re.__webglTexture!==void 0&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(z.__webglFramebuffer[ne]))for(let se=0;se<z.__webglFramebuffer[ne].length;se++)n.deleteFramebuffer(z.__webglFramebuffer[ne][se]);else n.deleteFramebuffer(z.__webglFramebuffer[ne]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[ne])}else{if(Array.isArray(z.__webglFramebuffer))for(let ne=0;ne<z.__webglFramebuffer.length;ne++)n.deleteFramebuffer(z.__webglFramebuffer[ne]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let ne=0;ne<z.__webglColorRenderbuffer.length;ne++)z.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[ne]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ne=0,se=y.length;ne<se;ne++){const xe=i.get(y[ne]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(y[ne])}i.remove(y),i.remove(T)}let V=0;function ie(){V=0}function D(){const T=V;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),V+=1,T}function G(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function q(T,y){const z=i.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const re=T.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(z,T,y);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function K(T,y){const z=i.get(T);if(T.version>0&&z.__version!==T.version){de(z,T,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function $(T,y){const z=i.get(T);if(T.version>0&&z.__version!==T.version){de(z,T,y);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function j(T,y){const z=i.get(T);if(T.version>0&&z.__version!==T.version){Se(z,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}const Z={[Cc]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},oe={[vn]:n.NEAREST,[lf]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[n0]:n.LINEAR_MIPMAP_NEAREST,[Mo]:n.LINEAR_MIPMAP_LINEAR},ae={[p0]:n.NEVER,[M0]:n.ALWAYS,[m0]:n.LESS,[Gd]:n.LEQUAL,[g0]:n.EQUAL,[x0]:n.GEQUAL,[_0]:n.GREATER,[v0]:n.NOTEQUAL};function X(T,y,z){if(z?(n.texParameteri(T,n.TEXTURE_WRAP_S,Z[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Z[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Z[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[y.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==ti||y.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,A(y.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==vn&&y.minFilter!==zn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===vn||y.minFilter!==bl&&y.minFilter!==Mo||y.type===tr&&e.has("OES_texture_float_linear")===!1||a===!1&&y.type===yo&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(n.texParameterf(T,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function Q(T,y){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));const re=y.source;let ne=u.get(re);ne===void 0&&(ne={},u.set(re,ne));const se=G(y);if(se!==T.__cacheKey){ne[se]===void 0&&(ne[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[se].usedTimes++;const xe=ne[T.__cacheKey];xe!==void 0&&(ne[T.__cacheKey].usedTimes--,xe.usedTimes===0&&b(y)),T.__cacheKey=se,T.__webglTexture=ne[se].texture}return z}function de(T,y,z){let re=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=n.TEXTURE_3D);const ne=Q(T,y),se=y.source;t.bindTexture(re,T.__webglTexture,n.TEXTURE0+z);const xe=i.get(se);if(se.version!==xe.__version||ne===!0){t.activeTexture(n.TEXTURE0+z);const ue=pt.getPrimaries(pt.workingColorSpace),me=y.colorSpace===Wn?null:pt.getPrimaries(y.colorSpace),Le=y.colorSpace===Wn||ue===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const $e=f(y)&&p(y.image)===!1;let ee=_(y.image,$e,!1,r.maxTextureSize);ee=Ye(y,ee);const dt=p(ee)||a,tt=s.convert(y.format,y.colorSpace);let Oe=s.convert(y.type),be=S(y.internalFormat,tt,Oe,y.colorSpace,y.isVideoTexture);X(re,y,dt);let ge;const Xe=y.mipmaps,ht=a&&y.isVideoTexture!==!0&&be!==Bd,wt=xe.__version===void 0||ne===!0,Ze=R(y,ee,dt);if(y.isDepthTexture)be=n.DEPTH_COMPONENT,a?y.type===tr?be=n.DEPTH_COMPONENT32F:y.type===er?be=n.DEPTH_COMPONENT24:y.type===Dr?be=n.DEPTH24_STENCIL8:be=n.DEPTH_COMPONENT16:y.type===tr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ur&&be===n.DEPTH_COMPONENT&&y.type!==oh&&y.type!==er&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=er,Oe=s.convert(y.type)),y.format===Ps&&be===n.DEPTH_COMPONENT&&(be=n.DEPTH_STENCIL,y.type!==Dr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Dr,Oe=s.convert(y.type))),wt&&(ht?t.texStorage2D(n.TEXTURE_2D,1,be,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,be,ee.width,ee.height,0,tt,Oe,null));else if(y.isDataTexture)if(Xe.length>0&&dt){ht&&wt&&t.texStorage2D(n.TEXTURE_2D,Ze,be,Xe[0].width,Xe[0].height);for(let le=0,L=Xe.length;le<L;le++)ge=Xe[le],ht?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ge.width,ge.height,tt,Oe,ge.data):t.texImage2D(n.TEXTURE_2D,le,be,ge.width,ge.height,0,tt,Oe,ge.data);y.generateMipmaps=!1}else ht?(wt&&t.texStorage2D(n.TEXTURE_2D,Ze,be,ee.width,ee.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,tt,Oe,ee.data)):t.texImage2D(n.TEXTURE_2D,0,be,ee.width,ee.height,0,tt,Oe,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ht&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,be,Xe[0].width,Xe[0].height,ee.depth);for(let le=0,L=Xe.length;le<L;le++)ge=Xe[le],y.format!==ni?tt!==null?ht?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ge.width,ge.height,ee.depth,tt,ge.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,be,ge.width,ge.height,ee.depth,0,ge.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ge.width,ge.height,ee.depth,tt,Oe,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,be,ge.width,ge.height,ee.depth,0,tt,Oe,ge.data)}else{ht&&wt&&t.texStorage2D(n.TEXTURE_2D,Ze,be,Xe[0].width,Xe[0].height);for(let le=0,L=Xe.length;le<L;le++)ge=Xe[le],y.format!==ni?tt!==null?ht?t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ge.width,ge.height,tt,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,le,be,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ge.width,ge.height,tt,Oe,ge.data):t.texImage2D(n.TEXTURE_2D,le,be,ge.width,ge.height,0,tt,Oe,ge.data)}else if(y.isDataArrayTexture)ht?(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,be,ee.width,ee.height,ee.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,tt,Oe,ee.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,ee.width,ee.height,ee.depth,0,tt,Oe,ee.data);else if(y.isData3DTexture)ht?(wt&&t.texStorage3D(n.TEXTURE_3D,Ze,be,ee.width,ee.height,ee.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,tt,Oe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,be,ee.width,ee.height,ee.depth,0,tt,Oe,ee.data);else if(y.isFramebufferTexture){if(wt)if(ht)t.texStorage2D(n.TEXTURE_2D,Ze,be,ee.width,ee.height);else{let le=ee.width,L=ee.height;for(let he=0;he<Ze;he++)t.texImage2D(n.TEXTURE_2D,he,be,le,L,0,tt,Oe,null),le>>=1,L>>=1}}else if(Xe.length>0&&dt){ht&&wt&&t.texStorage2D(n.TEXTURE_2D,Ze,be,Xe[0].width,Xe[0].height);for(let le=0,L=Xe.length;le<L;le++)ge=Xe[le],ht?t.texSubImage2D(n.TEXTURE_2D,le,0,0,tt,Oe,ge):t.texImage2D(n.TEXTURE_2D,le,be,tt,Oe,ge);y.generateMipmaps=!1}else ht?(wt&&t.texStorage2D(n.TEXTURE_2D,Ze,be,ee.width,ee.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,tt,Oe,ee)):t.texImage2D(n.TEXTURE_2D,0,be,tt,Oe,ee);x(y,dt)&&v(re),xe.__version=se.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Se(T,y,z){if(y.image.length!==6)return;const re=Q(T,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const se=i.get(ne);if(ne.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+z);const xe=pt.getPrimaries(pt.workingColorSpace),ue=y.colorSpace===Wn?null:pt.getPrimaries(y.colorSpace),me=y.colorSpace===Wn||xe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Le=y.isCompressedTexture||y.image[0].isCompressedTexture,$e=y.image[0]&&y.image[0].isDataTexture,ee=[];for(let le=0;le<6;le++)!Le&&!$e?ee[le]=_(y.image[le],!1,!0,r.maxCubemapSize):ee[le]=$e?y.image[le].image:y.image[le],ee[le]=Ye(y,ee[le]);const dt=ee[0],tt=p(dt)||a,Oe=s.convert(y.format,y.colorSpace),be=s.convert(y.type),ge=S(y.internalFormat,Oe,be,y.colorSpace),Xe=a&&y.isVideoTexture!==!0,ht=se.__version===void 0||re===!0;let wt=R(y,dt,tt);X(n.TEXTURE_CUBE_MAP,y,tt);let Ze;if(Le){Xe&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,ge,dt.width,dt.height);for(let le=0;le<6;le++){Ze=ee[le].mipmaps;for(let L=0;L<Ze.length;L++){const he=Ze[L];y.format!==ni?Oe!==null?Xe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,0,0,he.width,he.height,Oe,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,ge,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,0,0,he.width,he.height,Oe,be,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,ge,he.width,he.height,0,Oe,be,he.data)}}}else{Ze=y.mipmaps,Xe&&ht&&(Ze.length>0&&wt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,ge,ee[0].width,ee[0].height));for(let le=0;le<6;le++)if($e){Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ee[le].width,ee[le].height,Oe,be,ee[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ge,ee[le].width,ee[le].height,0,Oe,be,ee[le].data);for(let L=0;L<Ze.length;L++){const fe=Ze[L].image[le].image;Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,0,0,fe.width,fe.height,Oe,be,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,ge,fe.width,fe.height,0,Oe,be,fe.data)}}else{Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Oe,be,ee[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ge,Oe,be,ee[le]);for(let L=0;L<Ze.length;L++){const he=Ze[L];Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,0,0,Oe,be,he.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,ge,Oe,be,he.image[le])}}}x(y,tt)&&v(n.TEXTURE_CUBE_MAP),se.__version=ne.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ye(T,y,z,re,ne,se){const xe=s.convert(z.format,z.colorSpace),ue=s.convert(z.type),me=S(z.internalFormat,xe,ue,z.colorSpace);if(!i.get(y).__hasExternalTextures){const $e=Math.max(1,y.width>>se),ee=Math.max(1,y.height>>se);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,se,me,$e,ee,y.depth,0,xe,ue,null):t.texImage2D(ne,se,me,$e,ee,0,xe,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),_e(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,i.get(z).__webglTexture,0,ze(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,i.get(z).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(T,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer&&!y.stencilBuffer){let re=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||_e(y)){const ne=y.depthTexture;ne&&ne.isDepthTexture&&(ne.type===tr?re=n.DEPTH_COMPONENT32F:ne.type===er&&(re=n.DEPTH_COMPONENT24));const se=ze(y);_e(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,re,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,re,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,re,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(y.depthBuffer&&y.stencilBuffer){const re=ze(y);z&&_e(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,y.width,y.height):_e(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{const re=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ne=0;ne<re.length;ne++){const se=re[ne],xe=s.convert(se.format,se.colorSpace),ue=s.convert(se.type),me=S(se.internalFormat,xe,ue,se.colorSpace),Le=ze(y);z&&_e(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,me,y.width,y.height):_e(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,me,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,me,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const re=i.get(y.depthTexture).__webglTexture,ne=ze(y);if(y.depthTexture.format===Ur)_e(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(y.depthTexture.format===Ps)_e(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Pe(T){const y=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");We(y.__webglFramebuffer,T)}else if(z){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]=n.createRenderbuffer(),Ge(y.__webglDepthbuffer[re],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),Ge(y.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(T,y,z){const re=i.get(T);y!==void 0&&ye(re.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Pe(T)}function k(T){const y=T.texture,z=i.get(T),re=i.get(y);T.addEventListener("dispose",U),T.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=y.version,o.memory.textures++);const ne=T.isWebGLCubeRenderTarget===!0,se=T.isWebGLMultipleRenderTargets===!0,xe=p(T)||a;if(ne){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(a&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let me=0;me<y.mipmaps.length;me++)z.__webglFramebuffer[ue][me]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(se)if(r.drawBuffers){const ue=T.texture;for(let me=0,Le=ue.length;me<Le;me++){const $e=i.get(ue[me]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&_e(T)===!1){const ue=se?y:[y];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let me=0;me<ue.length;me++){const Le=ue[me];z.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[me]);const $e=s.convert(Le.format,Le.colorSpace),ee=s.convert(Le.type),dt=S(Le.internalFormat,$e,ee,Le.colorSpace,T.isXRRenderTarget===!0),tt=ze(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,z.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ge(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),X(n.TEXTURE_CUBE_MAP,y,xe);for(let ue=0;ue<6;ue++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ye(z.__webglFramebuffer[ue][me],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else ye(z.__webglFramebuffer[ue],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);x(y,xe)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){const ue=T.texture;for(let me=0,Le=ue.length;me<Le;me++){const $e=ue[me],ee=i.get($e);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),X(n.TEXTURE_2D,$e,xe),ye(z.__webglFramebuffer,T,$e,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),x($e,xe)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?ue=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,re.__webglTexture),X(ue,y,xe),a&&y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ye(z.__webglFramebuffer[me],T,y,n.COLOR_ATTACHMENT0,ue,me);else ye(z.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,ue,0);x(y,xe)&&v(ue),t.unbindTexture()}T.depthBuffer&&Pe(T)}function dn(T){const y=p(T)||a,z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let re=0,ne=z.length;re<ne;re++){const se=z[re];if(x(se,y)){const xe=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ue=i.get(se).__webglTexture;t.bindTexture(xe,ue),v(xe),t.unbindTexture()}}}function we(T){if(a&&T.samples>0&&_e(T)===!1){const y=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],z=T.width,re=T.height;let ne=n.COLOR_BUFFER_BIT;const se=[],xe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(T),me=T.isWebGLMultipleRenderTargets===!0;if(me)for(let Le=0;Le<y.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Le=0;Le<y.length;Le++){se.push(n.COLOR_ATTACHMENT0+Le),T.depthBuffer&&se.push(xe);const $e=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if($e===!1&&(T.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),me&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Le]),$e===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[xe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[xe])),me){const ee=i.get(y[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,z,re,0,0,z,re,ne,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Le=0;Le<y.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,ue.__webglColorRenderbuffer[Le]);const $e=i.get(y[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function ze(T){return Math.min(r.maxSamples,T.samples)}function _e(T){const y=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Et(T){const y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Ye(T,y){const z=T.colorSpace,re=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Dc||z!==Oi&&z!==Wn&&(pt.getTransfer(z)===St?a===!1?e.has("EXT_sRGB")===!0&&re===ni?(T.format=Dc,T.minFilter=zn,T.generateMipmaps=!1):y=Wd.sRGBToLinear(y):(re!==ni||ne!==lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}this.allocateTextureUnit=D,this.resetTextureUnits=ie,this.setTexture2D=q,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=ot,this.setupRenderTarget=k,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=_e}function yM(n,e,t){const i=t.isWebGL2;function r(s,o=Wn){let a;const l=pt.getTransfer(o);if(s===lr)return n.UNSIGNED_BYTE;if(s===Id)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Nd)return n.UNSIGNED_SHORT_5_5_5_1;if(s===i0)return n.BYTE;if(s===r0)return n.SHORT;if(s===oh)return n.UNSIGNED_SHORT;if(s===Ud)return n.INT;if(s===er)return n.UNSIGNED_INT;if(s===tr)return n.FLOAT;if(s===yo)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===s0)return n.ALPHA;if(s===ni)return n.RGBA;if(s===o0)return n.LUMINANCE;if(s===a0)return n.LUMINANCE_ALPHA;if(s===Ur)return n.DEPTH_COMPONENT;if(s===Ps)return n.DEPTH_STENCIL;if(s===Dc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===l0)return n.RED;if(s===Fd)return n.RED_INTEGER;if(s===c0)return n.RG;if(s===Od)return n.RG_INTEGER;if(s===kd)return n.RGBA_INTEGER;if(s===Tl||s===wl||s===Al||s===Rl)if(l===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Tl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Tl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===wl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Rl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===cf||s===hf||s===ff||s===uf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===cf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ff)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===uf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===df||s===pf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===df)return l===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===pf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===mf||s===gf||s===_f||s===vf||s===xf||s===Mf||s===yf||s===Sf||s===Ef||s===bf||s===Tf||s===wf||s===Af||s===Rf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===mf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===_f)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===vf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===xf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Mf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Sf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ef)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===bf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Tf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Af)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rf)return l===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cl||s===Cf||s===Lf)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Cl)return l===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Lf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===h0||s===Pf||s===Df||s===Uf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Cl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Pf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Df)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Uf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Dr?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class SM extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xn extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const EM={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(EM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class bM extends zs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null;const _=t.getContextAttributes();let p=null,f=null;const x=[],v=[],S=new Ie;let R=null;const A=new Gn;A.layers.enable(1),A.viewport=new Kt;const w=new Gn;w.layers.enable(2),w.viewport=new Kt;const U=[A,w],M=new SM;M.layers.enable(1),M.layers.enable(2);let b=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=x[X];return Q===void 0&&(Q=new ec,x[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=x[X];return Q===void 0&&(Q=new ec,x[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=x[X];return Q===void 0&&(Q=new ec,x[X]=Q),Q.getHandSpace()};function V(X){const Q=v.indexOf(X.inputSource);if(Q===-1)return;const de=x[Q];de!==void 0&&(de.update(X.inputSource,X.frame,c||o),de.dispatchEvent({type:X.type,data:X.inputSource}))}function ie(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",D);for(let X=0;X<x.length;X++){const Q=v[X];Q!==null&&(v[X]=null,x[X].disconnect(Q))}b=null,O=null,e.setRenderTarget(p),m=null,u=null,d=null,r=null,f=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const Q={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new Or(m.framebufferWidth,m.framebufferHeight,{format:ni,type:lr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Q=null,de=null,Se=null;_.depth&&(Se=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?Ps:Ur,de=_.stencil?Dr:er);const ye={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(ye),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),f=new Or(u.textureWidth,u.textureHeight,{format:ni,type:lr,depthTexture:new np(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Ge=e.properties.get(f);Ge.__ignoreDepthValues=u.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(X){for(let Q=0;Q<X.removed.length;Q++){const de=X.removed[Q],Se=v.indexOf(de);Se>=0&&(v[Se]=null,x[Se].disconnect(de))}for(let Q=0;Q<X.added.length;Q++){const de=X.added[Q];let Se=v.indexOf(de);if(Se===-1){for(let Ge=0;Ge<x.length;Ge++)if(Ge>=v.length){v.push(de),Se=Ge;break}else if(v[Ge]===null){v[Ge]=de,Se=Ge;break}if(Se===-1)break}const ye=x[Se];ye&&ye.connect(de)}}const G=new P,q=new P;function K(X,Q,de){G.setFromMatrixPosition(Q.matrixWorld),q.setFromMatrixPosition(de.matrixWorld);const Se=G.distanceTo(q),ye=Q.projectionMatrix.elements,Ge=de.projectionMatrix.elements,We=ye[14]/(ye[10]-1),Pe=ye[14]/(ye[10]+1),ot=(ye[9]+1)/ye[5],k=(ye[9]-1)/ye[5],dn=(ye[8]-1)/ye[0],we=(Ge[8]+1)/Ge[0],ze=We*dn,_e=We*we,Et=Se/(-dn+we),Ye=Et*-dn;Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ye),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();const T=We+Et,y=Pe+Et,z=ze-Ye,re=_e+(Se-Ye),ne=ot*Pe/y*T,se=k*Pe/y*T;X.projectionMatrix.makePerspective(z,re,ne,se,T,y),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function $(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;M.near=w.near=A.near=X.near,M.far=w.far=A.far=X.far,(b!==M.near||O!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,O=M.far);const Q=X.parent,de=M.cameras;$(M,Q);for(let Se=0;Se<de.length;Se++)$(de[Se],Q);de.length===2?K(M,A,w):M.projectionMatrix.copy(A.projectionMatrix),j(X,M,Q)};function j(X,Q,de){de===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(de.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Uc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)};let Z=null;function oe(X,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){const de=h.views;m!==null&&(e.setRenderTargetFramebuffer(f,m.framebuffer),e.setRenderTarget(f));let Se=!1;de.length!==M.cameras.length&&(M.cameras.length=0,Se=!0);for(let ye=0;ye<de.length;ye++){const Ge=de[ye];let We=null;if(m!==null)We=m.getViewport(Ge);else{const ot=d.getViewSubImage(u,Ge);We=ot.viewport,ye===0&&(e.setRenderTargetTextures(f,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(f))}let Pe=U[ye];Pe===void 0&&(Pe=new Gn,Pe.layers.enable(ye),Pe.viewport=new Kt,U[ye]=Pe),Pe.matrix.fromArray(Ge.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ge.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(We.x,We.y,We.width,We.height),ye===0&&(M.matrix.copy(Pe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Se===!0&&M.cameras.push(Pe)}}for(let de=0;de<x.length;de++){const Se=v[de],ye=x[de];Se!==null&&ye!==void 0&&ye.update(Se,Q,c||o)}Z&&Z(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const ae=new ep;ae.setAnimationLoop(oe),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}}function TM(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Zd(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,x,v,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),d(p,f)):f.isMeshPhongMaterial?(s(p,f),h(p,f)):f.isMeshStandardMaterial?(s(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,S)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),_(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,x,v):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===yn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===yn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const x=e.get(f).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*v,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,x,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*x,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,x){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===yn&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){const x=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wM(n,e,t,i){let r={},s={},o=[];const a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,v){const S=v.program;i.uniformBlockBinding(x,S)}function c(x,v){let S=r[x.id];S===void 0&&(g(x),S=h(x),r[x.id]=S,x.addEventListener("dispose",p));const R=v.program;i.updateUBOMapping(x,R);const A=e.render.frame;s[x.id]!==A&&(u(x),s[x.id]=A)}function h(x){const v=d();x.__bindingPointIndex=v;const S=n.createBuffer(),R=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const v=r[x.id],S=x.uniforms,R=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,w=S.length;A<w;A++){const U=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,b=U.length;M<b;M++){const O=U[M];if(m(O,A,M,R)===!0){const V=O.__offset,ie=Array.isArray(O.value)?O.value:[O.value];let D=0;for(let G=0;G<ie.length;G++){const q=ie[G],K=_(q);typeof q=="number"||typeof q=="boolean"?(O.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,V+D,O.__data)):q.isMatrix3?(O.__data[0]=q.elements[0],O.__data[1]=q.elements[1],O.__data[2]=q.elements[2],O.__data[3]=0,O.__data[4]=q.elements[3],O.__data[5]=q.elements[4],O.__data[6]=q.elements[5],O.__data[7]=0,O.__data[8]=q.elements[6],O.__data[9]=q.elements[7],O.__data[10]=q.elements[8],O.__data[11]=0):(q.toArray(O.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,v,S,R){const A=x.value,w=v+"_"+S;if(R[w]===void 0)return typeof A=="number"||typeof A=="boolean"?R[w]=A:R[w]=A.clone(),!0;{const U=R[w];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return R[w]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(x){const v=x.uniforms;let S=0;const R=16;for(let w=0,U=v.length;w<U;w++){const M=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,O=M.length;b<O;b++){const V=M[b],ie=Array.isArray(V.value)?V.value:[V.value];for(let D=0,G=ie.length;D<G;D++){const q=ie[D],K=_(q),$=S%R;$!==0&&R-$<K.boundary&&(S+=R-$),V.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=S,S+=K.storage}}}const A=S%R;return A>0&&(S+=R-A),x.__size=S,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){const v=x.target;v.removeEventListener("dispose",p);const S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}class lp{constructor(e={}){const{canvas:t=S0(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const f=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$t,this._useLegacyLights=!1,this.toneMapping=ar,this.toneMappingExposure=1;const v=this;let S=!1,R=0,A=0,w=null,U=-1,M=null;const b=new Kt,O=new Kt;let V=null;const ie=new Te(0);let D=0,G=t.width,q=t.height,K=1,$=null,j=null;const Z=new Kt(0,0,G,q),oe=new Kt(0,0,G,q);let ae=!1;const X=new ch;let Q=!1,de=!1,Se=null;const ye=new yt,Ge=new Ie,We=new P,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ot(){return w===null?K:1}let k=i;function dn(E,I){for(let H=0;H<E.length;H++){const W=E[H],B=t.getContext(W,I);if(B!==null)return B}return null}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sh}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",he,!1),k===null){const I=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&I.shift(),k=dn(I,E),k===null)throw dn(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let we,ze,_e,Et,Ye,T,y,z,re,ne,se,xe,ue,me,Le,$e,ee,dt,tt,Oe,be,ge,Xe,ht;function wt(){we=new Fv(k),ze=new Lv(k,we,e),we.init(ze),ge=new yM(k,we,ze),_e=new xM(k,we,ze),Et=new Bv(k),Ye=new sM,T=new MM(k,we,_e,Ye,ze,ge,Et),y=new Dv(v),z=new Nv(v),re=new Y0(k,ze),Xe=new Rv(k,we,re,ze),ne=new Ov(k,re,Et,Xe),se=new Vv(k,ne,re,Et),tt=new Gv(k,ze,T),$e=new Pv(Ye),xe=new rM(v,y,z,we,ze,Xe,$e),ue=new TM(v,Ye),me=new aM,Le=new dM(we,ze),dt=new Av(v,y,z,_e,se,u,l),ee=new vM(v,se,ze),ht=new wM(k,Et,ze,_e),Oe=new Cv(k,we,Et,ze),be=new kv(k,we,Et,ze),Et.programs=xe.programs,v.capabilities=ze,v.extensions=we,v.properties=Ye,v.renderLists=me,v.shadowMap=ee,v.state=_e,v.info=Et}wt();const Ze=new bM(v,k);this.xr=Ze,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=we.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=we.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(G,q,!1))},this.getSize=function(E){return E.set(G,q)},this.setSize=function(E,I,H=!0){if(Ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,q=I,t.width=Math.floor(E*K),t.height=Math.floor(I*K),H===!0&&(t.style.width=E+"px",t.style.height=I+"px"),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(G*K,q*K).floor()},this.setDrawingBufferSize=function(E,I,H){G=E,q=I,K=H,t.width=Math.floor(E*H),t.height=Math.floor(I*H),this.setViewport(0,0,E,I)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,I,H,W){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,I,H,W),_e.viewport(b.copy(Z).multiplyScalar(K).floor())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,I,H,W){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,I,H,W),_e.scissor(O.copy(oe).multiplyScalar(K).floor())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){_e.setScissorTest(ae=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(E=!0,I=!0,H=!0){let W=0;if(E){let B=!1;if(w!==null){const pe=w.texture.format;B=pe===kd||pe===Od||pe===Fd}if(B){const pe=w.texture.type,Me=pe===lr||pe===er||pe===oh||pe===Dr||pe===Id||pe===Nd,Re=dt.getClearColor(),Ue=dt.getClearAlpha(),je=Re.r,He=Re.g,Ve=Re.b;Me?(m[0]=je,m[1]=He,m[2]=Ve,m[3]=Ue,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=je,g[1]=He,g[2]=Ve,g[3]=Ue,k.clearBufferiv(k.COLOR,0,g))}else W|=k.COLOR_BUFFER_BIT}I&&(W|=k.DEPTH_BUFFER_BIT),H&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",he,!1),me.dispose(),Le.dispose(),Ye.dispose(),y.dispose(),z.dispose(),se.dispose(),Xe.dispose(),ht.dispose(),xe.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",pn),Ze.removeEventListener("sessionend",Mt),Se&&(Se.dispose(),Se=null),mn.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const E=Et.autoReset,I=ee.enabled,H=ee.autoUpdate,W=ee.needsUpdate,B=ee.type;wt(),Et.autoReset=E,ee.enabled=I,ee.autoUpdate=H,ee.needsUpdate=W,ee.type=B}function he(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){const I=E.target;I.removeEventListener("dispose",fe),De(I)}function De(E){Ae(E),Ye.remove(E)}function Ae(E){const I=Ye.get(E).programs;I!==void 0&&(I.forEach(function(H){xe.releaseProgram(H)}),E.isShaderMaterial&&xe.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,H,W,B,pe){I===null&&(I=Pe);const Me=B.isMesh&&B.matrixWorld.determinant()<0,Re=vm(E,I,H,W,B);_e.setMaterial(W,Me);let Ue=H.index,je=1;if(W.wireframe===!0){if(Ue=ne.getWireframeAttribute(H),Ue===void 0)return;je=2}const He=H.drawRange,Ve=H.attributes.position;let Ct=He.start*je,An=(He.start+He.count)*je;pe!==null&&(Ct=Math.max(Ct,pe.start*je),An=Math.min(An,(pe.start+pe.count)*je)),Ue!==null?(Ct=Math.max(Ct,0),An=Math.min(An,Ue.count)):Ve!=null&&(Ct=Math.max(Ct,0),An=Math.min(An,Ve.count));const qt=An-Ct;if(qt<0||qt===1/0)return;Xe.setup(B,W,Re,H,Ue);let xi,bt=Oe;if(Ue!==null&&(xi=re.get(Ue),bt=be,bt.setIndex(xi)),B.isMesh)W.wireframe===!0?(_e.setLineWidth(W.wireframeLinewidth*ot()),bt.setMode(k.LINES)):bt.setMode(k.TRIANGLES);else if(B.isLine){let Je=W.linewidth;Je===void 0&&(Je=1),_e.setLineWidth(Je*ot()),B.isLineSegments?bt.setMode(k.LINES):B.isLineLoop?bt.setMode(k.LINE_LOOP):bt.setMode(k.LINE_STRIP)}else B.isPoints?bt.setMode(k.POINTS):B.isSprite&&bt.setMode(k.TRIANGLES);if(B.isBatchedMesh)bt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)bt.renderInstances(Ct,qt,B.count);else if(H.isInstancedBufferGeometry){const Je=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ml=Math.min(H.instanceCount,Je);bt.renderInstances(Ct,qt,Ml)}else bt.render(Ct,qt)};function vt(E,I,H){E.transparent===!0&&E.side===ei&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Oo(E,I,H),E.side=fr,E.needsUpdate=!0,Oo(E,I,H),E.side=ei):Oo(E,I,H)}this.compile=function(E,I,H=null){H===null&&(H=E),p=Le.get(H),p.init(),x.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights(v._useLegacyLights);const W=new Set;return E.traverse(function(B){const pe=B.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){const Re=pe[Me];vt(Re,H,B),W.add(Re)}else vt(pe,H,B),W.add(pe)}),x.pop(),p=null,W},this.compileAsync=function(E,I,H=null){const W=this.compile(E,I,H);return new Promise(B=>{function pe(){if(W.forEach(function(Me){Ye.get(Me).currentProgram.isReady()&&W.delete(Me)}),W.size===0){B(E);return}setTimeout(pe,10)}we.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let xt=null;function Xt(E){xt&&xt(E)}function pn(){mn.stop()}function Mt(){mn.start()}const mn=new ep;mn.setAnimationLoop(Xt),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(E){xt=E,Ze.setAnimationLoop(E),E===null?mn.stop():mn.start()},Ze.addEventListener("sessionstart",pn),Ze.addEventListener("sessionend",Mt),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(I),I=Ze.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,I,w),p=Le.get(E,x.length),p.init(),x.push(p),ye.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(ye),de=this.localClippingEnabled,Q=$e.init(this.clippingPlanes,de),_=me.get(E,f.length),_.init(),f.push(_),hi(E,I,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort($,j),this.info.render.frame++,Q===!0&&$e.beginShadows();const H=p.state.shadowsArray;if(ee.render(H,E,I),Q===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset(),dt.render(_,E),p.setupLights(v._useLegacyLights),I.isArrayCamera){const W=I.cameras;for(let B=0,pe=W.length;B<pe;B++){const Me=W[B];jh(_,E,Me,Me.viewport)}}else jh(_,E,I);w!==null&&(T.updateMultisampleRenderTarget(w),T.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(v,E,I),Xe.resetDefaultState(),U=-1,M=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,f.pop(),f.length>0?_=f[f.length-1]:_=null};function hi(E,I,H,W){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){W&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);const Me=se.update(E),Re=E.material;Re.visible&&_.push(E,Me,Re,H,We.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const Me=se.update(E),Re=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),We.copy(Me.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(Re)){const Ue=Me.groups;for(let je=0,He=Ue.length;je<He;je++){const Ve=Ue[je],Ct=Re[Ve.materialIndex];Ct&&Ct.visible&&_.push(E,Me,Ct,H,We.z,Ve)}}else Re.visible&&_.push(E,Me,Re,H,We.z,null)}}const pe=E.children;for(let Me=0,Re=pe.length;Me<Re;Me++)hi(pe[Me],I,H,W)}function jh(E,I,H,W){const B=E.opaque,pe=E.transmissive,Me=E.transparent;p.setupLightsView(H),Q===!0&&$e.setGlobalState(v.clippingPlanes,H),pe.length>0&&_m(B,pe,I,H),W&&_e.viewport(b.copy(W)),B.length>0&&Fo(B,I,H),pe.length>0&&Fo(pe,I,H),Me.length>0&&Fo(Me,I,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function _m(E,I,H,W){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;const pe=ze.isWebGL2;Se===null&&(Se=new Or(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?yo:lr,minFilter:Mo,samples:pe?4:0})),v.getDrawingBufferSize(Ge),pe?Se.setSize(Ge.x,Ge.y):Se.setSize(Ic(Ge.x),Ic(Ge.y));const Me=v.getRenderTarget();v.setRenderTarget(Se),v.getClearColor(ie),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();const Re=v.toneMapping;v.toneMapping=ar,Fo(E,H,W),T.updateMultisampleRenderTarget(Se),T.updateRenderTargetMipmap(Se);let Ue=!1;for(let je=0,He=I.length;je<He;je++){const Ve=I[je],Ct=Ve.object,An=Ve.geometry,qt=Ve.material,xi=Ve.group;if(qt.side===ei&&Ct.layers.test(W.layers)){const bt=qt.side;qt.side=yn,qt.needsUpdate=!0,Kh(Ct,H,W,An,qt,xi),qt.side=bt,qt.needsUpdate=!0,Ue=!0}}Ue===!0&&(T.updateMultisampleRenderTarget(Se),T.updateRenderTargetMipmap(Se)),v.setRenderTarget(Me),v.setClearColor(ie,D),v.toneMapping=Re}function Fo(E,I,H){const W=I.isScene===!0?I.overrideMaterial:null;for(let B=0,pe=E.length;B<pe;B++){const Me=E[B],Re=Me.object,Ue=Me.geometry,je=W===null?Me.material:W,He=Me.group;Re.layers.test(H.layers)&&Kh(Re,I,H,Ue,je,He)}}function Kh(E,I,H,W,B,pe){E.onBeforeRender(v,I,H,W,B,pe),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,I,H,W,E,pe),B.transparent===!0&&B.side===ei&&B.forceSinglePass===!1?(B.side=yn,B.needsUpdate=!0,v.renderBufferDirect(H,I,W,B,E,pe),B.side=fr,B.needsUpdate=!0,v.renderBufferDirect(H,I,W,B,E,pe),B.side=ei):v.renderBufferDirect(H,I,W,B,E,pe),E.onAfterRender(v,I,H,W,B,pe)}function Oo(E,I,H){I.isScene!==!0&&(I=Pe);const W=Ye.get(E),B=p.state.lights,pe=p.state.shadowsArray,Me=B.state.version,Re=xe.getParameters(E,B.state,pe,I,H),Ue=xe.getProgramCacheKey(Re);let je=W.programs;W.environment=E.isMeshStandardMaterial?I.environment:null,W.fog=I.fog,W.envMap=(E.isMeshStandardMaterial?z:y).get(E.envMap||W.environment),je===void 0&&(E.addEventListener("dispose",fe),je=new Map,W.programs=je);let He=je.get(Ue);if(He!==void 0){if(W.currentProgram===He&&W.lightsStateVersion===Me)return Jh(E,Re),He}else Re.uniforms=xe.getUniforms(E),E.onBuild(H,Re,v),E.onBeforeCompile(Re,v),He=xe.acquireProgram(Re,Ue),je.set(Ue,He),W.uniforms=Re.uniforms;const Ve=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=$e.uniform),Jh(E,Re),W.needsLights=Mm(E),W.lightsStateVersion=Me,W.needsLights&&(Ve.ambientLightColor.value=B.state.ambient,Ve.lightProbe.value=B.state.probe,Ve.directionalLights.value=B.state.directional,Ve.directionalLightShadows.value=B.state.directionalShadow,Ve.spotLights.value=B.state.spot,Ve.spotLightShadows.value=B.state.spotShadow,Ve.rectAreaLights.value=B.state.rectArea,Ve.ltc_1.value=B.state.rectAreaLTC1,Ve.ltc_2.value=B.state.rectAreaLTC2,Ve.pointLights.value=B.state.point,Ve.pointLightShadows.value=B.state.pointShadow,Ve.hemisphereLights.value=B.state.hemi,Ve.directionalShadowMap.value=B.state.directionalShadowMap,Ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ve.spotShadowMap.value=B.state.spotShadowMap,Ve.spotLightMatrix.value=B.state.spotLightMatrix,Ve.spotLightMap.value=B.state.spotLightMap,Ve.pointShadowMap.value=B.state.pointShadowMap,Ve.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=He,W.uniformsList=null,He}function Zh(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=Ea.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Jh(E,I){const H=Ye.get(E);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function vm(E,I,H,W,B){I.isScene!==!0&&(I=Pe),T.resetTextureUnits();const pe=I.fog,Me=W.isMeshStandardMaterial?I.environment:null,Re=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Oi,Ue=(W.isMeshStandardMaterial?z:y).get(W.envMap||Me),je=W.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,He=!!H.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!H.morphAttributes.position,Ct=!!H.morphAttributes.normal,An=!!H.morphAttributes.color;let qt=ar;W.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(qt=v.toneMapping);const xi=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,bt=xi!==void 0?xi.length:0,Je=Ye.get(W),Ml=p.state.lights;if(Q===!0&&(de===!0||E!==M)){const kn=E===M&&W.id===U;$e.setState(W,E,kn)}let At=!1;W.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Ml.state.version||Je.outputColorSpace!==Re||B.isBatchedMesh&&Je.batching===!1||!B.isBatchedMesh&&Je.batching===!0||B.isInstancedMesh&&Je.instancing===!1||!B.isInstancedMesh&&Je.instancing===!0||B.isSkinnedMesh&&Je.skinning===!1||!B.isSkinnedMesh&&Je.skinning===!0||B.isInstancedMesh&&Je.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Je.instancingColor===!1&&B.instanceColor!==null||Je.envMap!==Ue||W.fog===!0&&Je.fog!==pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==$e.numPlanes||Je.numIntersection!==$e.numIntersection)||Je.vertexAlphas!==je||Je.vertexTangents!==He||Je.morphTargets!==Ve||Je.morphNormals!==Ct||Je.morphColors!==An||Je.toneMapping!==qt||ze.isWebGL2===!0&&Je.morphTargetsCount!==bt)&&(At=!0):(At=!0,Je.__version=W.version);let mr=Je.currentProgram;At===!0&&(mr=Oo(W,I,B));let Qh=!1,qs=!1,yl=!1;const an=mr.getUniforms(),gr=Je.uniforms;if(_e.useProgram(mr.program)&&(Qh=!0,qs=!0,yl=!0),W.id!==U&&(U=W.id,qs=!0),Qh||M!==E){an.setValue(k,"projectionMatrix",E.projectionMatrix),an.setValue(k,"viewMatrix",E.matrixWorldInverse);const kn=an.map.cameraPosition;kn!==void 0&&kn.setValue(k,We.setFromMatrixPosition(E.matrixWorld)),ze.logarithmicDepthBuffer&&an.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&an.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,qs=!0,yl=!0)}if(B.isSkinnedMesh){an.setOptional(k,B,"bindMatrix"),an.setOptional(k,B,"bindMatrixInverse");const kn=B.skeleton;kn&&(ze.floatVertexTextures?(kn.boneTexture===null&&kn.computeBoneTexture(),an.setValue(k,"boneTexture",kn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(an.setOptional(k,B,"batchingTexture"),an.setValue(k,"batchingTexture",B._matricesTexture,T));const Sl=H.morphAttributes;if((Sl.position!==void 0||Sl.normal!==void 0||Sl.color!==void 0&&ze.isWebGL2===!0)&&tt.update(B,H,mr),(qs||Je.receiveShadow!==B.receiveShadow)&&(Je.receiveShadow=B.receiveShadow,an.setValue(k,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(gr.envMap.value=Ue,gr.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),qs&&(an.setValue(k,"toneMappingExposure",v.toneMappingExposure),Je.needsLights&&xm(gr,yl),pe&&W.fog===!0&&ue.refreshFogUniforms(gr,pe),ue.refreshMaterialUniforms(gr,W,K,q,Se),Ea.upload(k,Zh(Je),gr,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ea.upload(k,Zh(Je),gr,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&an.setValue(k,"center",B.center),an.setValue(k,"modelViewMatrix",B.modelViewMatrix),an.setValue(k,"normalMatrix",B.normalMatrix),an.setValue(k,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const kn=W.uniformsGroups;for(let El=0,ym=kn.length;El<ym;El++)if(ze.isWebGL2){const ef=kn[El];ht.update(ef,mr),ht.bind(ef,mr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return mr}function xm(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function Mm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,I,H){Ye.get(E.texture).__webglTexture=I,Ye.get(E.depthTexture).__webglTexture=H;const W=Ye.get(E);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=H===void 0,W.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,I){const H=Ye.get(E);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,H=0){w=E,R=I,A=H;let W=!0,B=null,pe=!1,Me=!1;if(E){const Ue=Ye.get(E);Ue.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(k.FRAMEBUFFER,null),W=!1):Ue.__webglFramebuffer===void 0?T.setupRenderTarget(E):Ue.__hasExternalTextures&&T.rebindTextures(E,Ye.get(E.texture).__webglTexture,Ye.get(E.depthTexture).__webglTexture);const je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Me=!0);const He=Ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[I])?B=He[I][H]:B=He[I],pe=!0):ze.isWebGL2&&E.samples>0&&T.useMultisampledRTT(E)===!1?B=Ye.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?B=He[H]:B=He,b.copy(E.viewport),O.copy(E.scissor),V=E.scissorTest}else b.copy(Z).multiplyScalar(K).floor(),O.copy(oe).multiplyScalar(K).floor(),V=ae;if(_e.bindFramebuffer(k.FRAMEBUFFER,B)&&ze.drawBuffers&&W&&_e.drawBuffers(E,B),_e.viewport(b),_e.scissor(O),_e.setScissorTest(V),pe){const Ue=Ye.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,Ue.__webglTexture,H)}else if(Me){const Ue=Ye.get(E.texture),je=I||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.__webglTexture,H||0,je)}U=-1},this.readRenderTargetPixels=function(E,I,H,W,B,pe,Me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){_e.bindFramebuffer(k.FRAMEBUFFER,Re);try{const Ue=E.texture,je=Ue.format,He=Ue.type;if(je!==ni&&ge.convert(je)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Ve=He===yo&&(we.has("EXT_color_buffer_half_float")||ze.isWebGL2&&we.has("EXT_color_buffer_float"));if(He!==lr&&ge.convert(He)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===tr&&(ze.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float")))&&!Ve){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-W&&H>=0&&H<=E.height-B&&k.readPixels(I,H,W,B,ge.convert(je),ge.convert(He),pe)}finally{const Ue=w!==null?Ye.get(w).__webglFramebuffer:null;_e.bindFramebuffer(k.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(E,I,H=0){const W=Math.pow(2,-H),B=Math.floor(I.image.width*W),pe=Math.floor(I.image.height*W);T.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,E.x,E.y,B,pe),_e.unbindTexture()},this.copyTextureToTexture=function(E,I,H,W=0){const B=I.image.width,pe=I.image.height,Me=ge.convert(H.format),Re=ge.convert(H.type);T.setTexture2D(H,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment),I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,W,E.x,E.y,B,pe,Me,Re,I.image.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,W,E.x,E.y,I.mipmaps[0].width,I.mipmaps[0].height,Me,I.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,W,E.x,E.y,Me,Re,I.image),W===0&&H.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(E,I,H,W,B=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const pe=E.max.x-E.min.x+1,Me=E.max.y-E.min.y+1,Re=E.max.z-E.min.z+1,Ue=ge.convert(W.format),je=ge.convert(W.type);let He;if(W.isData3DTexture)T.setTexture3D(W,0),He=k.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)T.setTexture2DArray(W,0),He=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const Ve=k.getParameter(k.UNPACK_ROW_LENGTH),Ct=k.getParameter(k.UNPACK_IMAGE_HEIGHT),An=k.getParameter(k.UNPACK_SKIP_PIXELS),qt=k.getParameter(k.UNPACK_SKIP_ROWS),xi=k.getParameter(k.UNPACK_SKIP_IMAGES),bt=H.isCompressedTexture?H.mipmaps[B]:H.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,E.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,E.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,E.min.z),H.isDataTexture||H.isData3DTexture?k.texSubImage3D(He,B,I.x,I.y,I.z,pe,Me,Re,Ue,je,bt.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(He,B,I.x,I.y,I.z,pe,Me,Re,Ue,bt.data)):k.texSubImage3D(He,B,I.x,I.y,I.z,pe,Me,Re,Ue,je,bt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Ve),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct),k.pixelStorei(k.UNPACK_SKIP_PIXELS,An),k.pixelStorei(k.UNPACK_SKIP_ROWS,qt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,xi),B===0&&W.generateMipmaps&&k.generateMipmap(He),_e.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){R=0,A=0,w=null,_e.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===ah?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===rl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===$t?Ir:zd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ir?$t:Oi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class AM extends lp{}AM.prototype.isWebGL1Renderer=!0;class fh{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new fh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class RM extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class CM{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=cr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const gn=new P;class Ha{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ha(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cp extends Hs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ls;const Zs=new P,cs=new P,hs=new P,fs=new Ie,Js=new Ie,hp=new yt,oa=new P,Qs=new P,aa=new P,yu=new Ie,tc=new Ie,Su=new Ie;class LM extends Zt{constructor(e=new cp){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new CM(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Ha(i,3,0,!1)),ls.setAttribute("uv",new Ha(i,2,3,!1))}this.geometry=ls,this.material=e,this.center=new Ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;la(oa.set(-.5,-.5,0),hs,o,cs,r,s),la(Qs.set(.5,-.5,0),hs,o,cs,r,s),la(aa.set(.5,.5,0),hs,o,cs,r,s),yu.set(0,0),tc.set(1,0),Su.set(1,1);let a=e.ray.intersectTriangle(oa,Qs,aa,!1,Zs);if(a===null&&(la(Qs.set(-.5,.5,0),hs,o,cs,r,s),tc.set(0,1),a=e.ray.intersectTriangle(oa,aa,Qs,!1,Zs),a===null))return;const l=e.ray.origin.distanceTo(Zs);l<e.near||l>e.far||t.push({distance:l,point:Zs.clone(),uv:Hn.getInterpolation(Zs,oa,Qs,aa,yu,tc,Su,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function la(n,e,t,i,r,s){fs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Js.x=s*fs.x-r*fs.y,Js.y=r*fs.x+s*fs.y):Js.copy(fs),n.copy(e),n.x+=Js.x,n.y+=Js.y,n.applyMatrix4(hp)}class Eu extends Fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const us=new yt,bu=new yt,ca=[],Tu=new Hr,PM=new yt,eo=new ke,to=new Po;class wu extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eu(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,PM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),Tu.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Tu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,us),to.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(i),e.ray.intersectsSphere(to)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,us),bu.multiplyMatrices(i,us),eo.matrixWorld=bu,eo.raycast(e,ca);for(let o=0,a=ca.length;o<a;o++){const l=ca[o];l.instanceId=s,l.object=this,t.push(l)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Eu(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class DM extends wn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uh extends sn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new P,h=new Ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const m=i+d/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Dt extends sn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],u=[],m=[];let g=0;const _=[],p=i/2;let f=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(m,2));function x(){const S=new P,R=new P;let A=0;const w=(t-e)/i;for(let U=0;U<=s;U++){const M=[],b=U/s,O=b*(t-e)+e;for(let V=0;V<=r;V++){const ie=V/r,D=ie*l+a,G=Math.sin(D),q=Math.cos(D);R.x=O*G,R.y=-b*i+p,R.z=O*q,d.push(R.x,R.y,R.z),S.set(G,w,q).normalize(),u.push(S.x,S.y,S.z),m.push(ie,1-b),M.push(g++)}_.push(M)}for(let U=0;U<r;U++)for(let M=0;M<s;M++){const b=_[M][U],O=_[M+1][U],V=_[M+1][U+1],ie=_[M][U+1];h.push(b,O,ie),h.push(O,V,ie),A+=6}c.addGroup(f,A,0),f+=A}function v(S){const R=g,A=new Ie,w=new P;let U=0;const M=S===!0?e:t,b=S===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,p*b,0),u.push(0,b,0),m.push(.5,.5),g++;const O=g;for(let V=0;V<=r;V++){const D=V/r*l+a,G=Math.cos(D),q=Math.sin(D);w.x=M*q,w.y=p*b,w.z=M*G,d.push(w.x,w.y,w.z),u.push(0,b,0),A.x=G*.5+.5,A.y=q*.5*b+.5,m.push(A.x,A.y),g++}for(let V=0;V<r;V++){const ie=R+V,D=O+V;S===!0?h.push(D,D+1,ie):h.push(D+1,D,ie),U+=3}c.addGroup(f,U,S===!0?1:2),f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Us extends Dt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vs extends sn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(s.slice(),3)),this.setAttribute("uv",new ft(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new P,S=new P,R=new P;for(let A=0;A<t.length;A+=3)m(t[A+0],v),m(t[A+1],S),m(t[A+2],R),l(v,S,R,x)}function l(x,v,S,R){const A=R+1,w=[];for(let U=0;U<=A;U++){w[U]=[];const M=x.clone().lerp(S,U/A),b=v.clone().lerp(S,U/A),O=A-U;for(let V=0;V<=O;V++)V===0&&U===A?w[U][V]=M:w[U][V]=M.clone().lerp(b,V/O)}for(let U=0;U<A;U++)for(let M=0;M<2*(A-U)-1;M++){const b=Math.floor(M/2);M%2===0?(u(w[U][b+1]),u(w[U+1][b]),u(w[U][b])):(u(w[U][b+1]),u(w[U+1][b+1]),u(w[U+1][b]))}}function c(x){const v=new P;for(let S=0;S<s.length;S+=3)v.x=s[S+0],v.y=s[S+1],v.z=s[S+2],v.normalize().multiplyScalar(x),s[S+0]=v.x,s[S+1]=v.y,s[S+2]=v.z}function h(){const x=new P;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const S=p(x)/2/Math.PI+.5,R=f(x)/Math.PI+.5;o.push(S,1-R)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){const v=o[x+0],S=o[x+2],R=o[x+4],A=Math.max(v,S,R),w=Math.min(v,S,R);A>.9&&w<.1&&(v<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function u(x){s.push(x.x,x.y,x.z)}function m(x,v){const S=x*3;v.x=e[S+0],v.y=e[S+1],v.z=e[S+2]}function g(){const x=new P,v=new P,S=new P,R=new P,A=new Ie,w=new Ie,U=new Ie;for(let M=0,b=0;M<s.length;M+=9,b+=6){x.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),S.set(s[M+6],s[M+7],s[M+8]),A.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),R.copy(x).add(v).add(S).divideScalar(3);const O=p(R);_(A,b+0,x,O),_(w,b+2,v,O),_(U,b+4,S,O)}}function _(x,v,S,R){R<0&&x.x===1&&(o[v]=x.x-1),S.x===0&&S.z===0&&(o[v]=R/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vs(e.vertices,e.indices,e.radius,e.details)}}class Io extends Vs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Io(e.radius,e.detail)}}class ii extends Vs{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ii(e.radius,e.detail)}}class dh extends Vs{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dh(e.radius,e.detail)}}class Lr extends sn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let d=e;const u=(t-e)/r,m=new P,g=new Ie;for(let _=0;_<=r;_++){for(let p=0;p<=i;p++){const f=s+p/i*o;m.x=d*Math.cos(f),m.y=d*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<r;_++){const p=_*(i+1);for(let f=0;f<i;f++){const x=f+p,v=x,S=x+i+1,R=x+i+2,A=x+1;a.push(v,S,A),a.push(S,R,A)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class No extends sn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new P,u=new P,m=[],g=[],_=[],p=[];for(let f=0;f<=i;f++){const x=[],v=f/i;let S=0;f===0&&o===0?S=.5/t:f===i&&l===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){const A=R/t;d.x=-e*Math.cos(r+A*s)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(r+A*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(A+S,1-v),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<t;x++){const v=h[f][x+1],S=h[f][x],R=h[f+1][x],A=h[f+1][x+1];(f!==0||o>0)&&m.push(v,S,A),(f!==i-1||l<Math.PI)&&m.push(S,R,A)}this.setIndex(m),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ph extends Vs{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ph(e.radius,e.detail)}}class Ji extends sn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],h=new P,d=new P,u=new P;for(let m=0;m<=i;m++)for(let g=0;g<=r;g++){const _=g/r*s,p=m/i*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=r;g++){const _=(r+1)*m+g-1,p=(r+1)*(m-1)+g-1,f=(r+1)*(m-1)+g,x=(r+1)*m+g;o.push(_,p,x),o.push(p,f,x)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class mh extends Hs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hd,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class fp extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class UM extends fp{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const nc=new yt,Au=new P,Ru=new P;class IM{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ch,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class NM extends IM{constructor(){super(new tp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class FM extends fp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new NM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class OM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Cu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Cu(){return(typeof performance>"u"?Date:performance).now()}class kM{constructor(e,t,i=0,r=1/0){this.ray=new Yd(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new lh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Fc(e,this,i,t),i.sort(Lu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Fc(e[r],this,i,t);return i.sort(Lu),i}}function Lu(n,e){return n.distance-e.distance}function Fc(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const r=n.children;for(let s=0,o=r.length;s<o;s++)Fc(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);const lt=(n,e,t)=>Math.max(e,Math.min(t,n)),Vn=(n,e,t)=>n+(e-n)*t,te=(n=0,e=0,t=0)=>new P(n,e,t),Br=(n,e,t)=>{const i=lt((t-n)/(e-n),0,1);return i*i*(3-2*i)},fo=n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;function So(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ri(n,e,t,i){n=Math.round(n*1e3)/1e3,e=Math.round(e*1e3)/1e3,t=Math.round(t*1e3)/1e3;const r=Math.sin(n*127.1+e*311.7+t*74.7+i*19.19)*43758.5453;return r-Math.floor(r)}const BM=te(1,0,0),uo=te(0,1,0),Pu=te(0,0,1),Dn=typeof matchMedia<"u"&&matchMedia("(pointer:coarse)").matches,zM=te();function wr(n,e,t){const i=zM.subVectors(t,e),r=i.length();n.position.addVectors(e,t).multiplyScalar(.5),r>1e-5&&n.quaternion.setFromUnitVectors(uo,i.multiplyScalar(1/r)),n.scale.set(1,Math.max(r,1e-4),1)}const ci=new lp({antialias:!0,powerPreference:"high-performance"});ci.setPixelRatio(Math.min(devicePixelRatio,2));ci.setSize(innerWidth,innerHeight);ci.shadowMap.enabled=!0;ci.shadowMap.type=Cd;ci.toneMapping=Pd;ci.toneMappingExposure=1.05;document.getElementById("app").appendChild(ci.domElement);const Xi=ci.domElement,gh=new Te("#f6d2ae"),nt=new RM;nt.background=gh.clone();nt.fog=new fh(gh,60,360);const xn=new Gn(55,innerWidth/innerHeight,.05,1200);nt.add(new UM("#d4ebff","#8a5636",.95));const gi=new FM("#fff0d6",2.3);gi.castShadow=!0;gi.shadow.mapSize.set(2048,2048);Object.assign(gi.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:70});gi.shadow.bias=-4e-4;gi.shadow.normalBias=.03;nt.add(gi,gi.target);const HM=te(-.45,.72,.55).normalize();addEventListener("resize",()=>{xn.aspect=innerWidth/innerHeight,xn.updateProjectionMatrix(),ci.setSize(innerWidth,innerHeight)});const it=24.6,Oc={easy:{difficulty:.25,spineStep:[.32,.5],footSparsity:.15,cruxFreq:.03,distractorDensity:.75,restSpacing:2},normal:{difficulty:.5,spineStep:[.35,.58],footSparsity:.35,cruxFreq:.06,distractorDensity:1,restSpacing:2.6},hard:{difficulty:.85,spineStep:[.42,.65],footSparsity:.55,cruxFreq:.12,distractorDensity:1.35,restSpacing:3.4}};function GM(){const n=typeof location<"u"?new URLSearchParams(location.search):null,e=n?.get("level")||"normal",t=parseInt(n?.get("seed")||"",10);return{seed:Number.isFinite(t)?t:777,...Oc[e]||Oc.normal}}const ur=GM(),Eo=(()=>{const n=typeof location<"u"?new URLSearchParams(location.search).get("level"):null;return n&&n in Oc?n:"normal"})(),Nt=(()=>{if(typeof location>"u")return 1;const n=new URLSearchParams(location.search);if(!n.has("room")&&!n.has("create"))return 1;const e=parseInt(n.get("lanes")||"",10);return Number.isFinite(e)?Math.max(1,Math.min(4,e)):1})(),up=2.7,Is=n=>(n-(Nt-1)/2)*up,Rt=Math.round((Nt-1)*up/2/.3)*.3,kc=2.7+Rt;function dp(n){let e=1e9;for(let t=0;t<Nt;t++)e=Math.min(e,Math.abs(n-Is(t)));return e}const Bt={lanes:4,maxPlayers:4,sendHz:12,collabHz:30,smooth:14,codeLength:5,server:"wss://rooms.rockclimber.xyz",colors:["#ff8a3d","#4fd8ff","#b86bff","#5be39a","#ffd23f","#ff5aa5","#7aa2ff","#f4efe6"]},_i=[8,16],Qn={halfSpan:2.4+Rt,gapHalf:.7},ol=n=>Math.abs(n)<=Qn.halfSpan&&dp(n)>=Qn.gapHalf,kt={UA:.3,FA:.3,TH:.45,SH:.44,SHW:.19,HIPW:.1,SPINE:.47},pp=kt.UA+kt.FA,VM=kt.TH+kt.SH,zt={drain:13.5,holdMin:.5,freeRegen:10,comfort:{holds:["jug","bar","ledge","horn","rail"],reach:[.4,.85],up:[-.05,.45],side:.35,maxDrain:2,regen:.8,fresh:5,fade:8,numbFull:20,numbMax:1.2},chalkBoost:35,chalkUses:3},po={reach:.95,minGap:.6,minY:1.2,cooldown:120},Pi={speed:.9,stepTime:.22,stance:.14},Du={dur:2},ha={orbitTime:14,dist:4.2,height:1},ic=2.5,In={speed:1.3,fineSpeed:.35,accel:14,decel:10,handLift:.08,footLift:.08,follow:20,lookSpeed:1.2};function fa(n,e,t){let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return i=Math.imul(i^i>>>13,1103515245),((i^i>>>16)>>>0)/4294967296}function al(n,e,t=0){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=fa(i,r,t),h=fa(i+1,r,t),d=fa(i,r+1,t),u=fa(i+1,r+1,t);return(c+(h-c)*a+(d-c)*l+(c-h-d+u)*a*l)*2-1}function mo(n,e,t=0,i=4){let r=0,s=.5,o=1;for(let a=0;a<i;a++)r+=s*al(n*o,e*o,t+a*17),o*=2.03,s*=.5;return r}const ba=[];{const n=So(4242);let e=-.6;for(;e<it+3;)ba.push({y:e,tilt:(n()-.5)*.14,amp:.1+n()*.24}),e+=1+n()*1.7}function WM(n,e){for(let t=0;t<ba.length-1;t++){const i=ba[t],r=ba[t+1],s=e-n*i.tilt;if(s>=i.y&&s<r.y){const o=(s-i.y)/(r.y-i.y);return 1.35*i.amp*(.55+.45*al(n*.45,t*3.1,5))*Math.pow(Math.sin(Math.PI*o),.6)}}return 0}const Uu=[{x0:-1.6,y0:1.4,y1:9.5,ph:.3},{x0:1.3,y0:3.8,y1:14,ph:1.7},{x0:-.4,y0:15.6,y1:23.6,ph:2.9},{x0:2.3,y0:17,y1:24,ph:4.1},{x0:-2.5,y0:10,y1:19,ph:5.2}],_h=Nt===1?Uu:Array.from({length:Nt},(n,e)=>Uu.slice(0,3).map(t=>({...t,x0:t.x0*.55+Is(e),ph:t.ph+e*1.3}))).flat();function vh(n,e){return n.x0+.35*Math.sin(e*.55+n.ph)+.15*Math.sin(e*1.7+n.ph*2)}function XM(n,e){let t=0;for(const i of _h){if(e<i.y0-.5||e>i.y1+.5)continue;const r=Br(i.y0-.5,i.y0,e)*(1-Br(i.y1,i.y1+.5,e)),s=n-vh(i,e);t+=.13*r*Math.exp(-s*s/.02)}return t}function qM(n){const t=Math.max(0,Math.abs(n)-Rt),i=Math.min(t,11-.01);return-10+Math.sqrt(11*11-i*i)-1+1.1*Br(4.6,7.5,t)*(1-Br(8.5,10.5,t))}function YM(n){return .95*Math.exp(-Math.pow((n-13)/2.2,2))+.4*Math.exp(-Math.pow((n-20.5)/1.5,2))+Math.max(0,3.5-n)*.1}function mp(n,e){return qM(n)+YM(e)+WM(n,e)+.42*mo(n*.26,e*.26,11,3)+.12*al(n*1.3,e*.2,23)+.025*mo(n*1.8,e*1.8,31,2)-XM(n,e)}const Fi=.3,Ga=-10.8-Rt,ll=-1.5,bo=72+Math.round(2*Rt/Fi),Ns=Math.round((it-ll)/Fi),Nr=bo+1,Pr=new Float32Array(Nr*(Ns+1));for(let n=0;n<=Ns;n++)for(let e=0;e<=bo;e++){const t=Ga+e*Fi,i=ll+n*Fi;Pr[n*Nr+e]=mp(t,i)+(n===Ns?0:(ri(t,i,0,3)-.5)*.035)}function Be(n,e){const t=(n-Ga)/Fi,i=(e-ll)/Fi;if(t<0||i<0||t>=bo||i>=Ns)return mp(n,e);const r=Math.floor(t),s=Math.floor(i),o=t-r,a=i-s,l=s*Nr+r,c=Pr[l],h=Pr[l+1],d=Pr[l+Nr],u=Pr[l+Nr+1];return(r+s)%2===0?o>=a?c+(h-c)*o+(u-h)*a:c+(u-d)*o+(d-c)*a:o+a<=1?c+(h-c)*o+(d-c)*a:u+(d-u)*(1-o)+(h-u)*(1-a)}function cl(n,e,t=new P){return t.set(-(Be(n+.15,e)-Be(n-.15,e))/(2*.15),-(Be(n,e+.15)-Be(n,e-.15))/(2*.15),1).normalize()}function Va(n,e){return Math.max(Be(n,e),Be(n-.17,e),Be(n+.17,e),Be(n,e-.35),Be(n,e+.3),Be(n,e+.55))+.27}function di(n,e){if(n.y<.01||n.y>it)return n;const t=Math.max(Be(n.x,n.y),Be(n.x-e,n.y),Be(n.x+e,n.y),Be(n.x,n.y-e),Be(n.x,n.y+e));return n.z<t+e&&(n.z=t+e),n}function $M(n,e){return(Be(n,e+.3)-Be(n,e-.3))/.6}function rc(n,e){return Math.sin(n*1.3+Math.sin(e*.7))*.5+Math.sin(e*1.1+n*.4+2.1)*.35+Math.sin((n+e)*2.7)*.15}function Ta(n,e){const t=Math.hypot(n,(e+6)*.85);return Br(16,70,t)*(7*rc(n*.025,e*.025)+2.2*rc(n*.09,e*.09)+3)+Br(8,18,t)*.25*rc(n*.4,e*.4)}function hl(n){return Be(n,it-1e-4)}const jM=[[0,0],[.045,.03],[.08,.09],[.1,.2]];function KM(n){const e=Math.max(0,Math.abs(n)-Rt);return-11.6-Math.sqrt(Math.max(0,10.9*10.9-e*e))}function Ii(n,e,t,i){const r=n.attributes.position;for(let s=0;s<r.count;s++){const o=r.getX(s),a=r.getY(s),l=r.getZ(s);i&&i(o,a,l)||r.setXYZ(s,o+(ri(o,a,l,t)-.5)*e,a+(ri(o,a,l,t+7)-.5)*e,l+(ri(o,a,l,t+13)-.5)*e)}return n}const Iu=te(),Nu=te(),Bc=te(0,0,1);function Zi(n,e){n.index&&(n=n.toNonIndexed());const t=n.attributes.position,i=t.count,r=new Float32Array(i*3),s=new Te,o=te();for(let a=0;a<i;a+=3){o.set((t.getX(a)+t.getX(a+1)+t.getX(a+2))/3,(t.getY(a)+t.getY(a+1)+t.getY(a+2))/3,(t.getZ(a)+t.getZ(a+1)+t.getZ(a+2))/3),Iu.set(t.getX(a+1)-t.getX(a),t.getY(a+1)-t.getY(a),t.getZ(a+1)-t.getZ(a)),Nu.set(t.getX(a+2)-t.getX(a),t.getY(a+2)-t.getY(a),t.getZ(a+2)-t.getZ(a)),Bc.crossVectors(Iu,Nu).normalize(),e(o,s,a/3,Bc);for(let l=0;l<3;l++)r[(a+l)*3]=s.r,r[(a+l)*3+1]=s.g,r[(a+l)*3+2]=s.b}return n.setAttribute("color",new Fn(r,3)),n.computeVertexNormals(),n}const Ri=(n={})=>new mh({vertexColors:!0,flatShading:!0,roughness:.93,metalness:0,...n}),Ke=(n,e={})=>new mh({color:n,flatShading:!0,roughness:.9,metalness:0,...e}),fn={light:new Te("#ec9a5e"),mid:new Te("#d06a30"),dark:new Te("#a8481e"),deep:new Te("#6f2d12"),dust:new Te("#f2b887"),streak:new Te("#7a4a33"),crack:new Te("#2e1408"),lichen:new Te("#bdb487"),speck:new Te("#ecdcc0")};function fl(n,e,t,i,r,s,o,a=!0){const l=mo(n*.3,e*.3,71,3);o.copy(fn.mid).lerp(l>0?fn.light:fn.dark,Math.min(1,Math.abs(l)*1.7));const c=mo(n*2.6,e*2.6,13,2);o.lerp(c>0?fn.light:fn.dark,Math.min(.16,Math.abs(c)*.35));const h=al(n*2.4,e*.11,91);h>.35&&o.lerp(fn.streak,Math.min(.5,(h-.35)*1.5)),r>.2&&o.lerp(fn.dust,Math.min(.55,(r-.2)*.9)),r<-.12&&o.lerp(fn.deep,Math.min(.6,(-r-.12)*1.1));const d=mo(n*1.1,e*1.1,55,2);d>.28&&o.lerp(fn.lichen,Math.min(.42,(d-.28)*1.8));const u=ri(n,e,t,17);if(u<.01&&o.lerp(fn.speck,.4),o.offsetHSL(0,0,(u-.5)*.025),a)for(const m of _h){if(e<m.y0-.2||e>m.y1+.2)continue;const g=Math.abs(n-vh(m,e));g<.17&&o.lerp(fn.crack,.75*(1-g/.17))}return e<.8&&o.lerp(fn.deep,.25*(1-Math.max(0,e)/.8)),o}function ua(n,e,t=0,i=Bc){fl(n.x+t*7.31,n.y+t*1.7,n.z,i.x,i.y,i.z,e,!1)}const ct={sky:null,face:null,lip:null,ground:null,clouds:[],flag:null};function ZM(){const n=So(1234);{const i=new No(700,24,14),r=i.attributes.position,s=[],o=new Te("#4a95dc"),a=new Te("#a6d3f0");for(let l=0;l<r.count;l++){const c=r.getY(l)/700,h=c>.18?a.clone().lerp(o,lt((c-.18)/.6,0,1)):gh.clone().lerp(a,lt(c/.18,0,1));s.push(h.r,h.g,h.b)}i.setAttribute("color",new ft(s,3)),ct.sky=new ke(i,new pr({vertexColors:!0,side:yn,fog:!1,depthWrite:!1,toneMapped:!1})),ct.sky.renderOrder=-10,nt.add(ct.sky)}{let i=new Uo(600,600,90,90);i.rotateX(-Math.PI/2);const r=i.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getZ(o);Math.hypot(a,l)>10&&(a+=(ri(a,0,l,4)-.5)*4,l+=(ri(a,0,l,5)-.5)*4),r.setXYZ(o,a,Ta(a,l),l)}const s=["#7fa04a","#6f9443","#8bab52","#5f8a3c","#93b05a"];i=Zi(i,(o,a)=>{const l=ri(o.x,0,o.z,9);Math.abs(o.x)<10+Rt&&o.z>-6&&o.z<9?a.set(["#c99b62","#bf8f57","#d2a76d","#b88550"][Math.floor(l*4)]):(a.set(s[Math.floor(l*s.length)]),o.y>5&&a.offsetHSL(.02,-.1,.06))}),ct.ground=new ke(i,Ri()),ct.ground.receiveShadow=!0,nt.add(ct.ground)}{const i=[],r=[],s=new Te,o=(f,x)=>[Ga+f*Fi,ll+x*Fi,Pr[x*Nr+f]],a=(f,x,v)=>{i.push(...f,...x,...v);const S=x[0]-f[0],R=x[1]-f[1],A=x[2]-f[2],w=v[0]-f[0],U=v[1]-f[1],M=v[2]-f[2],b=R*M-A*U,O=A*w-S*M,V=S*U-R*w,ie=Math.hypot(b,O,V)||1;fl((f[0]+x[0]+v[0])/3,(f[1]+x[1]+v[1])/3,(f[2]+x[2]+v[2])/3,b/ie,O/ie,V/ie,s);for(let D=0;D<3;D++)r.push(s.r,s.g,s.b)};for(let f=0;f<Ns;f++)for(let x=0;x<bo;x++){const v=o(x,f),S=o(x+1,f),R=o(x,f+1),A=o(x+1,f+1);(x+f)%2===0?(a(v,S,A),a(v,A,R)):(a(v,S,R),a(S,A,R))}const l=new sn;l.setAttribute("position",new ft(i,3)),l.setAttribute("color",new ft(r,3)),l.computeVertexNormals(),ct.face=new ke(l,Ri({side:ei})),ct.face.receiveShadow=!0,nt.add(ct.face);let c=new Dt(10.4,10.9,it+2,16,10);c.translate(0,(it+2)/2-2,0),Ii(c,.6,21,(f,x)=>x>it-.05),Rt&&JM(c,1.5),c.translate(0,0,-11.6),c=Zi(c,(f,x)=>ua(f,x,2));const h=new ke(c,Ri());h.receiveShadow=!0,nt.add(h);const d=bo+1,u=[...jM,[.12,1.2],[.1,-1]],m=[];for(let f=0;f<d;f++){const x=Ga+f*Fi,v=Pr[Ns*Nr+f],S=Math.min(KM(x),v-1.5);for(const[R,A]of u){const w=A>1?(ri(x,0,7,11)-.5)*.06:0;m.push(x,it+R+w,A<0?S:v-A)}}const g=[],_=u.length;for(let f=0;f<d-1;f++)for(let x=0;x<_-1;x++){const v=f*_+x,S=(f+1)*_+x;g.push(v,S,v+1,S,S+1,v+1)}let p=new sn;p.setAttribute("position",new ft(m,3)),p.setIndex(g),p=Zi(p,(f,x)=>{ua(f,x,5),f.y>it+.05&&x.offsetHSL(0,-.05,.05)}),ct.lip=new ke(p,Ri()),ct.lip.receiveShadow=!0,ct.lip.castShadow=!0,nt.add(ct.lip)}const e=(i,r,s,o,a)=>{let l=new Dt(s*.75,s,o,9,5);l.translate(0,o/2-1,0),Ii(l,s*.25,a),l=Zi(l,(h,d)=>{ua(h,d,a),d.offsetHSL(0,-.08,.02)});const c=new ke(l,Ri());c.position.set(i,Ta(i,r),r),c.rotation.y=n()*6,nt.add(c)};e(-34,-26,7,22,41),e(-48,-40,5,30,42),e(38,-32,8,26,43),e(55,-60,6,34,44),e(-70,-80,9,20,45),e(20,-75,6,18,46);for(let i=0;i<16;i++){const r=Math.PI*(.05+.9*(i/15))+(n()-.5)*.15,s=220+n()*120;let o=new Us(40+n()*40,45+n()*70,6+Math.floor(n()*3),3);Ii(o,8,60+i);const a=["#a58fb2","#8e9cc2","#b29a9c","#9aa6c4"][i%4];o=Zi(o,(c,h)=>{h.set(a),h.offsetHSL(0,0,(ri(c.x,c.y,c.z,i)-.5)*.08),c.y>25&&h.offsetHSL(0,-.1,.12)});const l=new ke(o,Ri());l.position.set(Math.cos(r)*s,10,-Math.sin(r)*s*.9-20),nt.add(l)}{const r=new Us(1,1,6);r.translate(0,.5,0);const s=new Dt(.12,.18,1,5);s.translate(0,.5,0);const o=new wu(r,Ke("#ffffff"),170*2),a=new wu(s,Ke("#6b4a2e"),170);o.castShadow=!0;const l=new yt,c=new qn,h=te(),d=te(),u=new Te,m=["#3f7a3a","#4b8a3f","#356b34","#58934a","#2f5f33"];let g=0,_=0;for(;g<170&&_<5e3;){_++;const p=n()*Math.PI*2,f=11+Math.pow(n(),.7)*110,x=Math.cos(p)*f,v=Math.sin(p)*f;if(Math.abs(x)<11+Rt&&v>-3&&v<22||Math.hypot(Math.max(0,Math.abs(x)-Rt),v+11.2)<14)continue;const S=1.4+n()*2.2,R=Ta(x,v)-.1;c.setFromAxisAngle(uo,n()*6),l.compose(d.set(x,R,v),c,h.set(S,S*.9,S)),a.setMatrixAt(g,l),l.compose(d.set(x,R+S*.6,v),c,h.set(S*1.05,S*1.9,S*1.05)),o.setMatrixAt(g*2,l),l.compose(d.set(x,R+S*1.55,v),c,h.set(S*.72,S*1.4,S*.72)),o.setMatrixAt(g*2+1,l),u.set(m[Math.floor(n()*m.length)]),o.setColorAt(g*2,u),u.offsetHSL(0,0,.05),o.setColorAt(g*2+1,u),g++}o.count=g*2,a.count=g,nt.add(o,a)}for(let i=0;i<22;i++){const s=(n()<.5?-1:1)*(3.6+Rt+n()*9),o=Be(s,0)+.5+n()*6,a=.3+n()*1.1;let l=new Io(a,0);Ii(l,a*.35,80+i),l=Zi(l,(h,d)=>ua(h,d,7+i));const c=new ke(l,Ri());c.position.set(s,a*.35,o),c.scale.y=.7,c.rotation.set(n(),n()*6,n()),c.castShadow=!0,c.receiveShadow=!0,nt.add(c)}for(let i=0;i<26;i++){const s=(n()<.5?-1:1)*(2+Rt+n()*12),o=Be(s,0)+1+n()*9;if(Math.abs(s)<3.5+Rt&&o<5)continue;const a=new ke(new ii(.35+n()*.4,0),Ke(["#5b8c3e","#6f9a45","#4c7a37"][i%3]));a.position.set(s,.2,o),a.scale.y=.7,a.castShadow=!0,nt.add(a)}const t=Ke("#ffffff",{roughness:1,emissive:"#ffffff",emissiveIntensity:.25});for(let i=0;i<9;i++){const r=new Xn,s=3+Math.floor(n()*3);for(let o=0;o<s;o++){const a=new ke(new ii(3+n()*4,0),t);a.position.set(o*4.5-s*2.2,(n()-.5)*2,(n()-.5)*3),a.scale.y=.55,r.add(a)}r.position.set((n()-.5)*260,45+n()*35,-60-n()*140),ct.clouds.push(r),nt.add(r)}{const i=hl(.9)-2.4,r=new ke(new Dt(.03,.03,2.2,5),Ke("#e8e2d8"));r.position.set(.9,it+.1+1.1,i),r.castShadow=!0;const s=new sn().setFromPoints([te(0,0,0),te(.9,-.25,0),te(0,-.55,0)]);s.computeVertexNormals(),ct.flag=new ke(s,Ke("#2ec4b6",{side:ei})),ct.flag.position.set(.93,it+2.15,i),nt.add(r,ct.flag)}}function JM(n,e){const t=n.attributes.position;for(let i=0;i<t.count;i++){const r=t.getX(i);t.setX(i,r+Math.sign(r)*Rt*Math.min(1,Math.abs(r)/e))}n.computeVertexNormals()}function QM(n,e){for(const t of ct.clouds)t.position.x+=n*1.2,t.position.x>180&&(t.position.x=-180);ct.flag&&(ct.flag.rotation.y=Math.sin(e*3)*.25),ct.sky&&ct.sky.position.copy(xn.position)}const To={jug:{hand:.55,foot:.95},edge:{hand:1,foot:.75},bar:{hand:.5,foot:.9},crimp:{hand:1.7,foot:.55},sloper:{hand:1.25,foot:.45},pocket:{hand:1.15,foot:.45},pinch:{hand:1.05,foot:.6},chip:{hand:1.5,foot:.75},rail:{hand:.8,foot:1},horn:{hand:.75,foot:.9},ledge:{hand:.3,foot:1},ground:{hand:9,foot:1},top:{hand:.3,foot:1}},ey={jug:"either",edge:"either",chip:"either",bar:"shared",rail:"shared",horn:"shared",crimp:"hand",sloper:"hand",pocket:"hand",pinch:"hand",ledge:"shared",ground:"match-feet",top:"match-hands"},Fs=new Set(["ledge","ground","top"]),gp=n=>n.use!=="match-feet",_p=n=>n.use!=="hand"&&n.use!=="match-hands",Jt=[],ul=[],xh=[],ty=Ri(),ny=Ke("#4a2010",{roughness:1}),Fu=new yt,da=.75;function wa(n,e,t,i){const r=i??Be(n,e),s=Jt.length,o=ey[t];if(Fs.has(t)){const w={id:s,type:t,use:o,halfLen:0,x:n,y:e,z:r,pos:te(n,e,r),n:te(0,0,1),up:te(0,1,0),side:te(1,0,0),grip:te(n,e+.045,r),step:te(n,e+.02,r)};return Jt.push(w),w}const a=cl(n,e),l=te(0,1,0).addScaledVector(a,-a.y).normalize(),c=te().crossVectors(l,a).normalize(),h=So(5e3+s*7),d=.85+h()*.35;let u,m,g,_,p,f=0;if(t==="sloper"){const w=.12*d,U=.072*d;u=new ii(.16*d,1),u.scale(1.35,.75,.55),u.rotateX(da),m=.01,g=[0,w*.7+.047,U*.75],_=[0,w*.9+.02,U*.4],p=[0,w*.85,U*.4]}else if(t==="pocket")u=new Dt(.075*d,.05*d,.06,8),u.rotateX(Math.PI/2),m=-.02,g=[0,0,.065],_=[0,-.01,.06],p=[0,.07*d,.012];else if(t==="bar"){const w=.42+h()*.08,U=.05;u=new Dt(U,U*1.1,w,6,2),u.rotateZ(Math.PI/2),u.scale(1,1,1.25),Ii(u,.012,300+s),f=w/2-.06,m=U*.7,g=[0,U+.047,U*.3],_=[0,U+.02,U*.4],p=[0,U,0]}else if(t==="chip"||t==="rail"){const w=t==="rail"?.5+h()*.08:.2*d,U=t==="rail"?.13:.12;u=new Dt(.5,.56,1,t==="rail"?8:6,1),u.scale(w,.032,U*1.4),Ii(u,.008,300+s),t==="rail"&&(f=w/2-.08),m=U*.25,g=[0,.016+.047,U*.2],_=[0,.016+.02,U*.25],p=[0,.016,0]}else if(t==="crimp"||t==="pinch"){const[w,U,M]=t==="crimp"?[.18*d,.05,.1]:[.07,.24*d,.1];if(u=new dh(.5,0),u.scale(w,U,M),t==="crimp"&&u.rotateX(da),u.rotateY(h()*.5-.25),m=M*.2,t==="pinch")g=[0,0,M/2+.045],_=[0,U/2+.02,0],p=[0,U/2,M*.05];else{const b=Math.cos(da),O=Math.sin(da);g=[0,U/2*b+.047,U/2*O+M*.15],_=[0,U/2+.02,M*.2],p=[0,U/2*b,U/2*O]}}else if(t==="horn")u=new Us(.1*d,.24*d,5,1),u.rotateX(-.55),u.translate(0,.04,.05),Ii(u,.015,300+s),m=.04,g=[0,.15*d+.04,.08],_=[0,.15*d+.02,.06],p=[0,.15*d,.06];else{const w={jug:[.27*d,.12*d,.2*d],edge:[.24*d,.06,.11]},[U,M,b]=w[t];u=new Io(.5,0),u.scale(U,M,b),u.rotateY(h()*.6-.3);const O=u.attributes.position;for(let V=0;V<O.count;V++)O.getY(V)<0&&O.getZ(V)>0&&O.setZ(V,O.getZ(V)*.3);Ii(u,Math.min(.025,M*.4),300+s),m=b*.15,g=[0,M/2+.047,b*.12],_=[0,M/2+.02,b*.2],p=[0,M/2+.004,b*.05]}t!=="pocket"?u=Zi(u,(w,U,M,b)=>{fl(w.x*3+n,w.y*3+e,w.z,b.x,b.y,b.z,U,!1),o==="hand"?U.lerp(fn.deep,.7):b.y>.45&&U.lerp(fn.dust,.4),b.y<-.4&&U.lerp(fn.deep,.15)}):u.scale(.8+h()*.5,.6+h()*.4,1);const x=new ke(u,t==="pocket"?ny:ty);Fu.makeBasis(c,l,a),x.quaternion.setFromRotationMatrix(Fu);const v=te(n,e,r),S=v.clone().addScaledVector(a,m);x.position.copy(S),x.castShadow=t!=="pocket",x.receiveShadow=!0;const R=w=>S.clone().addScaledVector(c,w[0]).addScaledVector(l,w[1]).addScaledVector(a,w[2]),A={id:s,type:t,use:o,halfLen:f,x:n,y:e,z:r,pos:v,n:a,up:l,side:c,grip:R(g),step:R(_),chalkAt:R(p),mesh:x};return x.userData.hold=A,nt.add(x),ul.push(x),Jt.push(A),A}function iy(){const n=Jt.pop();n?.mesh&&(nt.remove(n.mesh),ul.pop(),n.mesh.geometry.dispose())}const Ou=new P;function ry(n,e){if(!n.halfLen)return n.pos.distanceTo(e);const t=Math.max(-n.halfLen,Math.min(n.halfLen,Ou.subVectors(e,n.pos).dot(n.side)));return Ou.copy(n.pos).addScaledVector(n.side,t).distanceTo(e)}function wo(n,e,t){let i=null,r=1e9;for(const s of Jt)if(s.type===n&&(t==null||Math.abs(s.y-t)<.3)){const o=Math.abs(s.x-e);o<r&&(r=o,i=s)}return i}function Aa(n,e,t){let i=null,r=t;for(const s of Jt)if(s.type===n){const o=s.pos.distanceTo(e);o<r&&(r=o,i=s)}return i}const sy=new mh({color:"#f4efe6",transparent:!0,opacity:.6,roughness:1,flatShading:!0}),oy=new Io(.05,0),zc=[];function ay(n){if(!n.mesh||!n.chalkAt)return;n.chalked=!0;const e=new ke(oy,sy);e.scale.set(1.3,.22,.9),e.position.copy(n.chalkAt),e.quaternion.copy(n.mesh.quaternion),nt.add(e),zc.push(e)}function ly(){for(const n of zc)nt.remove(n);zc.length=0;for(const n of Jt)n.chalked=!1}const go=[],ai={x:0},nr=[],dl=n=>n<5?"low":n>10.2&&n<14.8?"steep":n>17?"high":"mid",cy=(n,e)=>dp(n)>Qn.gapHalf-.12&&Math.abs(n)<Qn.halfSpan+.25&&_i.some(t=>e>t-.28&&e<t+.34);function ir(n,e){let t=0;for(const[,r]of e)t+=Math.max(0,r);let i=n()*t;for(const[r,s]of e)if(i-=Math.max(0,s),i<=0)return r;return e[e.length-1][0]}function vp(n,e,t){for(const i of Jt)if(i.mesh&&Math.hypot(i.x-n,i.y-e)<t+i.halfLen*.8)return!0;return!1}function hr(n,e,t,i=.22){const r=t==="bar"||t==="rail"?.22:0;for(const[s,o]of[[0,0],[.09,0],[-.09,0],[0,.07],[0,-.07],[.18,0],[-.18,0],[.12,.08],[-.12,-.08]]){const a=n+s,l=e+o;if(!(Math.abs(a)>kc-r||l<.3||l>it-.3||cy(a+Math.sign(a)*r,l))&&!vp(a,l,i+r))return wa(a,l,t)}return null}function hy(){const n=[];for(let t=0;t<=Nt;t++){const i=t===0?-Qn.halfSpan:Is(t-1)+Qn.gapHalf,r=t===Nt?Qn.halfSpan:Is(t)-Qn.gapHalf;r-i>.5&&n.push([i,r])}const e=[];for(const[t,i]of n){const r=i-t,s=Math.max(1,Math.ceil((r-.78)/.62)+1);for(let o=0;o<s;o++)e.push(t+.39+(s>1?o*(r-.78)/(s-1):(r-.78)/2))}Nt===1&&e.sort((t,i)=>Math.abs(t)-Math.abs(i)||t-i);for(const t of _i){for(const i of e){let r=new Lt(.78,.2,.5,2,1,2);Ii(r,.06,90+i*10+t),r=Zi(r,(a,l,c,h)=>{fl(a.x*2+i,a.y+t,a.z,h.x,h.y,h.z,l,!1),h.y>.5&&l.lerp(fn.dust,.3)});const s=new ke(r,Ri());let o=-99;for(const a of[-.39,0,.39])for(const l of[-.1,0,.1])o=Math.max(o,Be(i+a,t+l));s.position.set(i,t-.02,o+.1),s.rotation.set(0,0,(ri(i,t,0,4)-.5)*.06),s.castShadow=!0,s.receiveShadow=!0,s.userData.ledgeY=t+.08,nt.add(s),xh.push(s)}for(let i=-Qn.halfSpan+.05;i<=Qn.halfSpan-.04;i+=.25){if(!ol(i))continue;let r=-99;for(const s of[-.15,0,.15])for(const o of[0,.15,.3])r=Math.max(r,Be(i+s,t+o));wa(i,t+.08,"ledge",r+.17)}}for(let t=-3-Rt;t<=3.01+Rt;t+=.25)wa(t,.02,"ground",Be(t,0)+.32);uy();for(let t=-2.7-Rt;t<=2.71+Rt;t+=.3)wa(t,it+.1,"top",hl(t)-.08)}const fy=[[-.2,-1.1,"edge"],[.2,-.75,"jug"],[-.2,-.4,"edge"],[.22,-.05,"jug"],[-.22,.3,"jug"],[.2,.65,"edge"],[-.2,1,"jug"]];function uy(){for(const n of _i)for(let e=0;e<Nt;e++){const t=Is(e);for(const[i,r,s]of fy)hr(t+i,n+r,s,.2);for(const i of[-1,1])hr(t+i*(Qn.gapHalf+.25),n+1.15,"jug",.2)}}function dy(n,e,t){const i=t.difficulty,r=dl(n);return(r==="high"||r==="mid")&&e()<t.cruxFreq?"horn":r==="low"?ir(e,[["jug",.45-.2*i],["edge",.35],["bar",.2],["crimp",.15*i]]):r==="steep"?ir(e,[["bar",.45],["jug",.35-.15*i],["edge",.2+.1*i],["pocket",.1*i]]):r==="mid"?ir(e,[["edge",.3],["crimp",.2+.2*i],["pocket",.15],["pinch",.1],["jug",.25-.15*i]]):ir(e,[["crimp",.3+.2*i],["sloper",.25],["edge",.25-.1*i],["pinch",.1],["jug",.1-.08*i]])}function py(n,e,t){const i=t.difficulty,r=dl(n+1);return r==="low"?ir(e,[["chip",.45],["edge",.35],["jug",.2]]):r==="high"?ir(e,[["chip",.8],["edge",.2-.1*i]]):ir(e,[["chip",.65+.2*i],["edge",.35-.2*i]])}function my(n,e){const t=dl(n);return t==="low"?e.footSparsity*.3:t==="steep"?Math.min(.85,e.footSparsity+.2):e.footSparsity}function ku(n,e,t,i){let r=t,s=!1;const o=n()*10,a=n()*10;let l=1.55+n()*.15,c=n()<.5?-1:1,h=e.restSpacing,d=0,u=0;for(;l<it-.5;){const m=Math.sin(l*.55+o)*.9+Math.sin(l*1.3+a)*.35;let g=t+lt(u%3===2?m*.3:m*.65,-2.1,2.1)*i;const _=_i.find(S=>Math.abs(l-S)<1.3),p=_!=null&&Math.abs(l-_)<.7;_!=null&&(g=Vn(g,t,p?1:.6));const f=l>=h&&!p,x=hr(g+c*(p?.1:.12+n()*.12),l,f?"bar":dy(l,n,e),.2);x&&(s||(r=lt(g,t-2.4,t+2.4),s=!0),go.push(x));const v=l-(.9+n()*.4);if(f){h=l+e.restSpacing;const S=v>.35?hr(g,v,"rail",.2):null;S&&go.push(S),d=0}else if(v>.35&&(d>=1||n()>=my(l,e))){const S=hr(g+c*(p?.08:.08+n()*.2),v,py(v,n,e),.2);S&&go.push(S),d=0}else d++;l+=Vn(e.spineStep[0],e.spineStep[1],n()),c=-c,u++}return r}function gy(n=ur){const e=So(n.seed);if(go.length=0,hy(),nr.length=0,Nt===1)nr.push(ku(e,n,0,1));else for(let i=0;i<Nt;i++)nr.push(ku(So(n.seed*31+i*977),n,Is(i),.42));ai.x=nr[0];for(const i of _h)for(let r=i.y0+.2;r<i.y1;r+=.5+e()*.35)e()<.45||hr(vh(i,r)+(e()<.5?-1:1)*(.11+e()*.05),r,e()<.35?"jug":"edge");const t=Math.round(900*n.distractorDensity*(kc/2.7));for(let i=0;i<t;i++){const r=.35+e()*(it-.7),s=(e()-.5)*2*(kc-.05),o=r/it;if(e()>.22+.3*o*(.6+n.difficulty*.8))continue;const a=dl(r),l=ir(e,[["jug",a==="low"?.3:a==="steep"?.2:.1-.05*n.difficulty],["edge",.22],["crimp",.12+.15*o],["sloper",.1+.05*o],["pocket",.07],["pinch",.08],["chip",.18],["bar",a==="steep"?.08:.03],["horn",n.cruxFreq*.3]]);vp(s,r,.22)||hr(s,r,l)}}const ut=["lh","rh","lf","rf"],pa=(n,e,t,i)=>({id:n,hand:e,side:t,L:e?pp:VM,name:i,hold:null,holdPos:null,eff:te(),anim:null,grip:100}),F={lh:pa("lh",!0,-1,"Left hand"),rh:pa("rh",!0,1,"Right hand"),lf:pa("lf",!1,-1,"Left foot"),rf:pa("rf",!1,1,"Right foot")},Ee={P:te(0,.9,.4),target:te(),sway:0};function xp(){return{chest:te(),up:te(),side:te(),lSh:te(),rSh:te(),lHip:te(),rHip:te()}}const ma=xp(),Ft=xp();function ki(n,e,t,i=!1){let r=0,s=0;if(e)for(const c of["lh","rh"])e[c]&&(r+=e[c].x,s++);const o=s?lt((r/s-n.x)*.25,-.12,.12):0,a=n.y+kt.SPINE,l=i?n.z-.02:Math.max(n.z-.03,Math.max(Be(n.x+o,a),Be(n.x+o-.18,a),Be(n.x+o+.18,a),Be(n.x+o,a+.25))+.27);return t.chest.set(n.x+o,a,l),t.up.subVectors(t.chest,n).normalize(),t.side.set(1,0,0).addScaledVector(t.up,-t.up.x).normalize(),t.lSh.copy(t.chest).addScaledVector(t.side,-.19).addScaledVector(t.up,-.03),t.rSh.copy(t.chest).addScaledVector(t.side,kt.SHW).addScaledVector(t.up,-.03),t.lHip.copy(n).addScaledVector(t.side,-.1).addScaledVector(t.up,-.03),t.rHip.copy(n).addScaledVector(t.side,kt.HIPW).addScaledVector(t.up,-.03),t}const Bi=(n,e)=>n==="lh"?e.lSh:n==="rh"?e.rSh:n==="lf"?e.lHip:e.rHip;function _y(n){const e=["lh","rh"].filter(a=>n[a]).map(a=>n[a]),t=["lf","rf"].filter(a=>n[a]).map(a=>n[a]),i=e.concat(t);if(!i.length)return null;const r=a=>a.reduce((l,c)=>l+c.y,0)/a.length,s=i.reduce((a,l)=>a+l.x,0)/i.length;let o;return e.length&&t.length?o=.35*(r(e)-.98)+.65*(r(t)+.8):e.length?o=r(e)-1.05:o=r(t)+.82,{x:s,y:o}}function Gr(n,e){const t=e.clone(),i=_y(n);if(!i)return{P:t,ok:!1};for(let s=0;s<36;s++){t.x+=(i.x-t.x)*.2,t.y+=(i.y-t.y)*.2,t.z=Va(t.x,t.y);for(const o of ut){const a=n[o];if(!a)continue;ki(t,n,ma);const l=Bi(o,ma),c=a.x-l.x,h=a.y-l.y,d=a.z-l.z,u=Math.hypot(c,h,d),m=F[o].L*.97;if(u>m){const g=(u-m)/u;t.x+=c*g,t.y+=h*g}}for(const o of["lf","rf"])n[o]&&n[o].y>t.y+.3&&(t.y=n[o].y-.3);t.y<.62&&(t.y=.62),t.z=Va(t.x,t.y)}ki(t,n,ma);let r=!0;for(const s of ut){const o=n[s];o&&o.distanceTo(Bi(s,ma))>F[s].L*.97+.04&&(r=!1)}for(const s of["lf","rf"])n[s]&&n[s].y>t.y+.34&&(r=!1);return{P:t,ok:r}}function rn(n,e){const t=F[e],i=(t.hand?n.grip:n.step).clone();return n.mesh&&i.addScaledVector(n.side,t.side*(n.halfLen?Math.min(n.halfLen,.1):t.hand?.03:.025)),Fs.has(n.type)||di(i,t.hand?.05:.056),i}function dr(n){const e={};for(const t of ut){const i=F[t];e[t]=t===n?null:i.anim?i.anim.toPos:i.hold?i.holdPos:null}return e}const Mn=["head","chest","pelvis","lSh","rSh","lEl","rEl","lHa","rHa","lHip","rHip","lKn","rKn","lFt","rFt"],st={};for(const n of Mn)st[n]=te();const vy=te(),xy=te(),qi=te(),ga=te();function so(n,e,t,i,r,s,o){const a=vy.subVectors(e,n);let l=a.length();l<1e-5&&(a.set(0,-1,0),l=1e-5),a.multiplyScalar(1/l),l=Math.min(l,t+i-.001),l=Math.max(l,Math.abs(t-i)+.02),o.copy(n).addScaledVector(a,l);const c=(t*t+l*l-i*i)/(2*l),h=Math.sqrt(Math.max(0,t*t-c*c)),d=xy.copy(r).addScaledVector(a,-r.dot(a));d.lengthSq()<1e-6&&d.set(0,0,1),d.normalize(),s.copy(n).addScaledVector(a,c).addScaledVector(d,h)}function pl(n,e,t=!1){const i=ki(n,e,Ft,t);st.pelvis.copy(n),st.chest.copy(i.chest),st.head.copy(i.chest).addScaledVector(i.up,.25),st.lSh.copy(i.lSh),st.rSh.copy(i.rSh),st.lHip.copy(i.lHip),st.rHip.copy(i.rHip);const r=i.side;if(qi.copy(r).multiplyScalar(-.7).add(ga.set(0,-.6,.5)),so(i.lSh,F.lh.eff,kt.UA,kt.FA,qi,st.lEl,st.lHa),qi.copy(r).multiplyScalar(.7).add(ga.set(0,-.6,.5)),so(i.rSh,F.rh.eff,kt.UA,kt.FA,qi,st.rEl,st.rHa),qi.copy(r).multiplyScalar(-.9).add(ga.set(0,.1,.8)),so(i.lHip,F.lf.eff,kt.TH,kt.SH,qi,st.lKn,st.lFt),qi.copy(r).multiplyScalar(.9).add(ga.set(0,.1,.8)),so(i.rHip,F.rf.eff,kt.TH,kt.SH,qi,st.rKn,st.rFt),!t)for(const s of[st.lEl,st.rEl,st.lKn,st.rKn])di(s,.07)}const Pt=[],My=Ke("#b9bcc2",{metalness:.6,roughness:.35}),yy=Ke("#2a2d33"),Sy=Ke("#d9a520",{metalness:.5,roughness:.4}),Ey=new Lt(.05,.07,.025),by=new Lt(.025,.12,.012),Ty=new Ji(.03,.007,4,8);function Mh(n,e,t,i=-1){const r=Be(n,e),s=new Xn,o=new ke(Ey,My);o.position.z=.02;const a=new Xn,l=new ke(by,yy);l.position.set(0,-.08,.035);const c=new ke(Ty,Sy);c.position.set(0,-.16,.04),a.add(l,c),s.add(o,a),s.position.set(n,e,r),nt.add(s);const h={x:n,y:e,pos:te(n,e,r),ropePt:te(n,e-.17,r+.05),draw:s,clipped:!0,stance:t,by:i};return Pt.push(h),h}function yh(){for(const n of Pt)nt.remove(n.draw);Pt.length=0}function wy(){return Pt.length?Pt[Pt.length-1]:null}const Mp=te(3.4+Rt,0,Be(3.4+Rt,0)+3.2);function Ay(){const n=new Xn,e=Ke("#8c2f39"),t=Ke("#c98e6b"),i=Ke("#24262c"),r=new ke(new Dt(.15,.12,.85,6),i);r.position.y=.43;const s=new ke(new Dt(.18,.15,.6,6),e);s.position.y=1.15;const o=new ke(new ii(.12,0),t);o.position.y=1.6;const a=new ke(new No(.135,6,3,0,Math.PI*2,0,Math.PI/2),Ke("#e6e1d8"));a.position.y=1.63;const l=new ke(new Dt(.05,.05,.5,5),e);l.position.set(.12,1.05,-.2),l.rotation.x=1.1,[r,s,o,a,l].forEach(c=>{c.castShadow=!0,n.add(c)}),n.position.copy(Mp),n.rotation.y=Math.PI+.2,nt.add(n)}const Ry=Ke("#27c2b0",{roughness:.7}),Cy=new Dt(.014,.014,1,5),Wa=[],Bu=Mp.clone().add(te(-.1,1,-.35)),Ly=.2,zu=.035;function Py(n){n.y>.02&&n.y<=it&&(n.z=Math.max(n.z,Be(n.x,n.y)+zu)),n.y>it-.75&&n.y<it+.15&&(n.z=Math.max(n.z,hl(n.x)+zu));for(const e of _i)Math.abs(n.y-e)<.16&&ol(n.x)&&(n.z=Math.max(n.z,Be(n.x,e)+.45))}const Hc=[],sc=[];let Xa=0,Ra=0,qa=0;const yp=(n,e)=>n[e]??(n[e]=te());function Ti(n){return yp(Hc,Xa++).copy(n)}function Hu(){const n=Ra;for(let e=0;e<Xa-1;e++){const t=Hc[e],i=Hc[e+1],r=Math.max(1,Math.ceil(t.distanceTo(i)/Ly));for(let s=e===0?0:1;s<=r;s++)Py(yp(sc,Ra++).lerpVectors(t,i,s/r))}for(let e=n;e<Ra-1;e++){let t=Wa[qa];t||(t=new ke(Cy,Ry),t.castShadow=!0,nt.add(t),Wa.push(t)),t.visible=!0,wr(t,sc[e],sc[e+1]),qa++}Xa=0}const en=te();function Dy(n,e){Ra=0,qa=0,Xa=0,Ti(Bu);const t=Pt.length?Pt[0].ropePt:n;en.addVectors(Bu,t).multiplyScalar(.5),en.y-=.25,en.z+=.15,Ti(en);for(const r of Pt)Ti(r.ropePt);const i=Pt.length?Pt[Pt.length-1].ropePt:en;if(Pt.length&&(en.addVectors(i,n).multiplyScalar(.5),en.y-=Math.min(.35,i.distanceTo(n)*.08),en.z+=.08,Ti(en)),Ti(n),Hu(),e)for(let r=0;r<e.length-1;r++){const s=e[r],o=e[r+1],a=Math.min(.9,.25+s.distanceTo(o)*.12)*.85;Ti(s),en.lerpVectors(s,o,1/3),en.y-=a,en.z+=.12,Ti(en),en.lerpVectors(s,o,2/3),en.y-=a,en.z+=.12,Ti(en),Ti(o),Hu()}for(let r=qa;r<Wa.length;r++)Wa[r].visible=!1}const Sp={shirt:Ke("#343c47"),shirtDark:Ke("#1a1d23"),pants:Ke("#25282e"),pantsSeam:Ke("#3a3f48"),skin:Ke("#c68a64"),skinDark:Ke("#a26c4c"),hair:Ke("#2a1a12"),eye:Ke("#140e0c"),shoe:Ke("#30353c"),sole:Ke("#121212"),strap:Ke("#e0903a"),helmet:Ke("#2b2f36",{roughness:.4}),helmetTrim:Ke("#ff8a3d",{roughness:.5}),harness:Ke("#3b4954"),buckle:Ke("#c9ccd2",{metalness:.6,roughness:.35}),webbing:Ke("#e07a2e"),bag:Ke("#424850"),bagBand:Ke("#e07a2e"),chalk:Ke("#efe9df"),sling:Ke("#8a9a34"),biner:Ke("#b8bcc4",{metalness:.6,roughness:.35})};class Ep{constructor(e=Sp){Xr(this,"group",new Xn);Xr(this,"harnessPt",te());Xr(this,"C",{});Xr(this,"rigged",[]);Xr(this,"headDir",te(0,.35,-1).normalize());this.mats=e}part(e,t){const i=new ke(e,t);return i.castShadow=!0,this.group.add(i),i}rig(e,t,i,r,s=[0,0,0]){const o=this.part(t,i);this.rigged.push({m:o,frame:e,off:te(...r),q:new qn().setFromEuler(new Do(...s))})}build(){return Iy(this),nt.add(this.group),this}render(e,t,i,r,s){Oy(this,e,t,i,r,s)}dispose(){nt.remove(this.group);for(const e of this.group.children)e.geometry.dispose()}}const ml=new Ep,gl=ml.group,Uy=ml.harnessPt;function bp(n){const t=new Te(n).clone().lerp(new Te("#1a1d23"),.55),i={...Sp,shirt:Ke("#"+t.getHexString()),helmet:Ke(n,{roughness:.4}),helmetTrim:Ke("#f4efe6",{roughness:.5})};return new Ep(i).build()}const Yi=(n,e,t=8)=>new Dt(n,e,1,t),$i=(n,e,t,i)=>(n.scale(e,t,i),n);function Gu(n,e){const t=n.attributes.position;for(let i=0;i<t.count;i++){const r=t.getZ(i);if(r<-e*.15){const s=lt((-r-e*.15)/(e*.35),0,1);t.setX(i,t.getX(i)*(1-.35*s)),t.getY(i)>0&&t.setY(i,t.getY(i)*(1-.55*s))}}return n.computeVertexNormals(),n}function Iy(n){const e=n.C,t=n.mats,i=n.part.bind(n),r=n.rig.bind(n);for(const s of["l","r"])e[s+"Delt"]=i(new ii(.064,1),t.shirt),e[s+"UA"]=i(Yi(.057,.045),t.shirt),e[s+"El"]=i(new ii(.046,0),t.shirt),e[s+"FA"]=i(Yi(.046,.042),t.shirt),e[s+"Cuff"]=i(Yi(.05,.05),t.shirtDark),e[s+"Arm"]=i(Yi(.04,.031),t.skin),e[s+"Palm"]=i(new Lt(.07,.075,.032),t.skin),e[s+"Fing"]=i(new Lt(.066,.055,.024),t.skin),e[s+"Thumb"]=i(new Lt(.022,.045,.022),t.skin),e[s+"TH"]=i(Yi(.084,.063),t.pants),e[s+"Kn"]=i(new ii(.063,0),t.pantsSeam),e[s+"SH"]=i(Yi(.063,.046),t.pants),e[s+"Loop"]=i(new Ji(.09,.014,4,10),t.harness),e[s+"Shoe"]=i(Gu(new Lt(.09,.075,.23,1,1,4),.23),t.shoe),e[s+"Sole"]=i(Gu(new Lt(.095,.018,.236,1,1,4),.236),t.sole),e[s+"Strap"]=i(new Lt(.098,.02,.045),t.strap),e[s+"Heel"]=i(new Lt(.082,.035,.02),t.sole),e[s+"Sock"]=i(Yi(.046,.05,7),t.pantsSeam);e.rib=i($i(new Dt(.178,.136,1,8),1.1,1,.68),t.shirt),e.belly=i($i(new Dt(.134,.142,1,8),1.05,1,.72),t.shirt),e.spine=i(new Lt(.035,1,.012),t.shirtDark),e.neck=i(Yi(.042,.05,6),t.skin),r("pelvis",$i(new Dt(.143,.152,.17,8),1.08,1,.78),t.pants,[0,-.01,0]),r("pelvis",(()=>{const s=new Ji(.152,.02,4,14);return s.rotateX(Math.PI/2),$i(s,1.08,1,.8)})(),t.harness,[0,.07,0]),r("pelvis",new Lt(.055,.036,.016),t.buckle,[0,.07,-.128]),r("pelvis",new Ji(.034,.009,4,8),t.webbing,[0,0,-.13]),r("pelvis",new Dt(.058,.05,.11,7),t.bag,[0,.03,.15]),r("pelvis",new Dt(.061,.061,.022,7),t.bagBand,[0,.085,.15]),r("pelvis",new Dt(.05,.05,.006,7),t.chalk,[0,.097,.15]);for(const s of[-1,1])for(const o of[-.04,.03])r("pelvis",new Lt(.018,.09,.008),t.sling,[s*.158,0,o],[0,0,s*.15]),r("pelvis",new Ji(.022,.005,4,8),t.biner,[s*.165,-.06,o],[0,Math.PI/2,0]);r("head",$i(new ii(.1,1),.9,1.06,1),t.skin,[0,0,0]),r("head",$i(new ii(.097,1),.95,.75,.95),t.hair,[0,-.005,.03]);for(const s of[-1,1])r("head",new Lt(.016,.04,.03),t.skinDark,[s*.09,-.008,.005]),r("head",new Lt(.02,.01,.006),t.eye,[s*.034,.018,-.094]),r("head",new Lt(.008,.085,.008),t.harness,[s*.087,-.045,-.005]);r("head",(()=>{const s=new Us(.019,.042,4);return s.rotateX(-Math.PI/2),s})(),t.skinDark,[0,-.008,-.106]),r("head",$i(new No(.127,10,4,0,Math.PI*2,0,Math.PI/2),.95,.95,1.08),t.helmet,[0,.02,.006]),r("head",(()=>{const s=new Ji(.121,.011,3,16);return s.rotateX(Math.PI/2),$i(s,.95,1,1.08)})(),t.helmetTrim,[0,.022,.006])}function Ny(){ml.build()}const Vu=new yt,Wu=new qn,oc=new qn,yr=new qn,_a=new qn,va=new qn,tn=te(),Kn=te(),ds=te(),xa=te(),Ci=te(),Ot=te(),hn=te(),Sr=te(),no=te(),io=te();function oo(n,e,t,i){return Vu.makeBasis(n,e,t),i.setFromRotationMatrix(Vu)}function ac(n,e,t,i){Ot.subVectors(t,e);const r=Ot.length()||1e-4;Ot.multiplyScalar(1/r),Ci.copy(i).addScaledVector(Ot,-i.dot(Ot)).normalize(),hn.crossVectors(Ci,Ot),oo(Ci,Ot,hn,n.quaternion),n.position.addVectors(e,t).multiplyScalar(.5),n.scale.set(1,r,1)}function Xu(n,e,t,i){for(const r of n.rigged)r.frame===e&&(r.m.position.copy(r.off).applyQuaternion(i).add(t),r.m.quaternion.copy(i).multiply(r.q))}const ps=(n,e,t,i,r,s)=>s.set(t,i,r).applyQuaternion(n).add(e);function Fy(n,e,t){ml.render(n,e,t,!!F.lh.hold&&!F.lh.anim,!!F.rh.hold&&!F.rh.anim)}function Oy(n,e,t,i,r,s){const o=n.C,a=n.headDir,l=n.harnessPt,c=performance.now()/1e3;tn.subVectors(e.chest,e.pelvis).normalize(),Kn.subVectors(e.rSh,e.lSh),Kn.addScaledVector(tn,-Kn.dot(tn)),Kn.lengthSq()<1e-6&&Kn.set(1,0,0),Kn.normalize(),ds.crossVectors(Kn,tn).normalize(),oo(Kn,tn,ds,Wu),xa.copy(e.chest).addScaledVector(tn,.05),ac(o.rib,Sr.copy(e.pelvis).addScaledVector(tn,.21),xa,Kn);const h=1+Math.sin(c*2.4)*.02;o.rib.scale.x=h,o.rib.scale.z=h,ac(o.belly,Sr.copy(e.pelvis).addScaledVector(tn,.04),no.copy(e.pelvis).addScaledVector(tn,.28),Kn),ac(o.spine,Sr.copy(e.pelvis).addScaledVector(tn,.2).addScaledVector(ds,.094),no.copy(xa).addScaledVector(tn,-.03).addScaledVector(ds,.114),Kn),Xu(n,"pelvis",e.pelvis,Wu),l.copy(e.pelvis).addScaledVector(tn,-.01).addScaledVector(ds,-.13);const d=t?Sr.subVectors(t,e.head).normalize():Sr.set(0,.35,-1).normalize();i&&d.copy(ds).negate().addScaledVector(tn,.3).normalize(),d.lerp(no.set(0,.3,-1).normalize(),.3),d.z>-.25&&(d.z=-.25),a.lerp(d.normalize(),.12).normalize(),hn.copy(a).negate(),Ot.copy(tn).addScaledVector(hn,-tn.dot(hn)).normalize(),Ci.crossVectors(Ot,hn),oo(Ci,Ot,hn,oc),Xu(n,"head",e.head,oc),wr(o.neck,xa,ps(oc,e.head,0,-.07,.01,io));const u=[["l",e.lSh,e.lEl,e.lHa,-1,r],["r",e.rSh,e.rEl,e.rHa,1,s]];for(const[g,_,p,f,x,v]of u){o[g+"Delt"].position.copy(_).addScaledVector(tn,.012),wr(o[g+"UA"],_,p),o[g+"El"].position.copy(p);const S=Ot.subVectors(f,p).normalize(),R=Sr.copy(f).addScaledVector(S,-.045),A=no.lerpVectors(p,R,.5);wr(o[g+"FA"],p,A),wr(o[g+"Arm"],A,R),o[g+"Cuff"].position.copy(A),o[g+"Cuff"].quaternion.setFromUnitVectors(uo,S),o[g+"Cuff"].scale.set(1,.03,1),hn.set(0,0,1).addScaledVector(S,-S.z),hn.lengthSq()<1e-4&&hn.copy(tn),hn.normalize(),Ci.crossVectors(S,hn),oo(Ci,S,hn,yr);const w=v?1.25:.45;o[g+"Palm"].position.copy(ps(yr,f,0,-.008,0,io)),o[g+"Palm"].quaternion.copy(yr),va.setFromAxisAngle(BM,-w),o[g+"Fing"].position.copy(ps(yr,f,0,.03+Math.cos(w)*.026,-Math.sin(w)*.026,io)),o[g+"Fing"].quaternion.copy(yr).multiply(va),va.setFromAxisAngle(Pu,x*.55),o[g+"Thumb"].position.copy(ps(yr,f,-x*.042,-.004,-.012,io)),o[g+"Thumb"].quaternion.copy(yr).multiply(va)}const m=[["l",e.lHip,e.lKn,e.lFt],["r",e.rHip,e.rKn,e.rFt]];for(const[g,_,p,f]of m){wr(o[g+"TH"],_,p),Ot.subVectors(p,_).normalize(),o[g+"Loop"].position.copy(_).addScaledVector(Ot,.07),o[g+"Loop"].quaternion.setFromUnitVectors(Pu,Ot),o[g+"Kn"].position.copy(p),Ot.subVectors(p,f).normalize().lerp(uo,.6).normalize(),hn.set(0,0,1).addScaledVector(Ot,-Ot.z).normalize(),Ci.crossVectors(Ot,hn),oo(Ci,Ot,hn,_a);const x=[["Shoe",0,.02,.07],["Sole",0,-.011,.07],["Strap",0,.052,.085],["Heel",0,.005,.183]];for(const[S,R,A,w]of x)o[g+S].position.copy(ps(_a,f,R,A,w,io)),o[g+S].quaternion.copy(_a);const v=ps(_a,f,0,.065,.135,Sr);wr(o[g+"SH"],p,v),o[g+"Sock"].position.copy(v),o[g+"Sock"].quaternion.setFromUnitVectors(uo,no.subVectors(p,v).normalize()),o[g+"Sock"].scale.set(1,.05,1)}}const C={state:"title",moves:0,falls:0,time:0,started:!1,best:0,chalk:zt.chalkUses,checkpoint:null,selected:null,pumpWarned:!1,numbWarned:!1,balanceT:0,clipCooldown:0,clipMode:!1,checkpointX:0,celebrateT:-1},Os={on:!1,mySlot:0},ve={limbs:"all",mirror:!1,ready:!0,waitMsg:""},mt={limb:null,p:new P,target:new P,until:0},_o={limb:null},Tp={pose:null},gt={live:!1,ok:!1,point:new P,target:new P,glide:!1,why:""},Ni={limb:null,ok:!1,why:"",at:0},Es={live:!1,ok:!1,point:new P},Gc={partner:!1},Vc={d:0},vo={d:0,until:0},Wc={ask:null},Sh={send:null},Eh=[],li={watch:null},Qe={live:!1,ok:!1,point:te(),why:"",x:0,y:0,kb:!1},rt={live:!1,ok:!1,point:te(),flash:0,why:"",pending:!1};function ky(){Object.assign(C,{moves:0,falls:0,time:0,started:!1,best:0,chalk:zt.chalkUses,checkpoint:null,pumpWarned:!1,numbWarned:!1,balanceT:0,clipCooldown:0,clipMode:!1,checkpointX:0,celebrateT:-1})}const J={active:!1,src:"keys",limb:null,x:0,y:0,vx:0,vy:0,lx:0,ly:0,p:te()},qu=["#ff7a3d","#ffd35a","#5be39a","#5ec8ff","#ff5a8a","#ffffff","#c58bff"],By=220,Xc=[];let Tn=null,En=null,Ao=!1,ao=0,qc=0,bh=0;function wp(n,e){const t=innerWidth;n.x=e?t/2+(Math.random()-.5)*t*.3:Math.random()*t,n.y=e?innerHeight*.35:-20;const i=-Math.PI/2+(Math.random()-.5)*1.9,r=e?380+Math.random()*520:40+Math.random()*60;n.vx=Math.cos(i)*r,n.vy=e?Math.sin(i)*r:r,n.r=Math.random()*6.28,n.vr=(Math.random()-.5)*12,n.w=6+Math.random()*6,n.h=3+Math.random()*4,n.c=qu[Math.random()*qu.length|0],n.on=!0}function Ap(n){if(!Ao||!Tn||!En)return;const e=Math.min(.05,(n-qc)/1e3);qc=n,ao+=e;const t=innerWidth,i=innerHeight,r=Math.min(2,devicePixelRatio||1);(Tn.width!==Math.round(t*r)||Tn.height!==Math.round(i*r))&&(Tn.width=Math.round(t*r),Tn.height=Math.round(i*r)),En.setTransform(r,0,0,r,0,0),En.clearRect(0,0,t,i);let s=0;for(const o of Xc){if(!o.on)if(ao<6&&Math.random()<e*.9)wp(o,!1);else continue;if(o.vy+=420*e,o.vx*=1-e*1.6,o.vy=Math.min(o.vy,170+(o.w-6)*10),o.x+=(o.vx+Math.sin(ao*3+o.r)*30)*e,o.y+=o.vy*e,o.r+=o.vr*e,o.y>i+20){o.on=!1;continue}s++,En.save(),En.translate(o.x,o.y),En.rotate(o.r),En.scale(1,Math.abs(Math.cos(o.r*1.3))+.15),En.fillStyle=o.c,En.fillRect(-o.w/2,-o.h/2,o.w,o.h),En.restore()}if(s===0&&ao>6){Ao=!1,En.clearRect(0,0,t,i);return}bh=requestAnimationFrame(Ap)}function zy(n){if(!Tn){Tn=document.createElement("canvas"),Tn.id="confetti",En=Tn.getContext("2d");for(let e=0;e<By;e++)Xc.push({x:0,y:0,vx:0,vy:0,r:0,vr:0,w:0,h:0,c:"",on:!1})}Tn.parentElement!==n&&n.prepend(Tn);for(const e of Xc)wp(e,!0);ao=0,qc=performance.now(),Ao||(Ao=!0,bh=requestAnimationFrame(Ap))}function Hy(){Ao=!1,cancelAnimationFrame(bh),En&&Tn&&En.clearRect(0,0,Tn.width,Tn.height)}const Pn={t:0,start:te(),end:te(),shown:!1},lc=te(),Yu=te();function Rp(){C.state="topout",Pn.t=0,Pn.shown=!1,Gt(null),Pn.start.copy(Ee.P);const n=lt(Ee.P.x,-1.5-Rt,1.5+Rt);Pn.end.set(n,it+.1+.88,hl(n)-.9),Fe("TOP OUT!","good")}function Gy(n,e){Pn.t+=n;const t=fo(lt(Pn.t/1.6,0,1)),i=te().lerpVectors(Pn.start,Pn.end,t);i.y+=Math.sin(t*Math.PI)*.35,i.z=Vn(Pn.start.z,Pn.end.z,lt(t*1.4-.4,0,1)),Ee.P.copy(i),ki(i,null,Ft,!0);for(const r of ut){const s=F[r],o=Bi(r,Ft);let a;s.hand?a=t<.5?s.holdPos||s.eff:lc.copy(o).add(Yu.set(s.side*.25,.5+Math.sin(e*8+s.side)*.05,.05)):a=t<.6?lc.copy(o).add(Yu.set(s.side*.05,-.6,.25)):lc.set(o.x,it+.15,o.z-.05),s.eff.lerp(a,1-Math.exp(-n*8))}pl(i,null,!0),Pn.t>2.2&&!Pn.shown&&(Pn.shown=!0,C.celebrateT=0,GS(C.time,C.moves,C.falls),zy(document.getElementById("win"))),C.celebrateT>=0&&(C.celebrateT+=n)}const N={status:"off",code:"",name:"",mode:"competitive",roles:{},myId:"",mySlot:0,createdHere:!1,spotLocked:!1,error:"",remotes:new Map},Vy=()=>!0;let Nn=null,gs=null,lo=0,Cp=0,Ya=0;const Lp=[];function Wy(n){Lp.push(n)}function On(){for(const n of Lp)n()}const on=n=>`Climber ${n+1}`,vi=n=>Bt.colors[n%Bt.colors.length],Qt=()=>N.mode==="collab"?N.roles[N.myId]??null:null;function Sn(n){return N.mode==="collab"?(n===N.myId||n===""?Qt()?.char:N.roles[n]?.char)??0:n===N.myId||n===""?N.mySlot:N.remotes.get(n)?.info.slot??0}function Th(n){for(const[e,t]of Object.entries(N.roles))if(t&&t.char===n&&t.role==="hands")return e===N.myId?"":e;return null}function It(){const n=Qt();if(!n)return null;for(const[e,t]of Object.entries(N.roles))if(e!==N.myId&&t&&t.char===n.char&&t.role!==n.role)return e;return null}function _l(n){const e=Sn(n);if(N.mode!=="collab")return on(e);const t=n===N.myId||n===""?Qt():N.roles[n];return`${on(e)} · ${t?.role==="feet"?"Feet":"Hands"}`}const Pp=n=>n.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,Bt.codeLength),Dp=n=>String(n||"").replace(/[<>]/g,"").trim().slice(0,24);function Up(n,e){const t=new URLSearchParams({seed:String(n),lanes:String(Bt.lanes)});return e!=="normal"&&t.set("level",e),t}function $a(n=N.code,e=ur.seed,t=Eo){const i=Up(e,t);return i.set("room",n),`${location.origin}${location.pathname}?${i}`}function Ip(n){const e=new URLSearchParams(location.search);for(const[i,r]of Object.entries(n))r==null?e.delete(i):e.set(i,r);const t=e.toString();history.replaceState(null,"",location.pathname+(t?"?"+t:"")+location.hash)}const Yc="rockclimber.roomName",$c="rockclimber.roomMode",jc="rockclimber.afterReload";function Ht(n){Nn&&Nn.readyState===WebSocket.OPEN&&Nn.send(JSON.stringify(n))}function wh(n){if(gs=n,Nn&&Nn.readyState<=WebSocket.OPEN){Nn.readyState===WebSocket.OPEN&&(Ht(n),gs=null);return}const e=new WebSocket(Bt.server);Nn=e,e.onopen=()=>{lo=0,gs&&(Ht(gs),gs=null)},e.onmessage=t=>{try{Ky(JSON.parse(String(t.data)))}catch{}},e.onclose=()=>{if(Nn===e)if(Nn=null,N.status==="in"&&lo<4){N.status="connecting",On();const t=N.code;Cp=window.setTimeout(()=>wh({t:"join",code:t}),800*2**lo++),lo===1&&Fe("Connection lost, reconnecting…","bad")}else N.status!=="off"&&Lh(N.status==="in"||N.code?"Lost the connection to the room":"Can't reach the room server. Check your connection.")}}function Np(n,e){if(N.status==="off"){if(n=Dp(n)||"Climbing team",Nt!==Bt.lanes){try{sessionStorage.setItem(Yc,n),sessionStorage.setItem($c,e)}catch{}const t=Up(ur.seed,Eo);t.set("create","1"),N.status="connecting",On(),location.assign(`${location.pathname}?${t}`);return}Object.assign(N,{status:"connecting",code:"",error:"",createdHere:!0}),On(),wh({t:"create",name:n,seed:ur.seed,level:Eo,mode:e}),Fp()}}function Kc(n){const e=Pp(n);if(e.length!==Bt.codeLength){N.error=`Room codes have ${Bt.codeLength} letters`,On();return}N.status==="in"&&Ro(!1,"",!1),Object.assign(N,{status:"connecting",code:e,error:"",createdHere:N.createdHere&&N.code===e}),On(),wh({t:"join",code:e}),Fp()}function Fp(){clearTimeout(Ya),Ya=window.setTimeout(()=>{N.status==="connecting"&&Lh(N.code?`Couldn't connect to room ${N.code}. Try again?`:"Can't reach the room server. Try again?")},15e3)}function Xy(n,e){if(N.status!=="in"||N.mode!=="collab"||N.spotLocked)return;const t=Qt();t&&t.char===n&&t.role===e||Ht({t:"pick",char:n,role:e})}const Ah="rockclimber.spot.";function qy(){const n=Qt();if(n){N.spotLocked=!0;try{sessionStorage.setItem(Ah+N.code,JSON.stringify(n))}catch{}On()}}function Yy(){const n=Qt();if(!n||N.status!=="in"||N.mode!=="collab")return;const e=n.role==="hands"?"feet":"hands",t=It();if(!t){Ht({t:"pick",char:n.char,role:e});return}Ht({t:"to",id:t,m:{t:"swapAsk"}}),Fe("Asked your partner to swap limbs…")}function $u(n,e){Ht(e?{t:"swap",with:n}:{t:"to",id:n,m:{t:"swapNo"}})}const Op=[],bs=2e4;let si=0,Ts="",Rh=0;function $y(){if(N.status!=="in"||N.mode!=="collab")return!1;const n=It();if(!n)return!1;const e=performance.now();return Ts===n&&e-Rh<bs?(ja(!0),!0):si&&e-si<bs?(Fe("Waiting for your partner to agree…"),!0):(si=e,setTimeout(()=>{si===e&&(si=0,Fe("No answer from your partner: the climb carries on"))},bs),Ht({t:"to",id:n,m:{t:"restartAsk"}}),Fe("Asked your partner to restart the climb…"),!0)}Wc.ask=$y;function kp(){si=0,Ts="";for(const n of Ch)n(null);Pa(),Fe("New attempt: back to the ground","good")}function ja(n){const e=Ts;if(!e||performance.now()-Rh>bs){Ts="";return}Ht({t:"to",id:e,m:{t:n?"restartYes":"restartNo"}}),n?kp():Ts=""}const Ch=[];function Bp(){const n=N.remotes.size+1;let e=Math.max(1,Math.ceil(n/2));for(const t of Object.values(N.roles))t&&(e=Math.max(e,t.char+1));return Math.min(Bt.lanes,e)}const zp=[];function jy(n){try{sessionStorage.setItem(jc,n)}catch{}const e=new URLSearchParams(location.search);for(const i of["room","create","lanes","seed","level"])e.delete(i);const t=e.toString();location.replace(location.pathname+(t?"?"+t:""))}function Ro(n=!0,e="",t=!0){clearTimeout(Ya),clearTimeout(Cp),Ht({t:"leave"});const i=Nn;Nn=null,gs=null,lo=0,i?.close();for(const s of[...N.remotes.keys()])Jc(s);pi.clear(),Object.assign(N,{status:"off",code:"",name:"",myId:"",mySlot:0,mode:"competitive",roles:{},spotLocked:!1}),Os.on=!1,Object.assign(ve,{limbs:"all",mirror:!1,ready:!0,waitMsg:""}),gl.visible=!0;const r=e||(n?"You left the room":"");if(t&&Nt>1){jy(r);return}Ip({room:null,create:null}),On(),r&&Fe(r,e?"bad":"")}function Lh(n){if(Nt>1){Ro(!1,n);return}Ro(!1,"",!1),N.error=n,On(),Fe(n,"bad")}function ju(n,e){if(Os.on=!0,Os.mySlot=n,ai.x=nr[n]??ai.x,e){zh();return}const t=mi();C.moves===0&&(!t||t.type==="ground")&&(C.state==="title"||C.state==="climb")&&zr("ground",void 0,ai.x)}let Zc="",ro=null;function cc(n){const e=Os.mySlot;if(N.mode==="competitive")Object.assign(ve,{limbs:"all",mirror:!1,ready:!0,waitMsg:""}),ju(N.mySlot,!1);else{const t=Qt(),i=It(),r=t?.role??"hands",s=t?.char??0,o=on(s);Object.assign(ve,{limbs:r,mirror:r==="feet",ready:!!i,waitMsg:i?"":`Waiting for someone to take the ${r==="hands"?"feet":"hands"} of ${o}`});const a=`${s}${r}`,l=!n&&a!==Zc;if(Zc=a,ju(s,!n&&e!==s),l&&N.spotLocked)try{sessionStorage.setItem(Ah+N.code,JSON.stringify({char:s,role:r}))}catch{}gl.visible=!ve.mirror,_o.limb=null,gt.live=!1,Ni.limb=null,Es.live=!1,mt.limb=null,ve.mirror&&(yh(),C.clipCooldown=0),r==="hands"&&(eh=-1),C.selected&&(!ve.ready||!hm(C.selected,!0))&&Gt(null),l&&Fe(`You're the ${r==="hands"?"Hands":"Feet"} of ${o}`,"good")}for(const t of N.remotes.values())Jy(t);On()}function Ky(n){if(n.t==="welcome"){if(clearTimeout(Ya),n.seed!==ur.seed||n.level!==Eo||n.lanes!==Nt){Ht({t:"leave"}),Nn?.close(),Nn=null,location.replace($a(n.code,n.seed,n.level));return}const e=N.status==="connecting"&&N.myId!=="";for(const i of[...N.remotes.keys()])Jc(i);Object.assign(N,{status:"in",code:n.code,myId:n.you,mySlot:n.slot,name:Dp(n.roomName),mode:n.mode==="collab"?"collab":"competitive",roles:n.roles??{}});for(const i of n.players)Zu(Ku(i));if(Zc="",N.spotLocked=!1,cc(!0),N.mode==="collab"){let i=null;try{i=JSON.parse(sessionStorage.getItem(Ah+n.code)||"null")}catch{}if(i){const r=Qt();r&&r.char===i.char&&r.role===i.role?N.spotLocked=!0:(ro=i,Ht({t:"pick",char:i.char,role:i.role}))}}Ip({room:n.code,create:null}),On();const t=N.mode==="collab"?`the ${Qt()?.role==="feet"?"Feet":"Hands"} of ${on(Sn(""))}`:on(N.mySlot);if(Fe(e?"Reconnected ✓":`You're in ${N.name?"“"+N.name+"”":"room "+n.code} as ${t}`,"good"),!e)for(const i of Hp)i()}else if(n.t==="join")Zu(Ku(n.p)),Fe("Someone joined the room","good");else if(n.t==="leave")N.remotes.get(n.id)&&Fe(`${_l(n.id)} left the room`),Jc(n.id),delete N.roles[n.id],cc(!1);else if(n.t==="state")eS(n.id,n.s);else if(n.t==="roles"){N.roles=n.roles;const e=Qt();ro&&e&&e.char===ro.char&&e.role===ro.role&&(N.spotLocked=!0,ro=null),cc(!1)}else if(n.t==="refused"){Fe("That spot was just taken","bad");for(const e of zp)e()}else n.t==="from"?Zy(n.id,n.m):n.t==="error"&&Lh(n.why==="no-room"?`No open room called ${N.code}`:n.why==="full"?`Room ${N.code} is full`:"The room server is busy. Try again soon.")}const Ku=n=>({id:n.id,slot:n.slot,color:"",height:0,mode:"title",falls:0,time:0}),Hp=[];function Zy(n,e){if(n===It()){if(e.t==="place"&&!ve.mirror){if(e.limb!=="lf"&&e.limb!=="rf"||!Array.isArray(e.p)||(mt.limb=null,_o.limb=null,gt.live=!1,C.state!=="climb"||F[e.limb].anim))return;const t=Xs(e.limb,Oh(e.p[0]/1e3,e.p[1]/1e3));if(!t.ok){Ht({t:"to",id:n,m:{t:"refused",why:t.why||"Can't go there"}});return}Gc.partner=!0;try{Gh(e.limb,t.hold)}finally{Gc.partner=!1}}else if(e.t==="aim"&&!ve.mirror)if(_o.limb=e.sel,vo.d=e.w===1||e.w===-1?e.w:0,vo.until=performance.now()+300,e.limb&&Array.isArray(e.p)&&e.p.length===3){const t=mt.limb!==e.limb||performance.now()>mt.until;mt.limb=e.limb,mt.target.set(e.p[0]/1e3,e.p[1]/1e3,e.p[2]/1e3),mt.until=performance.now()+400,t&&mt.p.copy(mt.target)}else mt.limb=null;else if(e.t==="ov"&&ve.mirror)_o.limb=e.sel,e.m&&(gt.target.set(e.m[0]/1e3,e.m[1]/1e3,e.m[2]/1e3),gt.ok=e.m[3]===1,gt.live||gt.point.copy(gt.target),gt.glide=!0),gt.live=!!e.m,e.v&&(Ni.limb=e.v.limb,Ni.ok=e.v.ok,Ni.why=e.v.why,Ni.at=performance.now()),Es.live=!!e.cp,e.cp&&(Es.point.set(e.cp[0]/1e3,e.cp[1]/1e3,e.cp[2]/1e3),Es.ok=e.cp[3]===1);else if(e.t==="msg"&&ve.mirror)Fe(e.text,e.kind);else if(e.t==="refused"&&ve.mirror)Fe(e.why,"bad");else if(e.t==="swapAsk")for(const t of Op)t(n);else if(e.t==="swapNo")Fe("Your partner kept their limbs","bad");else if(e.t==="restartAsk"&&n===It()){const t=performance.now();if(Ts=n,Rh=t,si&&t-si<bs)ja(!0);else for(const i of Ch)i(n)}else if(e.t==="restartYes"&&n===It())si&&performance.now()-si<bs+3e3&&kp();else if(e.t==="restartNo")si=0,Fe("Your partner wants to keep climbing","bad");else if(e.t==="clips"&&ve.mirror){yh();for(const t of e.list)Mh(t.x,t.y,null,-1);C.clipCooldown=e.wait}}}const ws=()=>Math.max(0,st.pelvis.y-.88);function Gp(n){return vi(Sn(n))}function Zu(n){if(N.remotes.has(n.id))return;n.color=Gp(n.id);const e=bp(n.color);e.group.visible=!1;const t={};for(const s of Mn)t[s]=new P;const i=new LM(new cp({depthTest:!1,transparent:!0}));i.renderOrder=30,i.visible=!1,nt.add(i);const r={info:{...n},model:e,target:null,cur:t,grip:0,label:i,snap:null};N.remotes.set(n.id,r),Wp(r),On()}function Jy(n){const e=Gp(n.info.id);if(e!==n.info.color){const t=n.model.group.visible;n.model.dispose(),n.model=bp(e),n.model.group.visible=t,n.info.color=e}Wp(n)}function Jc(n){const e=N.remotes.get(n);e&&(li.watch===n&&(li.watch=null),e.model.dispose(),nt.remove(e.label),e.label.material.map?.dispose(),e.label.material.dispose(),N.remotes.delete(n),On())}const pi=new Map;function Qy(){const n=[],e=(t,i,r,s)=>{const o=r+.88;n.push({id:t,char:i,you:s,topped:pi.has(t),place:0,pct:Math.max(0,Math.min(99,Math.round(r/(it-.9)*100))),ledges:_i.filter(a=>o>a+.3).length})};if(N.mode==="collab"){const t=Sn("");for(let i=0;i<Bt.lanes;i++){const r=Th(i);if(r===null){i===t&&e("",i,ws(),!0);continue}const s=r===""?null:N.remotes.get(r);e(r===""||i===t?"":r,i,s?s.info.height:ws(),i===t)}}else{e("",N.mySlot,ws(),!0);for(const t of N.remotes.values())e(t.info.id,t.info.slot,t.info.height,!1)}return n.sort((t,i)=>t.topped!==i.topped?t.topped?-1:1:t.topped?pi.get(t.id)-pi.get(i.id):i.pct-t.pct),n.forEach((t,i)=>{t.topped&&(t.place=i+1)}),n}function Vp(){const n=[],e=t=>{if(N.mode!=="collab")return t===""?ws():N.remotes.get(t)?.info.height??0;const i=Th(Sn(t));return i===""||i===null&&t===""?ws():i?N.remotes.get(i)?.info.height??0:0};n.push({id:"",char:Sn(""),label:N.mode==="collab"?`You · ${Qt()?.role==="feet"?"Feet":"Hands"}`:"You",you:!0,h:e(""),mode:C.state});for(const t of N.remotes.values())n.push({id:t.info.id,char:Sn(t.info.id),label:_l(t.info.id),you:!1,h:e(t.info.id),mode:t.info.mode});return n.sort((t,i)=>t.char-i.char||(t.you?-1:1))}let Qc=!1;function eS(n,e){const t=N.remotes.get(n);if(!t||!Array.isArray(e.p)||e.p.length!==Mn.length*3)return;const i=!t.target;if(t.target=e.p,t.grip=e.g,t.snap=e,i&&(Mn.forEach((r,s)=>t.cur[r].set(e.p[s*3]/1e3,e.p[s*3+1]/1e3,e.p[s*3+2]/1e3)),t.model.group.visible=t.label.visible=!0),e.m==="topout"&&t.info.mode!=="topout"){const r=ve.mirror&&n===It();r?pi.has("")||pi.set("",performance.now()):pi.has(n)||pi.set(n,performance.now()),r?nS(e):Fe(`${_l(n).split(" · ")[0]} reached the top! 🎉`,"good")}Object.assign(t.info,{height:e.h,mode:e.m,falls:e.f,time:e.tm}),ve.mirror&&n===It()&&tS(e),Qc=!0}function tS(n){if(!(!n.hs||!n.bp)){for(let e=0;e<4;e++){const t=ut[e],i=F[t],r=n.hs[e]>=0?Jt[n.hs[e]]??null:null;i.hold!==r&&(i.hold=r,i.holdPos=r?rn(r,t):null)}n.gr&&(F.lh.grip=n.gr[0],F.rh.grip=n.gr[1]),typeof n.mv=="number"&&(C.moves=n.mv),C.time=n.tm,C.falls=n.f,C.state==="title"&&n.m!=="title"&&(C.state="climb"),n.m==="climb"&&C.state==="topout"&&(C.state="climb",C.celebrateT=-1)}}function nS(n){C.time=n.tm,C.falls=n.f,typeof n.mv=="number"&&(C.moves=n.mv),Rp()}function Wp(n){const e=_l(n.info.id).split(" · ")[0],t=document.createElement("canvas"),i=t.getContext("2d"),r='700 30px "Trebuchet MS", system-ui, sans-serif';i.font=r;const s=Math.ceil(i.measureText(e).width)+44,o=48;t.width=s,t.height=o,i.font=r,i.fillStyle="rgba(20,16,20,.78)",i.beginPath(),i.roundRect(0,0,s,o,24),i.fill(),i.fillStyle=n.info.color,i.beginPath(),i.arc(22,24,8,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.textBaseline="middle",i.fillText(e,36,26),n.label.material.map?.dispose();const a=new DM(t);a.colorSpace=$t,n.label.material.map=a,n.label.material.needsUpdate=!0,n.label.scale.set(.32*(s/o),.32,1)}function iS(){const n=li.watch??(ve.mirror?It():null);if(!n)return null;const e=N.remotes.get(n);return!e||!e.target?(li.watch&&(li.watch=null),null):e.cur.pelvis}function Ka(n){if(n&&N.mode==="collab"&&N.roles[n]?.role==="feet"){const e=Th(Sn(n));n=e===""?null:e}n&&N.mode==="collab"&&ve.mirror&&n===It()&&(n=null),li.watch=n&&N.remotes.has(n)?n:null}function rS(){if(ve.mirror){const n=It(),e=n?N.remotes.get(n):null;if(e&&e.target)return{leader:e.model.harnessPt}}return{leader:Uy}}let hc=0,fc=0,Ju="",eh=-1,uc=0,dc=0,Qu="",pc=!1;const sS=new P;function oS(){const n=mt.limb&&performance.now()<mt.until&&!F[mt.limb].anim?mt.limb:null;if(!n||C.state!=="climb"){gt.live=!1;return}const e=Oh(mt.p.x,mt.p.y);if(!e){gt.live=!1;return}const t=Xs(n,e);gt.live=!0,gt.ok=t.ok,gt.why=t.why||"",gt.glide=!1,gt.point.copy(e.point).addScaledVector(cl(e.point.x,e.point.y,sS),.03),gt.target.copy(gt.point)}const nn={p:new Array(Mn.length*3).fill(0),g:0,h:0,m:"",f:0,tm:0},ed=[-1,-1,-1,-1],Ma=[0,0,0],mc=[100,100];function aS(n){if(N.status==="in"){C.state==="topout"&&Ju!=="topout"&&!pi.has("")&&pi.set("",performance.now());const t=!ve.mirror;if(t&&N.mode==="collab"){const i=It();i&&eh!==Pt.length&&(eh=Pt.length,Ht({t:"to",id:i,m:{t:"clips",list:Pt.map(r=>({x:r.x,y:r.y})),wait:C.clipCooldown}}))}if(ve.mirror){const i=It(),r=J.active&&(J.limb==="lf"||J.limb==="rf")&&!F[J.limb].anim?J.limb:null,s=C.selected==="lf"||C.selected==="rf"?C.selected:null;uc+=n;const o=Vc.d,a=`${s}|${r}|${o}`,l=a!==Qu;i&&(r||o||l)&&(uc>=1/Bt.collabHz||l)&&(uc=0,Qu=a,Ht({t:"to",id:i,m:{t:"aim",sel:s,limb:r,...r?{p:[Math.round(J.p.x*1e3),Math.round(J.p.y*1e3),Math.round(J.p.z*1e3)]}:{},...o?{w:o}:{}}}))}if(t&&N.mode==="collab"){const i=It();if(mt.limb&&mt.p.lerp(mt.target,1-Math.exp(-n*Bt.smooth)),oS(),vo.d&&performance.now()<vo.until&&C.state==="climb"&&!C.selected&&mi()?(Bh(vo.d,n),pc=!0):pc&&(Ua(),pc=!1),dc+=n,i&&dc>=1/Bt.collabHz){dc=0;const r=s=>[Math.round(s.x*1e3),Math.round(s.y*1e3),Math.round(s.z*1e3)];Ht({t:"to",id:i,m:{t:"ov",sel:C.selected,m:rt.live?[...r(rt.point),rt.ok?1:0]:null,v:mt.limb&&gt.live?{limb:mt.limb,ok:gt.ok,why:gt.why}:null,cp:C.clipMode&&Qe.live?[...r(Qe.point),Qe.ok?1:0]:null}})}}if(hc+=n,t&&hc>=1/(N.mode==="collab"?Bt.collabHz:Bt.sendHz)){hc=0;for(let i=0;i<Mn.length;i++){const r=st[Mn[i]];nn.p[i*3]=Math.round(r.x*1e3),nn.p[i*3+1]=Math.round(r.y*1e3),nn.p[i*3+2]=Math.round(r.z*1e3)}if(nn.g=(F.lh.hold&&!F.lh.anim?1:0)|(F.rh.hold&&!F.rh.anim?2:0),nn.h=Math.round(ws()*10)/10,nn.m=C.state,nn.f=C.falls,nn.tm=Math.round(C.time),N.mode==="collab"){for(let i=0;i<4;i++){const r=F[ut[i]],s=r.anim?r.anim.hold:r.hold;ed[i]=s?s.id:-1}Ma[0]=Math.round(st.pelvis.x*1e3),Ma[1]=Math.round(st.pelvis.y*1e3),Ma[2]=Math.round(st.pelvis.z*1e3),mc[0]=Math.round(F.lh.grip),mc[1]=Math.round(F.rh.grip),nn.hs=ed,nn.bp=Ma,nn.gr=mc,nn.mv=C.moves}else delete nn.hs,delete nn.bp,delete nn.gr,delete nn.mv;Ht({t:"state",s:nn})}}if(Ju=C.state,N.status==="in"&&N.mode==="collab"){const t=ve.mirror?It():null,i=t?N.remotes.get(t):null;gl.visible=!ve.mirror||!(i&&i.target)}const e=1-Math.exp(-n*Bt.smooth);Ca=null;for(const t of N.remotes.values()){if(!t.target)continue;const i=t.target;for(let s=0;s<Mn.length;s++)t.cur[Mn[s]].lerp(Xp.set(i[s*3]/1e3,i[s*3+1]/1e3,i[s*3+2]/1e3),e);const r=cS(t);ve.mirror&&t.info.id===It()&&(Ca=r),t.model.render(r,null,t.info.mode==="falling",(t.grip&1)>0,(t.grip&2)>0),t.label.position.copy(t.cur.head).y+=.36,t.label.visible=!(ve.mirror&&t.info.id===It())}Tp.pose=Ca,fc+=n,Qc&&fc>.5&&(fc=0,Qc=!1,On())}const Xp=new P;let Ca=null;const lS=()=>Ca,Ln={};for(const n of Mn)Ln[n]=new P;const td=new P,nd=new P;function cS(n){const e=J.active&&ve.mirror&&(J.limb==="lf"||J.limb==="rf")&&!F[J.limb].anim?J.limb:null;if(!e||n.info.id!==It())return n.cur;for(const r of Mn)Ln[r].copy(n.cur[r]);const t=e==="lf",i=t?Ln.lHip:Ln.rHip;return td.subVectors(Ln.rHip,Ln.lHip).normalize(),nd.copy(td).multiplyScalar(t?-.9:.9).add(Xp.set(0,.1,.8)),so(i,F[e].eff,kt.TH,kt.SH,nd,t?Ln.lKn:Ln.rKn,t?Ln.lFt:Ln.rFt),di(t?Ln.lKn:Ln.rKn,.07),Ln}function hS(){const n=new URLSearchParams(location.search);if(Nt===Bt.lanes)if(n.has("create")){let t="",i="competitive";try{t=sessionStorage.getItem(Yc)||"",sessionStorage.removeItem(Yc),sessionStorage.getItem($c)==="collab"&&(i="collab"),sessionStorage.removeItem($c)}catch{}Np(t||"Climbing team",i)}else n.get("room")&&Kc(n.get("room"));else n.get("room")&&Vy()&&Kc(n.get("room"));Eh.push((t,i,r)=>{const s=It();s?Ht({t:"to",id:s,m:{t:"place",limb:t,p:[Math.round(i*1e3),Math.round(r*1e3)]}}):Fe(ve.waitMsg,"bad")}),Sh.send=(t,i)=>{if(N.status==="in"&&N.mode==="collab"&&!ve.mirror){const r=It();r&&Ht({t:"to",id:r,m:{t:"msg",text:t,kind:i}})}},addEventListener("pagehide",()=>{N.status!=="off"&&Ro(!1,"",!1)});let e="";try{e=sessionStorage.getItem(jc)||"",sessionStorage.removeItem(jc)}catch{}e&&setTimeout(()=>Fe(e),400)}const Ne={yaw:0,look:0,zoom:1,focus:te(0,1.5,.4),pos:te(0,2,7)};function id(){Ne.yaw=0,Ne.look=0,Ne.zoom=1}const fS=()=>xn.aspect<.75?7.6:5.6,Er=te(),wi=te();function uS(n,e){if(C.state==="topout"&&C.celebrateT>=0){const s=C.celebrateT/ha.orbitTime*Math.PI*2;Ne.focus.lerp(Er.set(Ee.P.x,Ee.P.y+.5,Ee.P.z),1-Math.exp(-n*3)),wi.set(Ne.focus.x+Math.sin(s)*ha.dist,Ee.P.y+ha.height,Ne.focus.z+Math.cos(s)*ha.dist),Ne.pos.lerp(wi,1-Math.exp(-n*3))}else if(C.state==="title"){const o=Math.sin(e*.12)*.55,a=Os.on?ai.x:0;Ne.focus.lerp(Er.set(a,7+Math.sin(e*.15)*3,0),1-Math.exp(-n*2)),Ne.pos.lerp(wi.set(Ne.focus.x+Math.sin(o)*19,Ne.focus.y+1,Ne.focus.z+Math.cos(o)*19),1-Math.exp(-n*2))}else{const s=iS()??(C.state==="falling"&&jt.rag?jt.rag.p.pelvis:Ee.P);Er.set(s.x*(Nt>1?1:.85),s.y+.75+Ne.look,Math.max(s.z,Be(s.x,s.y+Ne.look)+.2)),Er.y=Math.max(Er.y,1.2);const o=fS()*Ne.zoom,a=-.35+Ne.zoom*.25;Ne.focus.lerp(Er,1-Math.exp(-n*(C.state==="falling"?5:4))),wi.set(Ne.focus.x+Math.sin(Ne.yaw)*o,Ne.focus.y+a,Ne.focus.z+Math.cos(Ne.yaw)*o),wi.y=Math.max(wi.y,Ta(wi.x,wi.z)+.6),Ne.pos.lerp(wi,1-Math.exp(-n*5))}xn.position.copy(Ne.pos),xn.lookAt(Ne.focus);const t=C.state==="title"?Er.set(Os.on?ai.x:0,8,0):Ne.focus;gi.target.position.copy(t),gi.position.copy(t).addScaledVector(HM,30);const i=C.state==="title"?14:4.5,r=gi.shadow.camera;r.right!==i&&(r.left=-i,r.right=i,r.top=i,r.bottom=-i,r.updateProjectionMatrix())}const un={up:!1,down:!1,left:!1,right:!1,fine:!1},rd={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},gc=new P,sd=new P,_c={x:0,y:0};function qp(){return gc.set(J.x,J.y,Be(J.x,Math.min(J.y,it))+.02).project(xn),_c.x=(gc.x+1)/2*innerWidth,_c.y=(1-gc.y)/2*innerHeight,_c}function Ph(n,e,t,i){const r=F[n];return i.set(e,t,Be(e,Math.min(t,it))+(r.hand?In.handLift:In.footLift)),di(i,r.hand?.05:.056)}function vc(n,e,t){const i=dr(n);if(i[n]=Ph(n,e,t,sd),!Gr(i,Ee.P).ok)return!1;const r=ve.mirror&&(n==="lf"||n==="rf")?Tp.pose:null;if(r){const s=n==="lf"?r.lHip:r.rHip;if(s&&s.distanceTo(sd)>kt.TH+kt.SH-.02)return!1}return!0}function dS(n){if(vc(n,J.x,J.y)){J.lx=J.x,J.ly=J.y;return}const e=Bi(n,Ft),t=e.x,i=e.y;if(!vc(n,t,i))return;let r=0,s=1;for(let o=0;o<7;o++){const a=(r+s)/2;vc(n,t+(J.x-t)*a,i+(J.y-i)*a)?r=a:s=a}J.lx=t+(J.x-t)*r,J.ly=i+(J.y-i)*r}function Yp(n){if(J.active&&J.limb===n)return;const e=F[n];J.active=!0,J.limb=n,J.x=J.lx=e.eff.x,J.y=J.ly=e.eff.y,J.vx=J.vy=0,Ph(n,J.lx,J.ly,J.p)}function $p(n,e,t){J.x=lt(e,-10,10),J.y=lt(t,-.2,it+.35);const i=J.x,r=J.y;dS(n),J.x=J.lx,J.y=J.ly;const s=ve.mirror?Oh(J.x,J.y):(()=>{const o=qp();return Vr(o.x,o.y)})();if(rt.live=!1,rt.pending=!1,s){if(ve.mirror){const o=Ni.limb===n&&performance.now()-Ni.at<700;th(s,{ok:o&&Ni.ok,why:o?Ni.why:""}),rt.pending=!o}else th(s,Xs(n,s));rt.live=!0}return Ph(n,J.lx,J.ly,J.p),Math.hypot(J.lx-i,J.ly-r)<.01}function Dh(n,e,t){return C.state!=="climb"||F[n].anim?!1:(Yp(n),J.src="pointer",$p(n,e,t))}const Uh=n=>J.active&&J.limb===n&&!F[n].anim;function Ih(n){if(!Uh(n))return;if(ve.mirror&&(n==="lf"||n==="rf")){for(const t of Eh)t(n,J.x,J.y);Gt(null);return}const e=qp();sm(n,e.x,e.y)}const jp=n=>{const e=n.target;return!!e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA")};function od(){const n=document.activeElement;n&&n.tagName==="BUTTON"&&n.blur()}function pS(){addEventListener("keydown",n=>{if(jp(n))return;un.fine=n.shiftKey;const e=rd[n.key];if(e){un[e]=!0,n.preventDefault(),od();return}if((n.key==="Enter"||n.key===" ")&&C.state==="climb"){if(n.preventDefault(),od(),n.repeat)return;if(C.clipMode){Wh(Qe.x,Qe.y);return}if(!C.selected)return;Ih(C.selected)}}),addEventListener("keyup",n=>{un.fine=n.shiftKey;const e=rd[n.key];e&&(un[e]=!1)}),addEventListener("blur",()=>{un.up=un.down=un.left=un.right=un.fine=!1})}const ji={x:0,y:0};function mS(n,e,t,i){if(i&&(Qe.kb=!0),!Qe.kb){ji.x=ji.y=0;return}const r=Math.hypot(e,t)||1,s=un.fine?In.fineSpeed:In.speed,o=1-Math.exp(-n*(i?In.accel:In.decel));ji.x+=(e/r*s-ji.x)*o,ji.y+=(t/r*s-ji.y)*o;const a=Ft.chest.x,l=Ft.chest.y+.2;let c=Qe.x+ji.x*n,h=Qe.y+ji.y*n;const d=c-a,u=h-l,m=Math.hypot(d,u),g=1.3;m>g&&(c=a+d/m*g,h=l+u/m*g),Qe.x=c,Qe.y=lt(h,.2,it-.05);const _=xl(Qe.x,Qe.y);Qe.ok=_.ok,Qe.why=_.why,Qe.live=!0,Qe.point.set(Qe.x,Qe.y,Be(Qe.x,Math.min(Qe.y,it))+.03)}function gS(n){const e=(un.right?1:0)-(un.left?1:0),t=(un.up?1:0)-(un.down?1:0),i=e!==0||t!==0,r=C.selected;if(Vc.d=0,C.state==="climb"&&C.clipMode){Ua(),mS(n,e,t,i);return}if(C.state!=="climb"||!r||F[r].anim){J.active=!1,J.limb=null;const h=C.state==="climb"&&!r&&e!==0&&!!mi();ve.mirror?Vc.d=h?Math.sign(e):0:ve.limbs!=="hands"&&(h?Bh(e,n):Ua());const d=h&&ve.limbs!=="hands";if(i&&C.state!=="title"){const u=un.fine?.35:1;d||(Ne.yaw=lt(Ne.yaw-e*In.lookSpeed*u*n,-1.1,1.1)),Ne.look=lt(Ne.look+t*In.lookSpeed*3*u*n,-6,9)}return}if(Ua(),J.limb!==r&&(J.active=!1),i&&J.src!=="keys"&&(J.src="keys",J.vx=J.vy=0),i&&Yp(r),!J.active||J.src!=="keys")return;const s=Math.hypot(e,t)||1,o=un.fine?In.fineSpeed:In.speed,a=1-Math.exp(-n*(i?In.accel:In.decel));J.vx+=(e/s*o-J.vx)*a,J.vy+=(t/s*o-J.vy)*a;const l=J.lx,c=J.ly;$p(r,J.lx+J.vx*n,J.ly+J.vy*n),n>0&&i&&(J.vx=(J.lx-l)/n,J.vy=(J.ly-c)/n)}const ks=n=>n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Qi=(n,e)=>{Y(n).style.display=e?"":"none"},_S=()=>N.mode==="collab"?Bt.lanes*2:Bt.maxPlayers,ad=new Map;async function ld(n,e,t){try{if(await navigator.clipboard.writeText(n),Fe(`${e} copied`,"good"),t){const i=t.dataset.label||t.textContent||"";t.dataset.label=i,t.textContent="Copied ✓",t.classList.add("copied"),clearTimeout(ad.get(t)),ad.set(t,window.setTimeout(()=>{t.textContent=i,t.classList.remove("copied")},3e3))}}catch{const i=Y("roomLink");i.value=n,i.select(),Fe("Press Ctrl+C / ⌘C to copy")}}function Kp(){const n=Y("roomList"),e=N.status==="in";if(n.style.display=e?"":"none",!e)return;const t=li.watch;Y("roomListRows").innerHTML=Vp().map(i=>{const r=i.you?!t:t===i.id||N.mode==="collab"&&!!t&&Sn(t)===i.char&&!i.you,s=i.mode==="topout"?"🏁":i.mode==="title"?"…":`${i.h.toFixed(1)} m`;return`<button data-id="${i.id}" class="${r?"on":""}" title="${i.you?"Back to your climb":"Watch "+ks(i.label)}"><i style="background:${vi(i.char)}"></i><span class="n">${ks(i.label)}</span><span class="h">${s}</span><kbd>${i.char+1}</kbd></button>`}).join("")}const cd=n=>n+(n===1?"st":n===2?"nd":n===3?"rd":"th"),vS=["🥇","🥈","🥉"];let hd=0,fd=!1;function xS(){const n=N.status==="in"?Qy():[],e=Y("winRoom"),t=n.length>1||N.status==="in"&&N.mode==="collab"&&n.length===1;if(e.style.display=t?"":"none",!t){Y("winTitle").textContent="Congratulations!",Y("winSub").textContent="You reached the top of the climb";return}const i=n.find(o=>o.you),r=n.length,s=N.name?"“"+N.name+"”":"room "+N.code;r===1?(Y("winTitle").textContent="Top out together! 🤝",Y("winSub").textContent=`${on(i.char)} in ${s}`):(Y("winTitle").textContent=i.place===1?N.mode==="collab"?"Your team is first! 🏆":"First to the top! 🏆":"You reached the top!",Y("winSub").textContent=`${i.place?cd(i.place):"—"} of ${r} in ${s}`),e.innerHTML=n.map(o=>{const a=o.topped?"🏁 Reached the top":`${o.pct}% up · ${o.ledges===0?"below ledge 1":o.ledges===1?"past ledge 1":"past both ledges"}`,l=o.topped?vS[o.place-1]??cd(o.place):"…",c=o.you?N.mode==="collab"?`You (${on(o.char)})`:"You":on(o.char);return`<div class="wr${o.you?" me":""}"><span class="wb">${l}</span><i style="background:${vi(o.char)}"></i><span class="wn">${ks(c)}</span><span class="ws">${a}</span><span class="wbar"><b style="width:${o.topped?100:o.pct}%;background:${vi(o.char)}"></b></span></div>`}).join("")}let xc=null,ud="";function MS(){const n=Y("watchBanner");if(n.style.display!=="none"){const o=Y("hint"),a=o.style.visibility==="hidden"?null:o.getBoundingClientRect().top;n.style.bottom=a==null||!o.textContent?"":`${Math.round(innerHeight-a+10)}px`}const e=!Y("win").classList.contains("hidden");e&&(!fd||(hd=(hd+1)%15)===0)&&xS(),fd=e;const t=`${li.watch}|${ve.ready}|${ve.waitMsg}`;if(t===ud)return;ud=t,xc=li.watch,Kp();const i=Y("watchBanner"),r=xc?N.remotes.get(xc):null,s=N.status==="in"&&!ve.ready;i.style.display=r||s?"":"none",Y("hint").style.visibility=r?"hidden":"",r?i.innerHTML=`👁 Watching <b style="color:${vi(Sn(r.info.id))}">${ks(on(Sn(r.info.id)))}</b><button id="btnBackToMe">Back to me${Dn?"":` (${Sn("")+1})`}</button>`:s&&(i.innerHTML=`⏳ ${ks(ve.waitMsg)}<button id="btnOpenSpots">Selections</button>`)}function yS(n){if(N.status!=="in")return;if(n===Sn("")){Ka(null);return}const e=[...N.remotes.values()].find(t=>Sn(t.info.id)===n&&t.target);e&&Ka(e.info.id)}let Un=-1,Jn=null,oi=null;const Mc=n=>{Qi("spotStep1",n===1),Qi("spotStep2",n===2),Qi("spotView",n===3)};function Za(n){const e={};for(const[t,i]of Object.entries(N.roles))i&&i.char===n&&(e[i.role]=t);return e}const Co=n=>!!n&&n===N.myId;function SS(){const n=Bp();Y("spotClimbers").innerHTML=Array.from({length:n},(e,t)=>{const i=Za(t),r=["hands","feet"].filter(o=>!i[o]||Co(i[o])),s=o=>Co(i[o])?"you (not confirmed)":i[o]?"taken":"free";return`<button class="sclimb" data-char="${t}" ${r.length?"":"disabled"}><i style="background:${vi(t)}"></i><span class="st"><b>${on(t)}</b><span>✋ Hands: ${s("hands")} · 🦶 Feet: ${s("feet")}</span></span><span class="go">${r.length?"›":"Full"}</span></button>`}).join("")}function Zp(){const n=Za(Un);Y("spotRoleTitle").innerHTML=`<i class="dot" style="background:${vi(Un)}"></i>${on(Un)}: hands or feet?`;const e=(t,i,r,s)=>{const o=!!n[t]&&!Co(n[t]);return`<button class="srole${Jn===t?" on":""}" data-role="${t}" ${o?"disabled":""}><span class="ri2">${i}</span><span class="st"><b>${r}</b><span>${o?"Taken":s}</span></span></button>`};Y("spotRoles").innerHTML=e("hands","✋","Hands","Q / E to move the hands · clips · chalk")+e("feet","🦶","Feet","A / D to move the feet"),Y("spotConfirm").disabled=!Jn||!!oi,Y("spotConfirm").textContent=oi?"Confirming…":"Confirm"}function ES(){const n=Bp(),e=Qt();Y("spotViewLead").textContent=e?`You're the ${e.role==="hands"?"Hands":"Feet"} of ${on(e.char)}. Your climber is fixed; you can swap hands and feet with your partner.`:"";const t=Y("spotSwitch");if(t.style.display=e?"":"none",e){const i=e.role==="hands"?"feet":"hands",r=!!Za(e.char)[i];t.innerHTML=`🔄 Switch to ${i==="hands"?"✋ Hands":"🦶 Feet"}<small>${r?"asks your partner to swap":"free: switch now"}</small>`}Y("spotTable").innerHTML=Array.from({length:n},(i,r)=>{const s=Za(r),o=a=>`<span class="${Co(s[a])?"me":s[a]?"taken":"free"}">${a==="hands"?"✋ Hands":"🦶 Feet"}<small>${Co(s[a])?"You":s[a]?"Taken":"Waiting for someone"}</small></span>`;return`<div class="srow"><span class="sname"><i style="background:${vi(r)}"></i>${on(r)}</span>${o("hands")}${o("feet")}</div>`}).join("")}function xs(){if(N.spotLocked){Mc(3),ES();return}Un>=0?(Mc(2),Zp()):(Mc(1),SS())}const ya=()=>{N.mode!=="collab"||N.status!=="in"||(N.spotLocked||(Un=-1,Jn=null,oi=null),xs(),Y("spotPanel").classList.remove("hidden"))},yc=()=>{Y("spotPanel").classList.add("hidden"),N.createdHere&&N.spotLocked&&!dd&&(dd=!0,Y("roomPanel").classList.remove("hidden"),Ar())};let dd=!1;function Jp(){const n=Qt();oi&&n&&n.char===oi.char&&n.role===oi.role&&(oi=null,qy(),Fe(`You're the ${n.role==="hands"?"Hands":"Feet"} of ${on(n.char)} ✓`,"good"))}function bS(){const n=Y("mySpotBadge"),e=N.status==="in"&&N.mode==="collab"?Qt():null;n.style.display=e?"":"none",e&&(n.innerHTML=`<i style="background:${vi(e.char)}"></i><span>${on(e.char)} · ${e.role==="hands"?"✋ Hands":"🦶 Feet"}</span>${N.spotLocked?"":"<em>choose</em>"}`)}function Ar(){Kp(),bS(),oi&&Jp(),Y("spotPanel").classList.contains("hidden")||xs();const n=N.status,e=n==="in",t=n==="off"&&Y("roomModes").dataset.on==="1";Qi("roomOff",n==="off"&&!t),Qi("roomModes",t),Qi("roomBusy",n==="connecting"),Qi("roomOn",e),Y("roomBusy").textContent=N.code?`Joining room ${N.code}…`:"Setting up the room wall…",Y("roomErr").textContent=n==="off"?N.error:"",Y("roomTitle").textContent=e?`👥 ${N.name||"Room "+N.code}`:"👥 Climb together",Y("roomLead").style.display=e||t?"none":"";const i=N.remotes.size+1,r=Y("roomCount");r.textContent=e?String(i):"",r.style.display=e?"":"none",Y("roomBtnTxt").textContent=e?`Room ${N.code}`:n==="connecting"?"Connecting…":"Create Room",Y("btnRoom").classList.toggle("on",e),e&&(Y("roomCode").textContent=N.code,Y("roomLink").value=$a(),Y("roomCountTxt").textContent=`${i} / ${_S()} ${N.mode==="collab"?"people":"climbers"}`,Y("roomModeTxt").textContent=N.mode==="collab"?`🤝 Collaborative · you're ${Qt()?.role==="feet"?"the Feet":"the Hands"} of ${on(Sn(""))}`:"🏁 Competitive",Qi("btnChangeSpot",N.mode==="collab"),Y("btnChangeSpot").textContent=N.spotLocked?"Selections":"Choose climber",Y("roomPlayers").innerHTML=Vp().map(s=>{const o=s.you?"":s.mode==="topout"?"🏁 top":s.mode==="falling"?"falling":s.mode==="title"?"getting ready":`${s.h.toFixed(1)} m`;return`<div class="prow"><i style="background:${vi(s.char)}"></i><span class="pn">${ks(s.label)}</span>${s.you?"<em>you</em>":""}<span class="ph">${o}</span></div>`}).join(""))}function TS(){const n=Y("roomPanel"),e=Y("roomNameIn"),t=Y("roomCodeIn"),i=Y("roomModes"),r=()=>{n.classList.remove("hidden"),Ar()},s=()=>{n.classList.add("hidden"),i.dataset.on="",Ar()};Y("btnRoom").addEventListener("click",r),Y("roomClose").addEventListener("click",s),n.addEventListener("pointerdown",u=>{u.target===n&&s()});const o=()=>{i.dataset.on="1",Ar()};Y("btnCreateRoom").addEventListener("click",o),e.addEventListener("keydown",u=>{u.key==="Enter"&&o()}),Y("btnModeBack").addEventListener("click",()=>{i.dataset.on="",Ar()}),i.addEventListener("click",u=>{const m=u.target,g=m.closest(".mhelp"),_=m.closest(".mpick");if(g){const f=g.closest(".modecard").classList.toggle("open");g.setAttribute("aria-expanded",String(f));return}_&&(i.dataset.on="",Np(e.value,_.dataset.mode))});const a=()=>Kc(t.value);Y("btnJoinRoom").addEventListener("click",a),t.addEventListener("input",()=>{t.value=Pp(t.value)}),t.addEventListener("keydown",u=>{u.key==="Enter"&&a()}),Y("btnCopyCode").addEventListener("click",()=>ld(N.code,"Room code",Y("btnCopyCode"))),Y("btnCopyLink").addEventListener("click",()=>ld($a(),"Link",Y("btnCopyLink")));const l=Y("btnShareRoom");navigator.share||(l.style.display="none"),l.addEventListener("click",()=>{navigator.share?.({title:"Rockclimber",text:`Climb with me! Room ${N.code}`,url:$a()}).catch(()=>{})}),Y("btnLeaveRoom").addEventListener("click",()=>Ro()),Y("btnChangeSpot").addEventListener("click",()=>{s(),ya()}),Y("mySpotBadge").addEventListener("click",ya),Y("spotClimbers").addEventListener("click",u=>{const m=u.target.closest("button");if(!m||m.disabled)return;Un=Number(m.dataset.char);const g=Qt();Jn=g&&g.char===Un?g.role:null,xs()}),Y("spotRoles").addEventListener("click",u=>{const m=u.target.closest("button");!m||m.disabled||(Jn=m.dataset.role,Zp())}),Y("spotBack").addEventListener("click",()=>{Un=-1,Jn=null,oi=null,xs()}),Y("spotConfirm").addEventListener("click",()=>{if(Un<0||!Jn)return;const u=Qt();oi={char:Un,role:Jn},u&&u.char===Un&&u.role===Jn?Jp():Xy(Un,Jn),xs()}),zp.push(()=>{oi=null,Un=-1,Jn=null,xs()}),Y("spotViewDone").addEventListener("click",yc),Y("spotSwitch").addEventListener("click",()=>{Yy()});let c="";Op.push(u=>{const m=Qt();m&&(c=u,Y("swapAskText").textContent=`Your partner on ${on(m.char)} wants to swap: you'd take the ${m.role==="hands"?"feet (A / D)":"hands (Q / E, clips, chalk)"}.`,Y("swapAsk").classList.remove("hidden"))}),Y("swapYes").addEventListener("click",()=>{Y("swapAsk").classList.add("hidden"),$u(c,!0)}),Y("swapNo").addEventListener("click",()=>{Y("swapAsk").classList.add("hidden"),$u(c,!1)});let h=0;const d=()=>{Y("restartAsk").classList.add("hidden"),clearTimeout(h)};Ch.push(u=>{if(!u){d();return}Y("restartAsk").classList.remove("hidden"),clearTimeout(h),h=window.setTimeout(()=>{Y("restartAsk").classList.contains("hidden")||d()},2e4)}),Y("restartYes").addEventListener("click",()=>{d(),ja(!0)}),Y("restartNo").addEventListener("click",()=>{d(),ja(!1)}),Y("spotClose").addEventListener("click",yc),Hp.push(()=>{N.mode==="collab"&&!N.spotLocked&&(n.classList.add("hidden"),ya())}),addEventListener("keydown",u=>{u.key==="Escape"&&(Y("spotPanel").classList.contains("hidden")?n.classList.contains("hidden")||(s(),u.stopImmediatePropagation()):(yc(),u.stopImmediatePropagation()))},!0),Wy(Ar),Y("roomListRows").addEventListener("click",u=>{const m=u.target.closest("button");m&&(Ka(m.dataset.id||null),m.blur())}),Y("watchBanner").addEventListener("click",u=>{const m=u.target.id;m==="btnBackToMe"&&Ka(null),m==="btnOpenSpots"&&ya()}),Ar(),new URLSearchParams(location.search).has("create")&&r()}const Qp="rockclimber.seenIntro",Ja="rockclimber.progress.v1",em=()=>`${ur.seed}|${Eo}|${Nt}|${Jt.length}`,Nh=n=>{try{return localStorage.getItem(n)}catch{return null}},Fh=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}},wS=()=>Nh(Qp)==="1",AS=()=>Fh(Qp,"1"),pd=n=>{const e={};for(const t of Object.keys(n.holds))e[t]=n.holds[t].id;return{h:e,P:[n.P.x,n.P.y,n.P.z]}};function md(n){const e={};for(const t of Object.keys(n.h)){const i=Jt[n.h[t]];if(!i)return null;e[t]=i}return{holds:e,P:Ee.P.clone().set(n.P[0],n.P[1],n.P[2])}}let gd=0;function RS(n){if(C.state==="topout"){Nh(Ja)&&Fh(Ja,null);return}(gd+=n)<1||(gd=0,tm())}function tm(){if(C.state!=="climb")return;const n=um();if(!n)return;const e={wall:em(),stance:pd(n),clips:Nt>1?[]:Pt.map(t=>({x:t.x,y:t.y,by:t.by,st:t.stance?pd(t.stance):null})),moves:C.moves,falls:C.falls,time:C.time,best:C.best,chalk:C.chalk,checkpoint:C.checkpoint,checkpointX:C.checkpointX,wait:C.clipCooldown,grip:[F.lh.grip,F.rh.grip]};Fh(Ja,JSON.stringify(e))}function CS(){let n;try{n=JSON.parse(Nh(Ja)||"null")}catch{return!1}if(!n||n.wall!==em())return!1;const e=md(n.stance);if(!e)return!1;if(Nt===1)for(const t of n.clips)Mh(t.x,t.y,t.st?md(t.st):null,t.by);return Ws(e.holds,e.P),F.lh.grip=n.grip[0],F.rh.grip=n.grip[1],Object.assign(C,{moves:n.moves,falls:n.falls,time:n.time,best:n.best,chalk:n.chalk,checkpoint:n.checkpoint,checkpointX:n.checkpointX,clipCooldown:n.wait,started:n.moves>0}),!0}const LS={q:"lh",e:"rh",a:"lf",d:"rf"};let As=null,at=null,ms=null;const Zn=new Map,PS=()=>!!(at&&at.dragging),Sa=new P;function DS(n){return Sa.copy(n).project(xn),{x:(Sa.x+1)/2*innerWidth,y:(1-Sa.y)/2*innerHeight,z:Sa.z}}function La(n,e,t=Dn?46:32,i=null){let r=null,s=t;for(const o of ut){if(F[o].anim||o===i)continue;const a=DS(F[o].eff);if(a.z>1)continue;const l=Math.hypot(a.x-n,a.y-e);l<s&&(s=l,r=o)}return r?{id:r,d:s}:null}const nm=n=>!n.ground&&!(n.hold&&Fs.has(n.hold.type))&&n.point.y<it;function US(n){const e=xl(n.point.x,n.point.y,nm(n));Qe.x=n.point.x,Qe.y=n.point.y,Qe.ok=e.ok,Qe.why=e.why,Qe.live=!0,Qe.point.copy(n.point).addScaledVector(cl(n.point.x,n.point.y,rm),.03)}function IS(n,e){const t=Vr(n,e);if(!t){Fe("Point at the rock","bad");return}US(t),Wh(t.point.x,t.point.y,nm(t))}const Qa=new kM,_d=new Ie;let Rs=null;function Vr(n,e){return Rs=Rs||[ct.face,ct.lip,ct.ground,...xh,...ul],_d.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Qa.setFromCamera(_d,xn),im(Qa.intersectObjects(Rs,!1)[0])}const vd=new P,NS=new P(0,0,-1);function Oh(n,e){if(Rs=Rs||[ct.face,ct.lip,ct.ground,...xh,...ul],e<.12){const t=new P(n,.02,Be(n,0)+.3);return{point:t,hold:Aa("ground",t,.6),ground:!0}}return vd.set(n,e,Be(n,Math.min(e,it-.001))+1.2),Qa.set(vd,NS),im(Qa.intersectObjects(Rs,!1)[0])}function im(n){if(!n)return null;const e=n.object,t=n.point.clone();return e.userData.hold?{point:t,hold:e.userData.hold}:e.userData.ledgeY!=null?{point:t,hold:Aa("ledge",t,.45)}:e===ct.lip?{point:t,hold:t.y>it-.25?Aa("top",t,.5):null}:e===ct.ground?{point:t,hold:Aa("ground",t,.6),ground:!0}:{point:t,hold:null}}const rm=new P;function th(n,e,t=0){rt.ok=e.ok,rt.why=e.why||"",rt.point.copy(n.point).addScaledVector(cl(n.point.x,n.point.y,rm),.03),t&&(rt.flash=t)}function sm(n,e,t){const i=Vr(e,t),r=Xs(n,i);if(r.ok){rt.flash=0,Gh(n,r.hold);return}i&&th(i,r,1.1),Fe(r.why,"bad")}function FS(n,e){if(C.state!=="climb")return;if(C.clipMode){IS(n,e);return}const t=C.selected;if(!t){const a=La(n,e);a&&Gt(a.id);return}const i=La(n,e,void 0,t);if(i&&i.d<28){Gt(i.id);return}const r=La(n,e);if(!Uh(t)&&r&&r.id===t&&r.d<22){Gt(null);return}const s=Vr(n,e);if(!s)return;Dh(t,s.point.x,s.point.y)?Ih(t):Fe("Out of reach: the hand/foot stops at the edge of its reach","bad")}function OS(){if(rt.live=!1,C.clipMode||J.active&&J.src==="keys")return;const n=C.selected;if(n&&Uh(n)&&(rt.live=!0),As&&C.state==="climb"&&n&&!F[n].anim&&!(at&&!at.dragging)){const e=Vr(As.x,As.y);e&&Dh(n,e.point.x,e.point.y)}}function Pa(){Y("win").classList.add("hidden"),Hy(),zh(),C.state="climb"}function kS(){const n=t=>t.pointerType==="mouse";Xi.addEventListener("pointerdown",t=>{if(n(t))return;if(Xi.setPointerCapture(t.pointerId),Zn.set(t.pointerId,{x:t.clientX,y:t.clientY}),Zn.size===2){const[r,s]=[...Zn.values()];ms={d:Math.hypot(r.x-s.x,r.y-s.y),zoom:Ne.zoom},at=null;return}const i=C.state==="climb"&&!C.clipMode?La(t.clientX,t.clientY):null;at={x:t.clientX,y:t.clientY,lx:t.clientX,ly:t.clientY,t:performance.now(),limb:i?i.id:null,moved:!1,dragging:!1}}),Xi.addEventListener("pointerleave",()=>{Zn.size||(As=null)}),Xi.addEventListener("pointermove",t=>{if(n(t)||!Zn.has(t.pointerId))return;if(Zn.set(t.pointerId,{x:t.clientX,y:t.clientY}),ms&&Zn.size===2){const[s,o]=[...Zn.values()];Ne.zoom=lt(ms.zoom*ms.d/Math.max(20,Math.hypot(s.x-o.x,s.y-o.y)),.45,2.6);return}if(!at)return;const i=t.clientX-at.lx,r=t.clientY-at.ly;Math.hypot(t.clientX-at.x,t.clientY-at.y)>10&&(at.moved=!0),at.limb&&at.moved&&!at.dragging&&(at.dragging=!0,C.selected!==at.limb&&Gt(at.limb)),at.dragging&&(As={x:t.clientX,y:t.clientY},J.src="pointer"),!at.limb&&at.moved&&C.state!=="title"&&(Ne.yaw=lt(Ne.yaw-i*.005,-1.1,1.1),Ne.look=lt(Ne.look+r*.012,-6,9)),at.lx=t.clientX,at.ly=t.clientY});const e=t=>{if(!n(t)&&(Zn.delete(t.pointerId),Zn.size<2&&(ms=null),!!at)){if(at.dragging&&at.limb&&C.selected===at.limb){const i=Vr(t.clientX,t.clientY);i&&Dh(at.limb,i.point.x,i.point.y),Ih(at.limb)}else!at.moved&&performance.now()-at.t<600&&FS(t.clientX,t.clientY);at=null,As=null}};Xi.addEventListener("pointerup",e),Xi.addEventListener("pointercancel",t=>{Zn.delete(t.pointerId),at=null,ms=null}),Xi.addEventListener("wheel",t=>t.preventDefault(),{passive:!1}),Xi.addEventListener("contextmenu",t=>t.preventDefault());for(const t of document.querySelectorAll("#limbPad button"))t.addEventListener("click",()=>{const i=t.dataset.l;C.state!=="climb"||F[i].anim||Gt(C.selected===i?null:i)});Y("btnChalk").addEventListener("click",ih),Y("btnFocus").addEventListener("click",()=>{document.body.classList.add("focus");const t=document.documentElement;try{t.requestFullscreen?t.requestFullscreen().catch(()=>{}):t.webkitRequestFullscreen?.()}catch{}}),Y("btnUnfocus").addEventListener("click",()=>{document.body.classList.remove("focus");try{document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}catch{}}),Y("btnLetGo").addEventListener("click",()=>{C.selected&&nh(C.selected)}),Y("btnClip").addEventListener("click",()=>co()),Y("btnCam").addEventListener("click",id),Y("btnHelp").addEventListener("click",()=>{Y("title").classList.remove("hidden"),Y("btnStart").textContent=C.state==="title"?"Start climbing":"Resume"}),Y("btnRestart").addEventListener("click",()=>{C.state==="title"||Wc.ask?.()||(Pa(),Fe("New attempt","good"))}),Y("btnStart").addEventListener("click",()=>{Y("title").classList.add("hidden"),AS(),C.state==="title"&&(Pa(),Ne.pos.set(0,3,9))}),Y("btnAgain").addEventListener("click",()=>{Wc.ask?.()||Pa()}),addEventListener("keydown",t=>{if(jp(t))return;const i=LS[t.key.toLowerCase()];if(i){const r=i;C.state==="climb"&&!F[r].anim&&(C.clipMode&&co(!1),Gt(C.selected===r?null:r))}else t.key==="Escape"?C.clipMode?co(!1):Gt(null):t.key==="c"||t.key==="C"?ih():(t.key==="x"||t.key==="X")&&C.selected?nh(C.selected):(t.key==="b"||t.key==="B")&&!t.repeat?co():t.key==="r"||t.key==="R"?id():t.key==="h"||t.key==="H"?Y("btnHelp").click():t.key>="1"&&t.key<="4"&&!t.repeat?yS(Number(t.key)-1):t.key==="+"||t.key==="="?Ne.zoom=lt(Ne.zoom/1.12,.45,2.6):(t.key==="-"||t.key==="_")&&(Ne.zoom=lt(Ne.zoom*1.12,.45,2.6))})}const Y=n=>document.getElementById(n);let Fr=0;function kh(n){const e=Math.ceil(n);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}const Ms=[];function om(n,e,t){const i=Y("toast");i.textContent=n,i.className="show "+e,Fr=t}function Fe(n,e=""){const t=Y("toast");if(Fr<=0||t.textContent===n){om(n,e,1.6);return}Ms.some(i=>i.msg===n)||(Ms.push({msg:n,kind:e}),Ms.length>3&&Ms.shift(),Fr>.9&&(Fr=.9))}function Wr(n,e=""){Fe(n,e),Sh.send?.(n,e)}function BS(n){const e=Math.floor(n/60),t=n-e*60;return e+":"+(t<10?"0":"")+t.toFixed(1)}function zS(n){return n=Math.floor(n),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}const am=n=>n>55?"#5be39a":n>25?"#ffc44d":"#ff5a4f";function lm(n){Y("fade").style.opacity=String(n)}function HS(n){for(const e of document.querySelectorAll("#limbPad button"))e.classList.toggle("sel",e.dataset.l===n)}function GS(n,e,t){Y("wTime").textContent=zS(n),Y("wMoves").textContent=String(e),Y("wFalls").textContent=String(t),Y("win").classList.remove("hidden")}function VS(){Y("mk1").style.bottom=_i[0]/it*100+"%",Y("mk2").style.bottom=_i[1]/it*100+"%"}let Sc=0;function WS(n){if(Fr>0&&(Fr-=n,Fr<=0)){const l=Ms.shift();l?om(l.msg,l.kind,Ms.length?1.1:1.6):Y("toast").classList.remove("show")}if(Sc+=n,Sc<.05)return;Sc=0;const e=C.state==="falling"&&jt.rag?Math.max(0,jt.rag.p.pelvis.y-.88):Math.max(0,Ee.P.y-.88);Y("height").innerHTML=e.toFixed(1)+"<span>m</span>",Y("timer").textContent=BS(C.time),Y("movesTxt").textContent=C.moves+" moves",Y("fallsTxt").textContent=C.falls+(C.falls===1?" fall":" falls"),Y("progDot").style.bottom=lt(e/(it-.2),0,1)*100+"%",Y("progFill").style.height=lt(C.best/(it-.2),0,1)*100+"%";for(const[l,c]of[["lh","gL"],["rh","gR"]]){const h=F[l].grip;Y(c).style.width=h+"%",Y(c).style.background=am(h)}Y("chalkN").textContent=String(C.chalk),Y("hud").style.opacity=C.celebrateT>=0?"0":"1",Y("btnChalk").disabled=C.chalk<=0||C.state!=="climb";const t=C.selected?F[C.selected]:null;Y("btnLetGo").disabled=C.state!=="climb"||!t||!t.hand||!t.hold||!!t.anim;const i=Y("btnClip"),r=C.clipCooldown>0;i.disabled=C.state!=="climb"||r,i.classList.toggle("loading",r),i.classList.toggle("active",C.clipMode),i.style.setProperty("--fill",(r?(1-C.clipCooldown/po.cooldown)*100:100)+"%"),Y("clipTxt").textContent=r?`Rope ${kh(C.clipCooldown)}`:C.clipMode?"Cancel":"Clip bolt";for(const l of document.querySelectorAll("#limbPad button"))l.classList.toggle("busy",!!F[l.dataset.l].anim);Y("vignette").style.opacity=String(C.state==="climb"?lt((30-Math.min(F.lh.grip,F.rh.grip))/30,0,1):0);let s="",o=!1;if(C.state==="climb"){const l=C.selected;C.clipMode?Qe.live&&!Qe.ok?(o=!0,s="✕ "+Qe.why):s=Dn?Qe.live?"Tap to clip here · Esc to cancel":"Tap the rock to place your clip":"Arrows move the clip · Enter places it · Esc cancels":l?(s=Dn?`${F[l].name}: drag it, or tap the rock where it should go`:`${F[l].name}: arrows move it · Enter grabs · Esc puts it back`,rt.live&&rt.pending?s="Checking that spot with your partner…":(rt.live||rt.flash>0)&&(o=!rt.ok,s=rt.ok?PS()?"Release to place":Dn?"Tap here to place":F[l].hand?"Enter to grab here · Esc to put it back":"Enter to place it here · Esc to put it back":"✕ "+rt.why),F[l].hold&&!vl(Bs().filter(c=>c!==l))&&(o=!0,s=`⚠ Letting go with the ${F[l].name.toLowerCase()} will make you fall`)):!Dn&&mi()&&ve.limbs==="feet"?s=`← → walk along the ${mi().type} · A or D picks a foot`:!Dn&&mi()&&C.moves>0&&ve.limbs==="all"?s=`← → walk along the ${mi().type}, or select a hand or foot to climb`:ve.limbs==="feet"?s=Dn?"Tap a foot on your climber, then tap the rock where it should go":"Press A or D to pick a foot, then the arrows to move it · Enter places it":ve.limbs==="hands"?s=Dn?"Tap a hand on your climber, then tap the rock where it should go":"Press Q or E to pick a hand, then the arrows to move it · Enter grabs":Dn?s=C.moves===0?"Tap a hand on your climber, then tap the rock where it should go":"Select a hand or foot to move it":s=C.moves===0?"Press Q or E to pick a hand, then the arrows to move it":"Q / E hands · A / D feet · arrows move · Enter grabs"}else C.state==="falling"?s=jt.rag&&jt.rag.bolt?"The rope caught you at your last clip…":"Falling…":C.state==="mantle"?s="Pulling up onto the ledge…":C.state==="topout"&&(s=C.celebrateT>=0?"":"Mantling onto the summit!");const a=Y("hint");a.textContent=s,a.classList.toggle("warn",o),a.style.opacity=s?"1":"0"}const jt={rag:null,t:0,pulled:!1},XS=[["head","chest"],["chest","pelvis"],["lSh","rSh"],["lSh","chest"],["rSh","chest"],["lSh","pelvis"],["rSh","pelvis"],["lHip","rHip"],["lHip","pelvis"],["rHip","pelvis"],["lHip","chest"],["rHip","chest"],["lSh","lEl"],["lEl","lHa"],["rSh","rEl"],["rEl","rHa"],["lHip","lKn"],["lKn","lFt"],["rHip","rKn"],["rKn","rFt"],["head","lSh"],["head","rSh"],["lSh","rHip"],["rSh","lHip"]];function cm(n,e=!1){C.state="falling",C.falls++,jt.t=0,C.clipMode=!1,jt.pulled=e,Gt(null),Wr(n||"Falling!","bad");const t={},i={};for(const a of Mn)t[a]=st[a].clone(),i[a]=st[a].clone().add(te((Math.random()-.5)*.006,.004,-.014));const r=wy(),s=te();r&&(s.copy(r.ropePt),Math.abs(s.x-t.pelvis.x)>1.2&&(s.x=t.pelvis.x+Math.sign(s.x-t.pelvis.x)*1.2,s.z=Be(s.x,s.y)+.05));const o=r?t.pelvis.distanceTo(s)+.6:0;jt.rag={p:t,q:i,links:XS.map(([a,l])=>[a,l,t[a].distanceTo(t[l])]),bolt:r,anchor:s,len:o,maxLen:o+.45};for(const a of ut)F[a].hold=null,F[a].anim=null,F[a].holdPos=null}const xd=te();function qS(n,e){const t=9.8*e*e;for(const i of Mn){const r=n.p[i],s=n.q[i],o=(r.x-s.x)*.995,a=(r.y-s.y)*.995,l=(r.z-s.z)*.995;s.copy(r),r.x+=o,r.y+=a-t,r.z+=l}for(let i=0;i<10;i++){for(const[r,s,o]of n.links){const a=n.p[r],l=n.p[s],c=xd.subVectors(l,a),h=c.length()||1e-6,d=(h-o)/h*.5;a.addScaledVector(c,d),l.addScaledVector(c,-d)}if(n.bolt){const r=n.p.pelvis,s=xd.subVectors(r,n.anchor),o=s.length();o>n.len&&(r.copy(n.anchor).addScaledVector(s,n.len/o),n.len=Math.min(n.maxLen,n.len+.0015))}for(const r of Mn){const s=n.p[r],o=n.q[r];s.y<.05&&(s.y=.05,o.x=Vn(o.x,s.x,.6),o.z=Vn(o.z,s.z,.6));for(const l of _i){const c=l+.1;s.y<c&&o.y>=c-.02&&ol(s.x)&&s.z<Be(s.x,l)+.42&&(s.y=c,o.x=Vn(o.x,s.x,.6),o.z=Vn(o.z,s.z,.6))}const a=Be(s.x,s.y)+.07;s.z<a&&(s.z=a,o.x=Vn(o.x,s.x,.3),o.y=Vn(o.y,s.y,.15))}}}function YS(n){const e=jt.rag;if(!e)return;jt.t+=n;const t=Math.max(1,Math.round(n/(1/120)));for(let i=0;i<t;i++)qS(e,n/t);for(const i of Mn)st[i].copy(e.p[i]);jt.t>ic-.5&&jt.t-n<=ic-.5&&lm(.85),jt.t>ic&&$S()}function $S(){const n=jt.rag&&jt.rag.bolt;let e=null;if(n)for(let t=Pt.indexOf(n);t>=0&&!e;t--)e=Pt[t].stance;e?Ws(e.holds,e.P):C.checkpoint!=null?zr("ledge",C.checkpoint,C.checkpointX):zr("ground",void 0,ai.x),jt.rag=null,C.state="climb",C.pumpWarned=!1,setTimeout(()=>lm(0),60),Wr("Back on the rock","good")}const Ce={t:0,y:0,front:0,start:te(),low:te(),press:te(),end:te(),lf:null,rf:null,lfAt:te(),rfAt:te(),lfOver:te(),rfOver:te()},jS=te(),Md=te(),el=te();function KS(n){C.state="mantle",Ce.t=0,Ce.y=n,Gt(null);const e=(F.lh.hold.x+F.rh.hold.x)/2;Ce.lf=wo("ledge",e-Pi.stance,n),Ce.rf=wo("ledge",e+Pi.stance,n),Ce.lfAt.copy(rn(Ce.lf,"lf")),Ce.rfAt.copy(rn(Ce.rf,"rf")),Ce.front=Math.max(F.lh.hold.z,F.rh.hold.z)+.18,Ce.lfOver.copy(Ce.lfAt).add(el.set(0,.18,.32)),Ce.rfOver.copy(Ce.rfAt).add(el.set(0,.18,.32));const t=(Ce.lf.x+Ce.rf.x)/2,i=Math.max(Ee.P.z,Ce.front+.25);Ce.start.copy(Ee.P),Ce.low.set(Vn(Ee.P.x,t,.5),n-.1,i),Ce.press.set(t,n+.15,Ce.front+.22),Ce.end.copy(Gr({lh:null,rh:null,lf:Ce.lfAt,rf:Ce.rfAt},te(t,n+.85,Ce.lf.z+.4)).P),Wr("Mantling onto the ledge","good")}function ZS(n,e){const t=F[n];return e.copy(Bi(n,Ft)).add(el.set(t.side*.08,-.8,.12)),e.y<Ce.y+.1&&(e.z=Math.max(e.z,Ce.front+.12)),e}function JS(n,e,t,i){const r=n==="lf"?Ce.lfOver:Ce.rfOver,s=n==="lf"?Ce.lfAt:Ce.rfAt;return e<t?ZS(n,i):e<t+.12?i.copy(r):i.copy(s)}function QS(n,e){Ce.t+=n,C.clipCooldown>0&&(C.clipCooldown=Math.max(0,C.clipCooldown-n));const t=lt(Ce.t/Du.dur,0,1),i=jS;t<.4?i.lerpVectors(Ce.start,Ce.low,fo(t/.4)):t<.65?i.lerpVectors(Ce.low,Ce.press,fo((t-.4)/.25)):i.lerpVectors(Ce.press,Ce.end,fo((t-.65)/.35)),Ee.P.copy(i),ki(i,null,Ft,!0);for(const r of ut){const s=F[r];let o,a=12;s.hand?(o=t<.8?s.holdPos:Md.copy(Bi(r,Ft)).add(el.set(s.side*.12,-.5,.2)),a=t<.8?30:6):o=JS(r,t,r==="lf"?.4:.66,Md),s.eff.lerp(o,1-Math.exp(-n*a)),!s.hand&&s.eff.y<Ce.y+.05&&(s.eff.z=Math.max(s.eff.z,Ce.front+.08*Br(0,1,1-t)))}pl(i,null,!0);for(const r of[st.lEl,st.rEl,st.lKn,st.rKn])di(r,.07);Ce.t>=Du.dur+.15&&eE()}function eE(n){const e=[F.lh.grip,F.rh.grip];Ws({lf:Ce.lf,rf:Ce.rf},Ce.end),F.lh.grip=e[0],F.rh.grip=e[1],C.state="climb",C.checkpoint!==Ce.y&&(C.checkpoint=Ce.y,C.checkpointX=(Ce.lf.x+Ce.rf.x)/2,C.chalk=zt.chalkUses,Wr("Checkpoint! Rest on the ledge","good"))}const Da=[],tE=new ph(.035,0),nE=new pr({color:"#ffffff",transparent:!0,opacity:.9});function iE(n){for(let e=0;e<14;e++){const t=new ke(tE,nE.clone());t.position.copy(n),Da.push({m:t,v:te((Math.random()-.5)*.8,Math.random()*.6,Math.random()*.5+.1),t:0}),nt.add(t)}}function rE(n){for(let e=Da.length-1;e>=0;e--){const t=Da[e];t.t+=n,t.m.position.addScaledVector(t.v,n),t.v.multiplyScalar(.94),t.m.material.opacity=Math.max(0,.9-t.t*1.1),t.m.scale.setScalar(1+t.t*3),t.m.rotation.x+=n*4,t.t>.85&&(nt.remove(t.m),t.m.material.dispose(),Da.splice(e,1))}}function Ws(n,e){for(const t of ut){const i=F[t];i.anim=null,i.grip=100,i.hold=n[t]||null,i.holdPos=i.hold?rn(i.hold,t):null}Ee.P.copy(e),Ee.target.copy(e),ki(Ee.P,dr(),Ft);for(const t of ut){const i=F[t];i.holdPos?i.eff.copy(i.holdPos):i.eff.copy(Bi(t,Ft)).add(i.hand?te(i.side*.1,-.52,.15):te(i.side*.05,-.82,.12))}}function zr(n,e,t=0){const i=wo(n,t-Pi.stance,e),r=wo(n,t+Pi.stance,e),s=Gr({lh:null,rh:null,lf:rn(i,"lf"),rf:rn(r,"rf")},te((i.x+r.x)/2,i.y+.85,i.z+.4));Ws({lf:i,rf:r},s.P)}function mi(){const n=F.lf,e=F.rf,t=n.anim?n.anim.hold:n.hold,i=e.anim?e.anim.hold:e.hold;return!t||!i||t.type!==i.type||t.type!=="ground"&&t.type!=="ledge"||Math.abs(t.y-i.y)>.01?null:{type:t.type,y:t.y}}const Ki={on:!1,x:0};function Ua(){Ki.on=!1}function Bh(n,e){if(C.state!=="climb"||!Hh(!0))return;const t=mi();if(!t){Ki.on=!1;return}if(!Ki.on){Ki.on=!0,Ki.x=((F.lf.anim?F.lf.anim.hold:F.lf.hold).x+(F.rf.anim?F.rf.anim.hold:F.rf.hold).x)/2;for(const m of["lh","rh"])F[m].hold&&!F[m].anim&&Vh(m);Gt(null)}const i=F.lf.anim?F.lf.anim.hold:F.lf.hold,r=F.rf.anim?F.rf.anim.hold:F.rf.hold,s=(i.x+r.x)/2,o=Jt.filter(m=>m.type===t.type&&Math.abs(m.y-t.y)<.01).map(m=>m.x).sort((m,g)=>m-g);let a=0;for(let m=1;m<o.length;m++)Math.abs(o[m]-s)<Math.abs(o[a]-s)&&(a=m);let l=a,c=a;for(;l>0&&o[l]-o[l-1]<=.35;)l--;for(;c<o.length-1&&o[c+1]-o[c]<=.35;)c++;const h=o[l],d=o[c];if(Ki.x=lt(Ki.x+n*Pi.speed*e,Math.max(h+Pi.stance,s-.25),Math.min(d-Pi.stance,s+.25)),C.started=!0,F.lf.anim||F.rf.anim)return;const u=n>0?["lf","rf"]:["rf","lf"];for(const m of u){const g=F[m],_=wo(t.type,Ki.x+g.side*Pi.stance,t.y),p=m==="lf"?r:i;if(_&&_!==g.hold&&(m==="lf"?_.x<p.x-.15:_.x>p.x+.15)){g.anim={from:g.eff.clone(),hold:_,toPos:rn(_,m),t:0,dur:Pi.stepTime},g.hold=null,g.holdPos=null;return}}}function sE(n,e){const t={bar:0,jug:0,horn:0,ledge:0,rail:1,edge:1,pinch:1,pocket:2,sloper:2,chip:3,crimp:3},i=Jt.filter(o=>gp(o)&&o.type!=="top").filter(o=>o.y>n+.75&&o.y<n+1.18&&Math.abs(o.x-e)<1).sort((o,a)=>((t[o.type]??2)-(t[a.type]??2))*.3+Math.abs(o.x-e)-Math.abs(a.x-e)),r=Jt.filter(o=>_p(o)&&o.y>n-.88&&o.y<n-.38&&Math.abs(o.x-e)<.9).sort((o,a)=>Math.abs(o.x-e)-Math.abs(a.x-e)),s=te(e,n,Va(e,n));for(const o of i.slice(0,6))for(const a of i.slice(0,6))if(!(a.x<o.x||a===o&&a.use!=="match-hands"&&a.use!=="shared"||a.x-o.x>.85))for(const l of r.slice(0,5))for(const c of r.slice(0,5)){if(c.x<l.x-.05||c===l&&c.use!=="match-feet"&&c.use!=="shared"||(o===l||o===c||a===l||a===c)&&o.use!=="shared")continue;const h={lh:o,rh:a,lf:l,rf:c},d={lh:rn(o,"lh"),rh:rn(a,"rh"),lf:rn(l,"lf"),rf:rn(c,"rf")},u=Gr(d,s);if(u.ok)return Ws(h,u.P),!0}return!1}function zh(){yh(),ly(),ky(),jt.rag=null,zr("ground",void 0,ai.x),Gt(null),gl.visible=!ve.mirror,Ne.yaw=0,Ne.look=0}function hm(n,e=!1){if(!n)return!0;const t=ve.ready?ve.limbs==="hands"&&!F[n].hand?"Your partner moves the feet":ve.limbs==="feet"&&F[n].hand?"Your partner moves the hands":"":ve.waitMsg;return t&&!e&&Fe(t,"bad"),!t}function Hh(n=!1){return!ve.ready&&!n?Fe(ve.waitMsg,"bad"):ve.mirror&&!n&&Fe("Your partner (on the hands) does that","bad"),ve.ready&&!ve.mirror}function Gt(n){n&&!hm(n)||(n&&(li.watch=null),C.selected=n,rt.live=!1,HS(n))}function oE(n){const e=[];for(const t of ut){const i=F[t];(i.hold===n||i.anim&&i.anim.hold===n)&&e.push(t)}return e}const aE={top:"Get your hands over the lip first",crimp:"Too thin and sloping for a foot",sloper:"Too round for a foot: it would slide off",pinch:"Nothing to stand on: that fin is for pinching",pocket:"Too small for a foot: fingers only"};function fm(n,e){const t=F[n],i=e.use;if(t.hand&&!gp(e))return"Hands can't hold the ground";if(!t.hand&&!_p(e))return aE[e.type]??"Nothing there to stand on";if(t.hold===e)return"Already there";const r=oE(e).filter(s=>s!==n);return r.length?i==="shared"?r.length>=2?"No room for another limb":null:i==="match-hands"||i==="match-feet"?null:i==="either"?r.some(s=>F[s].hand!==t.hand)?"Hand and foot can't share that hold":"One limb at a time on that hold":"Only one hand fits on that hold":null}function Xs(n,e){const t=F[n];if(!e)return{ok:!1,why:"Pick a spot on the rock"};let i=e.hold;if(!i&&!e.ground){let o=t.hand?.14:.16;for(const a of Jt){if(!a.mesh)continue;const l=ry(a,e.point);l<o&&(o=l,i=a)}}if(!i)return t.hand?{ok:!1,why:e.ground?"Hands can't hold the ground":"Nothing to grip there"}:{ok:!1,why:e.ground?"Too far from the wall":"No foothold there"};const r=fm(n,i);if(r)return{ok:!1,why:r};const s=dr(n);return s[n]=rn(i,n),Gr(s,Ee.P).ok?{ok:!0,hold:i,at:s[n]}:{ok:!1,why:"Out of reach"}}function Bs(){return ut.filter(n=>F[n].hold&&!F[n].anim)}function vl(n){return n.some(e=>F[e].hand)?!0:n.some(e=>Fs.has(F[e].hold.type))}function Gh(n,e){const t=F[n];if(C.state!=="climb"||t.anim)return;if(ve.mirror){if(n==="lf"||n==="rf")for(const r of Eh)r(n,e.pos.x,e.pos.y);Gt(null);return}const i=Bs().filter(r=>r!==n);if(!vl(i)&&Math.max(...Bs().map(s=>F[s].hold.y),0)<1){Gc.partner?(Sh.send?.("Grab a hold with a hand first","bad"),Fe("Your partner needs a hand on first","bad")):Fe("Grab a hold with a hand first","bad");return}C.started=!0,t.anim={from:t.eff.clone(),hold:e,toPos:rn(e,n),t:0,dur:t.hand?.34:.4},t.hold=null,t.holdPos=null,C.moves++,Gt(null)}function lE(n,e){const t=F[n];if(t.anim=null,t.hold=e,t.holdPos=rn(e,n),t.hand&&e.mesh&&!e.chalked&&ay(e),t.hand&&e.type==="top"){Rp();return}if(t.hand&&e.type==="ledge"){const i=F[n==="lh"?"rh":"lh"],r=mi();if(i.hold&&i.hold.type==="ledge"&&Math.abs(i.hold.y-e.y)<.01&&!(r&&r.type==="ledge"&&Math.abs(r.y-e.y)<.01)){KS(e.y);return}}if(!t.hand&&e.type==="ledge"){const i=F[n==="lf"?"rf":"lf"];i.hold&&i.hold.type==="ledge"&&C.checkpoint!==e.y&&(C.checkpoint=e.y,C.checkpointX=(e.x+i.hold.x)/2,C.chalk=zt.chalkUses,Wr("Checkpoint! Rest on the ledge","good"))}}function Vh(n,e){const t=F[n];t.hold=null,t.holdPos=null,t.anim=null,e&&Fe(e,"bad")}function nh(n){const e=F[n];if(!(C.state!=="climb"||!e.hand||e.anim||!e.hold)){if(!vl(Bs().filter(t=>t!==n))){Fe("Can't let go: you'd fall","bad");return}Vh(n),Gt(null),Fe(`Shaking out the ${e.name.toLowerCase()}`,"good")}}function co(n=!C.clipMode){if(C.state!=="climb"){C.clipMode=!1;return}if(!(n&&!Hh())){if(n&&C.clipCooldown>0){Fe(`Next clip in ${kh(C.clipCooldown)}`,"bad");return}C.clipMode=n,n&&(li.watch=null),Qe.live=!1,n&&(Gt(null),Qe.x=Ft.chest.x,Qe.y=Ft.chest.y+.3,Qe.kb=!0)}}const Ec=te();function xl(n,e,t=!0){return t?e<po.minY?{ok:!1,why:"Too low: clip higher up"}:e>it-.2?{ok:!1,why:"Clip into the face below the lip"}:_i.some(i=>ol(n)&&Math.abs(e-i)<.3)?{ok:!1,why:"Clip into the wall, not the ledge"}:(Ec.set(n,e,Be(n,e)),Math.min(Ec.distanceTo(Ft.lSh),Ec.distanceTo(Ft.rSh))>po.reach?{ok:!1,why:"Out of reach"}:Pt.some(i=>Math.hypot(i.x-n,i.y-e)<po.minGap)?{ok:!1,why:"Too close to another clip"}:{ok:!0,why:""}):{ok:!1,why:"Clip into the rock face"}}function um(){if(C.state!=="climb")return null;const n={};for(const e of ut){const t=F[e],i=t.anim?t.anim.hold:t.hold;i&&(n[e]=i)}return Object.keys(n).length?{holds:n,P:Ee.P.clone()}:null}function Wh(n,e,t=!0){if(C.state!=="climb")return!1;if(C.clipCooldown>0)return Fe(`Next clip in ${kh(C.clipCooldown)}`,"bad"),!1;const i=xl(n,e,t);return i.ok?(Mh(n,e,um(),-1),C.clipCooldown=po.cooldown,C.clipMode=!1,Qe.live=!1,C.started=!0,Wr("Clipped ✓","good"),!0):(Fe(i.why,"bad"),!1)}function ih(){if(!(C.state!=="climb"||C.chalk<=0||!Hh())){C.chalk--;for(const n of["lh","rh"])F[n].grip=Math.min(100,F[n].grip+zt.chalkBoost),iE(F[n].eff);C.pumpWarned=!1,Fe("Chalked up","good")}}const yd={lh:{hold:null,t:0},rh:{hold:null,t:0}},cE=te();function hE(n,e,t){const i=zt.comfort,r=F[n],s=r.hold;if(!i.holds.includes(s.type)||e>i.maxDrain||!t||ut.some(d=>!F[d].hold||F[d].anim)||!["lf","rf"].every(d=>F[d].hold.y<Ee.P.y-.3))return!1;const o=cE.copy(Bi(n,Ft)),a=r.holdPos,l=a.distanceTo(o)/pp,c=a.y-o.y,h=(a.x-o.x)*r.side;return l>=i.reach[0]&&l<=i.reach[1]&&c>=i.up[0]&&c<=i.up[1]&&h<=i.side}function fE(n){const e=Bs();if(!vl(e)){cm(e.length?"No hands on the rock!":"Lost all contact!");return}const t=e.filter(_=>F[_].hand),i=e.filter(_=>!F[_].hand),r=Ee.P,s=$M(r.x,r.y);let o=0;for(const _ of i){const p=F[_].hold,f=lt((r.y-p.y-.1)/.5,0,1);o+=f*To[p.type].foot*.45}o*=lt(1-Math.max(0,s)*1.1,.25,1),o=Math.min(o,.9),t.length||(o=1);let a=1e9,l=-1e9;for(const _ of e){const p=F[_].holdPos.x;a=Math.min(a,p),l=Math.max(l,p)}const c=r.x<a?a-r.x:r.x>l?r.x-l:0,h=1+Math.max(0,c-.05)*4;Ee.sway=Vn(Ee.sway,lt((c-.05)*.6,0,.12),n*3),c>.35?(C.balanceT+=n,C.balanceT>1.2&&(Wr("Off balance! Shift your weight","bad"),C.balanceT=-3)):C.balanceT=Math.min(C.balanceT,0);const d=(1-o)*h;let u=0;const m={};for(const _ of t)m[_]=1/(.25+Math.abs(F[_].holdPos.x-r.x)),u+=m[_];for(const _ of["lh","rh"]){const p=F[_];if(p.hold&&!p.anim){const f=p.hold,x=d*m[_]/u;let v=To[f.type].hand;f.type==="sloper"&&f.y<r.y+.75&&(v*=1.6);const S=yd[_];S.hold!==f&&(S.hold=f,S.t=0),S.t+=n;const R=zt.drain*x*v,A=zt.comfort;let w=-Math.max(zt.holdMin,R);if(hE(_,R,h<=1.0001)){const U=S.t;U<A.fresh?w=A.regen:U<A.fade?w=A.regen*(1-(U-A.fresh)/(A.fade-A.fresh)):(w=-Vn(zt.holdMin,A.numbMax,lt((U-A.fade)/(A.numbFull-A.fade),0,1)),C.numbWarned||(C.numbWarned=!0,Fe(Dn?"Your hand is going numb: move it, or tap Let go to shake out":"Your hand is going numb: move it, or shake out (X)","bad")))}if(p.grip+=w*n,p.grip<=0){p.grip=0,Vh(_,(_==="lh"?"Left":"Right")+" hand pumped out!");return}}else p.grip+=zt.freeRegen*n,yd[_].hold=null;p.grip=Math.min(100,p.grip)}const g=Math.min(F.lh.grip,F.rh.grip);g<25&&!C.pumpWarned&&(C.pumpWarned=!0,Fe(Dn?"Forearms pumping! Tap Let go to shake out a hand, or chalk up":"Forearms pumping! Shake out a hand (X) or chalk up (C)","bad")),g>50&&(C.pumpWarned=!1)}const uE=te(),Sd=te();function Ed(n,e){C.clipCooldown>0&&(C.clipCooldown=Math.max(0,C.clipCooldown-n));for(const o of ut){const a=F[o];if(a.anim&&(a.anim.t+=n/a.anim.dur,a.anim.t>=1&&lE(o,a.anim.hold),C.state!=="climb"))return}if(ve.mirror||fE(n),C.state!=="climb"&&C.state!=="title")return;const t=dr(),i=J.active&&J.limb&&!F[J.limb].anim?J.limb:null;i&&(t[i]=J.p);const r=!ve.mirror&&mt.limb&&mt.limb!==i&&performance.now()<mt.until&&!F[mt.limb].anim?mt.limb:null;r&&(t[r]=mt.p),Ee.target.copy(Gr(t,Ee.P).P),Ee.P.lerp(Ee.target,1-Math.exp(-n*7)),Ee.P.z=Va(Ee.P.x,Ee.P.y);const s=Ee.P.clone();s.x+=Math.sin(e*2.2)*Ee.sway,s.y+=Math.sin(e*1.6)*.006,ki(s,t,Ft);for(const o of ut){const a=F[o];if(o===i||o===r)a.eff.lerp(o===i?J.p:mt.p,1-Math.exp(-n*In.follow)),di(a.eff,.05);else if(a.anim){const l=fo(Math.min(a.anim.t,1));a.eff.lerpVectors(a.anim.from,a.anim.toPos,l),a.eff.z+=Math.sin(Math.PI*l)*.2,a.eff.y+=Math.sin(Math.PI*l)*.05,di(a.eff,.05)}else if(a.hold)a.eff.lerp(a.holdPos,1-Math.exp(-n*25)),a.hand&&a.grip<25&&(a.eff.x+=Math.sin(e*60+a.side)*.004);else{const l=uE.copy(Bi(o,Ft)).add(a.hand?Sd.set(a.side*.12,-.5,.2):Sd.set(a.side*.05,-.82,.12));a.hand&&a.grip<95&&Bs().length>=2&&(l.x+=Math.sin(e*18)*.05),l.y=Math.max(l.y,.06),di(l,.06),a.eff.lerp(l,1-Math.exp(-n*6)),di(a.eff,.05)}}pl(s,t),C.best=Math.max(C.best,Math.max(0,Ee.P.y-.88))}const dE={ledge:.3,top:1,bar:.3,jug:.3,horn:.25,rail:.2,edge:.15,chip:.1,pinch:.1,pocket:.05,sloper:-.05,crimp:-.1},bd=1.1;function Tt(n){return F[n].hold}function pE(n,e){const t=F[n];t.anim=null,t.hold=e,t.holdPos=e?rn(e,n):null,t.holdPos&&t.eff.copy(t.holdPos)}function Ia(){Ee.P.copy(Gr(dr(),Ee.P).P),ki(Ee.P,dr(),Ft)}function mE(){const n=Ee.P;let e=0;for(const t of["lf","rf"]){const i=Tt(t);i&&(e+=lt((n.y-i.y-.1)/.5,0,1)*To[i.type].foot*.45)}return 1-Math.min(e,.9)}function dm(n,e){let t=To[n.type].hand;return n.type==="sloper"&&n.y<Ee.P.y+.75&&(t*=1.6),Math.max(zt.holdMin,zt.drain*e*t)}function gE(n){const e=n.lh<=n.rh?"lh":"rh",t=e==="lh"?"rh":"lh",i=Tt(t);if(!Tt(e)||!i||!(Tt("lf")||Tt("rf")))return!1;const r=(98-n[e])/zt.freeRegen,s=dm(i,mE())*r;return n[t]-s<30?!1:(n[e]=98,n[t]-=s,!0)}function _E(n){const e=Ee.P;let t=0;for(const r of["lf","rf"]){const s=Tt(r);s&&(t+=lt((e.y-s.y-.1)/.5,0,1)*To[s.type].foot*.45)}t=Math.min(t,.9);const i=["lh","rh"].filter(r=>Tt(r));i.length||(t=1);for(const r of["lh","rh"]){const s=Tt(r);if(!s){n[r]=Math.min(100,n[r]+zt.freeRegen*bd);continue}n[r]-=dm(s,(1-t)/i.length)*bd}}function Xh(n,e,t=.12){const i=F[n],r=i.hold?i.hold.y:i.hand?Ee.P.y:0;if(e===i.hold||e.y<r+t||e.y>r+1.3||e.type==="ground"||!ut.filter(o=>o!==n&&F[o].hold).some(o=>F[o].hand||Fs.has(F[o].hold.type))||!i.hand&&!F.lh.hold&&!F.rh.hold)return!1;if(!i.hand&&!Fs.has(e.type)){const o=Math.min(F.lh.hold?.y??99,F.rh.hold?.y??99);if(e.y>o-.25)return!1}return Xs(n,{point:e.pos,hold:e}).ok}function pm(){const n=qh();return Lo.set(n,(Lo.get(n)??0)+1),mm()??vE()}const Lo=new Map,qh=()=>ut.map(n=>F[n].hold?.id??-1).join(",");function rh(){Lo.clear()}function mm(){const n=Ee.P;let e=null;for(const t of ut){const i=F[t],r=i.hold,s=r?r.y:i.hand?n.y:0;for(const o of Jt){if(o.y<s+.12||o.y>s+1.3||!Xh(t,o))continue;const a=i.hand?n.y+.9-s:n.y-.5-s,l=(o.y-s)*.6+a*.8+(dE[o.type]??0)-Math.abs(o.x-n.x-i.side*.2)*.5;(!e||l>e.sc)&&(e={id:t,h:o,sc:l})}}return e}const Td=te();function vE(){const n=ut.map(t=>[F[t].hold,F[t].holdPos]);Td.copy(Ee.P);let e=null;for(const t of ut){const i=F[t],r=i.hold,s=r?r.y:i.hand?Ee.P.y:0;if(r)for(const o of Jt){if(o.y<s-.6||o.y>s+.12||Math.abs(o.x-r.x)>1||!Xh(t,o,-.6))continue;i.hold=o,i.holdPos=rn(o,t),Ia();const a=(Lo.get(qh())??0)>=2?null:mm();if(a&&!(a.id===t&&a.h===r)){const l=a.h.y-(F[a.id].hold?.y??Ee.P.y)-(s-o.y)*.5;(!e||l>e.sc)&&(e={id:t,h:o,sc:l})}i.hold=r,i.holdPos=n[ut.indexOf(t)][1],Ee.P.copy(Td),ki(Ee.P,dr(),Ft)}}return e}const rr=[];function wd(n,e){const t=Ee.P,i=n%2?1:-1,r=Math.max(Tt("lh")?.y??t.y+.75,Tt("rh")?.y??t.y+.75),s=["lf","rf"].filter(h=>Tt(h)).sort((h,d)=>Tt(h).y-Tt(d).y)[0],o=s?Tt(s).y:0,a=e?[r+.2,r+.05]:[r+.42,r+.3,r+.55,r+.2],l=[o+.45,o+.35,o+.6,o+.25,t.y-.55],c=!e&&t.y-o>.65&&n%3!==2?l.concat(a):a.concat(l);for(const h of c)for(const d of[.18,-.18,.36,-.36,0,.54,-.54]){if(h>it-.35)continue;const u=hr(t.x+i*d,h,e?"jug":"edge",.15);if(!u)continue;if(ut.some(g=>Xh(g,u)))return rr.push(+u.y.toFixed(1)),!0;iy()}return!1}function bc(){return ut.map(n=>`${n}:${Tt(n)?Tt(n).type+"@"+Tt(n).x.toFixed(2)+","+Tt(n).y.toFixed(2):"-"}`).join(" ")}function xE(n=60){const e=performance.now();rr.length=0;let t=0,i={ok:!1,moves:0,helpers:0,ms:0,helperYs:rr};for(let r=0;r<8&&(i=ME(n-t),t+=i.helpers,!(!i.ok||i.helpers===0));r++);return{...i,helpers:t,ms:performance.now()-e,helperYs:rr}}function ME(n){const e=performance.now();zr("ground",void 0,ai.x),Ia(),rh();const t={lh:100,rh:100};let i=0,r=0,s=zt.chalkUses;for(;i<700;){if(Tt("lh")?.type==="top"||Tt("rh")?.type==="top")return{ok:!0,moves:i,helpers:r,ms:performance.now()-e,helperYs:rr};const o=Tt("lh"),a=Tt("rh");if(o&&a&&o.type==="ledge"&&a.type==="ledge"&&Tt("lf")?.type!=="ledge"){zr("ledge",o.y,(o.x+a.x)/2),Ia(),s=zt.chalkUses;continue}const l=pm();if(!l||(Lo.get(qh())??0)>3){if(rh(),r>=n||!wd(r,!1))return{ok:!1,moves:i,helpers:r,ms:performance.now()-e,helperYs:rr,stuckAt:Ee.P.y,stance:bc()};r++;continue}pE(l.id,l.h),Ia(),i++,_E(t);for(let c=0;c<2&&Math.min(t.lh,t.rh)<75&&gE(t);c++);if(Math.min(t.lh,t.rh)<40&&s>0&&(s--,t.lh=Math.min(100,t.lh+zt.chalkBoost),t.rh=Math.min(100,t.rh+zt.chalkBoost)),Math.min(t.lh,t.rh)<=5){if(r>=n)return{ok:!1,moves:i,helpers:r,ms:performance.now()-e,helperYs:rr,stuckAt:Ee.P.y,stance:bc()};wd(r,!0),r++,t.lh=t.rh=60}}return{ok:!1,moves:i,helpers:r,ms:performance.now()-e,helperYs:rr,stuckAt:Ee.P.y,stance:bc()}}const yE=new Lr(.085,.115,16),tl={},Di=new Xn,xo=new pr({color:"#4fd8ff",transparent:!0,opacity:.95,depthTest:!1,toneMapped:!1}),sr=new Xn,nl=new pr({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,toneMapped:!1}),ui=new Xn,Yh=new pr({color:"#ffffff",transparent:!0,opacity:.85,depthTest:!1,toneMapped:!1}),SE={lh:"lHa",rh:"rHa",lf:"lFt",rf:"rFt"};function EE(){for(const o of ut){const a=new ke(yE,new pr({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!1,toneMapped:!1}));a.renderOrder=20,nt.add(a),tl[o]=a}const n=new ke(new Lr(.075,.11,18),nl),e=new ke(new uh(.035,10),nl);n.renderOrder=e.renderOrder=21,Di.add(n,e),Di.visible=!1,nt.add(Di);const t=new ke(new Lr(.08,.105,18),Yh);t.renderOrder=21,ui.add(t),ui.visible=!1,nt.add(ui);const i=new ke(new Lr(.11,.15,24),xo),r=new ke(new Lr(0,.03,12),xo),s=new ke(new Uo(.02,.1),xo);s.position.y=-.07,i.renderOrder=r.renderOrder=s.renderOrder=22,sr.add(i,r,s),sr.visible=!1,nt.add(sr)}function bE(n,e){const t=C.state==="climb",i=lS();for(const s of ut){const o=tl[s],a=F[s];if(o.visible=t&&(i?!0:!a.anim),!o.visible)continue;o.position.copy(i?i[SE[s]]:a.eff),o.lookAt(xn.position);const l=C.selected===s||_o.limb===s;o.material.color.set(l?"#ffe066":a.hand?am(a.grip):"#ffffff"),o.material.opacity=l?1:.8,o.scale.setScalar(l?1.25+Math.sin(e*8)*.12:Dn?1.15:1)}const r=C.clipMode&&Qe.live?Qe:ve.mirror&&Es.live?Es:null;sr.visible=t&&!!r,r&&(sr.position.copy(r.point),sr.lookAt(xn.position),xo.color.set(r.ok?"#4fd8ff":"#ff3b30"),sr.scale.setScalar(1+Math.sin(e*7)*.08)),rt.flash>0&&(rt.flash-=n),Di.visible=t&&(rt.live||rt.flash>0),Di.visible&&(Di.position.copy(rt.point),Di.lookAt(xn.position),nl.color.set(rt.pending?"#cfcfcf":rt.ok?"#ffffff":"#ff3b30"),Di.scale.setScalar((rt.ok||rt.pending?1:1.15)+Math.sin(e*9)*.08)),ui.visible=t&&gt.live,ui.visible&&gt.glide&&gt.point.lerp(gt.target,1-Math.exp(-n*14)),ui.visible&&(ui.position.copy(gt.point),ui.lookAt(xn.position),Yh.color.set(gt.ok?"#ffffff":"#ff3b30"),ui.scale.setScalar((gt.ok?1:1.15)+Math.sin(e*9+1.5)*.08))}function TE(){const n=t=>t.visible?t.position.toArray().map(i=>+i.toFixed(3)):null,e=t=>"#"+t.color.getHexString();return{rings:Object.fromEntries(ut.map(t=>[t,{at:n(tl[t]),color:e(tl[t].material)}])),mine:{at:n(Di),color:e(nl)},partner:{at:n(ui),color:e(Yh)},clip:{at:n(sr),color:e(xo)}}}ZM();gy();const $h=nr.map(n=>(ai.x=n,xE())),wE=$h[0];$h.forEach((n,e)=>{n.ok||console.warn(`Route check failed (lane ${e})`,ur,n)});ai.x=nr[0];rh();Ay();Ny();EE();VS();kS();pS();TS();hS();zh();wS()&&(document.getElementById("title").classList.add("hidden"),C.state="climb",CS()&&setTimeout(()=>Fe("Welcome back! Carry on from where you left off","good"),300));addEventListener("pagehide",tm);pl(Ee.P,dr());function AE(){if(C.state!=="climb")return null;for(const n of ut)if(F[n].anim)return F[n].anim.toPos;return rt.live||rt.flash>0?rt.point:C.selected?F[C.selected].eff:null}const RE=new OM;let Ad=0;function gm(){const n=Math.min(RE.getDelta(),.05);Ad+=n;const e=Ad;C.state==="climb"?(C.started&&(C.time+=n),Ed(n,e)):C.state==="mantle"?(C.time+=n,QS(n)):C.state==="falling"?(C.time+=n,YS(n)):C.state==="topout"?Gy(n,e):Ed(n,e),Fy(st,AE(),C.state==="falling"),aS(n);{const t=rS();Dy(t.leader.clone(),t.team)}uS(n,e),OS(),gS(n),bE(n,e),rE(n),QM(n,e),WS(n),MS(),RS(n),ci.render(nt,xn),requestAnimationFrame(gm)}gm();window.__game={markers:TE,camera:xn,renderer:ci,scene:nt,room:N,ctrl:ve,game:C,kbAim:J,preview:rt,limbs:F,spine:go,route:ur,routeCheck:wE,routeChecks:$h,laneStarts:nr,botMove:pm,holds:Jt,body:Ee,pose:st,bolts:Pt,cam:Ne,select:Gt,tryMove:Gh,evaluatePlacement:Xs,useRule:fm,rockHit:Vr,placeAt:sm,chalkUp:ih,letGo:nh,toggleClipMode:co,placeClip:Wh,evaluateClip:xl,standingOn:mi,walk:Bh,startFall:cm,standOn:zr,findStanceNear:sE,setStance:Ws,contactPos:rn,surf:Be,clearOfRock:di};
