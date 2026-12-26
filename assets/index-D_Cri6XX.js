var Z0=Object.defineProperty;var J0=(n,e,t)=>e in n?Z0(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var bs=(n,e,t)=>J0(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const au="160",Q0=0,oh=1,eg=2,Gp=1,Vp=2,Zi=3,Nr=0,Ln=1,_i=2,Pr=0,no=1,ah=2,lh=3,ch=4,tg=5,ns=100,ng=101,ig=102,fh=103,uh=104,rg=200,sg=201,og=202,ag=203,Ef=204,wf=205,lg=206,cg=207,fg=208,ug=209,hg=210,dg=211,pg=212,mg=213,gg=214,_g=0,vg=1,xg=2,Sl=3,Mg=4,yg=5,Sg=6,bg=7,Wp=0,Eg=1,wg=2,Dr=0,Tg=1,Ag=2,Rg=3,Xp=4,Cg=5,Lg=6,qp=300,ho=301,po=302,Tf=303,Af=304,$l=306,Rf=1e3,vi=1001,Cf=1002,Rn=1003,hh=1004,Mc=1005,si=1006,Pg=1007,Qo=1008,Ur=1009,Dg=1010,Ug=1011,lu=1012,Yp=1013,Tr=1014,Ar=1015,ea=1016,$p=1017,jp=1018,as=1020,Ig=1021,xi=1023,Ng=1024,Fg=1025,ls=1026,mo=1027,Og=1028,Kp=1029,kg=1030,Zp=1031,Jp=1033,yc=33776,Sc=33777,bc=33778,Ec=33779,dh=35840,ph=35841,mh=35842,gh=35843,Qp=36196,_h=37492,vh=37496,xh=37808,Mh=37809,yh=37810,Sh=37811,bh=37812,Eh=37813,wh=37814,Th=37815,Ah=37816,Rh=37817,Ch=37818,Lh=37819,Ph=37820,Dh=37821,wc=36492,Uh=36494,Ih=36495,Bg=36283,Nh=36284,Fh=36285,Oh=36286,em=3e3,cs=3001,zg=3200,Hg=3201,tm=0,Gg=1,li="",on="srgb",cr="srgb-linear",cu="display-p3",jl="display-p3-linear",bl="linear",Ct="srgb",El="rec709",wl="p3",Es=7680,kh=519,Vg=512,Wg=513,Xg=514,nm=515,qg=516,Yg=517,$g=518,jg=519,Lf=35044,Bh="300 es",Pf=1035,ir=2e3,Tl=2001;class So{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=Math.PI/180,Df=180/Math.PI;function Ir(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Un(n,e,t){return Math.max(e,Math.min(t,n))}function Kg(n,e){return(n%e+e)%e}function Ac(n,e,t){return(1-t)*n+t*e}function zh(n){return(n&n-1)===0&&n!==0}function Uf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function er(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ot{constructor(e,t,i,r,s,o,a,l,c){ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],h=i[7],d=i[2],m=i[5],g=i[8],_=r[0],p=r[3],u=r[6],x=r[1],v=r[4],S=r[7],C=r[2],A=r[5],T=r[8];return s[0]=o*_+a*x+l*C,s[3]=o*p+a*v+l*A,s[6]=o*u+a*S+l*T,s[1]=c*_+f*x+h*C,s[4]=c*p+f*v+h*A,s[7]=c*u+f*S+h*T,s[2]=d*_+m*x+g*C,s[5]=d*p+m*v+g*A,s[8]=d*u+m*S+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*o*f-t*a*c-i*s*f+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=f*o-a*c,d=a*l-f*s,m=c*s-o*l,g=t*h+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*c-f*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(f*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rc.makeScale(e,t)),this}rotate(e){return this.premultiply(Rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Rc=new ot;function im(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Al(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zg(){const n=Al("canvas");return n.style.display="block",n}const Hh={};function qo(n){n in Hh||(Hh[n]=!0,console.warn(n))}const Gh=new ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vh=new ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wa={[cr]:{transfer:bl,primaries:El,toReference:n=>n,fromReference:n=>n},[on]:{transfer:Ct,primaries:El,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[jl]:{transfer:bl,primaries:wl,toReference:n=>n.applyMatrix3(Vh),fromReference:n=>n.applyMatrix3(Gh)},[cu]:{transfer:Ct,primaries:wl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Vh),fromReference:n=>n.applyMatrix3(Gh).convertLinearToSRGB()}},Jg=new Set([cr,jl]),Mt={enabled:!0,_workingColorSpace:cr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Jg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=wa[e].toReference,r=wa[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return wa[n].primaries},getTransfer:function(n){return n===li?bl:wa[n].transfer}};function io(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ws;class rm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=Al("canvas")),ws.width=e.width,ws.height=e.height;const i=ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Al("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=io(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(io(t[i]/255)*255):t[i]=io(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qg=0;class sm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Ir(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Lc(r[o].image)):s.push(Lc(r[o]))}else s=Lc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e_=0;class kn extends So{constructor(e=kn.DEFAULT_IMAGE,t=kn.DEFAULT_MAPPING,i=vi,r=vi,s=si,o=Qo,a=xi,l=Ur,c=kn.DEFAULT_ANISOTROPY,f=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Ir(),this.name="",this.source=new sm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(qo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===cs?on:li),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rf:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Cf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rf:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Cf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===on?cs:em}set encoding(e){qo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===cs?on:li}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=qp;kn.DEFAULT_ANISOTROPY=1;class ln{constructor(e=0,t=0,i=0,r=1){ln.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],f=l[4],h=l[8],d=l[1],m=l[5],g=l[9],_=l[2],p=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(c+1)/2,S=(m+1)/2,C=(u+1)/2,A=(f+d)/4,T=(h+_)/4,U=(g+p)/4;return v>S&&v>C?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=A/i,s=T/i):S>C?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=U/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=T/s,r=U/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-f)*(d-f));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(h-_)/x,this.z=(d-f)/x,this.w=Math.acos((c+m+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t_ extends So{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ln(0,0,e,t),this.scissorTest=!1,this.viewport=new ln(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(qo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===cs?on:li),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new kn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new sm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends t_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class om extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class n_ extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ci{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],f=i[r+2],h=i[r+3];const d=s[o+0],m=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==d||c!==m||f!==g){let p=1-a;const u=l*d+c*m+f*g+h*_,x=u>=0?1:-1,v=1-u*u;if(v>Number.EPSILON){const C=Math.sqrt(v),A=Math.atan2(C,u*x);p=Math.sin(p*A)/C,a=Math.sin(a*A)/C}const S=a*x;if(l=l*p+d*S,c=c*p+m*S,f=f*p+g*S,h=h*p+_*S,p===1-a){const C=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=C,c*=C,f*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],h=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+f*h+l*m-c*d,e[t+1]=l*g+f*d+c*h-a*m,e[t+2]=c*g+f*m+a*d-l*h,e[t+3]=f*g-a*h-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),h=a(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*f*h+c*m*g,this._y=c*m*h-d*f*g,this._z=c*f*g+d*m*h,this._w=c*f*h-d*m*g;break;case"YXZ":this._x=d*f*h+c*m*g,this._y=c*m*h-d*f*g,this._z=c*f*g-d*m*h,this._w=c*f*h+d*m*g;break;case"ZXY":this._x=d*f*h-c*m*g,this._y=c*m*h+d*f*g,this._z=c*f*g+d*m*h,this._w=c*f*h-d*m*g;break;case"ZYX":this._x=d*f*h-c*m*g,this._y=c*m*h+d*f*g,this._z=c*f*g-d*m*h,this._w=c*f*h+d*m*g;break;case"YZX":this._x=d*f*h+c*m*g,this._y=c*m*h+d*f*g,this._z=c*f*g-d*m*h,this._w=c*f*h-d*m*g;break;case"XZY":this._x=d*f*h-c*m*g,this._y=c*m*h-d*f*g,this._z=c*f*g+d*m*h,this._w=c*f*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],f=t[6],h=t[10],d=i+a+h;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(f-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+f)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Un(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+o*a+r*c-s*l,this._y=r*f+o*l+s*a-i*c,this._z=s*f+o*c+i*l-r*a,this._w=o*f-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,a),h=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),f=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*f,this.y=i+l*f+a*c-s*h,this.z=r+l*h+s*f-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Un(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pc=new L,Wh=new ci;class ys{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(s,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Co),Aa.subVectors(this.max,Co),Ts.subVectors(e.a,Co),As.subVectors(e.b,Co),Rs.subVectors(e.c,Co),mr.subVectors(As,Ts),gr.subVectors(Rs,As),Xr.subVectors(Ts,Rs);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Xr.z,Xr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Xr.z,0,-Xr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Xr.y,Xr.x,0];return!Dc(t,Ts,As,Rs,Aa)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,Ts,As,Rs,Aa))?!1:(Ra.crossVectors(mr,gr),t=[Ra.x,Ra.y,Ra.z],Dc(t,Ts,As,Rs,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Gi=[new L,new L,new L,new L,new L,new L,new L,new L],fi=new L,Ta=new ys,Ts=new L,As=new L,Rs=new L,mr=new L,gr=new L,Xr=new L,Co=new L,Aa=new L,Ra=new L,qr=new L;function Dc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){qr.fromArray(n,s);const a=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=t.dot(qr),f=i.dot(qr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}const i_=new ys,Lo=new L,Uc=new L;class ua{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):i_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lo.subVectors(e,this.center);const t=Lo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lo.copy(e.center).add(Uc)),this.expandByPoint(Lo.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vi=new L,Ic=new L,Ca=new L,_r=new L,Nc=new L,La=new L,Fc=new L;class am{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ic.copy(e).add(t).multiplyScalar(.5),Ca.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(Ic);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ca),a=_r.dot(this.direction),l=-_r.dot(Ca),c=_r.lengthSq(),f=Math.abs(1-o*o);let h,d,m,g;if(f>0)if(h=o*l-a,d=o*a-l,g=s*f,h>=0)if(d>=-g)if(d<=g){const _=1/f;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ic).addScaledVector(Ca,d),m}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,r,s){Nc.subVectors(t,e),La.subVectors(i,e),Fc.crossVectors(Nc,La);let o=this.direction.dot(Fc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);const l=a*this.direction.dot(La.crossVectors(_r,La));if(l<0)return null;const c=a*this.direction.dot(Nc.cross(_r));if(c<0||l+c>o)return null;const f=-a*_r.dot(Fc);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,i,r,s,o,a,l,c,f,h,d,m,g,_,p){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,f,h,d,m,g,_,p)}set(e,t,i,r,s,o,a,l,c,f,h,d,m,g,_,p){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=d,u[3]=m,u[7]=g,u[11]=_,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Cs.setFromMatrixColumn(e,0).length(),s=1/Cs.setFromMatrixColumn(e,1).length(),o=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*f,m=o*h,g=a*f,_=a*h;t[0]=l*f,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*f,m=l*h,g=c*f,_=c*h;t[0]=d+_*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=m*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*f,m=l*h,g=c*f,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*f,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*f,m=o*h,g=a*f,_=a*h;t[0]=l*f,t[4]=g*c-m,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=_-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-c*f,t[6]=m*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*l,m=o*c,g=a*l,_=a*c;t[0]=l*f,t[4]=-h,t[8]=c*f,t[1]=d*h+_,t[5]=o*f,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*f,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r_,e,s_)}lookAt(e,t,i){const r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),vr.crossVectors(i,Hn),vr.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),vr.crossVectors(i,Hn)),vr.normalize(),Pa.crossVectors(Hn,vr),r[0]=vr.x,r[4]=Pa.x,r[8]=Hn.x,r[1]=vr.y,r[5]=Pa.y,r[9]=Hn.y,r[2]=vr.z,r[6]=Pa.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],h=i[5],d=i[9],m=i[13],g=i[2],_=i[6],p=i[10],u=i[14],x=i[3],v=i[7],S=i[11],C=i[15],A=r[0],T=r[4],U=r[8],M=r[12],E=r[1],k=r[5],W=r[9],ie=r[13],D=r[2],V=r[6],Y=r[10],K=r[14],$=r[3],j=r[7],J=r[11],oe=r[15];return s[0]=o*A+a*E+l*D+c*$,s[4]=o*T+a*k+l*V+c*j,s[8]=o*U+a*W+l*Y+c*J,s[12]=o*M+a*ie+l*K+c*oe,s[1]=f*A+h*E+d*D+m*$,s[5]=f*T+h*k+d*V+m*j,s[9]=f*U+h*W+d*Y+m*J,s[13]=f*M+h*ie+d*K+m*oe,s[2]=g*A+_*E+p*D+u*$,s[6]=g*T+_*k+p*V+u*j,s[10]=g*U+_*W+p*Y+u*J,s[14]=g*M+_*ie+p*K+u*oe,s[3]=x*A+v*E+S*D+C*$,s[7]=x*T+v*k+S*V+C*j,s[11]=x*U+v*W+S*Y+C*J,s[15]=x*M+v*ie+S*K+C*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],f=e[2],h=e[6],d=e[10],m=e[14],g=e[3],_=e[7],p=e[11],u=e[15];return g*(+s*l*h-r*c*h-s*a*d+i*c*d+r*a*m-i*l*m)+_*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*f-s*l*f)+p*(+t*c*h-t*a*m-s*o*h+i*o*m+s*a*f-i*c*f)+u*(-r*a*f-t*l*h+t*a*d+r*o*h-i*o*d+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],f=e[8],h=e[9],d=e[10],m=e[11],g=e[12],_=e[13],p=e[14],u=e[15],x=h*p*c-_*d*c+_*l*m-a*p*m-h*l*u+a*d*u,v=g*d*c-f*p*c-g*l*m+o*p*m+f*l*u-o*d*u,S=f*_*c-g*h*c+g*a*m-o*_*m-f*a*u+o*h*u,C=g*h*l-f*_*l-g*a*d+o*_*d+f*a*p-o*h*p,A=t*x+i*v+r*S+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=x*T,e[1]=(_*d*s-h*p*s-_*r*m+i*p*m+h*r*u-i*d*u)*T,e[2]=(a*p*s-_*l*s+_*r*c-i*p*c-a*r*u+i*l*u)*T,e[3]=(h*l*s-a*d*s-h*r*c+i*d*c+a*r*m-i*l*m)*T,e[4]=v*T,e[5]=(f*p*s-g*d*s+g*r*m-t*p*m-f*r*u+t*d*u)*T,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*u-t*l*u)*T,e[7]=(o*d*s-f*l*s+f*r*c-t*d*c-o*r*m+t*l*m)*T,e[8]=S*T,e[9]=(g*h*s-f*_*s-g*i*m+t*_*m+f*i*u-t*h*u)*T,e[10]=(o*_*s-g*a*s+g*i*c-t*_*c-o*i*u+t*a*u)*T,e[11]=(f*a*s-o*h*s-f*i*c+t*h*c+o*i*m-t*a*m)*T,e[12]=C*T,e[13]=(f*_*r-g*h*r+g*i*d-t*_*d-f*i*p+t*h*p)*T,e[14]=(g*a*r-o*_*r-g*i*l+t*_*l+o*i*p-t*a*p)*T,e[15]=(o*h*r-f*a*r+f*i*l-t*h*l-o*i*d+t*a*d)*T,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,f=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*o,0,c*l-r*a,f*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,f=o+o,h=a+a,d=s*c,m=s*f,g=s*h,_=o*f,p=o*h,u=a*h,x=l*c,v=l*f,S=l*h,C=i.x,A=i.y,T=i.z;return r[0]=(1-(_+u))*C,r[1]=(m+S)*C,r[2]=(g-v)*C,r[3]=0,r[4]=(m-S)*A,r[5]=(1-(d+u))*A,r[6]=(p+x)*A,r[7]=0,r[8]=(g+v)*T,r[9]=(p-x)*T,r[10]=(1-(d+_))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Cs.set(r[0],r[1],r[2]).length();const o=Cs.set(r[4],r[5],r[6]).length(),a=Cs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ui.copy(this);const c=1/s,f=1/o,h=1/a;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=f,ui.elements[5]*=f,ui.elements[6]*=f,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=ir){const l=this.elements,c=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r);let m,g;if(a===ir)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Tl)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ir){const l=this.elements,c=1/(t-e),f=1/(i-r),h=1/(o-s),d=(t+e)*c,m=(i+r)*f;let g,_;if(a===ir)g=(o+s)*h,_=-2*h;else if(a===Tl)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Cs=new L,ui=new At,r_=new L(0,0,0),s_=new L(1,1,1),vr=new L,Pa=new L,Hn=new L,Xh=new At,qh=new ci;class ha{constructor(e=0,t=0,i=0,r=ha.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],f=r[9],h=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qh.setFromEuler(this),this.setFromQuaternion(qh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ha.DEFAULT_ORDER="XYZ";class fu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let o_=0;const Yh=new L,Ls=new ci,Wi=new At,Da=new L,Po=new L,a_=new L,l_=new ci,$h=new L(1,0,0),jh=new L(0,1,0),Kh=new L(0,0,1),c_={type:"added"},f_={type:"removed"};class fn extends So{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new L,t=new ha,i=new ci,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new ot}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return Yh.copy(e).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Da.copy(e):Da.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Po,Da,this.up):Wi.lookAt(Da,Po,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),Ls.setFromRotationMatrix(Wi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(c_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(f_)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,a_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,l_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),f=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}fn.DEFAULT_UP=new L(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hi=new L,Xi=new L,Oc=new L,qi=new L,Ps=new L,Ds=new L,Zh=new L,kc=new L,Bc=new L,zc=new L;let Ua=!1;class oi{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),hi.subVectors(e,t),r.cross(hi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){hi.subVectors(r,t),Xi.subVectors(i,t),Oc.subVectors(e,t);const o=hi.dot(hi),a=hi.dot(Xi),l=hi.dot(Oc),c=Xi.dot(Xi),f=Xi.dot(Oc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,m=(c*l-a*f)*d,g=(o*f-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getUV(e,t,i,r,s,o,a,l){return Ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ua=!0),this.getInterpolation(e,t,i,r,s,o,a,l)}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static isFrontFacing(e,t,i,r){return hi.subVectors(i,t),Xi.subVectors(e,t),hi.cross(Xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),hi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return oi.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return Ua===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ua=!0),oi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return oi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,i),Ds.subVectors(s,i),kc.subVectors(e,i);const l=Ps.dot(kc),c=Ds.dot(kc);if(l<=0&&c<=0)return t.copy(i);Bc.subVectors(e,r);const f=Ps.dot(Bc),h=Ds.dot(Bc);if(f>=0&&h<=f)return t.copy(r);const d=l*h-f*c;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(i).addScaledVector(Ps,o);zc.subVectors(e,s);const m=Ps.dot(zc),g=Ds.dot(zc);if(g>=0&&m<=g)return t.copy(s);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ds,a);const p=f*g-m*h;if(p<=0&&h-f>=0&&m-g>=0)return Zh.subVectors(s,r),a=(h-f)/(h-f+(m-g)),t.copy(r).addScaledVector(Zh,a);const u=1/(p+_+d);return o=_*u,a=d*u,t.copy(i).addScaledVector(Ps,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Hc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ce{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=Kg(e,1),t=Un(t,0,1),i=Un(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Hc(o,s,e+1/3),this.g=Hc(o,s,e),this.b=Hc(o,s,e-1/3)}return Mt.toWorkingColorSpace(this,r),this}setStyle(e,t=on){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const i=lm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=io(e.r),this.g=io(e.g),this.b=io(e.b),this}copyLinearToSRGB(e){return this.r=Cc(e.r),this.g=Cc(e.g),this.b=Cc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Mt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(Un(Mn.r*255,0,255))*65536+Math.round(Un(Mn.g*255,0,255))*256+Math.round(Un(Mn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(Mn.copy(this),t);const i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const f=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=f<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=on){Mt.fromWorkingColorSpace(Mn.copy(this),e);const t=Mn.r,i=Mn.g,r=Mn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Ia);const i=Ac(xr.h,Ia.h,t),r=Ac(xr.s,Ia.s,t),s=Ac(xr.l,Ia.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Ce;Ce.NAMES=lm;let u_=0;class bo extends So{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=no,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=wf,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Sl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(i.blending=this.blending),this.side!==Nr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ef&&(i.blendSrc=this.blendSrc),this.blendDst!==wf&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zr extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new L,Na=new Ge;class Qn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ar,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=er(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lf&&(e.usage=this.usage),e}}class cm extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fm extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let h_=0;const ri=new At,Gc=new fn,Us=new L,Gn=new ys,Do=new ys,rn=new L;class gn extends So{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(im(e)?fm:cm)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new vt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ua);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Gn.min,Do.min),Gn.expandByPoint(rn),rn.addVectors(Gn.max,Do.max),Gn.expandByPoint(rn)):(Gn.expandByPoint(Do.min),Gn.expandByPoint(Do.max))}Gn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)rn.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(e,c),rn.add(Us)),r=Math.max(r,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qn(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,c=[],f=[];for(let E=0;E<a;E++)c[E]=new L,f[E]=new L;const h=new L,d=new L,m=new L,g=new Ge,_=new Ge,p=new Ge,u=new L,x=new L;function v(E,k,W){h.fromArray(r,E*3),d.fromArray(r,k*3),m.fromArray(r,W*3),g.fromArray(o,E*2),_.fromArray(o,k*2),p.fromArray(o,W*2),d.sub(h),m.sub(h),_.sub(g),p.sub(g);const ie=1/(_.x*p.y-p.x*_.y);isFinite(ie)&&(u.copy(d).multiplyScalar(p.y).addScaledVector(m,-_.y).multiplyScalar(ie),x.copy(m).multiplyScalar(_.x).addScaledVector(d,-p.x).multiplyScalar(ie),c[E].add(u),c[k].add(u),c[W].add(u),f[E].add(x),f[k].add(x),f[W].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let E=0,k=S.length;E<k;++E){const W=S[E],ie=W.start,D=W.count;for(let V=ie,Y=ie+D;V<Y;V+=3)v(i[V+0],i[V+1],i[V+2])}const C=new L,A=new L,T=new L,U=new L;function M(E){T.fromArray(s,E*3),U.copy(T);const k=c[E];C.copy(k),C.sub(T.multiplyScalar(T.dot(k))).normalize(),A.crossVectors(U,k);const ie=A.dot(f[E])<0?-1:1;l[E*4]=C.x,l[E*4+1]=C.y,l[E*4+2]=C.z,l[E*4+3]=ie}for(let E=0,k=S.length;E<k;++E){const W=S[E],ie=W.start,D=W.count;for(let V=ie,Y=ie+D;V<Y;V+=3)M(i[V+0]),M(i[V+1]),M(i[V+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,f=new L,h=new L;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){const c=a.array,f=a.itemSize,h=a.normalized,d=new c.constructor(l.length*f);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*f;for(let u=0;u<f;u++)d[g++]=c[m++]}return new Qn(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let f=0,h=c.length;f<h;f++){const d=c[f],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){const m=c[h];f.push(m.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],h=s[c];for(let d=0,m=h.length;d<m;d++)f.push(h[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,f=o.length;c<f;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jh=new At,Yr=new am,Fa=new ua,Qh=new L,Is=new L,Ns=new L,Fs=new L,Vc=new L,Oa=new L,ka=new Ge,Ba=new Ge,za=new Ge,ed=new L,td=new L,nd=new L,Ha=new L,Ga=new L;class Ae extends fn{constructor(e=new gn,t=new zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=a[l],h=s[l];f!==0&&(Vc.fromBufferAttribute(h,e),o?Oa.addScaledVector(Vc,f):Oa.addScaledVector(Vc.sub(t),f))}t.add(Oa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),!(Fa.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Fa,Qh)===null||Yr.origin.distanceToSquared(Qh)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],u=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,C=v;S<C;S+=3){const A=a.getX(S),T=a.getX(S+1),U=a.getX(S+2);r=Va(this,u,e,i,c,f,h,A,T,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const x=a.getX(p),v=a.getX(p+1),S=a.getX(p+2);r=Va(this,o,e,i,c,f,h,x,v,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],u=o[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=x,C=v;S<C;S+=3){const A=S,T=S+1,U=S+2;r=Va(this,u,e,i,c,f,h,A,T,U),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,u=_;p<u;p+=3){const x=p,v=p+1,S=p+2;r=Va(this,o,e,i,c,f,h,x,v,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function d_(n,e,t,i,r,s,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Nr,a),l===null)return null;Ga.copy(a),Ga.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ga);return c<t.near||c>t.far?null:{distance:c,point:Ga.clone(),object:n}}function Va(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Is),n.getVertexPosition(l,Ns),n.getVertexPosition(c,Fs);const f=d_(n,e,t,i,Is,Ns,Fs,Ha);if(f){r&&(ka.fromBufferAttribute(r,a),Ba.fromBufferAttribute(r,l),za.fromBufferAttribute(r,c),f.uv=oi.getInterpolation(Ha,Is,Ns,Fs,ka,Ba,za,new Ge)),s&&(ka.fromBufferAttribute(s,a),Ba.fromBufferAttribute(s,l),za.fromBufferAttribute(s,c),f.uv1=oi.getInterpolation(Ha,Is,Ns,Fs,ka,Ba,za,new Ge),f.uv2=f.uv1),o&&(ed.fromBufferAttribute(o,a),td.fromBufferAttribute(o,l),nd.fromBufferAttribute(o,c),f.normal=oi.getInterpolation(Ha,Is,Ns,Fs,ed,td,nd,new L),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new L,materialIndex:0};oi.getNormal(Is,Ns,Fs,h.normal),f.face=h}return f}class Pt extends gn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],f=[],h=[];let d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(h,2));function g(_,p,u,x,v,S,C,A,T,U,M){const E=S/T,k=C/U,W=S/2,ie=C/2,D=A/2,V=T+1,Y=U+1;let K=0,$=0;const j=new L;for(let J=0;J<Y;J++){const oe=J*k-ie;for(let ae=0;ae<V;ae++){const q=ae*E-W;j[_]=q*x,j[p]=oe*v,j[u]=D,c.push(j.x,j.y,j.z),j[_]=0,j[p]=0,j[u]=A>0?1:-1,f.push(j.x,j.y,j.z),h.push(ae/T),h.push(1-J/U),K+=1}}for(let J=0;J<U;J++)for(let oe=0;oe<T;oe++){const ae=d+oe+V*J,q=d+oe+V*(J+1),ee=d+(oe+1)+V*(J+1),pe=d+(oe+1)+V*J;l.push(ae,q,pe),l.push(q,ee,pe),$+=6}a.addGroup(m,$,M),m+=$,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function An(n){const e={};for(let t=0;t<n.length;t++){const i=go(n[t]);for(const r in i)e[r]=i[r]}return e}function p_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function um(n){return n.getRenderTarget()===null?n.outputColorSpace:Mt.workingColorSpace}const m_={clone:go,merge:An};var g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=p_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hm extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ir}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class ai extends hm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Df*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Df*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Tc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,ks=1;class v_ extends fn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ai(Os,ks,e,t);r.layers=this.layers,this.add(r);const s=new ai(Os,ks,e,t);s.layers=this.layers,this.add(s);const o=new ai(Os,ks,e,t);o.layers=this.layers,this.add(o);const a=new ai(Os,ks,e,t);a.layers=this.layers,this.add(a);const l=new ai(Os,ks,e,t);l.layers=this.layers,this.add(l);const c=new ai(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ir)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,f]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class dm extends kn{constructor(e,t,i,r,s,o,a,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:ho,super(e,t,i,r,s,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class x_ extends ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(qo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===cs?on:li),this.texture=new dm(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pt(5,5,5),s=new ms({name:"CubemapFromEquirect",uniforms:go(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Pr});s.uniforms.tEquirect.value=t;const o=new Ae(r,s),a=t.minFilter;return t.minFilter===Qo&&(t.minFilter=si),new v_(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Wc=new L,M_=new L,y_=new ot;class Jr{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Wc.subVectors(i,t).cross(M_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Wc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||y_.getNormalMatrix(e),r=this.coplanarPoint(Wc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $r=new ua,Wa=new L;class uu{constructor(e=new Jr,t=new Jr,i=new Jr,r=new Jr,s=new Jr,o=new Jr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ir){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],f=r[5],h=r[6],d=r[7],m=r[8],g=r[9],_=r[10],p=r[11],u=r[12],x=r[13],v=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,p-m,S-u).normalize(),i[1].setComponents(l+s,d+c,p+m,S+u).normalize(),i[2].setComponents(l+o,d+f,p+g,S+x).normalize(),i[3].setComponents(l-o,d-f,p-g,S-x).normalize(),i[4].setComponents(l-a,d-h,p-_,S-v).normalize(),t===ir)i[5].setComponents(l+a,d+h,p+_,S+v).normalize();else if(t===Tl)i[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){return $r.center.set(0,0,0),$r.radius=.7071067811865476,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Wa.x=r.normal.x>0?e.max.x:e.min.x,Wa.y=r.normal.y>0?e.max.y:e.min.y,Wa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function S_(n,e){const t=e.isWebGL2,i=new WeakMap;function r(c,f){const h=c.array,d=c.usage,m=h.byteLength,g=n.createBuffer();n.bindBuffer(f,g),n.bufferData(f,h,d),c.onUploadCallback();let _;if(h instanceof Float32Array)_=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=n.SHORT;else if(h instanceof Uint32Array)_=n.UNSIGNED_INT;else if(h instanceof Int32Array)_=n.INT;else if(h instanceof Int8Array)_=n.BYTE;else if(h instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function s(c,f,h){const d=f.array,m=f._updateRange,g=f.updateRanges;if(n.bindBuffer(h,c),m.count===-1&&g.length===0&&n.bufferSubData(h,0,d),g.length!==0){for(let _=0,p=g.length;_<p;_++){const u=g[_];t?n.bufferSubData(h,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):n.bufferSubData(h,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}f.clearUpdateRanges()}m.count!==-1&&(t?n.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):n.bufferSubData(h,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),f.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);f&&(n.deleteBuffer(f.buffer),i.delete(c))}function l(c,f){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);if(h===void 0)i.set(c,r(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,c,f),h.version=c.version}}return{get:o,remove:a,update:l}}class da extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,h=e/a,d=t/l,m=[],g=[],_=[],p=[];for(let u=0;u<f;u++){const x=u*d-o;for(let v=0;v<c;v++){const S=v*h-s;g.push(S,-x,0),_.push(0,0,1),p.push(v/a),p.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<a;x++){const v=x+c*u,S=x+c*(u+1),C=x+1+c*(u+1),A=x+1+c*u;m.push(v,S,A),m.push(S,C,A)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.widthSegments,e.heightSegments)}}var b_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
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
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,R_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C_=`#ifdef USE_AOMAP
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
#endif`,L_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P_=`#ifdef USE_BATCHING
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
#endif`,D_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,U_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F_=`#ifdef USE_IRIDESCENCE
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
#endif`,O_=`#ifdef USE_BUMPMAP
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,q_=`#define PI 3.141592653589793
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
} // validated`,Y_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$_=`vec3 transformedNormal = objectNormal;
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
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",ev=`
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
}`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,uv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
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
#endif`,Sv=`struct PhysicalMaterial {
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
}`,bv=`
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Cv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ov=`#ifdef USE_MORPHNORMALS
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
#endif`,kv=`#ifdef USE_MORPHTARGETS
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
#endif`,Bv=`#ifdef USE_MORPHTARGETS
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
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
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
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,kx=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,jx=`#define TOON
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
}`,Kx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,eM=`uniform float rotation;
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
}`,tM=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:b_,alphahash_pars_fragment:E_,alphamap_fragment:w_,alphamap_pars_fragment:T_,alphatest_fragment:A_,alphatest_pars_fragment:R_,aomap_fragment:C_,aomap_pars_fragment:L_,batching_pars_vertex:P_,batching_vertex:D_,begin_vertex:U_,beginnormal_vertex:I_,bsdfs:N_,iridescence_fragment:F_,bumpmap_pars_fragment:O_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:z_,clipping_planes_vertex:H_,color_fragment:G_,color_pars_fragment:V_,color_pars_vertex:W_,color_vertex:X_,common:q_,cube_uv_reflection_fragment:Y_,defaultnormal_vertex:$_,displacementmap_pars_vertex:j_,displacementmap_vertex:K_,emissivemap_fragment:Z_,emissivemap_pars_fragment:J_,colorspace_fragment:Q_,colorspace_pars_fragment:ev,envmap_fragment:tv,envmap_common_pars_fragment:nv,envmap_pars_fragment:iv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:sv,fog_vertex:ov,fog_pars_vertex:av,fog_fragment:lv,fog_pars_fragment:cv,gradientmap_pars_fragment:fv,lightmap_fragment:uv,lightmap_pars_fragment:hv,lights_lambert_fragment:dv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:_v,lights_toon_pars_fragment:vv,lights_phong_fragment:xv,lights_phong_pars_fragment:Mv,lights_physical_fragment:yv,lights_physical_pars_fragment:Sv,lights_fragment_begin:bv,lights_fragment_maps:Ev,lights_fragment_end:wv,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Rv,logdepthbuf_vertex:Cv,map_fragment:Lv,map_pars_fragment:Pv,map_particle_fragment:Dv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Nv,morphcolor_vertex:Fv,morphnormal_vertex:Ov,morphtarget_pars_vertex:kv,morphtarget_vertex:Bv,normal_fragment_begin:zv,normal_fragment_maps:Hv,normal_pars_fragment:Gv,normal_pars_vertex:Vv,normal_vertex:Wv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:Yv,clearcoat_pars_fragment:$v,iridescence_pars_fragment:jv,opaque_fragment:Kv,packing:Zv,premultiplied_alpha_fragment:Jv,project_vertex:Qv,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:sx,shadowmap_vertex:ox,shadowmask_pars_fragment:ax,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:fx,skinnormal_vertex:ux,specularmap_fragment:hx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:_x,uv_pars_fragment:vx,uv_pars_vertex:xx,uv_vertex:Mx,worldpos_vertex:yx,background_vert:Sx,background_frag:bx,backgroundCube_vert:Ex,backgroundCube_frag:wx,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distanceRGBA_vert:Lx,distanceRGBA_frag:Px,equirect_vert:Dx,equirect_frag:Ux,linedashed_vert:Ix,linedashed_frag:Nx,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:kx,meshlambert_frag:Bx,meshmatcap_vert:zx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:$x,meshtoon_frag:jx,points_vert:Kx,points_frag:Zx,shadow_vert:Jx,shadow_frag:Qx,sprite_vert:eM,sprite_frag:tM},ce={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ci={basic:{uniforms:An([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:An([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:An([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:An([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:An([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:An([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:An([ce.points,ce.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:An([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:An([ce.common,ce.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:An([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:An([ce.sprite,ce.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:An([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:An([ce.lights,ce.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ci.physical={uniforms:An([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Xa={r:0,b:0,g:0};function nM(n,e,t,i,r,s,o){const a=new Ce(0);let l=s===!0?0:1,c,f,h=null,d=0,m=null;function g(p,u){let x=!1,v=u.isScene===!0?u.background:null;v&&v.isTexture&&(v=(u.backgroundBlurriness>0?t:e).get(v)),v===null?_(a,l):v&&v.isColor&&(_(v,1),x=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===$l)?(f===void 0&&(f=new Ae(new Pt(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:go(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,f.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Ct,(h!==v||d!==v.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,h=v,d=v.version,m=n.toneMapping),f.layers.enableAll(),p.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new da(2,2),new ms({name:"BackgroundMaterial",uniforms:go(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(v.colorSpace)!==Ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function _(p,u){p.getRGB(Xa,um(n)),i.buffers.color.setClear(Xa.r,Xa.g,Xa.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),l=u,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,_(a,l)},render:g}}function iM(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=p(null);let c=l,f=!1;function h(D,V,Y,K,$){let j=!1;if(o){const J=_(K,Y,V);c!==J&&(c=J,m(c.object)),j=u(D,K,Y,$),j&&x(D,K,Y,$)}else{const J=V.wireframe===!0;(c.geometry!==K.id||c.program!==Y.id||c.wireframe!==J)&&(c.geometry=K.id,c.program=Y.id,c.wireframe=J,j=!0)}$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(j||f)&&(f=!1,U(D,V,Y,K),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function d(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function m(D){return i.isWebGL2?n.bindVertexArray(D):s.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function _(D,V,Y){const K=Y.wireframe===!0;let $=a[D.id];$===void 0&&($={},a[D.id]=$);let j=$[V.id];j===void 0&&(j={},$[V.id]=j);let J=j[K];return J===void 0&&(J=p(d()),j[K]=J),J}function p(D){const V=[],Y=[],K=[];for(let $=0;$<r;$++)V[$]=0,Y[$]=0,K[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:K,object:D,attributes:{},index:null}}function u(D,V,Y,K){const $=c.attributes,j=V.attributes;let J=0;const oe=Y.getAttributes();for(const ae in oe)if(oe[ae].location>=0){const ee=$[ae];let pe=j[ae];if(pe===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&(pe=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&(pe=D.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;J++}return c.attributesNum!==J||c.index!==K}function x(D,V,Y,K){const $={},j=V.attributes;let J=0;const oe=Y.getAttributes();for(const ae in oe)if(oe[ae].location>=0){let ee=j[ae];ee===void 0&&(ae==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),ae==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));const pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),$[ae]=pe,J++}c.attributes=$,c.attributesNum=J,c.index=K}function v(){const D=c.newAttributes;for(let V=0,Y=D.length;V<Y;V++)D[V]=0}function S(D){C(D,0)}function C(D,V){const Y=c.newAttributes,K=c.enabledAttributes,$=c.attributeDivisors;Y[D]=1,K[D]===0&&(n.enableVertexAttribArray(D),K[D]=1),$[D]!==V&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,V),$[D]=V)}function A(){const D=c.newAttributes,V=c.enabledAttributes;for(let Y=0,K=V.length;Y<K;Y++)V[Y]!==D[Y]&&(n.disableVertexAttribArray(Y),V[Y]=0)}function T(D,V,Y,K,$,j,J){J===!0?n.vertexAttribIPointer(D,V,Y,$,j):n.vertexAttribPointer(D,V,Y,K,$,j)}function U(D,V,Y,K){if(i.isWebGL2===!1&&(D.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();const $=K.attributes,j=Y.getAttributes(),J=V.defaultAttributeValues;for(const oe in j){const ae=j[oe];if(ae.location>=0){let q=$[oe];if(q===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){const ee=q.normalized,pe=q.itemSize,we=t.get(q);if(we===void 0)continue;const Ee=we.buffer,Ye=we.type,je=we.bytesPerElement,ke=i.isWebGL2===!0&&(Ye===n.INT||Ye===n.UNSIGNED_INT||q.gpuType===Yp);if(q.isInterleavedBufferAttribute){const ht=q.data,B=ht.stride,bn=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Pe=0;Pe<ae.locationSize;Pe++)C(ae.location+Pe,ht.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Pe=0;Pe<ae.locationSize;Pe++)S(ae.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let Pe=0;Pe<ae.locationSize;Pe++)T(ae.location+Pe,pe/ae.locationSize,Ye,ee,B*je,(bn+pe/ae.locationSize*Pe)*je,ke)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<ae.locationSize;ht++)C(ae.location+ht,q.meshPerAttribute);D.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<ae.locationSize;ht++)S(ae.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let ht=0;ht<ae.locationSize;ht++)T(ae.location+ht,pe/ae.locationSize,Ye,ee,pe*je,pe/ae.locationSize*ht*je,ke)}}else if(J!==void 0){const ee=J[oe];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(ae.location,ee);break;case 3:n.vertexAttrib3fv(ae.location,ee);break;case 4:n.vertexAttrib4fv(ae.location,ee);break;default:n.vertexAttrib1fv(ae.location,ee)}}}}A()}function M(){W();for(const D in a){const V=a[D];for(const Y in V){const K=V[Y];for(const $ in K)g(K[$].object),delete K[$];delete V[Y]}delete a[D]}}function E(D){if(a[D.id]===void 0)return;const V=a[D.id];for(const Y in V){const K=V[Y];for(const $ in K)g(K[$].object),delete K[$];delete V[Y]}delete a[D.id]}function k(D){for(const V in a){const Y=a[V];if(Y[D.id]===void 0)continue;const K=Y[D.id];for(const $ in K)g(K[$].object),delete K[$];delete Y[D.id]}}function W(){ie(),f=!0,c!==l&&(c=l,m(c.object))}function ie(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:W,resetDefaultState:ie,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:S,disableUnusedAttributes:A}}function rM(n,e,t,i){const r=i.isWebGL2;let s;function o(f){s=f}function a(f,h){n.drawArrays(s,f,h),t.update(h,s,1)}function l(f,h,d){if(d===0)return;let m,g;if(r)m=n,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,f,h,d),t.update(h,s,d)}function c(f,h,d){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(f[g],h[g]);else{m.multiDrawArraysWEBGL(s,f,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function sM(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),u=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,S=o||e.has("OES_texture_float"),C=v&&S,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:C,maxSamples:A}}function oM(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Jr,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const m=h.length!==0||d||i!==0||r;return r=d,i=h.length,m},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=f(h,d,0)},this.setState=function(h,d,m){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,u=n.get(h);if(!r||g===null||g.length===0||s&&!p)s?f(null):c();else{const x=s?0:i,v=x*4;let S=u.clippingState||null;l.value=S,S=f(g,d,v,m);for(let C=0;C!==v;++C)S[C]=t[C];u.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,d,m,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const u=m+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<u)&&(p=new Float32Array(u));for(let v=0,S=m;v!==_;++v,S+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function aM(n){let e=new WeakMap;function t(o,a){return a===Tf?o.mapping=ho:a===Af&&(o.mapping=po),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tf||a===Af)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new x_(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class mm extends hm{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Js=4,id=[.125,.215,.35,.446,.526,.582],is=20,Xc=new mm,rd=new Ce;let qc=null,Yc=0,$c=0;const Qr=(1+Math.sqrt(5))/2,Bs=1/Qr,sd=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Qr,Bs),new L(0,Qr,-Bs),new L(Bs,0,Qr),new L(-Bs,0,Qr),new L(Qr,Bs,0),new L(-Qr,Bs,0)];class od{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Yc,$c),e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:ea,format:xi,colorSpace:cr,depthBuffer:!1},r=ad(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lM(s)),this._blurMaterial=cM(s,e,t)}return r}_compileMaterial(e){const t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Xc)}_sceneToCubeUV(e,t,i,r){const a=new ai(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(rd),f.toneMapping=Dr,f.autoClear=!1;const m=new zr({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new Ae(new Pt,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(rd),_=!0);for(let u=0;u<6;u++){const x=u%3;x===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):x===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const v=this._cubeSize;qa(r,x*v,u>2?v:0,v,v),f.setRenderTarget(r),_&&f.render(g,a),f.render(e,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===ho||e.mapping===po;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;qa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Xc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sd[(r-1)%sd.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Ae(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*is-1),_=s/g,p=isFinite(s)?1+Math.floor(f*_):is;p>is&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${is}`);const u=[];let x=0;for(let T=0;T<is;++T){const U=T/_,M=Math.exp(-U*U/2);u.push(M),T===0?x+=M:T<p&&(x+=2*M)}for(let T=0;T<u.length;T++)u[T]=u[T]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;const S=this._sizeLods[r],C=3*S*(r>v-Js?r-v+Js:0),A=4*(this._cubeSize-S);qa(t,C,A,3*S,2*S),l.setRenderTarget(t),l.render(h,Xc)}}function lM(n){const e=[],t=[],i=[];let r=n;const s=n-Js+1+id.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Js?l=id[o-n+Js-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),f=-c,h=1+c,d=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,g=6,_=3,p=2,u=1,x=new Float32Array(_*g*m),v=new Float32Array(p*g*m),S=new Float32Array(u*g*m);for(let A=0;A<m;A++){const T=A%3*2/3-1,U=A>2?0:-1,M=[T,U,0,T+2/3,U,0,T+2/3,U+1,0,T,U,0,T+2/3,U+1,0,T,U+1,0];x.set(M,_*g*A),v.set(d,p*g*A);const E=[A,A,A,A,A,A];S.set(E,u*g*A)}const C=new gn;C.setAttribute("position",new Qn(x,_)),C.setAttribute("uv",new Qn(v,p)),C.setAttribute("faceIndex",new Qn(S,u)),e.push(C),r>Js&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ad(n,e,t){const i=new ps(n,e,t);return i.texture.mapping=$l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function cM(n,e,t){const i=new Float32Array(is),r=new L(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function ld(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function cd(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function fM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Tf||l===Af,f=l===ho||l===po;if(c||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new od(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||f&&h&&r(h)){t===null&&(t=new od(n));const d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const c=6;for(let f=0;f<c;f++)a[f]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function uM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function hM(n,e,t,i){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,u=_.length;p<u;p++)e.remove(_[p])}d.removeEventListener("dispose",o),delete r[d.id];const m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const g in m){const _=m[g];for(let p=0,u=_.length;p<u;p++)e.update(_[p],n.ARRAY_BUFFER)}}function c(h){const d=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let v=0,S=x.length;v<S;v+=3){const C=x[v+0],A=x[v+1],T=x[v+2];d.push(C,A,A,T,T,C)}}else if(g!==void 0){const x=g.array;_=g.version;for(let v=0,S=x.length/3-1;v<S;v+=3){const C=v+0,A=v+1,T=v+2;d.push(C,A,A,T,T,C)}}else return;const p=new(im(d)?fm:cm)(d,1);p.version=_;const u=s.get(h);u&&e.remove(u),s.set(h,p)}function f(h){const d=s.get(h);if(d){const m=h.index;m!==null&&d.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function dM(n,e,t,i){const r=i.isWebGL2;let s;function o(m){s=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function f(m,g){n.drawElements(s,g,a,m*l),t.update(g,s,1)}function h(m,g,_){if(_===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](s,g,a,m*l,_),t.update(g,s,_)}function d(m,g,_){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<_;u++)this.render(m[u]/l,g[u]);else{p.multiDrawElementsWEBGL(s,g,0,a,m,0,_);let u=0;for(let x=0;x<_;x++)u+=g[x];t.update(u,s,1)}}this.setMode=o,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d}function pM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function mM(n,e){return n[0]-e[0]}function gM(n,e){return Math.abs(e[1])-Math.abs(n[1])}function _M(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,o=new ln,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,f,h){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=g!==void 0?g.length:0;let p=s.get(f);if(p===void 0||p.count!==_){let V=function(){ie.dispose(),s.delete(f),f.removeEventListener("dispose",V)};var m=V;p!==void 0&&p.texture.dispose();const v=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,C=f.morphAttributes.color!==void 0,A=f.morphAttributes.position||[],T=f.morphAttributes.normal||[],U=f.morphAttributes.color||[];let M=0;v===!0&&(M=1),S===!0&&(M=2),C===!0&&(M=3);let E=f.attributes.position.count*M,k=1;E>e.maxTextureSize&&(k=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const W=new Float32Array(E*k*4*_),ie=new om(W,E,k,_);ie.type=Ar,ie.needsUpdate=!0;const D=M*4;for(let Y=0;Y<_;Y++){const K=A[Y],$=T[Y],j=U[Y],J=E*k*4*Y;for(let oe=0;oe<K.count;oe++){const ae=oe*D;v===!0&&(o.fromBufferAttribute(K,oe),W[J+ae+0]=o.x,W[J+ae+1]=o.y,W[J+ae+2]=o.z,W[J+ae+3]=0),S===!0&&(o.fromBufferAttribute($,oe),W[J+ae+4]=o.x,W[J+ae+5]=o.y,W[J+ae+6]=o.z,W[J+ae+7]=0),C===!0&&(o.fromBufferAttribute(j,oe),W[J+ae+8]=o.x,W[J+ae+9]=o.y,W[J+ae+10]=o.z,W[J+ae+11]=j.itemSize===4?o.w:1)}}p={count:_,texture:ie,size:new Ge(E,k)},s.set(f,p),f.addEventListener("dispose",V)}let u=0;for(let v=0;v<d.length;v++)u+=d[v];const x=f.morphTargetsRelative?1:1-u;h.getUniforms().setValue(n,"morphTargetBaseInfluence",x),h.getUniforms().setValue(n,"morphTargetInfluences",d),h.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}else{const g=d===void 0?0:d.length;let _=i[f.id];if(_===void 0||_.length!==g){_=[];for(let S=0;S<g;S++)_[S]=[S,0];i[f.id]=_}for(let S=0;S<g;S++){const C=_[S];C[0]=S,C[1]=d[S]}_.sort(gM);for(let S=0;S<8;S++)S<g&&_[S][1]?(a[S][0]=_[S][0],a[S][1]=_[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(mM);const p=f.morphAttributes.position,u=f.morphAttributes.normal;let x=0;for(let S=0;S<8;S++){const C=a[S],A=C[0],T=C[1];A!==Number.MAX_SAFE_INTEGER&&T?(p&&f.getAttribute("morphTarget"+S)!==p[A]&&f.setAttribute("morphTarget"+S,p[A]),u&&f.getAttribute("morphNormal"+S)!==u[A]&&f.setAttribute("morphNormal"+S,u[A]),r[S]=T,x+=T):(p&&f.hasAttribute("morphTarget"+S)===!0&&f.deleteAttribute("morphTarget"+S),u&&f.hasAttribute("morphNormal"+S)===!0&&f.deleteAttribute("morphNormal"+S),r[S]=0)}const v=f.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function vM(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class gm extends kn{constructor(e,t,i,r,s,o,a,l,c,f){if(f=f!==void 0?f:ls,f!==ls&&f!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ls&&(i=Tr),i===void 0&&f===mo&&(i=as),super(null,r,s,o,a,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _m=new kn,vm=new gm(1,1);vm.compareFunction=nm;const xm=new om,Mm=new n_,ym=new dm,fd=[],ud=[],hd=new Float32Array(16),dd=new Float32Array(9),pd=new Float32Array(4);function Eo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=fd[r];if(s===void 0&&(s=new Float32Array(r),fd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kl(n,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function yM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function SM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function bM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;pd.set(i),n.uniformMatrix2fv(this.addr,!1,pd),en(t,i)}}function EM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;dd.set(i),n.uniformMatrix3fv(this.addr,!1,dd),en(t,i)}}function wM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;hd.set(i),n.uniformMatrix4fv(this.addr,!1,hd),en(t,i)}}function TM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function AM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function RM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function CM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function LM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function PM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function DM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function UM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function IM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);const s=this.type===n.SAMPLER_2D_SHADOW?vm:_m;t.setTexture2D(e||s,r)}function NM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mm,r)}function FM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ym,r)}function OM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||xm,r)}function kM(n){switch(n){case 5126:return xM;case 35664:return MM;case 35665:return yM;case 35666:return SM;case 35674:return bM;case 35675:return EM;case 35676:return wM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return LM;case 36294:return PM;case 36295:return DM;case 36296:return UM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}function BM(n,e){n.uniform1fv(this.addr,e)}function zM(n,e){const t=Eo(e,this.size,2);n.uniform2fv(this.addr,t)}function HM(n,e){const t=Eo(e,this.size,3);n.uniform3fv(this.addr,t)}function GM(n,e){const t=Eo(e,this.size,4);n.uniform4fv(this.addr,t)}function VM(n,e){const t=Eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function WM(n,e){const t=Eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function XM(n,e){const t=Eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qM(n,e){n.uniform1iv(this.addr,e)}function YM(n,e){n.uniform2iv(this.addr,e)}function $M(n,e){n.uniform3iv(this.addr,e)}function jM(n,e){n.uniform4iv(this.addr,e)}function KM(n,e){n.uniform1uiv(this.addr,e)}function ZM(n,e){n.uniform2uiv(this.addr,e)}function JM(n,e){n.uniform3uiv(this.addr,e)}function QM(n,e){n.uniform4uiv(this.addr,e)}function ey(n,e,t){const i=this.cache,r=e.length,s=Kl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||_m,s[o])}function ty(n,e,t){const i=this.cache,r=e.length,s=Kl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mm,s[o])}function ny(n,e,t){const i=this.cache,r=e.length,s=Kl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ym,s[o])}function iy(n,e,t){const i=this.cache,r=e.length,s=Kl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xm,s[o])}function ry(n){switch(n){case 5126:return BM;case 35664:return zM;case 35665:return HM;case 35666:return GM;case 35674:return VM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return $M;case 35669:case 35673:return jM;case 5125:return KM;case 36294:return ZM;case 36295:return JM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ny;case 36289:case 36303:case 36311:case 36292:return iy}}class sy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kM(t.type)}}class oy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ry(t.type)}}class ay{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const jc=/(\w+)(\])?(\[|\.)?/g;function md(n,e){n.seq.push(e),n.map[e.id]=e}function ly(n,e,t){const i=n.name,r=i.length;for(jc.lastIndex=0;;){const s=jc.exec(i),o=jc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){md(t,c===void 0?new sy(a,n,e):new oy(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new ay(a),md(t,h)),t=h}}}class ul{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ly(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function gd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const cy=37297;let fy=0;function uy(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function hy(n){const e=Mt.getPrimaries(Mt.workingColorSpace),t=Mt.getPrimaries(n);let i;switch(e===t?i="":e===wl&&t===El?i="LinearDisplayP3ToLinearSRGB":e===El&&t===wl&&(i="LinearSRGBToLinearDisplayP3"),n){case cr:case jl:return[i,"LinearTransferOETF"];case on:case cu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function _d(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+uy(n.getShaderSource(e),o)}else return r}function dy(n,e){const t=hy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function py(n,e){let t;switch(e){case Tg:t="Linear";break;case Ag:t="Reinhard";break;case Rg:t="OptimizedCineon";break;case Xp:t="ACESFilmic";break;case Lg:t="AgX";break;case Cg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function my(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qs).join(`
`)}function gy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Qs).join(`
`)}function _y(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qs(n){return n!==""}function vd(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xy=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(n){return n.replace(xy,yy)}const My=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function yy(n,e){let t=Ze[e];if(t===void 0){const i=My.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return If(t)}const Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(n){return n.replace(Sy,by)}function by(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ey(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function wy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case $l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ty(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function Ay(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wp:e="ENVMAP_BLENDING_MULTIPLY";break;case Eg:e="ENVMAP_BLENDING_MIX";break;case wg:e="ENVMAP_BLENDING_ADD";break}return e}function Ry(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Cy(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Ey(t),c=wy(t),f=Ty(t),h=Ay(t),d=Ry(t),m=t.isWebGL2?"":my(t),g=gy(t),_=_y(s),p=r.createProgram();let u,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qs).join(`
`),u.length>0&&(u+=`
`),x=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Qs).join(`
`),x.length>0&&(x+=`
`)):(u=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),x=[m,yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Dr?py("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,dy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),o=If(o),o=vd(o,t),o=xd(o,t),a=If(a),a=vd(a,t),a=xd(a,t),o=Md(o),a=Md(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,u=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const S=v+u+o,C=v+x+a,A=gd(r,r.VERTEX_SHADER,S),T=gd(r,r.FRAGMENT_SHADER,C);r.attachShader(p,A),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function U(W){if(n.debug.checkShaderErrors){const ie=r.getProgramInfoLog(p).trim(),D=r.getShaderInfoLog(A).trim(),V=r.getShaderInfoLog(T).trim();let Y=!0,K=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,A,T);else{const $=_d(r,A,"vertex"),j=_d(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+$+`
`+j)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(D===""||V==="")&&(K=!1);K&&(W.diagnostics={runnable:Y,programLog:ie,vertexShader:{log:D,prefix:u},fragmentShader:{log:V,prefix:x}})}r.deleteShader(A),r.deleteShader(T),M=new ul(r,p),E=vy(r,p)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(p,cy)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=T,this}let Ly=0;class Py{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dy(e),t.set(e,i)),i}}class Dy{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}}function Uy(n,e,t,i,r,s,o){const a=new fu,l=new Py,c=[],f=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function p(M,E,k,W,ie){const D=W.fog,V=ie.geometry,Y=M.isMeshStandardMaterial?W.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||Y),$=K&&K.mapping===$l?K.image.height:null,j=g[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const J=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,oe=J!==void 0?J.length:0;let ae=0;V.morphAttributes.position!==void 0&&(ae=1),V.morphAttributes.normal!==void 0&&(ae=2),V.morphAttributes.color!==void 0&&(ae=3);let q,ee,pe,we;if(j){const En=Ci[j];q=En.vertexShader,ee=En.fragmentShader}else q=M.vertexShader,ee=M.fragmentShader,l.update(M),pe=l.getVertexShaderID(M),we=l.getFragmentShaderID(M);const Ee=n.getRenderTarget(),Ye=ie.isInstancedMesh===!0,je=ie.isBatchedMesh===!0,ke=!!M.map,ht=!!M.matcap,B=!!K,bn=!!M.aoMap,Pe=!!M.lightMap,Xe=!!M.bumpMap,ye=!!M.normalMap,Ut=!!M.displacementMap,tt=!!M.emissiveMap,w=!!M.metalnessMap,y=!!M.roughnessMap,H=M.anisotropy>0,re=M.clearcoat>0,ne=M.iridescence>0,se=M.sheen>0,Se=M.transmission>0,de=H&&!!M.anisotropyMap,_e=re&&!!M.clearcoatMap,Fe=re&&!!M.clearcoatNormalMap,nt=re&&!!M.clearcoatRoughnessMap,te=ne&&!!M.iridescenceMap,xt=ne&&!!M.iridescenceThicknessMap,at=se&&!!M.sheenColorMap,We=se&&!!M.sheenRoughnessMap,Re=!!M.specularMap,ve=!!M.specularColorMap,Ke=!!M.specularIntensityMap,gt=Se&&!!M.transmissionMap,Ft=Se&&!!M.thicknessMap,rt=!!M.gradientMap,le=!!M.alphaMap,P=M.alphaTest>0,ue=!!M.alphaHash,he=!!M.extensions,Be=!!V.attributes.uv1,De=!!V.attributes.uv2,Et=!!V.attributes.uv3;let wt=Dr;return M.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(wt=n.toneMapping),{isWebGL2:f,shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:ee,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:we,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:je,instancing:Ye,instancingColor:Ye&&ie.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:cr,map:ke,matcap:ht,envMap:B,envMapMode:B&&K.mapping,envMapCubeUVHeight:$,aoMap:bn,lightMap:Pe,bumpMap:Xe,normalMap:ye,displacementMap:d&&Ut,emissiveMap:tt,normalMapObjectSpace:ye&&M.normalMapType===Gg,normalMapTangentSpace:ye&&M.normalMapType===tm,metalnessMap:w,roughnessMap:y,anisotropy:H,anisotropyMap:de,clearcoat:re,clearcoatMap:_e,clearcoatNormalMap:Fe,clearcoatRoughnessMap:nt,iridescence:ne,iridescenceMap:te,iridescenceThicknessMap:xt,sheen:se,sheenColorMap:at,sheenRoughnessMap:We,specularMap:Re,specularColorMap:ve,specularIntensityMap:Ke,transmission:Se,transmissionMap:gt,thicknessMap:Ft,gradientMap:rt,opaque:M.transparent===!1&&M.blending===no,alphaMap:le,alphaTest:P,alphaHash:ue,combine:M.combine,mapUv:ke&&_(M.map.channel),aoMapUv:bn&&_(M.aoMap.channel),lightMapUv:Pe&&_(M.lightMap.channel),bumpMapUv:Xe&&_(M.bumpMap.channel),normalMapUv:ye&&_(M.normalMap.channel),displacementMapUv:Ut&&_(M.displacementMap.channel),emissiveMapUv:tt&&_(M.emissiveMap.channel),metalnessMapUv:w&&_(M.metalnessMap.channel),roughnessMapUv:y&&_(M.roughnessMap.channel),anisotropyMapUv:de&&_(M.anisotropyMap.channel),clearcoatMapUv:_e&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:at&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(M.sheenRoughnessMap.channel),specularMapUv:Re&&_(M.specularMap.channel),specularColorMapUv:ve&&_(M.specularColorMap.channel),specularIntensityMapUv:Ke&&_(M.specularIntensityMap.channel),transmissionMapUv:gt&&_(M.transmissionMap.channel),thicknessMapUv:Ft&&_(M.thicknessMap.channel),alphaMapUv:le&&_(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ye||H),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:De,vertexUv3s:Et,pointsUvs:ie.isPoints===!0&&!!V.attributes.uv&&(ke||le),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:ie.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ae,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:wt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===Ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_i,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:he&&M.extensions.derivatives===!0,extensionFragDepth:he&&M.extensions.fragDepth===!0,extensionDrawBuffers:he&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){const E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(const k in M.defines)E.push(k),E.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(x(E,M),v(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function x(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function S(M){const E=g[M.type];let k;if(E){const W=Ci[E];k=m_.clone(W.uniforms)}else k=M.uniforms;return k}function C(M,E){let k;for(let W=0,ie=c.length;W<ie;W++){const D=c[W];if(D.cacheKey===E){k=D,++k.usedTimes;break}}return k===void 0&&(k=new Cy(n,E,M,s),c.push(k)),k}function A(M){if(--M.usedTimes===0){const E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function T(M){l.remove(M)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:S,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:U}}function Iy(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function Ny(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,d,m,g,_,p){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},n[e]=u):(u.id=h.id,u.object=h,u.geometry=d,u.material=m,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=_,u.group=p),e++,u}function a(h,d,m,g,_,p){const u=o(h,d,m,g,_,p);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):t.push(u)}function l(h,d,m,g,_,p){const u=o(h,d,m,g,_,p);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function c(h,d){t.length>1&&t.sort(h||Ny),i.length>1&&i.sort(d||Sd),r.length>1&&r.sort(d||Sd)}function f(){for(let h=e,d=n.length;h<d;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:f,sort:c}}function Fy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new bd,n.set(i,[o])):r>=s.length?(o=new bd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Oy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ce};break;case"SpotLight":t={position:new L,direction:new L,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function ky(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let By=0;function zy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hy(n,e){const t=new Oy,i=ky(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new L);const s=new L,o=new At,a=new At;function l(f,h){let d=0,m=0,g=0;for(let W=0;W<9;W++)r.probe[W].set(0,0,0);let _=0,p=0,u=0,x=0,v=0,S=0,C=0,A=0,T=0,U=0,M=0;f.sort(zy);const E=h===!0?Math.PI:1;for(let W=0,ie=f.length;W<ie;W++){const D=f[W],V=D.color,Y=D.intensity,K=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=V.r*Y*E,m+=V.g*Y*E,g+=V.b*Y*E;else if(D.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(D.sh.coefficients[j],Y);M++}else if(D.isDirectionalLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){const J=D.shadow,oe=i.get(D);oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,r.directionalShadow[_]=oe,r.directionalShadowMap[_]=$,r.directionalShadowMatrix[_]=D.shadow.matrix,S++}r.directional[_]=j,_++}else if(D.isSpotLight){const j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(V).multiplyScalar(Y*E),j.distance=K,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,r.spot[u]=j;const J=D.shadow;if(D.map&&(r.spotLightMap[T]=D.map,T++,J.updateMatrices(D),D.castShadow&&U++),r.spotLightMatrix[u]=J.matrix,D.castShadow){const oe=i.get(D);oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,r.spotShadow[u]=oe,r.spotShadowMap[u]=$,A++}u++}else if(D.isRectAreaLight){const j=t.get(D);j.color.copy(V).multiplyScalar(Y),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),r.rectArea[x]=j,x++}else if(D.isPointLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity*E),j.distance=D.distance,j.decay=D.decay,D.castShadow){const J=D.shadow,oe=i.get(D);oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,oe.shadowCameraNear=J.camera.near,oe.shadowCameraFar=J.camera.far,r.pointShadow[p]=oe,r.pointShadowMap[p]=$,r.pointShadowMatrix[p]=D.shadow.matrix,C++}r.point[p]=j,p++}else if(D.isHemisphereLight){const j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(Y*E),j.groundColor.copy(D.groundColor).multiplyScalar(Y*E),r.hemi[v]=j,v++}}x>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=m,r.ambient[2]=g;const k=r.hash;(k.directionalLength!==_||k.pointLength!==p||k.spotLength!==u||k.rectAreaLength!==x||k.hemiLength!==v||k.numDirectionalShadows!==S||k.numPointShadows!==C||k.numSpotShadows!==A||k.numSpotMaps!==T||k.numLightProbes!==M)&&(r.directional.length=_,r.spot.length=u,r.rectArea.length=x,r.point.length=p,r.hemi.length=v,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=A+T-U,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=M,k.directionalLength=_,k.pointLength=p,k.spotLength=u,k.rectAreaLength=x,k.hemiLength=v,k.numDirectionalShadows=S,k.numPointShadows=C,k.numSpotShadows=A,k.numSpotMaps=T,k.numLightProbes=M,r.version=By++)}function c(f,h){let d=0,m=0,g=0,_=0,p=0;const u=h.matrixWorldInverse;for(let x=0,v=f.length;x<v;x++){const S=f[x];if(S.isDirectionalLight){const C=r.directional[d];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),d++}else if(S.isSpotLight){const C=r.spot[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(u),g++}else if(S.isRectAreaLight){const C=r.rectArea[_];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),a.identity(),o.copy(S.matrixWorld),o.premultiply(u),a.extractRotation(o),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const C=r.point[m];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(u),m++}else if(S.isHemisphereLight){const C=r.hemi[p];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(u),p++}}}return{setup:l,setupView:c,state:r}}function Ed(n,e){const t=new Hy(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(h){i.push(h)}function a(h){r.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Gy(n,e){let t=new WeakMap;function i(s,o=0){const a=t.get(s);let l;return a===void 0?(l=new Ed(n,e),t.set(s,[l])):o>=a.length?(l=new Ed(n,e),a.push(l)):l=a[o],l}function r(){t=new WeakMap}return{get:i,dispose:r}}class Vy extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Wy extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`;function Yy(n,e,t){let i=new uu;const r=new Ge,s=new Ge,o=new ln,a=new Vy({depthPacking:Hg}),l=new Wy,c={},f=t.maxTextureSize,h={[Nr]:Ln,[Ln]:Nr,[_i]:_i},d=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new gn;g.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ae(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gp;let u=this.type;this.render=function(A,T,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),W=n.state;W.setBlending(Pr),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const ie=u!==Zi&&this.type===Zi,D=u===Zi&&this.type!==Zi;for(let V=0,Y=A.length;V<Y;V++){const K=A[V],$=K.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const j=$.getFrameExtents();if(r.multiply(j),s.copy($.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/j.x),r.x=s.x*j.x,$.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/j.y),r.y=s.y*j.y,$.mapSize.y=s.y)),$.map===null||ie===!0||D===!0){const oe=this.type!==Zi?{minFilter:Rn,magFilter:Rn}:{};$.map!==null&&$.map.dispose(),$.map=new ps(r.x,r.y,oe),$.map.texture.name=K.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const J=$.getViewportCount();for(let oe=0;oe<J;oe++){const ae=$.getViewport(oe);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),W.viewport(o),$.updateMatrices(K,oe),i=$.getFrustum(),S(T,U,$.camera,K,this.type)}$.isPointLightShadow!==!0&&this.type===Zi&&x($,U),$.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(M,E,k)};function x(A,T){const U=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ps(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,U,d,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,U,m,_,null)}function v(A,T,U,M){let E=null;const k=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)E=k;else if(E=U.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const W=E.uuid,ie=T.uuid;let D=c[W];D===void 0&&(D={},c[W]=D);let V=D[ie];V===void 0&&(V=E.clone(),D[ie]=V,T.addEventListener("dispose",C)),E=V}if(E.visible=T.visible,E.wireframe=T.wireframe,M===Zi?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:h[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,U.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const W=n.properties.get(E);W.light=U}return E}function S(A,T,U,M,E){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Zi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);const ie=e.update(A),D=A.material;if(Array.isArray(D)){const V=ie.groups;for(let Y=0,K=V.length;Y<K;Y++){const $=V[Y],j=D[$.materialIndex];if(j&&j.visible){const J=v(A,j,M,E);A.onBeforeShadow(n,A,T,U,ie,J,$),n.renderBufferDirect(U,null,ie,J,A,$),A.onAfterShadow(n,A,T,U,ie,J,$)}}}else if(D.visible){const V=v(A,D,M,E);A.onBeforeShadow(n,A,T,U,ie,V,null),n.renderBufferDirect(U,null,ie,V,A,null),A.onAfterShadow(n,A,T,U,ie,V,null)}}const W=A.children;for(let ie=0,D=W.length;ie<D;ie++)S(W[ie],T,U,M,E)}function C(A){A.target.removeEventListener("dispose",C);for(const U in c){const M=c[U],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function $y(n,e,t){const i=t.isWebGL2;function r(){let P=!1;const ue=new ln;let he=null;const Be=new ln(0,0,0,0);return{setMask:function(De){he!==De&&!P&&(n.colorMask(De,De,De,De),he=De)},setLocked:function(De){P=De},setClear:function(De,Et,wt,tn,En){En===!0&&(De*=tn,Et*=tn,wt*=tn),ue.set(De,Et,wt,tn),Be.equals(ue)===!1&&(n.clearColor(De,Et,wt,tn),Be.copy(ue))},reset:function(){P=!1,he=null,Be.set(-1,0,0,0)}}}function s(){let P=!1,ue=null,he=null,Be=null;return{setTest:function(De){De?je(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(De){ue!==De&&!P&&(n.depthMask(De),ue=De)},setFunc:function(De){if(he!==De){switch(De){case _g:n.depthFunc(n.NEVER);break;case vg:n.depthFunc(n.ALWAYS);break;case xg:n.depthFunc(n.LESS);break;case Sl:n.depthFunc(n.LEQUAL);break;case Mg:n.depthFunc(n.EQUAL);break;case yg:n.depthFunc(n.GEQUAL);break;case Sg:n.depthFunc(n.GREATER);break;case bg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=De}},setLocked:function(De){P=De},setClear:function(De){Be!==De&&(n.clearDepth(De),Be=De)},reset:function(){P=!1,ue=null,he=null,Be=null}}}function o(){let P=!1,ue=null,he=null,Be=null,De=null,Et=null,wt=null,tn=null,En=null;return{setTest:function(Tt){P||(Tt?je(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Tt){ue!==Tt&&!P&&(n.stencilMask(Tt),ue=Tt)},setFunc:function(Tt,wn,Ai){(he!==Tt||Be!==wn||De!==Ai)&&(n.stencilFunc(Tt,wn,Ai),he=Tt,Be=wn,De=Ai)},setOp:function(Tt,wn,Ai){(Et!==Tt||wt!==wn||tn!==Ai)&&(n.stencilOp(Tt,wn,Ai),Et=Tt,wt=wn,tn=Ai)},setLocked:function(Tt){P=Tt},setClear:function(Tt){En!==Tt&&(n.clearStencil(Tt),En=Tt)},reset:function(){P=!1,ue=null,he=null,Be=null,De=null,Et=null,wt=null,tn=null,En=null}}}const a=new r,l=new s,c=new o,f=new WeakMap,h=new WeakMap;let d={},m={},g=new WeakMap,_=[],p=null,u=!1,x=null,v=null,S=null,C=null,A=null,T=null,U=null,M=new Ce(0,0,0),E=0,k=!1,W=null,ie=null,D=null,V=null,Y=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,j=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=j>=2);let oe=null,ae={};const q=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),pe=new ln().fromArray(q),we=new ln().fromArray(ee);function Ee(P,ue,he,Be){const De=new Uint8Array(4),Et=n.createTexture();n.bindTexture(P,Et),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let wt=0;wt<he;wt++)i&&(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)?n.texImage3D(ue,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(ue+wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Et}const Ye={};Ye[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),je(n.DEPTH_TEST),l.setFunc(Sl),tt(!1),w(oh),je(n.CULL_FACE),ye(Pr);function je(P){d[P]!==!0&&(n.enable(P),d[P]=!0)}function ke(P){d[P]!==!1&&(n.disable(P),d[P]=!1)}function ht(P,ue){return m[P]!==ue?(n.bindFramebuffer(P,ue),m[P]=ue,i&&(P===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ue),P===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ue)),!0):!1}function B(P,ue){let he=_,Be=!1;if(P)if(he=g.get(ue),he===void 0&&(he=[],g.set(ue,he)),P.isWebGLMultipleRenderTargets){const De=P.texture;if(he.length!==De.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,wt=De.length;Et<wt;Et++)he[Et]=n.COLOR_ATTACHMENT0+Et;he.length=De.length,Be=!0}}else he[0]!==n.COLOR_ATTACHMENT0&&(he[0]=n.COLOR_ATTACHMENT0,Be=!0);else he[0]!==n.BACK&&(he[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function bn(P){return p!==P?(n.useProgram(P),p=P,!0):!1}const Pe={[ns]:n.FUNC_ADD,[ng]:n.FUNC_SUBTRACT,[ig]:n.FUNC_REVERSE_SUBTRACT};if(i)Pe[fh]=n.MIN,Pe[uh]=n.MAX;else{const P=e.get("EXT_blend_minmax");P!==null&&(Pe[fh]=P.MIN_EXT,Pe[uh]=P.MAX_EXT)}const Xe={[rg]:n.ZERO,[sg]:n.ONE,[og]:n.SRC_COLOR,[Ef]:n.SRC_ALPHA,[hg]:n.SRC_ALPHA_SATURATE,[fg]:n.DST_COLOR,[lg]:n.DST_ALPHA,[ag]:n.ONE_MINUS_SRC_COLOR,[wf]:n.ONE_MINUS_SRC_ALPHA,[ug]:n.ONE_MINUS_DST_COLOR,[cg]:n.ONE_MINUS_DST_ALPHA,[dg]:n.CONSTANT_COLOR,[pg]:n.ONE_MINUS_CONSTANT_COLOR,[mg]:n.CONSTANT_ALPHA,[gg]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(P,ue,he,Be,De,Et,wt,tn,En,Tt){if(P===Pr){u===!0&&(ke(n.BLEND),u=!1);return}if(u===!1&&(je(n.BLEND),u=!0),P!==tg){if(P!==x||Tt!==k){if((v!==ns||A!==ns)&&(n.blendEquation(n.FUNC_ADD),v=ns,A=ns),Tt)switch(P){case no:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case no:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ah:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}S=null,C=null,T=null,U=null,M.set(0,0,0),E=0,x=P,k=Tt}return}De=De||ue,Et=Et||he,wt=wt||Be,(ue!==v||De!==A)&&(n.blendEquationSeparate(Pe[ue],Pe[De]),v=ue,A=De),(he!==S||Be!==C||Et!==T||wt!==U)&&(n.blendFuncSeparate(Xe[he],Xe[Be],Xe[Et],Xe[wt]),S=he,C=Be,T=Et,U=wt),(tn.equals(M)===!1||En!==E)&&(n.blendColor(tn.r,tn.g,tn.b,En),M.copy(tn),E=En),x=P,k=!1}function Ut(P,ue){P.side===_i?ke(n.CULL_FACE):je(n.CULL_FACE);let he=P.side===Ln;ue&&(he=!he),tt(he),P.blending===no&&P.transparent===!1?ye(Pr):ye(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),a.setMask(P.colorWrite);const Be=P.stencilWrite;c.setTest(Be),Be&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),H(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?je(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(P){W!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),W=P)}function w(P){P!==Q0?(je(n.CULL_FACE),P!==ie&&(P===oh?n.cullFace(n.BACK):P===eg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),ie=P}function y(P){P!==D&&($&&n.lineWidth(P),D=P)}function H(P,ue,he){P?(je(n.POLYGON_OFFSET_FILL),(V!==ue||Y!==he)&&(n.polygonOffset(ue,he),V=ue,Y=he)):ke(n.POLYGON_OFFSET_FILL)}function re(P){P?je(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function ne(P){P===void 0&&(P=n.TEXTURE0+K-1),oe!==P&&(n.activeTexture(P),oe=P)}function se(P,ue,he){he===void 0&&(oe===null?he=n.TEXTURE0+K-1:he=oe);let Be=ae[he];Be===void 0&&(Be={type:void 0,texture:void 0},ae[he]=Be),(Be.type!==P||Be.texture!==ue)&&(oe!==he&&(n.activeTexture(he),oe=he),n.bindTexture(P,ue||Ye[P]),Be.type=P,Be.texture=ue)}function Se(){const P=ae[oe];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Fe(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function We(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ke(P){pe.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),pe.copy(P))}function gt(P){we.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),we.copy(P))}function Ft(P,ue){let he=h.get(ue);he===void 0&&(he=new WeakMap,h.set(ue,he));let Be=he.get(P);Be===void 0&&(Be=n.getUniformBlockIndex(ue,P.name),he.set(P,Be))}function rt(P,ue){const Be=h.get(ue).get(P);f.get(ue)!==Be&&(n.uniformBlockBinding(ue,Be,P.__bindingPointIndex),f.set(ue,Be))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},oe=null,ae={},m={},g=new WeakMap,_=[],p=null,u=!1,x=null,v=null,S=null,C=null,A=null,T=null,U=null,M=new Ce(0,0,0),E=0,k=!1,W=null,ie=null,D=null,V=null,Y=null,pe.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:je,disable:ke,bindFramebuffer:ht,drawBuffers:B,useProgram:bn,setBlending:ye,setMaterial:Ut,setFlipSided:tt,setCullFace:w,setLineWidth:y,setPolygonOffset:H,setScissorTest:re,activeTexture:ne,bindTexture:se,unbindTexture:Se,compressedTexImage2D:de,compressedTexImage3D:_e,texImage2D:Re,texImage3D:ve,updateUBOMapping:Ft,uniformBlockBinding:rt,texStorage2D:at,texStorage3D:We,texSubImage2D:Fe,texSubImage3D:nt,compressedTexSubImage2D:te,compressedTexSubImage3D:xt,scissor:Ke,viewport:gt,reset:le}}function jy(n,e,t,i,r,s,o){const a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap;let h;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return m?new OffscreenCanvas(w,y):Al("canvas")}function _(w,y,H,re){let ne=1;if((w.width>re||w.height>re)&&(ne=re/Math.max(w.width,w.height)),ne<1||y===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){const se=y?Uf:Math.floor,Se=se(ne*w.width),de=se(ne*w.height);h===void 0&&(h=g(Se,de));const _e=H?g(Se,de):h;return _e.width=Se,_e.height=de,_e.getContext("2d").drawImage(w,0,0,Se,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+Se+"x"+de+")."),_e}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function p(w){return zh(w.width)&&zh(w.height)}function u(w){return a?!1:w.wrapS!==vi||w.wrapT!==vi||w.minFilter!==Rn&&w.minFilter!==si}function x(w,y){return w.generateMipmaps&&y&&w.minFilter!==Rn&&w.minFilter!==si}function v(w){n.generateMipmap(w)}function S(w,y,H,re,ne=!1){if(a===!1)return y;if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let se=y;if(y===n.RED&&(H===n.FLOAT&&(se=n.R32F),H===n.HALF_FLOAT&&(se=n.R16F),H===n.UNSIGNED_BYTE&&(se=n.R8)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(se=n.R8UI),H===n.UNSIGNED_SHORT&&(se=n.R16UI),H===n.UNSIGNED_INT&&(se=n.R32UI),H===n.BYTE&&(se=n.R8I),H===n.SHORT&&(se=n.R16I),H===n.INT&&(se=n.R32I)),y===n.RG&&(H===n.FLOAT&&(se=n.RG32F),H===n.HALF_FLOAT&&(se=n.RG16F),H===n.UNSIGNED_BYTE&&(se=n.RG8)),y===n.RGBA){const Se=ne?bl:Mt.getTransfer(re);H===n.FLOAT&&(se=n.RGBA32F),H===n.HALF_FLOAT&&(se=n.RGBA16F),H===n.UNSIGNED_BYTE&&(se=Se===Ct?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function C(w,y,H){return x(w,H)===!0||w.isFramebufferTexture&&w.minFilter!==Rn&&w.minFilter!==si?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function A(w){return w===Rn||w===hh||w===Mc?n.NEAREST:n.LINEAR}function T(w){const y=w.target;y.removeEventListener("dispose",T),M(y),y.isVideoTexture&&f.delete(y)}function U(w){const y=w.target;y.removeEventListener("dispose",U),k(y)}function M(w){const y=i.get(w);if(y.__webglInit===void 0)return;const H=w.source,re=d.get(H);if(re){const ne=re[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&E(w),Object.keys(re).length===0&&d.delete(H)}i.remove(w)}function E(w){const y=i.get(w);n.deleteTexture(y.__webglTexture);const H=w.source,re=d.get(H);delete re[y.__cacheKey],o.memory.textures--}function k(w){const y=w.texture,H=i.get(w),re=i.get(y);if(re.__webglTexture!==void 0&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(H.__webglFramebuffer[ne]))for(let se=0;se<H.__webglFramebuffer[ne].length;se++)n.deleteFramebuffer(H.__webglFramebuffer[ne][se]);else n.deleteFramebuffer(H.__webglFramebuffer[ne]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[ne])}else{if(Array.isArray(H.__webglFramebuffer))for(let ne=0;ne<H.__webglFramebuffer.length;ne++)n.deleteFramebuffer(H.__webglFramebuffer[ne]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ne=0;ne<H.__webglColorRenderbuffer.length;ne++)H.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[ne]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ne=0,se=y.length;ne<se;ne++){const Se=i.get(y[ne]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(y[ne])}i.remove(y),i.remove(w)}let W=0;function ie(){W=0}function D(){const w=W;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),W+=1,w}function V(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Y(w,y){const H=i.get(w);if(w.isVideoTexture&&Ut(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){const re=w.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(H,w,y);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function K(w,y){const H=i.get(w);if(w.version>0&&H.__version!==w.version){pe(H,w,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function $(w,y){const H=i.get(w);if(w.version>0&&H.__version!==w.version){pe(H,w,y);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function j(w,y){const H=i.get(w);if(w.version>0&&H.__version!==w.version){we(H,w,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}const J={[Rf]:n.REPEAT,[vi]:n.CLAMP_TO_EDGE,[Cf]:n.MIRRORED_REPEAT},oe={[Rn]:n.NEAREST,[hh]:n.NEAREST_MIPMAP_NEAREST,[Mc]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Pg]:n.LINEAR_MIPMAP_NEAREST,[Qo]:n.LINEAR_MIPMAP_LINEAR},ae={[Vg]:n.NEVER,[jg]:n.ALWAYS,[Wg]:n.LESS,[nm]:n.LEQUAL,[Xg]:n.EQUAL,[$g]:n.GEQUAL,[qg]:n.GREATER,[Yg]:n.NOTEQUAL};function q(w,y,H){if(H?(n.texParameteri(w,n.TEXTURE_WRAP_S,J[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,J[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,J[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,oe[y.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,oe[y.minFilter])):(n.texParameteri(w,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(w,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==vi||y.wrapT!==vi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(w,n.TEXTURE_MAG_FILTER,A(y.magFilter)),n.texParameteri(w,n.TEXTURE_MIN_FILTER,A(y.minFilter)),y.minFilter!==Rn&&y.minFilter!==si&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===Rn||y.minFilter!==Mc&&y.minFilter!==Qo||y.type===Ar&&e.has("OES_texture_float_linear")===!1||a===!1&&y.type===ea&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(n.texParameterf(w,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function ee(w,y){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));const re=y.source;let ne=d.get(re);ne===void 0&&(ne={},d.set(re,ne));const se=V(y);if(se!==w.__cacheKey){ne[se]===void 0&&(ne[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[se].usedTimes++;const Se=ne[w.__cacheKey];Se!==void 0&&(ne[w.__cacheKey].usedTimes--,Se.usedTimes===0&&E(y)),w.__cacheKey=se,w.__webglTexture=ne[se].texture}return H}function pe(w,y,H){let re=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=n.TEXTURE_3D);const ne=ee(w,y),se=y.source;t.bindTexture(re,w.__webglTexture,n.TEXTURE0+H);const Se=i.get(se);if(se.version!==Se.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);const de=Mt.getPrimaries(Mt.workingColorSpace),_e=y.colorSpace===li?null:Mt.getPrimaries(y.colorSpace),Fe=y.colorSpace===li||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const nt=u(y)&&p(y.image)===!1;let te=_(y.image,nt,!1,r.maxTextureSize);te=tt(y,te);const xt=p(te)||a,at=s.convert(y.format,y.colorSpace);let We=s.convert(y.type),Re=S(y.internalFormat,at,We,y.colorSpace,y.isVideoTexture);q(re,y,xt);let ve;const Ke=y.mipmaps,gt=a&&y.isVideoTexture!==!0&&Re!==Qp,Ft=Se.__version===void 0||ne===!0,rt=C(y,te,xt);if(y.isDepthTexture)Re=n.DEPTH_COMPONENT,a?y.type===Ar?Re=n.DEPTH_COMPONENT32F:y.type===Tr?Re=n.DEPTH_COMPONENT24:y.type===as?Re=n.DEPTH24_STENCIL8:Re=n.DEPTH_COMPONENT16:y.type===Ar&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===ls&&Re===n.DEPTH_COMPONENT&&y.type!==lu&&y.type!==Tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Tr,We=s.convert(y.type)),y.format===mo&&Re===n.DEPTH_COMPONENT&&(Re=n.DEPTH_STENCIL,y.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=as,We=s.convert(y.type))),Ft&&(gt?t.texStorage2D(n.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,at,We,null));else if(y.isDataTexture)if(Ke.length>0&&xt){gt&&Ft&&t.texStorage2D(n.TEXTURE_2D,rt,Re,Ke[0].width,Ke[0].height);for(let le=0,P=Ke.length;le<P;le++)ve=Ke[le],gt?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,at,We,ve.data):t.texImage2D(n.TEXTURE_2D,le,Re,ve.width,ve.height,0,at,We,ve.data);y.generateMipmaps=!1}else gt?(Ft&&t.texStorage2D(n.TEXTURE_2D,rt,Re,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,at,We,te.data)):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,at,We,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){gt&&Ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,Re,Ke[0].width,Ke[0].height,te.depth);for(let le=0,P=Ke.length;le<P;le++)ve=Ke[le],y.format!==xi?at!==null?gt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,te.depth,at,ve.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Re,ve.width,ve.height,te.depth,0,ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,te.depth,at,We,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Re,ve.width,ve.height,te.depth,0,at,We,ve.data)}else{gt&&Ft&&t.texStorage2D(n.TEXTURE_2D,rt,Re,Ke[0].width,Ke[0].height);for(let le=0,P=Ke.length;le<P;le++)ve=Ke[le],y.format!==xi?at!==null?gt?t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,at,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Re,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,at,We,ve.data):t.texImage2D(n.TEXTURE_2D,le,Re,ve.width,ve.height,0,at,We,ve.data)}else if(y.isDataArrayTexture)gt?(Ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rt,Re,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,at,We,te.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,at,We,te.data);else if(y.isData3DTexture)gt?(Ft&&t.texStorage3D(n.TEXTURE_3D,rt,Re,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,at,We,te.data)):t.texImage3D(n.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,at,We,te.data);else if(y.isFramebufferTexture){if(Ft)if(gt)t.texStorage2D(n.TEXTURE_2D,rt,Re,te.width,te.height);else{let le=te.width,P=te.height;for(let ue=0;ue<rt;ue++)t.texImage2D(n.TEXTURE_2D,ue,Re,le,P,0,at,We,null),le>>=1,P>>=1}}else if(Ke.length>0&&xt){gt&&Ft&&t.texStorage2D(n.TEXTURE_2D,rt,Re,Ke[0].width,Ke[0].height);for(let le=0,P=Ke.length;le<P;le++)ve=Ke[le],gt?t.texSubImage2D(n.TEXTURE_2D,le,0,0,at,We,ve):t.texImage2D(n.TEXTURE_2D,le,Re,at,We,ve);y.generateMipmaps=!1}else gt?(Ft&&t.texStorage2D(n.TEXTURE_2D,rt,Re,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,at,We,te)):t.texImage2D(n.TEXTURE_2D,0,Re,at,We,te);x(y,xt)&&v(re),Se.__version=se.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function we(w,y,H){if(y.image.length!==6)return;const re=ee(w,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);const se=i.get(ne);if(ne.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+H);const Se=Mt.getPrimaries(Mt.workingColorSpace),de=y.colorSpace===li?null:Mt.getPrimaries(y.colorSpace),_e=y.colorSpace===li||Se===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Fe=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,te=[];for(let le=0;le<6;le++)!Fe&&!nt?te[le]=_(y.image[le],!1,!0,r.maxCubemapSize):te[le]=nt?y.image[le].image:y.image[le],te[le]=tt(y,te[le]);const xt=te[0],at=p(xt)||a,We=s.convert(y.format,y.colorSpace),Re=s.convert(y.type),ve=S(y.internalFormat,We,Re,y.colorSpace),Ke=a&&y.isVideoTexture!==!0,gt=se.__version===void 0||re===!0;let Ft=C(y,xt,at);q(n.TEXTURE_CUBE_MAP,y,at);let rt;if(Fe){Ke&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ve,xt.width,xt.height);for(let le=0;le<6;le++){rt=te[le].mipmaps;for(let P=0;P<rt.length;P++){const ue=rt[P];y.format!==xi?We!==null?Ke?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P,0,0,ue.width,ue.height,We,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P,ve,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P,0,0,ue.width,ue.height,We,Re,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P,ve,ue.width,ue.height,0,We,Re,ue.data)}}}else{rt=y.mipmaps,Ke&&gt&&(rt.length>0&&Ft++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,ve,te[0].width,te[0].height));for(let le=0;le<6;le++)if(nt){Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,te[le].width,te[le].height,We,Re,te[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ve,te[le].width,te[le].height,0,We,Re,te[le].data);for(let P=0;P<rt.length;P++){const he=rt[P].image[le].image;Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P+1,0,0,he.width,he.height,We,Re,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P+1,ve,he.width,he.height,0,We,Re,he.data)}}else{Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,We,Re,te[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ve,We,Re,te[le]);for(let P=0;P<rt.length;P++){const ue=rt[P];Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P+1,0,0,We,Re,ue.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,P+1,ve,We,Re,ue.image[le])}}}x(y,at)&&v(n.TEXTURE_CUBE_MAP),se.__version=ne.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ee(w,y,H,re,ne,se){const Se=s.convert(H.format,H.colorSpace),de=s.convert(H.type),_e=S(H.internalFormat,Se,de,H.colorSpace);if(!i.get(y).__hasExternalTextures){const nt=Math.max(1,y.width>>se),te=Math.max(1,y.height>>se);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,se,_e,nt,te,y.depth,0,Se,de,null):t.texImage2D(ne,se,_e,nt,te,0,Se,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),ye(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ne,i.get(H).__webglTexture,0,Xe(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ne,i.get(H).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(w,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let re=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||ye(y)){const ne=y.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Ar?re=n.DEPTH_COMPONENT32F:ne.type===Tr&&(re=n.DEPTH_COMPONENT24));const se=Xe(y);ye(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,re,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,re,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,re,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){const re=Xe(y);H&&ye(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,y.width,y.height):ye(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,w)}else{const re=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ne=0;ne<re.length;ne++){const se=re[ne],Se=s.convert(se.format,se.colorSpace),de=s.convert(se.type),_e=S(se.internalFormat,Se,de,se.colorSpace),Fe=Xe(y);H&&ye(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,_e,y.width,y.height):ye(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,_e,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,_e,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Y(y.depthTexture,0);const re=i.get(y.depthTexture).__webglTexture,ne=Xe(y);if(y.depthTexture.format===ls)ye(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(y.depthTexture.format===mo)ye(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ke(w){const y=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");je(y.__webglFramebuffer,w)}else if(H){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]=n.createRenderbuffer(),Ye(y.__webglDepthbuffer[re],w,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),Ye(y.__webglDepthbuffer,w,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(w,y,H){const re=i.get(w);y!==void 0&&Ee(re.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ke(w)}function B(w){const y=w.texture,H=i.get(w),re=i.get(y);w.addEventListener("dispose",U),w.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=y.version,o.memory.textures++);const ne=w.isWebGLCubeRenderTarget===!0,se=w.isWebGLMultipleRenderTargets===!0,Se=p(w)||a;if(ne){H.__webglFramebuffer=[];for(let de=0;de<6;de++)if(a&&y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[de]=[];for(let _e=0;_e<y.mipmaps.length;_e++)H.__webglFramebuffer[de][_e]=n.createFramebuffer()}else H.__webglFramebuffer[de]=n.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)H.__webglFramebuffer[de]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(se)if(r.drawBuffers){const de=w.texture;for(let _e=0,Fe=de.length;_e<Fe;_e++){const nt=i.get(de[_e]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&w.samples>0&&ye(w)===!1){const de=se?y:[y];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _e=0;_e<de.length;_e++){const Fe=de[_e];H.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[_e]);const nt=s.convert(Fe.format,Fe.colorSpace),te=s.convert(Fe.type),xt=S(Fe.internalFormat,nt,te,Fe.colorSpace,w.isXRRenderTarget===!0),at=Xe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,xt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,H.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),q(n.TEXTURE_CUBE_MAP,y,Se);for(let de=0;de<6;de++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)Ee(H.__webglFramebuffer[de][_e],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else Ee(H.__webglFramebuffer[de],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);x(y,Se)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){const de=w.texture;for(let _e=0,Fe=de.length;_e<Fe;_e++){const nt=de[_e],te=i.get(nt);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),q(n.TEXTURE_2D,nt,Se),Ee(H.__webglFramebuffer,w,nt,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,0),x(nt,Se)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(a?de=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,re.__webglTexture),q(de,y,Se),a&&y.mipmaps&&y.mipmaps.length>0)for(let _e=0;_e<y.mipmaps.length;_e++)Ee(H.__webglFramebuffer[_e],w,y,n.COLOR_ATTACHMENT0,de,_e);else Ee(H.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,de,0);x(y,Se)&&v(de),t.unbindTexture()}w.depthBuffer&&ke(w)}function bn(w){const y=p(w)||a,H=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let re=0,ne=H.length;re<ne;re++){const se=H[re];if(x(se,y)){const Se=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,de=i.get(se).__webglTexture;t.bindTexture(Se,de),v(Se),t.unbindTexture()}}}function Pe(w){if(a&&w.samples>0&&ye(w)===!1){const y=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],H=w.width,re=w.height;let ne=n.COLOR_BUFFER_BIT;const se=[],Se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(w),_e=w.isWebGLMultipleRenderTargets===!0;if(_e)for(let Fe=0;Fe<y.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Fe=0;Fe<y.length;Fe++){se.push(n.COLOR_ATTACHMENT0+Fe),w.depthBuffer&&se.push(Se);const nt=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(nt===!1&&(w.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),_e&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[Fe]),nt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Se]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Se])),_e){const te=i.get(y[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,H,re,0,0,H,re,ne,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Fe=0;Fe<y.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,de.__webglColorRenderbuffer[Fe]);const nt=i.get(y[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}}function Xe(w){return Math.min(r.maxSamples,w.samples)}function ye(w){const y=i.get(w);return a&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ut(w){const y=o.render.frame;f.get(w)!==y&&(f.set(w,y),w.update())}function tt(w,y){const H=w.colorSpace,re=w.format,ne=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Pf||H!==cr&&H!==li&&(Mt.getTransfer(H)===Ct?a===!1?e.has("EXT_sRGB")===!0&&re===xi?(w.format=Pf,w.minFilter=si,w.generateMipmaps=!1):y=rm.sRGBToLinear(y):(re!==xi||ne!==Ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}this.allocateTextureUnit=D,this.resetTextureUnits=ie,this.setTexture2D=Y,this.setTexture2DArray=K,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=ht,this.setupRenderTarget=B,this.updateRenderTargetMipmap=bn,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ye}function Ky(n,e,t){const i=t.isWebGL2;function r(s,o=li){let a;const l=Mt.getTransfer(o);if(s===Ur)return n.UNSIGNED_BYTE;if(s===$p)return n.UNSIGNED_SHORT_4_4_4_4;if(s===jp)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Dg)return n.BYTE;if(s===Ug)return n.SHORT;if(s===lu)return n.UNSIGNED_SHORT;if(s===Yp)return n.INT;if(s===Tr)return n.UNSIGNED_INT;if(s===Ar)return n.FLOAT;if(s===ea)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Ig)return n.ALPHA;if(s===xi)return n.RGBA;if(s===Ng)return n.LUMINANCE;if(s===Fg)return n.LUMINANCE_ALPHA;if(s===ls)return n.DEPTH_COMPONENT;if(s===mo)return n.DEPTH_STENCIL;if(s===Pf)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Og)return n.RED;if(s===Kp)return n.RED_INTEGER;if(s===kg)return n.RG;if(s===Zp)return n.RG_INTEGER;if(s===Jp)return n.RGBA_INTEGER;if(s===yc||s===Sc||s===bc||s===Ec)if(l===Ct)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===yc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Sc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===bc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===yc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Sc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===bc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ec)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dh||s===ph||s===mh||s===gh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===dh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ph)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===mh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===gh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Qp)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===_h||s===vh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===_h)return l===Ct?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===vh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===xh||s===Mh||s===yh||s===Sh||s===bh||s===Eh||s===wh||s===Th||s===Ah||s===Rh||s===Ch||s===Lh||s===Ph||s===Dh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===xh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Mh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===bh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Eh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Th)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ah)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Rh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ch)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Lh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ph)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Dh)return l===Ct?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===wc||s===Uh||s===Ih)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===wc)return l===Ct?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Uh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ih)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bg||s===Nh||s===Fh||s===Oh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===wc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Nh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===as?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class Zy extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class On extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jy={type:"move"};class Kc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),u=this._getHandJoint(c,_);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jy)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new On;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Qy extends So{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,f=null,h=null,d=null,m=null,g=null;const _=t.getContextAttributes();let p=null,u=null;const x=[],v=[],S=new Ge;let C=null;const A=new ai;A.layers.enable(1),A.viewport=new ln;const T=new ai;T.layers.enable(2),T.viewport=new ln;const U=[A,T],M=new Zy;M.layers.enable(1),M.layers.enable(2);let E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=x[q];return ee===void 0&&(ee=new Kc,x[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=x[q];return ee===void 0&&(ee=new Kc,x[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=x[q];return ee===void 0&&(ee=new Kc,x[q]=ee),ee.getHandSpace()};function W(q){const ee=v.indexOf(q.inputSource);if(ee===-1)return;const pe=x[ee];pe!==void 0&&(pe.update(q.inputSource,q.frame,c||o),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function ie(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",D);for(let q=0;q<x.length;q++){const ee=v[q];ee!==null&&(v[q]=null,x[q].disconnect(ee))}E=null,k=null,e.setRenderTarget(p),m=null,d=null,h=null,r=null,u=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const ee={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new ps(m.framebufferWidth,m.framebufferHeight,{format:xi,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ee=null,pe=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?mo:ls,pe=_.stencil?as:Tr);const Ee={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ee),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),u=new ps(d.textureWidth,d.textureHeight,{format:xi,type:Ur,depthTexture:new gm(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Ye=e.properties.get(u);Ye.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(q){for(let ee=0;ee<q.removed.length;ee++){const pe=q.removed[ee],we=v.indexOf(pe);we>=0&&(v[we]=null,x[we].disconnect(pe))}for(let ee=0;ee<q.added.length;ee++){const pe=q.added[ee];let we=v.indexOf(pe);if(we===-1){for(let Ye=0;Ye<x.length;Ye++)if(Ye>=v.length){v.push(pe),we=Ye;break}else if(v[Ye]===null){v[Ye]=pe,we=Ye;break}if(we===-1)break}const Ee=x[we];Ee&&Ee.connect(pe)}}const V=new L,Y=new L;function K(q,ee,pe){V.setFromMatrixPosition(ee.matrixWorld),Y.setFromMatrixPosition(pe.matrixWorld);const we=V.distanceTo(Y),Ee=ee.projectionMatrix.elements,Ye=pe.projectionMatrix.elements,je=Ee[14]/(Ee[10]-1),ke=Ee[14]/(Ee[10]+1),ht=(Ee[9]+1)/Ee[5],B=(Ee[9]-1)/Ee[5],bn=(Ee[8]-1)/Ee[0],Pe=(Ye[8]+1)/Ye[0],Xe=je*bn,ye=je*Pe,Ut=we/(-bn+Pe),tt=Ut*-bn;ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(tt),q.translateZ(Ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();const w=je+Ut,y=ke+Ut,H=Xe-tt,re=ye+(we-tt),ne=ht*ke/y*w,se=B*ke/y*w;q.projectionMatrix.makePerspective(H,re,ne,se,w,y),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function $(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;M.near=T.near=A.near=q.near,M.far=T.far=A.far=q.far,(E!==M.near||k!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,k=M.far);const ee=q.parent,pe=M.cameras;$(M,ee);for(let we=0;we<pe.length;we++)$(pe[we],ee);pe.length===2?K(M,A,T):M.projectionMatrix.copy(A.projectionMatrix),j(q,M,ee)};function j(q,ee,pe){pe===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Df*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)};let J=null;function oe(q,ee){if(f=ee.getViewerPose(c||o),g=ee,f!==null){const pe=f.views;m!==null&&(e.setRenderTargetFramebuffer(u,m.framebuffer),e.setRenderTarget(u));let we=!1;pe.length!==M.cameras.length&&(M.cameras.length=0,we=!0);for(let Ee=0;Ee<pe.length;Ee++){const Ye=pe[Ee];let je=null;if(m!==null)je=m.getViewport(Ye);else{const ht=h.getViewSubImage(d,Ye);je=ht.viewport,Ee===0&&(e.setRenderTargetTextures(u,ht.colorTexture,d.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(u))}let ke=U[Ee];ke===void 0&&(ke=new ai,ke.layers.enable(Ee),ke.viewport=new ln,U[Ee]=ke),ke.matrix.fromArray(Ye.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ye.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(je.x,je.y,je.width,je.height),Ee===0&&(M.matrix.copy(ke.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),we===!0&&M.cameras.push(ke)}}for(let pe=0;pe<x.length;pe++){const we=v[pe],Ee=x[pe];we!==null&&Ee!==void 0&&Ee.update(we,ee,c||o)}J&&J(q,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const ae=new pm;ae.setAnimationLoop(oe),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}}function eS(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,um(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,x,v,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),h(p,u)):u.isMeshPhongMaterial?(s(p,u),f(p,u)):u.isMeshStandardMaterial?(s(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,S)):u.isMeshMatcapMaterial?(s(p,u),g(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),_(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?l(p,u,x,v):u.isSpriteMaterial?c(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Ln&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Ln&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const x=e.get(u).envMap;if(x&&(p.envMap.value=x,p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;const v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*v,t(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function l(p,u,x,v){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*x,p.scale.value=v*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function c(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function f(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function h(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),e.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,x){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ln&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,u){u.matcap&&(p.matcap.value=u.matcap)}function _(p,u){const x=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tS(n,e,t,i){let r={},s={},o=[];const a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,v){const S=v.program;i.uniformBlockBinding(x,S)}function c(x,v){let S=r[x.id];S===void 0&&(g(x),S=f(x),r[x.id]=S,x.addEventListener("dispose",p));const C=v.program;i.updateUBOMapping(x,C);const A=e.render.frame;s[x.id]!==A&&(d(x),s[x.id]=A)}function f(x){const v=h();x.__bindingPointIndex=v;const S=n.createBuffer(),C=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,S),S}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const v=r[x.id],S=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,T=S.length;A<T;A++){const U=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,E=U.length;M<E;M++){const k=U[M];if(m(k,A,M,C)===!0){const W=k.__offset,ie=Array.isArray(k.value)?k.value:[k.value];let D=0;for(let V=0;V<ie.length;V++){const Y=ie[V],K=_(Y);typeof Y=="number"||typeof Y=="boolean"?(k.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,W+D,k.__data)):Y.isMatrix3?(k.__data[0]=Y.elements[0],k.__data[1]=Y.elements[1],k.__data[2]=Y.elements[2],k.__data[3]=0,k.__data[4]=Y.elements[3],k.__data[5]=Y.elements[4],k.__data[6]=Y.elements[5],k.__data[7]=0,k.__data[8]=Y.elements[6],k.__data[9]=Y.elements[7],k.__data[10]=Y.elements[8],k.__data[11]=0):(Y.toArray(k.__data,D),D+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,v,S,C){const A=x.value,T=v+"_"+S;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{const U=C[T];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return C[T]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(x){const v=x.uniforms;let S=0;const C=16;for(let T=0,U=v.length;T<U;T++){const M=Array.isArray(v[T])?v[T]:[v[T]];for(let E=0,k=M.length;E<k;E++){const W=M[E],ie=Array.isArray(W.value)?W.value:[W.value];for(let D=0,V=ie.length;D<V;D++){const Y=ie[D],K=_(Y),$=S%C;$!==0&&C-$<K.boundary&&(S+=C-$),W.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=S,S+=K.storage}}}const A=S%C;return A>0&&(S+=C-A),x.__size=S,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){const v=x.target;v.removeEventListener("dispose",p);const S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function u(){for(const x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Sm{constructor(e={}){const{canvas:t=Zg(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;const m=new Uint32Array(4),g=new Int32Array(4);let _=null,p=null;const u=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Dr,this.toneMappingExposure=1;const v=this;let S=!1,C=0,A=0,T=null,U=-1,M=null;const E=new ln,k=new ln;let W=null;const ie=new Ce(0);let D=0,V=t.width,Y=t.height,K=1,$=null,j=null;const J=new ln(0,0,V,Y),oe=new ln(0,0,V,Y);let ae=!1;const q=new uu;let ee=!1,pe=!1,we=null;const Ee=new At,Ye=new Ge,je=new L,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return T===null?K:1}let B=i;function bn(b,N){for(let G=0;G<b.length;G++){const X=b[G],z=t.getContext(X,N);if(z!==null)return z}return null}try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${au}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",P,!1),t.addEventListener("webglcontextcreationerror",ue,!1),B===null){const N=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&N.shift(),B=bn(N,b),B===null)throw bn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Pe,Xe,ye,Ut,tt,w,y,H,re,ne,se,Se,de,_e,Fe,nt,te,xt,at,We,Re,ve,Ke,gt;function Ft(){Pe=new uM(B),Xe=new sM(B,Pe,e),Pe.init(Xe),ve=new Ky(B,Pe,Xe),ye=new $y(B,Pe,Xe),Ut=new pM(B),tt=new Iy,w=new jy(B,Pe,ye,tt,Xe,ve,Ut),y=new aM(v),H=new fM(v),re=new S_(B,Xe),Ke=new iM(B,Pe,re,Xe),ne=new hM(B,re,Ut,Ke),se=new vM(B,ne,re,Ut),at=new _M(B,Xe,w),nt=new oM(tt),Se=new Uy(v,y,H,Pe,Xe,Ke,nt),de=new eS(v,tt),_e=new Fy,Fe=new Gy(Pe,Xe),xt=new nM(v,y,H,ye,se,d,l),te=new Yy(v,se,Xe),gt=new tS(B,Ut,Xe,ye),We=new rM(B,Pe,Ut,Xe),Re=new dM(B,Pe,Ut,Xe),Ut.programs=Se.programs,v.capabilities=Xe,v.extensions=Pe,v.properties=tt,v.renderLists=_e,v.shadowMap=te,v.state=ye,v.info=Ut}Ft();const rt=new Qy(v,B);this.xr=rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=Pe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Pe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(V,Y,!1))},this.getSize=function(b){return b.set(V,Y)},this.setSize=function(b,N,G=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,Y=N,t.width=Math.floor(b*K),t.height=Math.floor(N*K),G===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(V*K,Y*K).floor()},this.setDrawingBufferSize=function(b,N,G){V=b,Y=N,K=G,t.width=Math.floor(b*G),t.height=Math.floor(N*G),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(E)},this.getViewport=function(b){return b.copy(J)},this.setViewport=function(b,N,G,X){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,N,G,X),ye.viewport(E.copy(J).multiplyScalar(K).floor())},this.getScissor=function(b){return b.copy(oe)},this.setScissor=function(b,N,G,X){b.isVector4?oe.set(b.x,b.y,b.z,b.w):oe.set(b,N,G,X),ye.scissor(k.copy(oe).multiplyScalar(K).floor())},this.getScissorTest=function(){return ae},this.setScissorTest=function(b){ye.setScissorTest(ae=b)},this.setOpaqueSort=function(b){$=b},this.setTransparentSort=function(b){j=b},this.getClearColor=function(b){return b.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(b=!0,N=!0,G=!0){let X=0;if(b){let z=!1;if(T!==null){const me=T.texture.format;z=me===Jp||me===Zp||me===Kp}if(z){const me=T.texture.type,be=me===Ur||me===Tr||me===lu||me===as||me===$p||me===jp,Ue=xt.getClearColor(),He=xt.getClearAlpha(),it=Ue.r,qe=Ue.g,$e=Ue.b;be?(m[0]=it,m[1]=qe,m[2]=$e,m[3]=He,B.clearBufferuiv(B.COLOR,0,m)):(g[0]=it,g[1]=qe,g[2]=$e,g[3]=He,B.clearBufferiv(B.COLOR,0,g))}else X|=B.COLOR_BUFFER_BIT}N&&(X|=B.DEPTH_BUFFER_BIT),G&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",P,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),_e.dispose(),Fe.dispose(),tt.dispose(),y.dispose(),H.dispose(),se.dispose(),Ke.dispose(),gt.dispose(),Se.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",En),rt.removeEventListener("sessionend",Tt),we&&(we.dispose(),we=null),wn.stop()};function le(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const b=Ut.autoReset,N=te.enabled,G=te.autoUpdate,X=te.needsUpdate,z=te.type;Ft(),Ut.autoReset=b,te.enabled=N,te.autoUpdate=G,te.needsUpdate=X,te.type=z}function ue(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function he(b){const N=b.target;N.removeEventListener("dispose",he),Be(N)}function Be(b){De(b),tt.remove(b)}function De(b){const N=tt.get(b).programs;N!==void 0&&(N.forEach(function(G){Se.releaseProgram(G)}),b.isShaderMaterial&&Se.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,G,X,z,me){N===null&&(N=ke);const be=z.isMesh&&z.matrixWorld.determinant()<0,Ue=Y0(b,N,G,X,z);ye.setMaterial(X,be);let He=G.index,it=1;if(X.wireframe===!0){if(He=ne.getWireframeAttribute(G),He===void 0)return;it=2}const qe=G.drawRange,$e=G.attributes.position;let Vt=qe.start*it,zn=(qe.start+qe.count)*it;me!==null&&(Vt=Math.max(Vt,me.start*it),zn=Math.min(zn,(me.start+me.count)*it)),He!==null?(Vt=Math.max(Vt,0),zn=Math.min(zn,He.count)):$e!=null&&(Vt=Math.max(Vt,0),zn=Math.min(zn,$e.count));const nn=zn-Vt;if(nn<0||nn===1/0)return;Ke.setup(z,X,Ue,G,He);let Hi,It=We;if(He!==null&&(Hi=re.get(He),It=Re,It.setIndex(Hi)),z.isMesh)X.wireframe===!0?(ye.setLineWidth(X.wireframeLinewidth*ht()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(z.isLine){let st=X.linewidth;st===void 0&&(st=1),ye.setLineWidth(st*ht()),z.isLineSegments?It.setMode(B.LINES):z.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else z.isPoints?It.setMode(B.POINTS):z.isSprite&&It.setMode(B.TRIANGLES);if(z.isBatchedMesh)It.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)It.renderInstances(Vt,nn,z.count);else if(G.isInstancedBufferGeometry){const st=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,gc=Math.min(G.instanceCount,st);It.renderInstances(Vt,nn,gc)}else It.render(Vt,nn)};function Et(b,N,G){b.transparent===!0&&b.side===_i&&b.forceSinglePass===!1?(b.side=Ln,b.needsUpdate=!0,Ea(b,N,G),b.side=Nr,b.needsUpdate=!0,Ea(b,N,G),b.side=_i):Ea(b,N,G)}this.compile=function(b,N,G=null){G===null&&(G=b),p=Fe.get(G),p.init(),x.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),b!==G&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights(v._useLegacyLights);const X=new Set;return b.traverse(function(z){const me=z.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){const Ue=me[be];Et(Ue,G,z),X.add(Ue)}else Et(me,G,z),X.add(me)}),x.pop(),p=null,X},this.compileAsync=function(b,N,G=null){const X=this.compile(b,N,G);return new Promise(z=>{function me(){if(X.forEach(function(be){tt.get(be).currentProgram.isReady()&&X.delete(be)}),X.size===0){z(b);return}setTimeout(me,10)}Pe.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let wt=null;function tn(b){wt&&wt(b)}function En(){wn.stop()}function Tt(){wn.start()}const wn=new pm;wn.setAnimationLoop(tn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(b){wt=b,rt.setAnimationLoop(b),b===null?wn.stop():wn.start()},rt.addEventListener("sessionstart",En),rt.addEventListener("sessionend",Tt),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,T),p=Fe.get(b,x.length),p.init(),x.push(p),Ee.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),q.setFromProjectionMatrix(Ee),pe=this.localClippingEnabled,ee=nt.init(this.clippingPlanes,pe),_=_e.get(b,u.length),_.init(),u.push(_),Ai(b,N,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort($,j),this.info.render.frame++,ee===!0&&nt.beginShadows();const G=p.state.shadowsArray;if(te.render(G,b,N),ee===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset(),xt.render(_,b),p.setupLights(v._useLegacyLights),N.isArrayCamera){const X=N.cameras;for(let z=0,me=X.length;z<me;z++){const be=X[z];eh(_,b,be,be.viewport)}}else eh(_,b,N);T!==null&&(w.updateMultisampleRenderTarget(T),w.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(v,b,N),Ke.resetDefaultState(),U=-1,M=null,x.pop(),x.length>0?p=x[x.length-1]:p=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function Ai(b,N,G,X){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){X&&je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ee);const be=se.update(b),Ue=b.material;Ue.visible&&_.push(b,be,Ue,G,je.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const be=se.update(b),Ue=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),je.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),je.copy(be.boundingSphere.center)),je.applyMatrix4(b.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ue)){const He=be.groups;for(let it=0,qe=He.length;it<qe;it++){const $e=He[it],Vt=Ue[$e.materialIndex];Vt&&Vt.visible&&_.push(b,be,Vt,G,je.z,$e)}}else Ue.visible&&_.push(b,be,Ue,G,je.z,null)}}const me=b.children;for(let be=0,Ue=me.length;be<Ue;be++)Ai(me[be],N,G,X)}function eh(b,N,G,X){const z=b.opaque,me=b.transmissive,be=b.transparent;p.setupLightsView(G),ee===!0&&nt.setGlobalState(v.clippingPlanes,G),me.length>0&&q0(z,me,N,G),X&&ye.viewport(E.copy(X)),z.length>0&&ba(z,N,G),me.length>0&&ba(me,N,G),be.length>0&&ba(be,N,G),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function q0(b,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;const me=Xe.isWebGL2;we===null&&(we=new ps(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")?ea:Ur,minFilter:Qo,samples:me?4:0})),v.getDrawingBufferSize(Ye),me?we.setSize(Ye.x,Ye.y):we.setSize(Uf(Ye.x),Uf(Ye.y));const be=v.getRenderTarget();v.setRenderTarget(we),v.getClearColor(ie),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();const Ue=v.toneMapping;v.toneMapping=Dr,ba(b,G,X),w.updateMultisampleRenderTarget(we),w.updateRenderTargetMipmap(we);let He=!1;for(let it=0,qe=N.length;it<qe;it++){const $e=N[it],Vt=$e.object,zn=$e.geometry,nn=$e.material,Hi=$e.group;if(nn.side===_i&&Vt.layers.test(X.layers)){const It=nn.side;nn.side=Ln,nn.needsUpdate=!0,th(Vt,G,X,zn,nn,Hi),nn.side=It,nn.needsUpdate=!0,He=!0}}He===!0&&(w.updateMultisampleRenderTarget(we),w.updateRenderTargetMipmap(we)),v.setRenderTarget(be),v.setClearColor(ie,D),v.toneMapping=Ue}function ba(b,N,G){const X=N.isScene===!0?N.overrideMaterial:null;for(let z=0,me=b.length;z<me;z++){const be=b[z],Ue=be.object,He=be.geometry,it=X===null?be.material:X,qe=be.group;Ue.layers.test(G.layers)&&th(Ue,N,G,He,it,qe)}}function th(b,N,G,X,z,me){b.onBeforeRender(v,N,G,X,z,me),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(v,N,G,X,b,me),z.transparent===!0&&z.side===_i&&z.forceSinglePass===!1?(z.side=Ln,z.needsUpdate=!0,v.renderBufferDirect(G,N,X,z,b,me),z.side=Nr,z.needsUpdate=!0,v.renderBufferDirect(G,N,X,z,b,me),z.side=_i):v.renderBufferDirect(G,N,X,z,b,me),b.onAfterRender(v,N,G,X,z,me)}function Ea(b,N,G){N.isScene!==!0&&(N=ke);const X=tt.get(b),z=p.state.lights,me=p.state.shadowsArray,be=z.state.version,Ue=Se.getParameters(b,z.state,me,N,G),He=Se.getProgramCacheKey(Ue);let it=X.programs;X.environment=b.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(b.isMeshStandardMaterial?H:y).get(b.envMap||X.environment),it===void 0&&(b.addEventListener("dispose",he),it=new Map,X.programs=it);let qe=it.get(He);if(qe!==void 0){if(X.currentProgram===qe&&X.lightsStateVersion===be)return ih(b,Ue),qe}else Ue.uniforms=Se.getUniforms(b),b.onBuild(G,Ue,v),b.onBeforeCompile(Ue,v),qe=Se.acquireProgram(Ue,He),it.set(He,qe),X.uniforms=Ue.uniforms;const $e=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=nt.uniform),ih(b,Ue),X.needsLights=j0(b),X.lightsStateVersion=be,X.needsLights&&($e.ambientLightColor.value=z.state.ambient,$e.lightProbe.value=z.state.probe,$e.directionalLights.value=z.state.directional,$e.directionalLightShadows.value=z.state.directionalShadow,$e.spotLights.value=z.state.spot,$e.spotLightShadows.value=z.state.spotShadow,$e.rectAreaLights.value=z.state.rectArea,$e.ltc_1.value=z.state.rectAreaLTC1,$e.ltc_2.value=z.state.rectAreaLTC2,$e.pointLights.value=z.state.point,$e.pointLightShadows.value=z.state.pointShadow,$e.hemisphereLights.value=z.state.hemi,$e.directionalShadowMap.value=z.state.directionalShadowMap,$e.directionalShadowMatrix.value=z.state.directionalShadowMatrix,$e.spotShadowMap.value=z.state.spotShadowMap,$e.spotLightMatrix.value=z.state.spotLightMatrix,$e.spotLightMap.value=z.state.spotLightMap,$e.pointShadowMap.value=z.state.pointShadowMap,$e.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=qe,X.uniformsList=null,qe}function nh(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=ul.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function ih(b,N){const G=tt.get(b);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Y0(b,N,G,X,z){N.isScene!==!0&&(N=ke),w.resetTextureUnits();const me=N.fog,be=X.isMeshStandardMaterial?N.environment:null,Ue=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:cr,He=(X.isMeshStandardMaterial?H:y).get(X.envMap||be),it=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qe=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),$e=!!G.morphAttributes.position,Vt=!!G.morphAttributes.normal,zn=!!G.morphAttributes.color;let nn=Dr;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(nn=v.toneMapping);const Hi=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,It=Hi!==void 0?Hi.length:0,st=tt.get(X),gc=p.state.lights;if(ee===!0&&(pe===!0||b!==M)){const ii=b===M&&X.id===U;nt.setState(X,b,ii)}let Ot=!1;X.version===st.__version?(st.needsLights&&st.lightsStateVersion!==gc.state.version||st.outputColorSpace!==Ue||z.isBatchedMesh&&st.batching===!1||!z.isBatchedMesh&&st.batching===!0||z.isInstancedMesh&&st.instancing===!1||!z.isInstancedMesh&&st.instancing===!0||z.isSkinnedMesh&&st.skinning===!1||!z.isSkinnedMesh&&st.skinning===!0||z.isInstancedMesh&&st.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&st.instancingColor===!1&&z.instanceColor!==null||st.envMap!==He||X.fog===!0&&st.fog!==me||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==nt.numPlanes||st.numIntersection!==nt.numIntersection)||st.vertexAlphas!==it||st.vertexTangents!==qe||st.morphTargets!==$e||st.morphNormals!==Vt||st.morphColors!==zn||st.toneMapping!==nn||Xe.isWebGL2===!0&&st.morphTargetsCount!==It)&&(Ot=!0):(Ot=!0,st.__version=X.version);let Vr=st.currentProgram;Ot===!0&&(Vr=Ea(X,N,z));let rh=!1,Ro=!1,_c=!1;const vn=Vr.getUniforms(),Wr=st.uniforms;if(ye.useProgram(Vr.program)&&(rh=!0,Ro=!0,_c=!0),X.id!==U&&(U=X.id,Ro=!0),rh||M!==b){vn.setValue(B,"projectionMatrix",b.projectionMatrix),vn.setValue(B,"viewMatrix",b.matrixWorldInverse);const ii=vn.map.cameraPosition;ii!==void 0&&ii.setValue(B,je.setFromMatrixPosition(b.matrixWorld)),Xe.logarithmicDepthBuffer&&vn.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vn.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,Ro=!0,_c=!0)}if(z.isSkinnedMesh){vn.setOptional(B,z,"bindMatrix"),vn.setOptional(B,z,"bindMatrixInverse");const ii=z.skeleton;ii&&(Xe.floatVertexTextures?(ii.boneTexture===null&&ii.computeBoneTexture(),vn.setValue(B,"boneTexture",ii.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}z.isBatchedMesh&&(vn.setOptional(B,z,"batchingTexture"),vn.setValue(B,"batchingTexture",z._matricesTexture,w));const vc=G.morphAttributes;if((vc.position!==void 0||vc.normal!==void 0||vc.color!==void 0&&Xe.isWebGL2===!0)&&at.update(z,G,Vr),(Ro||st.receiveShadow!==z.receiveShadow)&&(st.receiveShadow=z.receiveShadow,vn.setValue(B,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Wr.envMap.value=He,Wr.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),Ro&&(vn.setValue(B,"toneMappingExposure",v.toneMappingExposure),st.needsLights&&$0(Wr,_c),me&&X.fog===!0&&de.refreshFogUniforms(Wr,me),de.refreshMaterialUniforms(Wr,X,K,Y,we),ul.upload(B,nh(st),Wr,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ul.upload(B,nh(st),Wr,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vn.setValue(B,"center",z.center),vn.setValue(B,"modelViewMatrix",z.modelViewMatrix),vn.setValue(B,"normalMatrix",z.normalMatrix),vn.setValue(B,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ii=X.uniformsGroups;for(let xc=0,K0=ii.length;xc<K0;xc++)if(Xe.isWebGL2){const sh=ii[xc];gt.update(sh,Vr),gt.bind(sh,Vr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Vr}function $0(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function j0(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,N,G){tt.get(b.texture).__webglTexture=N,tt.get(b.depthTexture).__webglTexture=G;const X=tt.get(b);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,N){const G=tt.get(b);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,G=0){T=b,C=N,A=G;let X=!0,z=null,me=!1,be=!1;if(b){const He=tt.get(b);He.__useDefaultFramebuffer!==void 0?(ye.bindFramebuffer(B.FRAMEBUFFER,null),X=!1):He.__webglFramebuffer===void 0?w.setupRenderTarget(b):He.__hasExternalTextures&&w.rebindTextures(b,tt.get(b.texture).__webglTexture,tt.get(b.depthTexture).__webglTexture);const it=b.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(be=!0);const qe=tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?z=qe[N][G]:z=qe[N],me=!0):Xe.isWebGL2&&b.samples>0&&w.useMultisampledRTT(b)===!1?z=tt.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?z=qe[G]:z=qe,E.copy(b.viewport),k.copy(b.scissor),W=b.scissorTest}else E.copy(J).multiplyScalar(K).floor(),k.copy(oe).multiplyScalar(K).floor(),W=ae;if(ye.bindFramebuffer(B.FRAMEBUFFER,z)&&Xe.drawBuffers&&X&&ye.drawBuffers(b,z),ye.viewport(E),ye.scissor(k),ye.setScissorTest(W),me){const He=tt.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+N,He.__webglTexture,G)}else if(be){const He=tt.get(b.texture),it=N||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.__webglTexture,G||0,it)}U=-1},this.readRenderTargetPixels=function(b,N,G,X,z,me,be){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ue=Ue[be]),Ue){ye.bindFramebuffer(B.FRAMEBUFFER,Ue);try{const He=b.texture,it=He.format,qe=He.type;if(it!==xi&&ve.convert(it)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const $e=qe===ea&&(Pe.has("EXT_color_buffer_half_float")||Xe.isWebGL2&&Pe.has("EXT_color_buffer_float"));if(qe!==Ur&&ve.convert(qe)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===Ar&&(Xe.isWebGL2||Pe.has("OES_texture_float")||Pe.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-X&&G>=0&&G<=b.height-z&&B.readPixels(N,G,X,z,ve.convert(it),ve.convert(qe),me)}finally{const He=T!==null?tt.get(T).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.copyFramebufferToTexture=function(b,N,G=0){const X=Math.pow(2,-G),z=Math.floor(N.image.width*X),me=Math.floor(N.image.height*X);w.setTexture2D(N,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,b.x,b.y,z,me),ye.unbindTexture()},this.copyTextureToTexture=function(b,N,G,X=0){const z=N.image.width,me=N.image.height,be=ve.convert(G.format),Ue=ve.convert(G.type);w.setTexture2D(G,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment),N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,X,b.x,b.y,z,me,be,Ue,N.image.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,X,b.x,b.y,N.mipmaps[0].width,N.mipmaps[0].height,be,N.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,X,b.x,b.y,be,Ue,N.image),X===0&&G.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),ye.unbindTexture()},this.copyTextureToTexture3D=function(b,N,G,X,z=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const me=b.max.x-b.min.x+1,be=b.max.y-b.min.y+1,Ue=b.max.z-b.min.z+1,He=ve.convert(X.format),it=ve.convert(X.type);let qe;if(X.isData3DTexture)w.setTexture3D(X,0),qe=B.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)w.setTexture2DArray(X,0),qe=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const $e=B.getParameter(B.UNPACK_ROW_LENGTH),Vt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),zn=B.getParameter(B.UNPACK_SKIP_PIXELS),nn=B.getParameter(B.UNPACK_SKIP_ROWS),Hi=B.getParameter(B.UNPACK_SKIP_IMAGES),It=G.isCompressedTexture?G.mipmaps[z]:G.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,b.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,b.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,b.min.z),G.isDataTexture||G.isData3DTexture?B.texSubImage3D(qe,z,N.x,N.y,N.z,me,be,Ue,He,it,It.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(qe,z,N.x,N.y,N.z,me,be,Ue,He,It.data)):B.texSubImage3D(qe,z,N.x,N.y,N.z,me,be,Ue,He,it,It),B.pixelStorei(B.UNPACK_ROW_LENGTH,$e),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zn),B.pixelStorei(B.UNPACK_SKIP_ROWS,nn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Hi),z===0&&X.generateMipmaps&&B.generateMipmap(qe),ye.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){C=0,A=0,T=null,ye.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===cu?"display-p3":"srgb",t.unpackColorSpace=Mt.workingColorSpace===jl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===on?cs:em}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===cs?on:cr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class nS extends Sm{}nS.prototype.isWebGL1Renderer=!0;class du{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=i}clone(){return new du(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class iS extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class rS{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new L;class Rl{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=er(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=er(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=er(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=er(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),i=bt(i,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bm extends bo{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Uo=new L,Hs=new L,Gs=new L,Vs=new Ge,Io=new Ge,Em=new At,Ya=new L,No=new L,$a=new L,wd=new Ge,Zc=new Ge,Td=new Ge;class sS extends fn{constructor(e=new bm){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new gn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new rS(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Rl(i,3,0,!1)),zs.setAttribute("uv",new Rl(i,2,3,!1))}this.geometry=zs,this.material=e,this.center=new Ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;ja(Ya.set(-.5,-.5,0),Gs,o,Hs,r,s),ja(No.set(.5,-.5,0),Gs,o,Hs,r,s),ja($a.set(.5,.5,0),Gs,o,Hs,r,s),wd.set(0,0),Zc.set(1,0),Td.set(1,1);let a=e.ray.intersectTriangle(Ya,No,$a,!1,Uo);if(a===null&&(ja(No.set(-.5,.5,0),Gs,o,Hs,r,s),Zc.set(0,1),a=e.ray.intersectTriangle(Ya,$a,No,!1,Uo),a===null))return;const l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:oi.getInterpolation(Uo,Ya,No,$a,wd,Zc,Td,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ja(n,e,t,i,r,s){Vs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Io.x=s*Vs.x-r*Vs.y,Io.y=r*Vs.x+s*Vs.y):Io.copy(Vs),n.copy(e),n.x+=Io.x,n.y+=Io.y,n.applyMatrix4(Em)}class Ad extends Qn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new At,Rd=new At,Ka=[],Cd=new ys,oS=new At,Fo=new Ae,Oo=new ua;class Ld extends Ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ad(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,oS)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),Cd.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Cd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ua),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ws),Oo.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),e.ray.intersectsSphere(Oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ws),Rd.multiplyMatrices(i,Ws),Fo.matrixWorld=Rd,Fo.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){const l=Ka[o];l.instanceId=s,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ad(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class aS extends kn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class pu extends gn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new L,f=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const m=i+h/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,l.push(f.x,f.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(a,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xt extends gn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],d=[],m=[];let g=0;const _=[],p=i/2;let u=0;x(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new vt(h,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(m,2));function x(){const S=new L,C=new L;let A=0;const T=(t-e)/i;for(let U=0;U<=s;U++){const M=[],E=U/s,k=E*(t-e)+e;for(let W=0;W<=r;W++){const ie=W/r,D=ie*l+a,V=Math.sin(D),Y=Math.cos(D);C.x=k*V,C.y=-E*i+p,C.z=k*Y,h.push(C.x,C.y,C.z),S.set(V,T,Y).normalize(),d.push(S.x,S.y,S.z),m.push(ie,1-E),M.push(g++)}_.push(M)}for(let U=0;U<r;U++)for(let M=0;M<s;M++){const E=_[M][U],k=_[M+1][U],W=_[M+1][U+1],ie=_[M][U+1];f.push(E,k,ie),f.push(k,W,ie),A+=6}c.addGroup(u,A,0),u+=A}function v(S){const C=g,A=new Ge,T=new L;let U=0;const M=S===!0?e:t,E=S===!0?1:-1;for(let W=1;W<=r;W++)h.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),g++;const k=g;for(let W=0;W<=r;W++){const D=W/r*l+a,V=Math.cos(D),Y=Math.sin(D);T.x=M*Y,T.y=p*E,T.z=M*V,h.push(T.x,T.y,T.z),d.push(0,E,0),A.x=V*.5+.5,A.y=Y*.5*E+.5,m.push(A.x,A.y),g++}for(let W=0;W<r;W++){const ie=C+W,D=k+W;S===!0?f.push(D,D+1,ie):f.push(D+1,D,ie),U+=3}c.addGroup(u,U,S===!0?1:2),u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gs extends Xt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new gs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wo extends gn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];a(r),c(i),f(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const v=new L,S=new L,C=new L;for(let A=0;A<t.length;A+=3)m(t[A+0],v),m(t[A+1],S),m(t[A+2],C),l(v,S,C,x)}function l(x,v,S,C){const A=C+1,T=[];for(let U=0;U<=A;U++){T[U]=[];const M=x.clone().lerp(S,U/A),E=v.clone().lerp(S,U/A),k=A-U;for(let W=0;W<=k;W++)W===0&&U===A?T[U][W]=M:T[U][W]=M.clone().lerp(E,W/k)}for(let U=0;U<A;U++)for(let M=0;M<2*(A-U)-1;M++){const E=Math.floor(M/2);M%2===0?(d(T[U][E+1]),d(T[U+1][E]),d(T[U][E])):(d(T[U][E+1]),d(T[U+1][E+1]),d(T[U+1][E]))}}function c(x){const v=new L;for(let S=0;S<s.length;S+=3)v.x=s[S+0],v.y=s[S+1],v.z=s[S+2],v.normalize().multiplyScalar(x),s[S+0]=v.x,s[S+1]=v.y,s[S+2]=v.z}function f(){const x=new L;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const S=p(x)/2/Math.PI+.5,C=u(x)/Math.PI+.5;o.push(S,1-C)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const v=o[x+0],S=o[x+2],C=o[x+4],A=Math.max(v,S,C),T=Math.min(v,S,C);A>.9&&T<.1&&(v<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function m(x,v){const S=x*3;v.x=e[S+0],v.y=e[S+1],v.z=e[S+2]}function g(){const x=new L,v=new L,S=new L,C=new L,A=new Ge,T=new Ge,U=new Ge;for(let M=0,E=0;M<s.length;M+=9,E+=6){x.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),S.set(s[M+6],s[M+7],s[M+8]),A.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),U.set(o[E+4],o[E+5]),C.copy(x).add(v).add(S).divideScalar(3);const k=p(C);_(A,E+0,x,k),_(T,E+2,v,k),_(U,E+4,S,k)}}function _(x,v,S,C){C<0&&x.x===1&&(o[v]=x.x-1),S.x===0&&S.z===0&&(o[v]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wo(e.vertices,e.indices,e.radius,e.details)}}class To extends wo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new To(e.radius,e.detail)}}class Mi extends wo{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mi(e.radius,e.detail)}}class mu extends wo{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new mu(e.radius,e.detail)}}class rs extends gn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],f=[];let h=e;const d=(t-e)/r,m=new L,g=new Ge;for(let _=0;_<=r;_++){for(let p=0;p<=i;p++){const u=s+p/i*o;m.x=h*Math.cos(u),m.y=h*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,f.push(g.x,g.y)}h+=d}for(let _=0;_<r;_++){const p=_*(i+1);for(let u=0;u<i;u++){const x=u+p,v=x,S=x+i+1,C=x+i+2,A=x+1;a.push(v,S,A),a.push(S,C,A)}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends gn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const f=[],h=new L,d=new L,m=[],g=[],_=[],p=[];for(let u=0;u<=i;u++){const x=[],v=u/i;let S=0;u===0&&o===0?S=.5/t:u===i&&l===Math.PI&&(S=-.5/t);for(let C=0;C<=t;C++){const A=C/t;h.x=-e*Math.cos(r+A*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(r+A*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(A+S,1-v),x.push(c++)}f.push(x)}for(let u=0;u<i;u++)for(let x=0;x<t;x++){const v=f[u][x+1],S=f[u][x],C=f[u+1][x],A=f[u+1][x+1];(u!==0||o>0)&&m.push(v,S,A),(u!==i-1||l<Math.PI)&&m.push(S,C,A)}this.setIndex(m),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gu extends wo{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,r,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new gu(e.radius,e.detail)}}class Pi extends gn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],a=[],l=[],c=[],f=new L,h=new L,d=new L;for(let m=0;m<=i;m++)for(let g=0;g<=r;g++){const _=g/r*s,p=m/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(_),h.y=(e+t*Math.cos(p))*Math.sin(_),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(h,f).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=r;g++){const _=(r+1)*m+g-1,p=(r+1)*(m-1)+g-1,u=(r+1)*(m-1)+g,x=(r+1)*m+g;o.push(_,p,x),o.push(p,u,x)}this.setIndex(o),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Zl extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tm,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wm extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class lS extends wm{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Jc=new At,Pd=new L,Dd=new L;class cS{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uu,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dd),t.updateMatrixWorld(),Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class fS extends cS{constructor(){super(new mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uS extends wm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new fS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ud(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ud();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ud(){return(typeof performance>"u"?Date:performance).now()}class dS{constructor(e,t,i=0,r=1/0){this.ray=new am(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new fu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Nf(e,this,i,t),i.sort(Id),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nf(e[r],this,i,t);return i.sort(Id),i}}function Id(n,e){return n.distance-e.distance}function Nf(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const r=n.children;for(let s=0,o=r.length;s<o;s++)Nf(r[s],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:au}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=au);const dt=(n,e,t)=>Math.max(e,Math.min(t,n)),In=(n,e,t)=>n+(e-n)*t,Q=(n=0,e=0,t=0)=>new L(n,e,t),Bn=(n,e,t)=>{const i=dt((t-n)/(e-n),0,1);return i*i*(3-2*i)},Yo=n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;function fr(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Fn(n,e,t,i){n=Math.round(n*1e3)/1e3,e=Math.round(e*1e3)/1e3,t=Math.round(t*1e3)/1e3;const r=Math.sin(n*127.1+e*311.7+t*74.7+i*19.19)*43758.5453;return r-Math.floor(r)}const pS=Q(1,0,0),$o=Q(0,1,0),Nd=Q(0,0,1),Cl=matchMedia("(hover: none) and (pointer: coarse)"),sn=typeof matchMedia<"u"&&matchMedia("(pointer:coarse)").matches,mS=Q();function es(n,e,t){const i=mS.subVectors(t,e),r=i.length();n.position.addVectors(e,t).multiplyScalar(.5),r>1e-5&&n.quaternion.setFromUnitVectors($o,i.multiplyScalar(1/r)),n.scale.set(1,Math.max(r,1e-4),1)}const Ti=new Sm({antialias:!0,powerPreference:"high-performance"});Ti.setPixelRatio(Math.min(devicePixelRatio,2));Ti.setSize(innerWidth,innerHeight);Ti.shadowMap.enabled=!0;Ti.shadowMap.type=Vp;Ti.toneMapping=Xp;Ti.toneMappingExposure=1.05;document.getElementById("app").appendChild(Ti.domElement);const Yi=Ti.domElement,_u=new Ce("#f6d2ae"),Qe=new iS;Qe.background=_u.clone();Qe.fog=new du(_u,60,360);const Wt=new ai(55,innerWidth/innerHeight,.05,1200);Qe.add(new lS("#d4ebff","#8a5636",.95));const Oi=new uS("#fff0d6",2.3);Oi.castShadow=!0;Oi.shadow.mapSize.set(2048,2048);Object.assign(Oi.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:70});Oi.shadow.bias=-4e-4;Oi.shadow.normalBias=.03;Qe.add(Oi,Oi.target);const gS=Q(-.45,.72,.55).normalize();addEventListener("resize",()=>{Wt.aspect=innerWidth/innerHeight,Wt.updateProjectionMatrix(),Ti.setSize(innerWidth,innerHeight)});const _s=[{n:1,name:"Sandstone Slab",rock:"sandstone",summit:24.6,ledges:[8,16],route:{difficulty:.5,spineStep:[.35,.58],footSparsity:.35,cruxFreq:.06,distractorDensity:1,restSpacing:2.6},zones:{low:5,steep:[[10.2,14.8]],high:17},holdBias:{},grip:1,chalk:3,clipWait:120,smooth:[],jumps:[],towers:[],palette:{light:"#ec9a5e",mid:"#d06a30",dark:"#a8481e",deep:"#6f2d12",dust:"#f2b887",streak:"#7a4a33",crack:"#2e1408",lichen:"#bdb487",speck:"#ecdcc0"}},{n:2,name:"Granite Cracks",rock:"granite",summit:30,ledges:[10.5,20.5],route:{difficulty:.68,spineStep:[.38,.62],footSparsity:.4,cruxFreq:.08,distractorDensity:1.2,restSpacing:3},zones:{low:4.5,steep:[[12,15.5],[23,25.5]],high:21},holdBias:{jug:.55,edge:1.4,crimp:1.35,rail:1.4,pocket:.5,sloper:.7,chip:1.1},grip:1.1,chalk:3,clipWait:150,smooth:[[5.5,9.3],[15.8,19.6],[24.5,28.5]],jumps:[],towers:[],palette:{light:"#cdc2ba",mid:"#a0948d",dark:"#756b67",deep:"#423c3a",dust:"#e2d9d1",streak:"#5e5755",crack:"#1d1a19",lichen:"#a9ae8b",speck:"#e3aa9c"}},{n:3,name:"Limestone Roofs",rock:"limestone",summit:34,ledges:[10,19.5,28],route:{difficulty:.8,spineStep:[.4,.64],footSparsity:.45,cruxFreq:.1,distractorDensity:1.4,restSpacing:3.4},zones:{low:4,steep:[[10.7,15.3],[20.5,25.1]],high:29},holdBias:{jug:.45,edge:.8,pocket:1.8,sloper:1.2,pinch:1.5,crimp:1.05},grip:1.1,chalk:3,clipWait:180,smooth:[[5,9.6],[16,19],[29,33]],jumps:[[6.8,8.9],[29.6,31.7]],towers:[],palette:{light:"#efe6d3",mid:"#d6c8ad",dark:"#ab9b80",deep:"#655b4a",dust:"#f8f2e5",streak:"#57524b",crack:"#2b2720",lichen:"#c1bf98",speck:"#fffaf0"}},{n:4,name:"Basalt Towers",rock:"basalt",summit:40,ledges:[10.5,20.5,30.5],route:{difficulty:.88,spineStep:[.4,.63],footSparsity:.48,cruxFreq:.1,distractorDensity:1.6,restSpacing:3.4},zones:{low:3.5,steep:[[14.6,18.4]],high:32},holdBias:{jug:.45,edge:.95,crimp:1.45,sloper:1.15,pocket:.6,pinch:1.1},grip:1.15,chalk:3,clipWait:180,smooth:[[4.5,9.6],[11.2,14.2],[18.4,19.9],[38.3,39.5]],jumps:[[6.5,8.6],[11.6,13.7]],towers:[{y:26.3,x:-.1,from:-1},{y:35.6,x:.15,from:1}],palette:{light:"#7a7e83",mid:"#585c62",dark:"#3d4045",deep:"#212327",dust:"#9a9da1",streak:"#2d3034",crack:"#0f1011",lichen:"#7f8c6b",speck:"#b0b4b8"}}],Tm="rockclimber.level",Lt=(()=>{if(typeof location>"u")return 1;const n=new URLSearchParams(location.search),e=n.get("level");if(e)return/^[1-4]$/.test(e)?+e:1;if(n.has("room")||n.has("create")||n.has("seed"))return 1;try{const t=localStorage.getItem(Tm);if(t&&/^[1-4]$/.test(t))return+t}catch{}return 1})(),Ne=_s[Lt-1];try{typeof location<"u"&&!/[?&](room|create)=/.test(location.search)&&localStorage.setItem(Tm,String(Lt))}catch{}const ze=Ne.summit,Ff={easy:{difficulty:.25,spineStep:[.32,.5],footSparsity:.15,cruxFreq:.03,distractorDensity:.75,restSpacing:2},normal:{difficulty:.5,spineStep:[.35,.58],footSparsity:.35,cruxFreq:.06,distractorDensity:1,restSpacing:2.6},hard:{difficulty:.85,spineStep:[.42,.65],footSparsity:.55,cruxFreq:.12,distractorDensity:1.35,restSpacing:3.4}};function _S(){const n=typeof location<"u"?new URLSearchParams(location.search):null,e=n?.get("level")||"",t=parseInt(n?.get("seed")||"",10),i=Lt===1&&e in Ff?Ff[e]:Ne.route;return{seed:Number.isFinite(t)?t:777,...i}}const Fr=_S(),ta=(()=>{if(Lt>1)return String(Lt);const n=typeof location<"u"?new URLSearchParams(location.search).get("level"):null;return n&&n in Ff?n:"normal"})(),Rt=(()=>{if(typeof location>"u")return 1;const n=new URLSearchParams(location.search);if(!n.has("room")&&!n.has("create"))return 1;const e=parseInt(n.get("lanes")||"",10);return Number.isFinite(e)?Math.max(1,Math.min(4,e)):1})(),Am=2.7,Or=n=>(n-(Rt-1)/2)*Am,kt=Math.round((Rt-1)*Am/2/.3)*.3,Of=2.7+kt,Ht={below:2.8,above:2.5,gapHalf:.75,clear:1.05,side:1.5,launchTop:.3,catchLow:.6,topHalf:1.85},ki=Rt===1?Ne.towers:[];if(Rt>1)for(const n of Ne.towers)Ne.jumps.push([n.y-1.05,n.y+1.05]);function vS(n,e){for(const t of ki){if(e<=t.y-Ht.below||e>=t.y+Ht.above)continue;const i=n-t.x;if(Math.abs(i)<Ht.clear||(Math.sign(i)===t.from?e>t.y+Ht.launchTop:e<t.y-Ht.catchLow)||Math.sign(i)===t.from&&e>t.y-1.3&&Math.abs(i)>Ht.topHalf)return!0}return!1}function Rm(n){let e=1e9;for(let t=0;t<Rt;t++)e=Math.min(e,Math.abs(n-Or(t)));return e}const Zt={lanes:4,maxPlayers:4,sendHz:12,collabHz:30,smooth:14,codeLength:5,server:"wss://rooms.rockclimber.xyz",colors:["#ff8a3d","#4fd8ff","#b86bff","#5be39a","#ffd23f","#ff5aa5","#7aa2ff","#f4efe6"]},dr=Ne.ledges,gi={halfSpan:2.4+kt,gapHalf:.7},Jl=n=>Math.abs(n)<=gi.halfSpan&&Rm(n)>=gi.gapHalf,Kt={UA:.3,FA:.3,TH:.45,SH:.44,SHW:.19,HIPW:.1,SPINE:.47},Cm=Kt.UA+Kt.FA,xS=Kt.TH+Kt.SH,Jt={drain:13.5*Ne.grip,holdMin:.5,freeRegen:10,comfort:{holds:["jug","bar","ledge","horn","rail"],reach:[.4,.85],up:[-.05,.45],side:.35,maxDrain:2,regen:.8,fresh:5,fade:8,numbFull:20,numbMax:1.2},chalkBoost:35,chalkUses:Ne.chalk},jo={reach:.95,minGap:.6,minY:1.2,cooldown:Ne.clipWait},ur={range:3.2,swing:1.4,wait:5,aimSpeed:1.8},ti={range:3.3,swing:1.2,catchR:.24,catchCost:25,flight:.5,aimSpeed:1.6},tr={speed:.9,stepTime:.22,stance:.14},Fd={dur:2},Za={orbitTime:14,dist:4.2,height:1},Qc=2.5,Zn={speed:1.3,fineSpeed:.35,accel:14,decel:10,handLift:.08,footLift:.08,follow:20,lookSpeed:1.2};function Ja(n,e,t){let i=Math.imul(n,374761393)^Math.imul(e,668265263)^Math.imul(t+1,1274126177);return i=Math.imul(i^i>>>13,1103515245),((i^i>>>16)>>>0)/4294967296}function kr(n,e,t=0){const i=Math.floor(n),r=Math.floor(e),s=n-i,o=e-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=Ja(i,r,t),f=Ja(i+1,r,t),h=Ja(i,r+1,t),d=Ja(i+1,r+1,t);return(c+(f-c)*a+(h-c)*l+(c-f-h+d)*a*l)*2-1}function bi(n,e,t=0,i=4){let r=0,s=.5,o=1;for(let a=0;a<i;a++)r+=s*kr(n*o,e*o,t+a*17),o*=2.03,s*=.5;return r}const hl=[];{const n=fr(4242);let e=-.6;for(;e<ze+3;)hl.push({y:e,tilt:(n()-.5)*.14,amp:.1+n()*.24}),e+=1+n()*1.7}function MS(n,e){for(let t=0;t<hl.length-1;t++){const i=hl[t],r=hl[t+1],s=e-n*i.tilt;if(s>=i.y&&s<r.y){const o=(s-i.y)/(r.y-i.y);return 1.35*i.amp*(.55+.45*kr(n*.45,t*3.1,5))*Math.pow(Math.sin(Math.PI*o),.6)}}return 0}const yS=[{x0:-1.6,y0:1.4,y1:9.5,ph:.3},{x0:1.3,y0:3.8,y1:14,ph:1.7},{x0:-.4,y0:15.6,y1:23.6,ph:2.9},{x0:2.3,y0:17,y1:24,ph:4.1},{x0:-2.5,y0:10,y1:19,ph:5.2}];function SS(){if(Ne.rock==="sandstone")return yS;const n=fr(5150+Ne.n*101),e=[],t=Ne.rock==="granite"?8:Ne.rock==="limestone"?4:6;for(let i=0;i<t;i++){const r=Ne.rock==="granite"?7+n()*9:4+n()*6,s=1+n()*(ze-r-1.5);e.push({x0:-2.6+5.2*(i+.2+n()*.6)/t,y0:s,y1:s+r,ph:n()*6})}return e}const Od=SS(),vu=Rt===1?Od:Array.from({length:Rt},(n,e)=>Od.slice(0,3).map(t=>({...t,x0:t.x0*.55+Or(e),ph:t.ph+e*1.3}))).flat();function xu(n,e){return Ne.rock==="basalt"?n.x0+.04*Math.sin(e*.9+n.ph):n.x0+.35*Math.sin(e*.55+n.ph)+.15*Math.sin(e*1.7+n.ph*2)}function Ql(n,e){let t=0;for(const i of vu){if(e<i.y0-.5||e>i.y1+.5)continue;const r=Bn(i.y0-.5,i.y0,e)*(1-Bn(i.y1,i.y1+.5,e)),s=n-xu(i,e);t+=.13*r*Math.exp(-s*s/.02)}return t}function ec(n){const t=Math.max(0,Math.abs(n)-kt),i=Math.min(t,11-.01);return-10+Math.sqrt(11*11-i*i)-1+1.1*Bn(4.6,7.5,t)*(1-Bn(8.5,10.5,t))}function bS(n){return .95*Math.exp(-Math.pow((n-13)/2.2,2))+.4*Math.exp(-Math.pow((n-20.5)/1.5,2))+Math.max(0,3.5-n)*.1}const ES=ze,ro=(n,e,t)=>Math.exp(-Math.pow((n-e)/t,2));function wS(n,e){const t=n*e,i=t-Math.floor(t);return(Math.floor(t)+Bn(.62,.95,i))/e}function TS(n,e){const t=.5*wS(bi(n*.2,e*.17,61,3)+.5,4),i=.16*(1-Math.abs(kr(n*.55,e*.3,67)*2-1));return ec(n)+.75*ro(e,13.8,1.8)+.55*ro(e,24.2,1.3)+Math.max(0,3-e)*.08+t+i+.03*bi(n*2.2,e*2.2,69,2)-1.5*Ql(n,e)}function AS(n,e){const t=1*ro(e,Ne.ledges[0]+3,2.3)+.85*ro(e,Ne.ledges[1]+3.3,2.2)+.25*ro(e,ES-3,1.6),i=.24*Math.max(0,kr(n*1.5,e*.09,73)-.35)*2.2,r=.32*bi(n*.24,e*.24,79,3),s=.045*Math.max(0,kr(n*4.2,e*4.2,83)-.6)*4;return ec(n)+t+Math.max(0,3-e)*.06+r+i-s+.02*bi(n*2,e*2,85,2)-Ql(n,e)}function RS(n,e){const i=(n+50)/1.2,r=Math.floor(i),s=i-r,o=.14*(1-Math.abs(s-.5)*2),a=(e+Fn(r,0,0,7)*3)/4.5,l=Math.floor(a),c=Bn(.8,1,a-l),f=.26*(Fn(r,l,0,11)*(1-c)+Fn(r,l+1,0,11)*c),h=.05*Math.pow(Math.abs(Math.sin(e*1.1+r*1.7)),12);return ec(n)+.42*ro(e,16.5,1.7)+Math.max(0,3-e)*.07+o+f-h+.2*bi(n*.22,e*.22,89,2)+.02*bi(n*2,e*2,91,2)-Ql(n,e)-CS(n,e)}function CS(n,e){let t=0;for(const i of ki){const r=i.y-Ht.below,s=i.y+Ht.above;if(e<r-.3||e>s+.3)continue;const o=Math.abs(n-i.x);if(o>Ht.gapHalf+.1)continue;const a=1-Bn(Ht.gapHalf-.25,Ht.gapHalf+.05,o),l=Bn(r-.2,r+.5,e)*(1-Bn(s-.5,s+.2,e));t=Math.max(t,(1.5+.25*kr(n*2,e*.8,97))*a*l)}return t}function Lm(n,e){return Ne.rock==="granite"?TS(n,e):Ne.rock==="limestone"?AS(n,e):Ne.rock==="basalt"?RS(n,e):ec(n)+bS(e)+MS(n,e)+.42*bi(n*.26,e*.26,11,3)+.12*kr(n*1.3,e*.2,23)+.025*bi(n*1.8,e*1.8,31,2)-Ql(n,e)}const lr=.3,Ll=-10.8-kt,tc=-1.5,na=72+Math.round(2*kt/lr),_o=Math.round((ze-tc)/lr),fs=na+1,ss=new Float32Array(fs*(_o+1));for(let n=0;n<=_o;n++)for(let e=0;e<=na;e++){const t=Ll+e*lr,i=tc+n*lr;ss[n*fs+e]=Lm(t,i)+(n===_o?0:(Fn(t,i,0,3)-.5)*.035)}function Oe(n,e){const t=(n-Ll)/lr,i=(e-tc)/lr;if(t<0||i<0||t>=na||i>=_o)return Lm(n,e);const r=Math.floor(t),s=Math.floor(i),o=t-r,a=i-s,l=s*fs+r,c=ss[l],f=ss[l+1],h=ss[l+fs],d=ss[l+fs+1];return(r+s)%2===0?o>=a?c+(f-c)*o+(d-f)*a:c+(d-h)*o+(h-c)*a:o+a<=1?c+(f-c)*o+(h-c)*a:d+(h-d)*(1-o)+(f-d)*(1-a)}function pa(n,e,t=new L){return t.set(-(Oe(n+.15,e)-Oe(n-.15,e))/(2*.15),-(Oe(n,e+.15)-Oe(n,e-.15))/(2*.15),1).normalize()}function vo(n,e){return Math.max(Oe(n,e),Oe(n-.17,e),Oe(n+.17,e),Oe(n,e-.35),Oe(n,e+.3),Oe(n,e+.55))+.27}function Di(n,e){if(n.y<.01||n.y>ze)return n;const t=Math.max(Oe(n.x,n.y),Oe(n.x-e,n.y),Oe(n.x+e,n.y),Oe(n.x,n.y-e),Oe(n.x,n.y+e));return n.z<t+e&&(n.z=t+e),n}function Pm(n,e){return(Oe(n,e+.3)-Oe(n,e-.3))/.6}function ef(n,e){return Math.sin(n*1.3+Math.sin(e*.7))*.5+Math.sin(e*1.1+n*.4+2.1)*.35+Math.sin((n+e)*2.7)*.15}function dl(n,e){const t=Math.hypot(n,(e+6)*.85);return Bn(16,70,t)*(7*ef(n*.025,e*.025)+2.2*ef(n*.09,e*.09)+3)+Bn(8,18,t)*.25*ef(n*.4,e*.4)}function nc(n){return Oe(n,ze-1e-4)}const LS=[[0,0],[.045,.03],[.08,.09],[.1,.2]];function PS(n){const e=Math.max(0,Math.abs(n)-kt);return-11.6-Math.sqrt(Math.max(0,10.9*10.9-e*e))}function Ui(n,e,t,i){const r=n.attributes.position;for(let s=0;s<r.count;s++){const o=r.getX(s),a=r.getY(s),l=r.getZ(s);i&&i(o,a,l)||r.setXYZ(s,o+(Fn(o,a,l,t)-.5)*e,a+(Fn(o,a,l,t+7)-.5)*e,l+(Fn(o,a,l,t+13)-.5)*e)}return n}const kd=Q(),Bd=Q(),kf=Q(0,0,1);function Ji(n,e){n.index&&(n=n.toNonIndexed());const t=n.attributes.position,i=t.count,r=new Float32Array(i*3),s=new Ce,o=Q();for(let a=0;a<i;a+=3){o.set((t.getX(a)+t.getX(a+1)+t.getX(a+2))/3,(t.getY(a)+t.getY(a+1)+t.getY(a+2))/3,(t.getZ(a)+t.getZ(a+1)+t.getZ(a+2))/3),kd.set(t.getX(a+1)-t.getX(a),t.getY(a+1)-t.getY(a),t.getZ(a+1)-t.getZ(a)),Bd.set(t.getX(a+2)-t.getX(a),t.getY(a+2)-t.getY(a),t.getZ(a+2)-t.getZ(a)),kf.crossVectors(kd,Bd).normalize(),e(o,s,a/3,kf);for(let l=0;l<3;l++)r[(a+l)*3]=s.r,r[(a+l)*3+1]=s.g,r[(a+l)*3+2]=s.b}return n.setAttribute("color",new Qn(r,3)),n.computeVertexNormals(),n}const Ri=(n={})=>new Zl({vertexColors:!0,flatShading:!0,roughness:.93,metalness:0,...n}),Je=(n,e={})=>new Zl({color:n,flatShading:!0,roughness:.9,metalness:0,...e}),$i=Ne.palette,Yt={light:new Ce($i.light),mid:new Ce($i.mid),dark:new Ce($i.dark),deep:new Ce($i.deep),dust:new Ce($i.dust),streak:new Ce($i.streak),crack:new Ce($i.crack),lichen:new Ce($i.lichen),speck:new Ce($i.speck)};function ma(n,e,t,i,r,s,o,a=!0){const l=bi(n*.3,e*.3,71,3);o.copy(Yt.mid).lerp(l>0?Yt.light:Yt.dark,Math.min(1,Math.abs(l)*1.7));const c=bi(n*2.6,e*2.6,13,2);o.lerp(c>0?Yt.light:Yt.dark,Math.min(.16,Math.abs(c)*.35));const f=kr(n*2.4,e*.11,91);f>.35&&o.lerp(Yt.streak,Math.min(.5,(f-.35)*1.5)),r>.2&&o.lerp(Yt.dust,Math.min(.55,(r-.2)*.9)),r<-.12&&o.lerp(Yt.deep,Math.min(.6,(-r-.12)*1.1));const h=bi(n*1.1,e*1.1,55,2);h>.28&&o.lerp(Yt.lichen,Math.min(.42,(h-.28)*1.8));const d=Fn(n,e,t,17);if(d<(Ne.rock==="granite"?.06:.01)&&o.lerp(Yt.speck,Ne.rock==="granite"?.5:.4),o.offsetHSL(0,0,(d-.5)*.025),a)for(const m of vu){if(e<m.y0-.2||e>m.y1+.2)continue;const g=Math.abs(n-xu(m,e));g<.17&&o.lerp(Yt.crack,.75*(1-g/.17))}return e<.8&&o.lerp(Yt.deep,.25*(1-Math.max(0,e)/.8)),a&&Ne.smooth.length&&Ne.smooth.some(([m,g])=>e>m&&e<g)&&o.lerp(Yt.dust,.22),a&&Ne.jumps.length&&Ne.jumps.some(([m,g])=>e>m+.1&&e<g-.1)&&o.lerp(Yt.streak,.35),o}function Qa(n,e,t=0,i=kf){ma(n.x+t*7.31,n.y+t*1.7,n.z,i.x,i.y,i.z,e,!1)}const mt={sky:null,face:null,lip:null,ground:null,clouds:[],flag:null};function DS(){const n=fr(1234);{const i=new Ao(700,24,14),r=i.attributes.position,s=[],o=new Ce("#4a95dc"),a=new Ce("#a6d3f0");for(let l=0;l<r.count;l++){const c=r.getY(l)/700,f=c>.18?a.clone().lerp(o,dt((c-.18)/.6,0,1)):_u.clone().lerp(a,dt(c/.18,0,1));s.push(f.r,f.g,f.b)}i.setAttribute("color",new vt(s,3)),mt.sky=new Ae(i,new zr({vertexColors:!0,side:Ln,fog:!1,depthWrite:!1,toneMapped:!1})),mt.sky.renderOrder=-10,Qe.add(mt.sky)}{let i=new da(600,600,90,90);i.rotateX(-Math.PI/2);const r=i.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getZ(o);Math.hypot(a,l)>10&&(a+=(Fn(a,0,l,4)-.5)*4,l+=(Fn(a,0,l,5)-.5)*4),r.setXYZ(o,a,dl(a,l),l)}const s=["#7fa04a","#6f9443","#8bab52","#5f8a3c","#93b05a"];i=Ji(i,(o,a)=>{const l=Fn(o.x,0,o.z,9);Math.abs(o.x)<10+kt&&o.z>-6&&o.z<9?a.set(["#c99b62","#bf8f57","#d2a76d","#b88550"][Math.floor(l*4)]):(a.set(s[Math.floor(l*s.length)]),o.y>5&&a.offsetHSL(.02,-.1,.06))}),mt.ground=new Ae(i,Ri()),mt.ground.receiveShadow=!0,Qe.add(mt.ground)}{const i=[],r=[],s=new Ce,o=(u,x)=>[Ll+u*lr,tc+x*lr,ss[x*fs+u]],a=(u,x,v)=>{i.push(...u,...x,...v);const S=x[0]-u[0],C=x[1]-u[1],A=x[2]-u[2],T=v[0]-u[0],U=v[1]-u[1],M=v[2]-u[2],E=C*M-A*U,k=A*T-S*M,W=S*U-C*T,ie=Math.hypot(E,k,W)||1;ma((u[0]+x[0]+v[0])/3,(u[1]+x[1]+v[1])/3,(u[2]+x[2]+v[2])/3,E/ie,k/ie,W/ie,s);for(let D=0;D<3;D++)r.push(s.r,s.g,s.b)};for(let u=0;u<_o;u++)for(let x=0;x<na;x++){const v=o(x,u),S=o(x+1,u),C=o(x,u+1),A=o(x+1,u+1);(x+u)%2===0?(a(v,S,A),a(v,A,C)):(a(v,S,C),a(S,A,C))}const l=new gn;l.setAttribute("position",new vt(i,3)),l.setAttribute("color",new vt(r,3)),l.computeVertexNormals(),mt.face=new Ae(l,Ri({side:_i})),mt.face.receiveShadow=!0,Qe.add(mt.face);let c=new Xt(10.4,10.9,ze+2,16,10);c.translate(0,(ze+2)/2-2,0),Ui(c,.6,21,(u,x)=>x>ze-.05),kt&&US(c,1.5),c.translate(0,0,-11.6),c=Ji(c,(u,x)=>Qa(u,x,2));const f=new Ae(c,Ri());f.receiveShadow=!0,Qe.add(f);const h=na+1,d=[...LS,[.12,1.2],[.1,-1]],m=[];for(let u=0;u<h;u++){const x=Ll+u*lr,v=ss[_o*fs+u],S=Math.min(PS(x),v-1.5);for(const[C,A]of d){const T=A>1?(Fn(x,0,7,11)-.5)*.06:0;m.push(x,ze+C+T,A<0?S:v-A)}}const g=[],_=d.length;for(let u=0;u<h-1;u++)for(let x=0;x<_-1;x++){const v=u*_+x,S=(u+1)*_+x;g.push(v,S,v+1,S,S+1,v+1)}let p=new gn;p.setAttribute("position",new vt(m,3)),p.setIndex(g),p=Ji(p,(u,x)=>{Qa(u,x,5),u.y>ze+.05&&x.offsetHSL(0,-.05,.05)}),mt.lip=new Ae(p,Ri()),mt.lip.receiveShadow=!0,mt.lip.castShadow=!0,Qe.add(mt.lip)}const e=(i,r,s,o,a)=>{let l=new Xt(s*.75,s,o,9,5);l.translate(0,o/2-1,0),Ui(l,s*.25,a),l=Ji(l,(f,h)=>{Qa(f,h,a),h.offsetHSL(0,-.08,.02)});const c=new Ae(l,Ri());c.position.set(i,dl(i,r),r),c.rotation.y=n()*6,Qe.add(c)};e(-34,-26,7,22,41),e(-48,-40,5,30,42),e(38,-32,8,26,43),e(55,-60,6,34,44),e(-70,-80,9,20,45),e(20,-75,6,18,46);for(let i=0;i<16;i++){const r=Math.PI*(.05+.9*(i/15))+(n()-.5)*.15,s=220+n()*120;let o=new gs(40+n()*40,45+n()*70,6+Math.floor(n()*3),3);Ui(o,8,60+i);const a=["#a58fb2","#8e9cc2","#b29a9c","#9aa6c4"][i%4];o=Ji(o,(c,f)=>{f.set(a),f.offsetHSL(0,0,(Fn(c.x,c.y,c.z,i)-.5)*.08),c.y>25&&f.offsetHSL(0,-.1,.12)});const l=new Ae(o,Ri());l.position.set(Math.cos(r)*s,10,-Math.sin(r)*s*.9-20),Qe.add(l)}{const r=new gs(1,1,6);r.translate(0,.5,0);const s=new Xt(.12,.18,1,5);s.translate(0,.5,0);const o=new Ld(r,Je("#ffffff"),170*2),a=new Ld(s,Je("#6b4a2e"),170);o.castShadow=!0;const l=new At,c=new ci,f=Q(),h=Q(),d=new Ce,m=["#3f7a3a","#4b8a3f","#356b34","#58934a","#2f5f33"];let g=0,_=0;for(;g<170&&_<5e3;){_++;const p=n()*Math.PI*2,u=11+Math.pow(n(),.7)*110,x=Math.cos(p)*u,v=Math.sin(p)*u;if(Math.abs(x)<11+kt&&v>-3&&v<22||Math.hypot(Math.max(0,Math.abs(x)-kt),v+11.2)<14)continue;const S=1.4+n()*2.2,C=dl(x,v)-.1;c.setFromAxisAngle($o,n()*6),l.compose(h.set(x,C,v),c,f.set(S,S*.9,S)),a.setMatrixAt(g,l),l.compose(h.set(x,C+S*.6,v),c,f.set(S*1.05,S*1.9,S*1.05)),o.setMatrixAt(g*2,l),l.compose(h.set(x,C+S*1.55,v),c,f.set(S*.72,S*1.4,S*.72)),o.setMatrixAt(g*2+1,l),d.set(m[Math.floor(n()*m.length)]),o.setColorAt(g*2,d),d.offsetHSL(0,0,.05),o.setColorAt(g*2+1,d),g++}o.count=g*2,a.count=g,Qe.add(o,a)}for(let i=0;i<22;i++){const s=(n()<.5?-1:1)*(3.6+kt+n()*9),o=Oe(s,0)+.5+n()*6,a=.3+n()*1.1;let l=new To(a,0);Ui(l,a*.35,80+i),l=Ji(l,(f,h)=>Qa(f,h,7+i));const c=new Ae(l,Ri());c.position.set(s,a*.35,o),c.scale.y=.7,c.rotation.set(n(),n()*6,n()),c.castShadow=!0,c.receiveShadow=!0,Qe.add(c)}for(let i=0;i<26;i++){const s=(n()<.5?-1:1)*(2+kt+n()*12),o=Oe(s,0)+1+n()*9;if(Math.abs(s)<3.5+kt&&o<5)continue;const a=new Ae(new Mi(.35+n()*.4,0),Je(["#5b8c3e","#6f9a45","#4c7a37"][i%3]));a.position.set(s,.2,o),a.scale.y=.7,a.castShadow=!0,Qe.add(a)}const t=Je("#ffffff",{roughness:1,emissive:"#ffffff",emissiveIntensity:.25});for(let i=0;i<9;i++){const r=new On,s=3+Math.floor(n()*3);for(let o=0;o<s;o++){const a=new Ae(new Mi(3+n()*4,0),t);a.position.set(o*4.5-s*2.2,(n()-.5)*2,(n()-.5)*3),a.scale.y=.55,r.add(a)}r.position.set((n()-.5)*260,45+n()*35,-60-n()*140),mt.clouds.push(r),Qe.add(r)}{const i=nc(.9)-2.4,r=new Ae(new Xt(.03,.03,2.2,5),Je("#e8e2d8"));r.position.set(.9,ze+.1+1.1,i),r.castShadow=!0;const s=new gn().setFromPoints([Q(0,0,0),Q(.9,-.25,0),Q(0,-.55,0)]);s.computeVertexNormals(),mt.flag=new Ae(s,Je("#2ec4b6",{side:_i})),mt.flag.position.set(.93,ze+2.15,i),Qe.add(r,mt.flag)}}function US(n,e){const t=n.attributes.position;for(let i=0;i<t.count;i++){const r=t.getX(i);t.setX(i,r+Math.sign(r)*kt*Math.min(1,Math.abs(r)/e))}n.computeVertexNormals()}function IS(n,e){for(const t of mt.clouds)t.position.x+=n*1.2,t.position.x>180&&(t.position.x=-180);mt.flag&&(mt.flag.rotation.y=Math.sin(e*3)*.25),mt.sky&&mt.sky.position.copy(Wt.position)}const ia={jug:{hand:.55,foot:.95},edge:{hand:1,foot:.75},bar:{hand:.5,foot:.9},crimp:{hand:1.7,foot:.55},sloper:{hand:1.25,foot:.45},pocket:{hand:1.15,foot:.45},pinch:{hand:1.05,foot:.6},chip:{hand:1.5,foot:.75},rail:{hand:.8,foot:1},horn:{hand:.75,foot:.9},ledge:{hand:.3,foot:1},ground:{hand:9,foot:1},top:{hand:.3,foot:1}},NS={jug:"either",edge:"either",chip:"either",bar:"shared",rail:"shared",horn:"shared",crimp:"hand",sloper:"hand",pocket:"hand",pinch:"hand",ledge:"shared",ground:"match-feet",top:"match-hands"},xo=new Set(["ledge","ground","top"]),ga=n=>n.use!=="match-feet",_a=n=>n.use!=="hand"&&n.use!=="match-hands",Dt=[],ic=[],Mu=[],FS=Ri(),OS=Je("#4a2010",{roughness:1}),zd=new At,el=.75;function pl(n,e,t,i){const r=i??Oe(n,e),s=Dt.length,o=NS[t];if(xo.has(t)){const T={id:s,type:t,use:o,halfLen:0,x:n,y:e,z:r,pos:Q(n,e,r),n:Q(0,0,1),up:Q(0,1,0),side:Q(1,0,0),grip:Q(n,e+.045,r),step:Q(n,e+.02,r)};return Dt.push(T),T}const a=pa(n,e),l=Q(0,1,0).addScaledVector(a,-a.y).normalize(),c=Q().crossVectors(l,a).normalize(),f=fr(5e3+s*7),h=.85+f()*.35;let d,m,g,_,p,u=0;if(t==="sloper"){const T=.12*h,U=.072*h;d=new Mi(.16*h,1),d.scale(1.35,.75,.55),d.rotateX(el),m=.01,g=[0,T*.7+.047,U*.75],_=[0,T*.9+.02,U*.4],p=[0,T*.85,U*.4]}else if(t==="pocket")d=new Xt(.075*h,.05*h,.06,8),d.rotateX(Math.PI/2),m=-.02,g=[0,0,.065],_=[0,-.01,.06],p=[0,.07*h,.012];else if(t==="bar"){const T=.42+f()*.08,U=.05;d=new Xt(U,U*1.1,T,6,2),d.rotateZ(Math.PI/2),d.scale(1,1,1.25),Ui(d,.012,300+s),u=T/2-.06,m=U*.7,g=[0,U+.047,U*.3],_=[0,U+.02,U*.4],p=[0,U,0]}else if(t==="chip"||t==="rail"){const T=t==="rail"?.5+f()*.08:.2*h,U=t==="rail"?.13:.12;d=new Xt(.5,.56,1,t==="rail"?8:6,1),d.scale(T,.032,U*1.4),Ui(d,.008,300+s),t==="rail"&&(u=T/2-.08),m=U*.25,g=[0,.016+.047,U*.2],_=[0,.016+.02,U*.25],p=[0,.016,0]}else if(t==="crimp"||t==="pinch"){const[T,U,M]=t==="crimp"?[.18*h,.05,.1]:[.07,.24*h,.1];if(d=new mu(.5,0),d.scale(T,U,M),t==="crimp"&&d.rotateX(el),d.rotateY(f()*.5-.25),m=M*.2,t==="pinch")g=[0,0,M/2+.045],_=[0,U/2+.02,0],p=[0,U/2,M*.05];else{const E=Math.cos(el),k=Math.sin(el);g=[0,U/2*E+.047,U/2*k+M*.15],_=[0,U/2+.02,M*.2],p=[0,U/2*E,U/2*k]}}else if(t==="horn")d=new gs(.1*h,.24*h,5,1),d.rotateX(-.55),d.translate(0,.04,.05),Ui(d,.015,300+s),m=.04,g=[0,.15*h+.04,.08],_=[0,.15*h+.02,.06],p=[0,.15*h,.06];else{const T={jug:[.27*h,.12*h,.2*h],edge:[.24*h,.06,.11]},[U,M,E]=T[t];d=new To(.5,0),d.scale(U,M,E),d.rotateY(f()*.6-.3);const k=d.attributes.position;for(let W=0;W<k.count;W++)k.getY(W)<0&&k.getZ(W)>0&&k.setZ(W,k.getZ(W)*.3);Ui(d,Math.min(.025,M*.4),300+s),m=E*.15,g=[0,M/2+.047,E*.12],_=[0,M/2+.02,E*.2],p=[0,M/2+.004,E*.05]}t!=="pocket"?d=Ji(d,(T,U,M,E)=>{ma(T.x*3+n,T.y*3+e,T.z,E.x,E.y,E.z,U,!1),o==="hand"?U.lerp(Yt.deep,.7):E.y>.45&&U.lerp(Yt.dust,.4),E.y<-.4&&U.lerp(Yt.deep,.15)}):d.scale(.8+f()*.5,.6+f()*.4,1);const x=new Ae(d,t==="pocket"?OS:FS);zd.makeBasis(c,l,a),x.quaternion.setFromRotationMatrix(zd);const v=Q(n,e,r),S=v.clone().addScaledVector(a,m);x.position.copy(S),x.castShadow=t!=="pocket",x.receiveShadow=!0;const C=T=>S.clone().addScaledVector(c,T[0]).addScaledVector(l,T[1]).addScaledVector(a,T[2]),A={id:s,type:t,use:o,halfLen:u,x:n,y:e,z:r,pos:v,n:a,up:l,side:c,grip:C(g),step:C(_),chalkAt:C(p),mesh:x};return x.userData.hold=A,Qe.add(x),ic.push(x),Dt.push(A),A}function tf(){const n=Dt.pop();n?.mesh&&(Qe.remove(n.mesh),ic.pop(),n.mesh.geometry.dispose())}const Hd=new L;function kS(n,e){if(!n.halfLen)return n.pos.distanceTo(e);const t=Math.max(-n.halfLen,Math.min(n.halfLen,Hd.subVectors(e,n.pos).dot(n.side)));return Hd.copy(n.pos).addScaledVector(n.side,t).distanceTo(e)}function ra(n,e,t){let i=null,r=1e9;for(const s of Dt)if(s.type===n&&(t==null||Math.abs(s.y-t)<.3)){const o=Math.abs(s.x-e);o<r&&(r=o,i=s)}return i}function ml(n,e,t){let i=null,r=t;for(const s of Dt)if(s.type===n){const o=s.pos.distanceTo(e);o<r&&(r=o,i=s)}return i}const BS=new Zl({color:"#f4efe6",transparent:!0,opacity:.6,roughness:1,flatShading:!0}),zS=new To(.05,0),Bf=[];function HS(n){if(!n.mesh||!n.chalkAt)return;n.chalked=!0;const e=new Ae(zS,BS);e.scale.set(1.3,.22,.9),e.position.copy(n.chalkAt),e.quaternion.copy(n.mesh.quaternion),Qe.add(e),Bf.push(e)}function GS(){for(const n of Bf)Qe.remove(n);Bf.length=0;for(const n of Dt)n.chalked=!1}const so=[],Ei={x:0},Rr=[],nf=Ne.zones,va=n=>n<nf.low?"low":nf.steep.some(([e,t])=>n>e&&n<t)?"steep":n>nf.high?"high":"mid",VS=n=>Ne.jumps.some(([e,t])=>n>e&&n<t),WS=(n,e)=>Rm(n)>gi.gapHalf-.12&&Math.abs(n)<gi.halfSpan+.25&&dr.some(t=>e>t-.28&&e<t+.34);function Cr(n,e,t=!0){const i=t?Ne.holdBias:{},r=(a,l)=>Math.max(0,l)*(i[a]??1);let s=0;for(const[a,l]of e)s+=r(a,l);let o=n()*s;for(const[a,l]of e)if(o-=r(a,l),o<=0)return a;return e[e.length-1][0]}function Dm(n,e,t){for(const i of Dt)if(i.mesh&&Math.hypot(i.x-n,i.y-e)<t+i.halfLen*.8)return!0;return!1}function _t(n,e,t,i=.22){const r=t==="bar"||t==="rail"?.22:0;for(const[s,o]of[[0,0],[.09,0],[-.09,0],[0,.07],[0,-.07],[.18,0],[-.18,0],[.12,.08],[-.12,-.08]]){const a=n+s,l=e+o;if(!(Math.abs(a)>Of-r||l<.3||l>ze-.3||WS(a+Math.sign(a)*r,l))&&!(VS(l)||vS(a,l))&&!Dm(a,l,i+r))return pl(a,l,t)}return null}function XS(){const n=[];for(let t=0;t<=Rt;t++){const i=t===0?-gi.halfSpan:Or(t-1)+gi.gapHalf,r=t===Rt?gi.halfSpan:Or(t)-gi.gapHalf;r-i>.5&&n.push([i,r])}const e=[];for(const[t,i]of n){const r=i-t,s=Math.max(1,Math.ceil((r-.78)/.62)+1);for(let o=0;o<s;o++)e.push(t+.39+(s>1?o*(r-.78)/(s-1):(r-.78)/2))}Rt===1&&e.sort((t,i)=>Math.abs(t)-Math.abs(i)||t-i);for(const t of dr){for(const i of e){let r=new Pt(.78,.2,.5,2,1,2);Ui(r,.06,90+i*10+t),r=Ji(r,(a,l,c,f)=>{ma(a.x*2+i,a.y+t,a.z,f.x,f.y,f.z,l,!1),f.y>.5&&l.lerp(Yt.dust,.3)});const s=new Ae(r,Ri());let o=-99;for(const a of[-.39,0,.39])for(const l of[-.1,0,.1])o=Math.max(o,Oe(i+a,t+l));s.position.set(i,t-.02,o+.1),s.rotation.set(0,0,(Fn(i,t,0,4)-.5)*.06),s.castShadow=!0,s.receiveShadow=!0,s.userData.ledgeY=t+.08,Qe.add(s),Mu.push(s)}for(let i=-gi.halfSpan+.05;i<=gi.halfSpan-.04;i+=.25){if(!Jl(i))continue;let r=-99;for(const s of[-.15,0,.15])for(const o of[0,.15,.3])r=Math.max(r,Oe(i+s,t+o));pl(i,t+.08,"ledge",r+.17)}}for(let t=-3-kt;t<=3.01+kt;t+=.25)pl(t,.02,"ground",Oe(t,0)+.32);YS();for(let t=-2.7-kt;t<=2.71+kt;t+=.3)pl(t,ze+.1,"top",nc(t)-.08)}const qS=[[-.2,-1.1,"edge"],[.2,-.75,"jug"],[-.2,-.4,"edge"],[.22,-.05,"jug"],[-.22,.3,"jug"],[.2,.65,"edge"],[-.2,1,"jug"]];function YS(){for(const n of dr)for(let e=0;e<Rt;e++){const t=Or(e);for(const[i,r,s]of qS)_t(t+i,n+r,s,.2);for(const i of[-1,1])_t(t+i*(gi.gapHalf+.25),n+1.15,"jug",.2)}}function $S(n,e,t){const i=t.difficulty,r=va(n);return(r==="high"||r==="mid")&&e()<t.cruxFreq?"horn":r==="low"?Cr(e,[["jug",.45-.2*i],["edge",.35],["bar",.2],["crimp",.15*i]]):r==="steep"?Cr(e,[["bar",.45],["jug",.35-.15*i],["edge",.2+.1*i],["pocket",.1*i]],!1):r==="mid"?Cr(e,[["edge",.3],["crimp",.2+.2*i],["pocket",.15],["pinch",.1],["jug",.25-.15*i]]):Cr(e,[["crimp",.3+.2*i],["sloper",.25],["edge",.25-.1*i],["pinch",.1],["jug",.1-.08*i]])}function jS(n,e,t){const i=t.difficulty,r=va(n+1);return r==="low"?Cr(e,[["chip",.45],["edge",.35],["jug",.2]]):r==="high"?Cr(e,[["chip",.8],["edge",.2-.1*i]]):Cr(e,[["chip",.65+.2*i],["edge",.35-.2*i]])}function KS(n,e){const t=va(n);return t==="steep"&&Ne.n>1?e.footSparsity*.4:t==="low"?e.footSparsity*.3:t==="steep"?Math.min(.85,e.footSparsity+.2):e.footSparsity}function ZS(n){if(!Ne.jumps.length)return;const e=fr(n.seed*13+7700),t=Rt===1?[0]:Array.from({length:Rt},(i,r)=>Or(r));for(const[i,r]of Ne.jumps)for(const s of t){const o=so.filter(f=>Math.abs(f.x-s)<2.2&&f.y<i&&f.y>i-2.5).sort((f,h)=>h.y-f.y)[0],a=(o?o.x:s)+(e()-.5)*.3;_t(a-.25,i-.15,"jug",.18),_t(a+.25,i-.12,"jug",.18),_t(a-.2,i-1.05,"edge",.18),_t(a+.2,i-1,"edge",.18);const l=a+(e()-.5)*.7;_t(l,r+.12,"bar",.2);const c=e()<.5?-1:1;_t(l+c*.4,r+.35,"jug",.2),_t(l-c*.3,r+.7,"jug",.2),_t(l+c*.3,r+1.05,"jug",.2),_t(l-c*.25,r+1.4,"jug",.2)}}function JS(n){if(!ki.length)return;const e=fr(n.seed*17+9100);for(const t of ki){const i=t.from,r=-t.from,s=t.y;_t(t.x+i*1.2,s+.18,"jug",.18),_t(t.x+i*1.55,s+.04,"jug",.18),_t(t.x+i*1.45,s-.85,"rail",.18),_t(t.x+i*(Ht.side+.1),s-1.65,"bar",.2);const o=s+.7+e()*.2;_t(t.x+r*1.32,o,"bar",.2),_t(t.x+r*1.25,s-.5,"edge",.18),_t(t.x+r*1.6,s-.42,"edge",.18),_t(t.x+r*1.7,o+.35,"jug",.2),_t(t.x+r*1.35,o+.7,"jug",.2),_t(t.x+r*1.65,o+1.05,"jug",.2)}}function QS(n,e){for(const t of ki){const i=t.y-Ht.below,r=t.y+Ht.above,s=t.x+t.from*Ht.side,o=t.x-t.from*Ht.side;if(n>i-1.8&&n<=i)return In(e,s,Bn(i-1.8,i-.2,n));if(n>i&&n<=t.y)return s;if(n>t.y&&n<=r)return o;if(n>r&&n<r+1.8)return In(o,e,Bn(r,r+1.8,n))}return e}function Gd(n,e,t,i){let r=t,s=!1;const o=n()*10,a=n()*10;let l=1.55+n()*.15,c=n()<.5?-1:1,f=e.restSpacing,h=0,d=0;for(;l<ze-.5;){const m=Math.sin(l*.55+o)*.9+Math.sin(l*1.3+a)*.35;let g=t+dt(d%3===2?m*.3:m*.65,-2.1,2.1)*i;ki.length&&(g=QS(l,g));const _=dr.find(S=>Math.abs(l-S)<1.3),p=_!=null&&Math.abs(l-_)<.7;_!=null&&(g=In(g,t,p?1:.6));const u=l>=f&&!p,x=_t(g+c*(p?.1:.12+n()*.12),l,u?"bar":$S(l,n,e),.2);x&&(s||(r=dt(g,t-2.4,t+2.4),s=!0),so.push(x));const v=l-(.9+n()*.4);if(u){f=l+e.restSpacing*(Ne.n>1&&va(l+1)==="steep"?.55:1);const S=v>.35?_t(g,v,"rail",.2):null;S&&so.push(S),h=0}else if(v>.35&&(h>=1||n()>=KS(l,e))){const S=_t(g+c*(p?.08:.08+n()*.2),v,jS(v,n,e),.2);S&&so.push(S),h=0}else h++;l+=In(e.spineStep[0],e.spineStep[1],n()),c=-c,d++}return r}function e1(n=Fr){const e=fr(n.seed);if(so.length=0,XS(),JS(n),Rr.length=0,Rt===1)Rr.push(Gd(e,n,0,1));else for(let i=0;i<Rt;i++)Rr.push(Gd(fr(n.seed*31+i*977),n,Or(i),.42));Ei.x=Rr[0],ZS(n);for(const i of vu)for(let r=i.y0+.2;r<i.y1;r+=.5+e()*.35)e()<.45||_t(xu(i,r)+(e()<.5?-1:1)*(.11+e()*.05),r,e()<.35?"jug":"edge");const t=Math.round(900*n.distractorDensity*(Of/2.7));for(let i=0;i<t;i++){const r=.35+e()*(ze-.7),s=(e()-.5)*2*(Of-.05),o=r/ze;if(e()>.22+.3*o*(.6+n.difficulty*.8))continue;const a=va(r),l=Cr(e,[["jug",a==="low"?.3:a==="steep"?.2:.1-.05*n.difficulty],["edge",.22],["crimp",.12+.15*o],["sloper",.1+.05*o],["pocket",.07],["pinch",.08],["chip",.18],["bar",a==="steep"?.08:.03],["horn",n.cruxFreq*.3]]);Dm(s,r,.22)||_t(s,r,l)}}const ut=["lh","rh","lf","rf"],tl=(n,e,t,i)=>({id:n,hand:e,side:t,L:e?Cm:xS,name:i,hold:null,holdPos:null,eff:Q(),anim:null,grip:100}),I={lh:tl("lh",!0,-1,"Left hand"),rh:tl("rh",!0,1,"Right hand"),lf:tl("lf",!1,-1,"Left foot"),rf:tl("rf",!1,1,"Right foot")},ge={P:Q(0,.9,.4),target:Q(),sway:0};function Um(){return{chest:Q(),up:Q(),side:Q(),lSh:Q(),rSh:Q(),lHip:Q(),rHip:Q()}}const nl=Um(),ft=Um();function wi(n,e,t,i=!1){let r=0,s=0;if(e)for(const c of["lh","rh"])e[c]&&(r+=e[c].x,s++);const o=s?dt((r/s-n.x)*.25,-.12,.12):0,a=n.y+Kt.SPINE,l=i?n.z-.02:Math.max(n.z-.03,Math.max(Oe(n.x+o,a),Oe(n.x+o-.18,a),Oe(n.x+o+.18,a),Oe(n.x+o,a+.25))+.27);return t.chest.set(n.x+o,a,l),t.up.subVectors(t.chest,n).normalize(),t.side.set(1,0,0).addScaledVector(t.up,-t.up.x).normalize(),t.lSh.copy(t.chest).addScaledVector(t.side,-.19).addScaledVector(t.up,-.03),t.rSh.copy(t.chest).addScaledVector(t.side,Kt.SHW).addScaledVector(t.up,-.03),t.lHip.copy(n).addScaledVector(t.side,-.1).addScaledVector(t.up,-.03),t.rHip.copy(n).addScaledVector(t.side,Kt.HIPW).addScaledVector(t.up,-.03),t}const Bi=(n,e)=>n==="lh"?e.lSh:n==="rh"?e.rSh:n==="lf"?e.lHip:e.rHip;function t1(n){const e=["lh","rh"].filter(a=>n[a]).map(a=>n[a]),t=["lf","rf"].filter(a=>n[a]).map(a=>n[a]),i=e.concat(t);if(!i.length)return null;const r=a=>a.reduce((l,c)=>l+c.y,0)/a.length,s=i.reduce((a,l)=>a+l.x,0)/i.length;let o;return e.length&&t.length?o=.35*(r(e)-.98)+.65*(r(t)+.8):e.length?o=r(e)-1.05:o=r(t)+.82,{x:s,y:o}}function Hr(n,e){const t=e.clone(),i=t1(n);if(!i)return{P:t,ok:!1};for(let s=0;s<36;s++){t.x+=(i.x-t.x)*.2,t.y+=(i.y-t.y)*.2,t.z=vo(t.x,t.y);for(const o of ut){const a=n[o];if(!a)continue;wi(t,n,nl);const l=Bi(o,nl),c=a.x-l.x,f=a.y-l.y,h=a.z-l.z,d=Math.hypot(c,f,h),m=I[o].L*.97;if(d>m){const g=(d-m)/d;t.x+=c*g,t.y+=f*g}}for(const o of["lf","rf"])n[o]&&n[o].y>t.y+.3&&(t.y=n[o].y-.3);t.y<.62&&(t.y=.62),t.z=vo(t.x,t.y)}wi(t,n,nl);let r=!0;for(const s of ut){const o=n[s];o&&o.distanceTo(Bi(s,nl))>I[s].L*.97+.04&&(r=!1)}for(const s of["lf","rf"])n[s]&&n[s].y>t.y+.34&&(r=!1);return{P:t,ok:r}}function cn(n,e){const t=I[e],i=(t.hand?n.grip:n.step).clone();return n.mesh&&i.addScaledVector(n.side,t.side*(n.halfLen?Math.min(n.halfLen,.1):t.hand?.03:.025)),xo.has(n.type)||Di(i,t.hand?.05:.056),i}function hr(n){const e={};for(const t of ut){const i=I[t];e[t]=t===n?null:i.anim?i.anim.toPos:i.hold?i.holdPos:null}return e}const Cn=["head","chest","pelvis","lSh","rSh","lEl","rEl","lHa","rHa","lHip","rHip","lKn","rKn","lFt","rFt"],lt={};for(const n of Cn)lt[n]=Q();const n1=Q(),i1=Q(),Mr=Q(),il=Q();function Ho(n,e,t,i,r,s,o){const a=n1.subVectors(e,n);let l=a.length();l<1e-5&&(a.set(0,-1,0),l=1e-5),a.multiplyScalar(1/l),l=Math.min(l,t+i-.001),l=Math.max(l,Math.abs(t-i)+.02),o.copy(n).addScaledVector(a,l);const c=(t*t+l*l-i*i)/(2*l),f=Math.sqrt(Math.max(0,t*t-c*c)),h=i1.copy(r).addScaledVector(a,-r.dot(a));h.lengthSq()<1e-6&&h.set(0,0,1),h.normalize(),s.copy(n).addScaledVector(a,c).addScaledVector(h,f)}function xa(n,e,t=!1){const i=wi(n,e,ft,t);lt.pelvis.copy(n),lt.chest.copy(i.chest),lt.head.copy(i.chest).addScaledVector(i.up,.25),lt.lSh.copy(i.lSh),lt.rSh.copy(i.rSh),lt.lHip.copy(i.lHip),lt.rHip.copy(i.rHip);const r=i.side;if(Mr.copy(r).multiplyScalar(-.7).add(il.set(0,-.6,.5)),Ho(i.lSh,I.lh.eff,Kt.UA,Kt.FA,Mr,lt.lEl,lt.lHa),Mr.copy(r).multiplyScalar(.7).add(il.set(0,-.6,.5)),Ho(i.rSh,I.rh.eff,Kt.UA,Kt.FA,Mr,lt.rEl,lt.rHa),Mr.copy(r).multiplyScalar(-.9).add(il.set(0,.1,.8)),Ho(i.lHip,I.lf.eff,Kt.TH,Kt.SH,Mr,lt.lKn,lt.lFt),Mr.copy(r).multiplyScalar(.9).add(il.set(0,.1,.8)),Ho(i.rHip,I.rf.eff,Kt.TH,Kt.SH,Mr,lt.rKn,lt.rFt),!t)for(const s of[lt.lEl,lt.rEl,lt.lKn,lt.rKn])Di(s,.07)}const R={state:"title",moves:0,falls:0,time:0,started:!1,best:0,chalk:Jt.chalkUses,checkpoint:null,selected:null,pumpWarned:!1,numbWarned:!1,balanceT:0,clipCooldown:0,clipMode:!1,checkpointX:0,celebrateT:-1},vs={on:!1,mySlot:0},Me={limbs:"all",mirror:!1,ready:!0,waitMsg:""},yt={limb:null,p:new L,target:new L,until:0},Ko={limb:null},Im={pose:null},St={live:!1,ok:!1,point:new L,target:new L,glide:!1,why:""},rr={limb:null,ok:!1,why:"",at:0},sr={live:!1,ok:!1,point:new L,throwing:!1},zf={partner:!1},Hf={d:0},Zo={d:0,until:0},yu=[],Gf={ask:null},Su={send:null},bu=[],ei={watch:null},fe={live:!1,ok:!1,point:Q(),why:"",x:0,y:0,kb:!1},ct={live:!1,ok:!1,point:Q(),flash:0,why:"",pending:!1};function r1(){Object.assign(R,{moves:0,falls:0,time:0,started:!1,best:0,chalk:Jt.chalkUses,checkpoint:null,pumpWarned:!1,numbWarned:!1,balanceT:0,clipCooldown:0,clipMode:!1,checkpointX:0,celebrateT:-1})}const Z={active:!1,src:"keys",limb:null,x:0,y:0,vx:0,vy:0,lx:0,ly:0,p:Q()},Bt=[],s1=Je("#b9bcc2",{metalness:.6,roughness:.35}),o1=Je("#2a2d33"),Vd=Je("#d9a520",{metalness:.5,roughness:.4}),a1=new Pt(.05,.07,.025),l1=new Pt(.025,.12,.012),Wd=new Pi(.03,.007,4,8),c1=Je("#2fd0c0"),f1=new Pi(.075,.013,4,10);function rc(n,e,t,i=-1,r="bolt"){const s=Oe(n,e);if(r==="hook"){const d=new On,m=new Ae(f1,c1);m.position.set(0,.02,.07),m.rotation.x=1.2;const g=new Ae(Wd,Vd);g.position.set(0,-.1,.09),d.add(m,g),d.position.set(n,e,s),Qe.add(d);const _={x:n,y:e,pos:Q(n,e,s),ropePt:Q(n,e-.12,s+.1),draw:d,clipped:!0,stance:t,by:i,kind:r};return Bt.push(_),_}const o=new On,a=new Ae(a1,s1);a.position.z=.02;const l=new On,c=new Ae(l1,o1);c.position.set(0,-.08,.035);const f=new Ae(Wd,Vd);f.position.set(0,-.16,.04),l.add(c,f),o.add(a,l),o.position.set(n,e,s),Qe.add(o);const h={x:n,y:e,pos:Q(n,e,s),ropePt:Q(n,e-.17,s+.05),draw:o,clipped:!0,stance:t,by:i};return Bt.push(h),h}function Eu(){for(const n of Bt)Qe.remove(n.draw);Bt.length=0}function u1(){return Bt.length?Bt[Bt.length-1]:null}const Nm=Q(3.4+kt,0,Oe(3.4+kt,0)+3.2);function h1(){const n=new On,e=Je("#8c2f39"),t=Je("#c98e6b"),i=Je("#24262c"),r=new Ae(new Xt(.15,.12,.85,6),i);r.position.y=.43;const s=new Ae(new Xt(.18,.15,.6,6),e);s.position.y=1.15;const o=new Ae(new Mi(.12,0),t);o.position.y=1.6;const a=new Ae(new Ao(.135,6,3,0,Math.PI*2,0,Math.PI/2),Je("#e6e1d8"));a.position.y=1.63;const l=new Ae(new Xt(.05,.05,.5,5),e);l.position.set(.12,1.05,-.2),l.rotation.x=1.1,[r,s,o,a,l].forEach(c=>{c.castShadow=!0,n.add(c)}),n.position.copy(Nm),n.rotation.y=Math.PI+.2,Qe.add(n)}const d1=Je("#27c2b0",{roughness:.7}),p1=new Xt(.014,.014,1,5),Pl=[],Xd=Nm.clone().add(Q(-.1,1,-.35)),m1=.2,qd=.035;function g1(n){n.y>.02&&n.y<=ze&&(n.z=Math.max(n.z,Oe(n.x,n.y)+qd)),n.y>ze-.75&&n.y<ze+.15&&(n.z=Math.max(n.z,nc(n.x)+qd));for(const e of dr)Math.abs(n.y-e)<.16&&Jl(n.x)&&(n.z=Math.max(n.z,Oe(n.x,e)+.45))}const Vf=[],rf=[];let Dl=0,gl=0,Ul=0;const Fm=(n,e)=>n[e]??(n[e]=Q());function ji(n){return Fm(Vf,Dl++).copy(n)}function Yd(){const n=gl;for(let e=0;e<Dl-1;e++){const t=Vf[e],i=Vf[e+1],r=Math.max(1,Math.ceil(t.distanceTo(i)/m1));for(let s=e===0?0:1;s<=r;s++)g1(Fm(rf,gl++).lerpVectors(t,i,s/r))}for(let e=n;e<gl-1;e++){let t=Pl[Ul];t||(t=new Ae(p1,d1),t.castShadow=!0,Qe.add(t),Pl.push(t)),t.visible=!0,es(t,rf[e],rf[e+1]),Ul++}Dl=0}const hn=Q();function _1(n,e){gl=0,Ul=0,Dl=0,ji(Xd);const t=Bt.length?Bt[0].ropePt:n;hn.addVectors(Xd,t).multiplyScalar(.5),hn.y-=.25,hn.z+=.15,ji(hn);for(const r of Bt)ji(r.ropePt);const i=Bt.length?Bt[Bt.length-1].ropePt:hn;if(Bt.length&&(hn.addVectors(i,n).multiplyScalar(.5),hn.y-=Math.min(.35,i.distanceTo(n)*.08),hn.z+=.08,ji(hn)),ji(n),Yd(),e)for(let r=0;r<e.length-1;r++){const s=e[r],o=e[r+1],a=Math.min(.9,.25+s.distanceTo(o)*.12)*.85;ji(s),hn.lerpVectors(s,o,1/3),hn.y-=a,hn.z+=.12,ji(hn),hn.lerpVectors(s,o,2/3),hn.y-=a,hn.z+=.12,ji(hn),ji(o),Yd()}for(let r=Ul;r<Pl.length;r++)Pl[r].visible=!1}const Om={shirt:Je("#343c47"),shirtDark:Je("#1a1d23"),pants:Je("#25282e"),pantsSeam:Je("#3a3f48"),skin:Je("#c68a64"),skinDark:Je("#a26c4c"),hair:Je("#2a1a12"),eye:Je("#140e0c"),shoe:Je("#30353c"),sole:Je("#121212"),strap:Je("#e0903a"),helmet:Je("#2b2f36",{roughness:.4}),helmetTrim:Je("#ff8a3d",{roughness:.5}),harness:Je("#3b4954"),buckle:Je("#c9ccd2",{metalness:.6,roughness:.35}),webbing:Je("#e07a2e"),bag:Je("#424850"),bagBand:Je("#e07a2e"),chalk:Je("#efe9df"),sling:Je("#8a9a34"),biner:Je("#b8bcc4",{metalness:.6,roughness:.35})};class km{constructor(e=Om){bs(this,"group",new On);bs(this,"harnessPt",Q());bs(this,"C",{});bs(this,"rigged",[]);bs(this,"headDir",Q(0,.35,-1).normalize());this.mats=e}part(e,t){const i=new Ae(e,t);return i.castShadow=!0,this.group.add(i),i}rig(e,t,i,r,s=[0,0,0]){const o=this.part(t,i);this.rigged.push({m:o,frame:e,off:Q(...r),q:new ci().setFromEuler(new ha(...s))})}build(){return x1(this),Qe.add(this.group),this}render(e,t,i,r,s){S1(this,e,t,i,r,s)}dispose(){Qe.remove(this.group);for(const e of this.group.children)e.geometry.dispose()}}const sc=new km,oc=sc.group,v1=sc.harnessPt;function Bm(n){const t=new Ce(n).clone().lerp(new Ce("#1a1d23"),.55),i={...Om,shirt:Je("#"+t.getHexString()),helmet:Je(n,{roughness:.4}),helmetTrim:Je("#f4efe6",{roughness:.5})};return new km(i).build()}const yr=(n,e,t=8)=>new Xt(n,e,1,t),Sr=(n,e,t,i)=>(n.scale(e,t,i),n);function $d(n,e){const t=n.attributes.position;for(let i=0;i<t.count;i++){const r=t.getZ(i);if(r<-e*.15){const s=dt((-r-e*.15)/(e*.35),0,1);t.setX(i,t.getX(i)*(1-.35*s)),t.getY(i)>0&&t.setY(i,t.getY(i)*(1-.55*s))}}return n.computeVertexNormals(),n}function x1(n){const e=n.C,t=n.mats,i=n.part.bind(n),r=n.rig.bind(n);for(const s of["l","r"])e[s+"Delt"]=i(new Mi(.064,1),t.shirt),e[s+"UA"]=i(yr(.057,.045),t.shirt),e[s+"El"]=i(new Mi(.046,0),t.shirt),e[s+"FA"]=i(yr(.046,.042),t.shirt),e[s+"Cuff"]=i(yr(.05,.05),t.shirtDark),e[s+"Arm"]=i(yr(.04,.031),t.skin),e[s+"Palm"]=i(new Pt(.07,.075,.032),t.skin),e[s+"Fing"]=i(new Pt(.066,.055,.024),t.skin),e[s+"Thumb"]=i(new Pt(.022,.045,.022),t.skin),e[s+"TH"]=i(yr(.084,.063),t.pants),e[s+"Kn"]=i(new Mi(.063,0),t.pantsSeam),e[s+"SH"]=i(yr(.063,.046),t.pants),e[s+"Loop"]=i(new Pi(.09,.014,4,10),t.harness),e[s+"Shoe"]=i($d(new Pt(.09,.075,.23,1,1,4),.23),t.shoe),e[s+"Sole"]=i($d(new Pt(.095,.018,.236,1,1,4),.236),t.sole),e[s+"Strap"]=i(new Pt(.098,.02,.045),t.strap),e[s+"Heel"]=i(new Pt(.082,.035,.02),t.sole),e[s+"Sock"]=i(yr(.046,.05,7),t.pantsSeam);e.rib=i(Sr(new Xt(.178,.136,1,8),1.1,1,.68),t.shirt),e.belly=i(Sr(new Xt(.134,.142,1,8),1.05,1,.72),t.shirt),e.spine=i(new Pt(.035,1,.012),t.shirtDark),e.neck=i(yr(.042,.05,6),t.skin),r("pelvis",Sr(new Xt(.143,.152,.17,8),1.08,1,.78),t.pants,[0,-.01,0]),r("pelvis",(()=>{const s=new Pi(.152,.02,4,14);return s.rotateX(Math.PI/2),Sr(s,1.08,1,.8)})(),t.harness,[0,.07,0]),r("pelvis",new Pt(.055,.036,.016),t.buckle,[0,.07,-.128]),r("pelvis",new Pi(.034,.009,4,8),t.webbing,[0,0,-.13]),r("pelvis",new Xt(.058,.05,.11,7),t.bag,[0,.03,.15]),r("pelvis",new Xt(.061,.061,.022,7),t.bagBand,[0,.085,.15]),r("pelvis",new Xt(.05,.05,.006,7),t.chalk,[0,.097,.15]);for(const s of[-1,1])for(const o of[-.04,.03])r("pelvis",new Pt(.018,.09,.008),t.sling,[s*.158,0,o],[0,0,s*.15]),r("pelvis",new Pi(.022,.005,4,8),t.biner,[s*.165,-.06,o],[0,Math.PI/2,0]);r("head",Sr(new Mi(.1,1),.9,1.06,1),t.skin,[0,0,0]),r("head",Sr(new Mi(.097,1),.95,.75,.95),t.hair,[0,-.005,.03]);for(const s of[-1,1])r("head",new Pt(.016,.04,.03),t.skinDark,[s*.09,-.008,.005]),r("head",new Pt(.02,.01,.006),t.eye,[s*.034,.018,-.094]),r("head",new Pt(.008,.085,.008),t.harness,[s*.087,-.045,-.005]);r("head",(()=>{const s=new gs(.019,.042,4);return s.rotateX(-Math.PI/2),s})(),t.skinDark,[0,-.008,-.106]),r("head",Sr(new Ao(.127,10,4,0,Math.PI*2,0,Math.PI/2),.95,.95,1.08),t.helmet,[0,.02,.006]),r("head",(()=>{const s=new Pi(.121,.011,3,16);return s.rotateX(Math.PI/2),Sr(s,.95,1,1.08)})(),t.helmetTrim,[0,.022,.006])}function M1(){sc.build()}const jd=new At,Kd=new ci,sf=new ci,jr=new ci,rl=new ci,sl=new ci,dn=Q(),di=Q(),Xs=Q(),ol=Q(),Qi=Q(),jt=Q(),yn=Q(),Kr=Q(),ko=Q(),Bo=Q();function Go(n,e,t,i){return jd.makeBasis(n,e,t),i.setFromRotationMatrix(jd)}function of(n,e,t,i){jt.subVectors(t,e);const r=jt.length()||1e-4;jt.multiplyScalar(1/r),Qi.copy(i).addScaledVector(jt,-i.dot(jt)).normalize(),yn.crossVectors(Qi,jt),Go(Qi,jt,yn,n.quaternion),n.position.addVectors(e,t).multiplyScalar(.5),n.scale.set(1,r,1)}function Zd(n,e,t,i){for(const r of n.rigged)r.frame===e&&(r.m.position.copy(r.off).applyQuaternion(i).add(t),r.m.quaternion.copy(i).multiply(r.q))}const qs=(n,e,t,i,r,s)=>s.set(t,i,r).applyQuaternion(n).add(e);function y1(n,e,t){sc.render(n,e,t,!!I.lh.hold&&!I.lh.anim,!!I.rh.hold&&!I.rh.anim)}function S1(n,e,t,i,r,s){const o=n.C,a=n.headDir,l=n.harnessPt,c=performance.now()/1e3;dn.subVectors(e.chest,e.pelvis).normalize(),di.subVectors(e.rSh,e.lSh),di.addScaledVector(dn,-di.dot(dn)),di.lengthSq()<1e-6&&di.set(1,0,0),di.normalize(),Xs.crossVectors(di,dn).normalize(),Go(di,dn,Xs,Kd),ol.copy(e.chest).addScaledVector(dn,.05),of(o.rib,Kr.copy(e.pelvis).addScaledVector(dn,.21),ol,di);const f=1+Math.sin(c*2.4)*.02;o.rib.scale.x=f,o.rib.scale.z=f,of(o.belly,Kr.copy(e.pelvis).addScaledVector(dn,.04),ko.copy(e.pelvis).addScaledVector(dn,.28),di),of(o.spine,Kr.copy(e.pelvis).addScaledVector(dn,.2).addScaledVector(Xs,.094),ko.copy(ol).addScaledVector(dn,-.03).addScaledVector(Xs,.114),di),Zd(n,"pelvis",e.pelvis,Kd),l.copy(e.pelvis).addScaledVector(dn,-.01).addScaledVector(Xs,-.13);const h=t?Kr.subVectors(t,e.head).normalize():Kr.set(0,.35,-1).normalize();i&&h.copy(Xs).negate().addScaledVector(dn,.3).normalize(),h.lerp(ko.set(0,.3,-1).normalize(),.3),h.z>-.25&&(h.z=-.25),a.lerp(h.normalize(),.12).normalize(),yn.copy(a).negate(),jt.copy(dn).addScaledVector(yn,-dn.dot(yn)).normalize(),Qi.crossVectors(jt,yn),Go(Qi,jt,yn,sf),Zd(n,"head",e.head,sf),es(o.neck,ol,qs(sf,e.head,0,-.07,.01,Bo));const d=[["l",e.lSh,e.lEl,e.lHa,-1,r],["r",e.rSh,e.rEl,e.rHa,1,s]];for(const[g,_,p,u,x,v]of d){o[g+"Delt"].position.copy(_).addScaledVector(dn,.012),es(o[g+"UA"],_,p),o[g+"El"].position.copy(p);const S=jt.subVectors(u,p).normalize(),C=Kr.copy(u).addScaledVector(S,-.045),A=ko.lerpVectors(p,C,.5);es(o[g+"FA"],p,A),es(o[g+"Arm"],A,C),o[g+"Cuff"].position.copy(A),o[g+"Cuff"].quaternion.setFromUnitVectors($o,S),o[g+"Cuff"].scale.set(1,.03,1),yn.set(0,0,1).addScaledVector(S,-S.z),yn.lengthSq()<1e-4&&yn.copy(dn),yn.normalize(),Qi.crossVectors(S,yn),Go(Qi,S,yn,jr);const T=v?1.25:.45;o[g+"Palm"].position.copy(qs(jr,u,0,-.008,0,Bo)),o[g+"Palm"].quaternion.copy(jr),sl.setFromAxisAngle(pS,-T),o[g+"Fing"].position.copy(qs(jr,u,0,.03+Math.cos(T)*.026,-Math.sin(T)*.026,Bo)),o[g+"Fing"].quaternion.copy(jr).multiply(sl),sl.setFromAxisAngle(Nd,x*.55),o[g+"Thumb"].position.copy(qs(jr,u,-x*.042,-.004,-.012,Bo)),o[g+"Thumb"].quaternion.copy(jr).multiply(sl)}const m=[["l",e.lHip,e.lKn,e.lFt],["r",e.rHip,e.rKn,e.rFt]];for(const[g,_,p,u]of m){es(o[g+"TH"],_,p),jt.subVectors(p,_).normalize(),o[g+"Loop"].position.copy(_).addScaledVector(jt,.07),o[g+"Loop"].quaternion.setFromUnitVectors(Nd,jt),o[g+"Kn"].position.copy(p),jt.subVectors(p,u).normalize().lerp($o,.6).normalize(),yn.set(0,0,1).addScaledVector(jt,-jt.z).normalize(),Qi.crossVectors(jt,yn),Go(Qi,jt,yn,rl);const x=[["Shoe",0,.02,.07],["Sole",0,-.011,.07],["Strap",0,.052,.085],["Heel",0,.005,.183]];for(const[S,C,A,T]of x)o[g+S].position.copy(qs(rl,u,C,A,T,Bo)),o[g+S].quaternion.copy(rl);const v=qs(rl,u,0,.065,.135,Kr);es(o[g+"SH"],p,v),o[g+"Sock"].position.copy(v),o[g+"Sock"].quaternion.setFromUnitVectors($o,ko.subVectors(p,v).normalize()),o[g+"Sock"].scale.set(1,.05,1)}}const Jd=["#ff7a3d","#ffd35a","#5be39a","#5ec8ff","#ff5a8a","#ffffff","#c58bff"],b1=220,Wf=[];let Nn=null,Dn=null,sa=!1,Vo=0,Xf=0,wu=0;function zm(n,e){const t=innerWidth;n.x=e?t/2+(Math.random()-.5)*t*.3:Math.random()*t,n.y=e?innerHeight*.35:-20;const i=-Math.PI/2+(Math.random()-.5)*1.9,r=e?380+Math.random()*520:40+Math.random()*60;n.vx=Math.cos(i)*r,n.vy=e?Math.sin(i)*r:r,n.r=Math.random()*6.28,n.vr=(Math.random()-.5)*12,n.w=6+Math.random()*6,n.h=3+Math.random()*4,n.c=Jd[Math.random()*Jd.length|0],n.on=!0}function Hm(n){if(!sa||!Nn||!Dn)return;const e=Math.min(.05,(n-Xf)/1e3);Xf=n,Vo+=e;const t=innerWidth,i=innerHeight,r=Math.min(2,devicePixelRatio||1);(Nn.width!==Math.round(t*r)||Nn.height!==Math.round(i*r))&&(Nn.width=Math.round(t*r),Nn.height=Math.round(i*r)),Dn.setTransform(r,0,0,r,0,0),Dn.clearRect(0,0,t,i);let s=0;for(const o of Wf){if(!o.on)if(Vo<6&&Math.random()<e*.9)zm(o,!1);else continue;if(o.vy+=420*e,o.vx*=1-e*1.6,o.vy=Math.min(o.vy,170+(o.w-6)*10),o.x+=(o.vx+Math.sin(Vo*3+o.r)*30)*e,o.y+=o.vy*e,o.r+=o.vr*e,o.y>i+20){o.on=!1;continue}s++,Dn.save(),Dn.translate(o.x,o.y),Dn.rotate(o.r),Dn.scale(1,Math.abs(Math.cos(o.r*1.3))+.15),Dn.fillStyle=o.c,Dn.fillRect(-o.w/2,-o.h/2,o.w,o.h),Dn.restore()}if(s===0&&Vo>6){sa=!1,Dn.clearRect(0,0,t,i);return}wu=requestAnimationFrame(Hm)}function E1(n){if(!Nn){Nn=document.createElement("canvas"),Nn.id="confetti",Dn=Nn.getContext("2d");for(let e=0;e<b1;e++)Wf.push({x:0,y:0,vx:0,vy:0,r:0,vr:0,w:0,h:0,c:"",on:!1})}Nn.parentElement!==n&&n.prepend(Nn);for(const e of Wf)zm(e,!0);Vo=0,Xf=performance.now(),sa||(sa=!0,wu=requestAnimationFrame(Hm))}function w1(){sa=!1,cancelAnimationFrame(wu),Dn&&Nn&&Dn.clearRect(0,0,Nn.width,Nn.height)}const Gm="rockclimber.unlocked",Vm=()=>/[?&](room|create)=/.test(location.search);function Wm(){try{const n=parseInt(localStorage.getItem(Gm)||"1",10);return Math.max(1,Math.min(_s.length,n||1))}catch{return 1}}function T1(){if(!(Lt>=_s.length||Wm()>Lt))try{localStorage.setItem(Gm,String(Lt+1))}catch{}}function Qd(n){const e=new URLSearchParams(location.search);for(const t of["room","create","lanes","seed","level"])e.delete(t);n>1&&e.set("level",String(n));try{localStorage.setItem("rockclimber.level",String(n))}catch{}location.assign(location.pathname+(e.toString()?"?"+e:""))}const A1=()=>F("levelMenu").open,Xm=()=>{F("btnLevels").hidden=!1};function R1(){const n=F("levelPick"),e=Wm(),t=Vm();n.innerHTML=_s.map(i=>{const r=i.n>e&&i.n!==Lt,s=i.n===Lt;return`<button class="lvl${s?" cur":""}${r?" locked":""}" data-n="${i.n}" data-rock="${i.rock}"
      aria-label="Level ${i.n}, ${i.name}, ${i.summit} m${r?", locked":""}" ${s?'aria-current="true"':""} ${r||t&&!s?"disabled":""}>
      <b>${i.n}${r?' <span aria-hidden="true">🔒</span>':""}</b><span>${i.name}</span><i>${i.summit} m</i></button>`}).join(""),F("levelNote").textContent=t?"Leave the room to change levels.":e<_s.length?`Finish level ${e} to unlock level ${e+1}.`:"All levels unlocked."}function C1(){F("titleGoal").textContent=`Level ${Ne.n} · ${Ne.name}: climb ${Math.floor(Ne.summit)} m to the summit`,F("currentLevel").textContent=`Level ${Ne.n}`,F("btnLevels").setAttribute("aria-label",`Levels, currently level ${Ne.n}: ${Ne.name}`),F("btnStart").addEventListener("click",Xm);const n=F("levelMenu");F("btnLevels").addEventListener("click",()=>{R1(),n.showModal()}),F("btnCloseLevels").addEventListener("click",()=>n.close()),F("levelPick").addEventListener("click",e=>{const t=e.target.closest("button.lvl");if(!t||t.disabled)return;const i=+t.dataset.n;i!==Lt&&Qd(i)}),F("btnNextLevel").addEventListener("click",()=>Qd(Lt+1))}function L1(){const n=F("btnNextLevel"),e=Lt<_s.length&&!Vm();n.style.display=e?"":"none",e&&(n.textContent=`Next: Level ${Lt+1} · ${_s[Lt].name} →`)}const Xn={t:0,start:Q(),end:Q(),shown:!1},af=Q(),ep=Q();function qm(){R.state="topout",Xn.t=0,Xn.shown=!1,Nt(null),Xn.start.copy(ge.P);const n=dt(ge.P.x,-1.5-kt,1.5+kt);Xn.end.set(n,ze+.1+.88,nc(n)-.9),Te("TOP OUT!","good"),T1()}function P1(n,e){Xn.t+=n;const t=Yo(dt(Xn.t/1.6,0,1)),i=Q().lerpVectors(Xn.start,Xn.end,t);i.y+=Math.sin(t*Math.PI)*.35,i.z=In(Xn.start.z,Xn.end.z,dt(t*1.4-.4,0,1)),ge.P.copy(i),wi(i,null,ft,!0);for(const r of ut){const s=I[r],o=Bi(r,ft);let a;s.hand?a=t<.5?s.holdPos||s.eff:af.copy(o).add(ep.set(s.side*.25,.5+Math.sin(e*8+s.side)*.05,.05)):a=t<.6?af.copy(o).add(ep.set(s.side*.05,-.6,.25)):af.set(o.x,ze+.15,o.z-.05),s.eff.lerp(a,1-Math.exp(-n*8))}xa(i,null,!0),Xn.t>2.2&&!Xn.shown&&(Xn.shown=!0,R.celebrateT=0,qb(R.time,R.moves,R.falls),L1(),E1(document.getElementById("win"))),R.celebrateT>=0&&(R.celebrateT+=n)}const Mo=[];function D1(n){return Ne.smooth.some(([e,t])=>n>=e&&n<=t)}const Ys=Ri();function $s(n,e,t,i,r=0){return Ui(n,.012,i),Ji(n,(s,o,a,l)=>{ma(s.x*3+e,s.y*3+t,s.z,l.x,l.y,l.z,o,!1),r?o.lerp(Yt.crack,r):l.y>.4&&o.lerp(Yt.dust,.2)})}function tp(n,e,t,i){const r=Oe(e,t),s=pa(e,t),o=new On;if(n==="horn"||n==="knob"){const l=n==="horn"?new gs(.075,.2,5,1):new Ao(.09,6,4);n==="knob"&&l.scale(1,1.15,.8),l.rotateX(-.35);const c=new Ae($s(l,e,t,i),Ys);c.position.set(0,.06,.05),o.add(c)}else if(n==="slot"){const l=new Ae($s(new Pt(.05,.22,.02),e,t,i,.85),Ys);l.position.z=0;const c=()=>new Pt(.05,.24,.07),f=new Ae($s(c(),e-.1,t,i+1),Ys),h=new Ae($s(c(),e+.1,t,i+2),Ys);f.position.set(-.05,0,.03),h.position.set(.05,0,.03),f.rotation.z=.08,h.rotation.z=-.08,o.add(l,f,h)}else{const l=new Ae($s(new Pt(.06,.5,.015),e,t,i,.9),Ys),c=new Ae($s(new To(.07,0),e,t+.05,i+3),Ys);c.position.set(0,.05,.04),c.scale.set(1,.9,.75),o.add(l,c)}o.position.set(e,t,r),o.quaternion.setFromUnitVectors(new L(0,0,1),s),o.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)}),Qe.add(o);const a=n==="horn"?.16:n==="chock"?.13:n==="slot"?.1:0;Mo.push({kind:n,x:e,y:t,pos:new L(e,t+(n==="horn"?.1:.04),r+.06),r:a,mesh:o})}function U1(){if(!Ne.smooth.length)return;const n=fr(8800+Ne.n*37),e=Rt===1?[0]:Array.from({length:Rt},(t,i)=>Or(i));for(const[t,i]of Ne.smooth)for(const r of e){let s=t+.7+n()*.4;for(;s<Math.min(i+1,ze-.6);){const o=n()<.45?"horn":n()<.55?"chock":"slot";tp(o,r+(n()-.5)*1.5,s,900+Mo.length),n()<.6&&tp("knob",r+(n()-.5)*1.9,s+.4+n()*.5,900+Mo.length),s+=1.1+n()*.6}}}const xe={on:!1,hand:null,charging:!1,power:0,chargeT:0,wait:0,fly:null,stance:null},mn=new L,jn=new L,qn=new Ae(new Pi(.07,.012,4,10),new Zl({color:"#2fd0c0",flatShading:!0}));qn.visible=!1;let np=!1;function I1(){np||(Qe.add(qn),np=!0)}const qf=()=>Ne.smooth.length>0;function ac(n){return n.copy(xe.hand==="lh"?ft.lSh:ft.rSh)}function Ym(){return qf()?R.state!=="climb"?"Get on the rock first":xe.wait>0?`Coiling the rope… ${Math.ceil(xe.wait)} s`:xe.fly?"The rope is in the air":"":"Nothing to throw at on this wall"}function Tu(n=!xe.on){if(!n){or();return}if(!Ma())return;const e=Ym();if(e){Te(e,"bad");return}const t=Ms();let i=I.rh.hold?I.lh.hold?null:"lh":"rh";if(!i){for(const r of["rh","lh"])if(ya(t.filter(s=>s!==r))){i=r;break}}if(!i){Te("Get your feet set first: you need a hand free to throw","bad");return}if(I[i].anim){Te("Wait for that hand to finish moving","bad");return}xe.stance=dc(),I[i].hold&&uc(i),Nt(null),R.clipMode=!1,ei.watch=null,xe.on=!0,xe.hand=i,xe.charging=!1,xe.power=0,ac(mn),fe.x=mn.x,fe.y=Math.min(ze-.3,mn.y+1.8),fe.kb=!0,lc(fe.x,fe.y),Te(sn?"Tap the rock to aim · hold Throw, let go at the mark":"Aim with the arrows · hold Space, let go to throw","good")}function or(){xe.on=!1,xe.charging=!1,fe.live=!1}function lc(n,e){ac(mn),jn.set(n-mn.x,e-mn.y,0),jn.length()>ur.range&&jn.setLength(ur.range),jn.y<-.5&&(jn.y=-.5),fe.x=mn.x+jn.x,fe.y=Math.min(ze-.1,mn.y+jn.y),fe.point.set(fe.x,fe.y,Oe(fe.x,fe.y)+.06),fe.live=!0,fe.ok=!0,fe.why=""}function N1(n,e,t){lc(fe.x+n*ur.aimSpeed*t,fe.y+e*ur.aimSpeed*t)}function Au(){!xe.on||xe.charging||xe.fly||(xe.charging=!0,xe.chargeT=0,xe.power=0)}function $m(){return ac(mn),Math.min(1,Math.hypot(fe.x-mn.x,fe.y-mn.y)/ur.range)}function Ru(n=xe.power){if(!xe.on||!xe.charging)return;xe.charging=!1,ac(mn),jn.set(fe.x-mn.x,fe.y-mn.y,0),jn.lengthSq()<1e-6&&jn.set(0,1,0),jn.setLength(n*ur.range);const e=mn.x+jn.x,t=mn.y+jn.y;let i=null,r=1e9;for(const s of Mo){const o=Math.hypot(s.x-e,s.pos.y-t);s.r>0&&o<=s.r&&o<r&&(r=o,i=s)}xe.fly={t:0,from:mn.clone(),to:new L(e,t,Oe(e,Math.min(t,ze-.01))+.08),hit:i,back:!1},i&&xe.fly.to.copy(i.pos),I1(),qn.visible=!0,or(),R.started=!0}function F1(n){return xe.on||Tu(!0),xe.on?(lc(n.x,n.pos.y),Au(),Ru($m()),!0):!1}function O1(n){const e=ft.rSh.y>ft.lSh.y?ft.rSh:ft.lSh;return Math.hypot(n.x-e.x,n.pos.y-e.y)<=ur.range*.98&&n.pos.y>e.y-.3}function k1(n){if(xe.wait>0&&(xe.wait=Math.max(0,xe.wait-n)),xe.on&&R.state!=="climb"&&or(),xe.charging){xe.chargeT+=n;const r=xe.chargeT/ur.swing%1;xe.power=r<.5?r*2:2-r*2}const e=xe.fly;if(!e)return;e.t+=n;const t=e.back?.45:.5,i=Math.min(1,e.t/t);if(e.back?(qn.position.lerpVectors(e.to,e.from,i),qn.position.y-=Math.sin(i*Math.PI)*.25):(qn.position.lerpVectors(e.from,e.to,i),qn.position.y+=Math.sin(i*Math.PI)*.6,qn.position.z+=Math.sin(i*Math.PI)*.3),qn.rotation.x+=n*9,qn.rotation.y+=n*5,!(i<1)){if(!e.back){if(e.hit&&R.state==="climb"){rc(e.hit.x,e.hit.pos.y,xe.stance??dc(),-1,"hook"),qn.visible=!1,xe.fly=null,pr(e.hit.kind==="slot"?"Rope wedged in the slot ✓":e.hit.kind==="chock"?"Rope behind the chockstone ✓":"Rope hooked over the horn ✓","good");return}const r=Mo.some(s=>s.kind==="knob"&&Math.hypot(s.x-e.to.x,s.pos.y-e.to.y)<.15);Te(r?"The rope slid off that rounded knob":"Missed: nothing there to catch the rope","bad"),xe.wait=ur.wait,e.back=!0,e.t=0;return}qn.visible=!1,xe.fly=null}}function B1(){or(),xe.fly=null,xe.wait=0,qn.visible=!1}yu.push(B1);const O={status:"off",code:"",name:"",mode:"competitive",roles:{},myId:"",mySlot:0,createdHere:!1,spotLocked:!1,error:"",remotes:new Map},z1=()=>!0;let Jn=null,Ks=null,Wo=0,jm=0,Il=0;const Km=[];function H1(n){Km.push(n)}function ni(){for(const n of Km)n()}const _n=n=>`Climber ${n+1}`,zi=n=>Zt.colors[n%Zt.colors.length],un=()=>O.mode==="collab"?O.roles[O.myId]??null:null;function Pn(n){return O.mode==="collab"?(n===O.myId||n===""?un()?.char:O.roles[n]?.char)??0:n===O.myId||n===""?O.mySlot:O.remotes.get(n)?.info.slot??0}function Cu(n){for(const[e,t]of Object.entries(O.roles))if(t&&t.char===n&&t.role==="hands")return e===O.myId?"":e;return null}function zt(){const n=un();if(!n)return null;for(const[e,t]of Object.entries(O.roles))if(e!==O.myId&&t&&t.char===n.char&&t.role!==n.role)return e;return null}function cc(n){const e=Pn(n);if(O.mode!=="collab")return _n(e);const t=n===O.myId||n===""?un():O.roles[n];return`${_n(e)} · ${t?.role==="feet"?"Feet":"Hands"}`}const Zm=n=>n.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,Zt.codeLength),Jm=n=>String(n||"").replace(/[<>]/g,"").trim().slice(0,24);function Qm(n,e){const t=new URLSearchParams({seed:String(n),lanes:String(Zt.lanes)});return e!=="normal"&&t.set("level",e),t}function Nl(n=O.code,e=Fr.seed,t=ta){const i=Qm(e,t);return i.set("room",n),`${location.origin}${location.pathname}?${i}`}function e0(n){const e=new URLSearchParams(location.search);for(const[i,r]of Object.entries(n))r==null?e.delete(i):e.set(i,r);const t=e.toString();history.replaceState(null,"",location.pathname+(t?"?"+t:"")+location.hash)}const Yf="rockclimber.roomName",$f="rockclimber.roomMode",jf="rockclimber.afterReload";function $t(n){Jn&&Jn.readyState===WebSocket.OPEN&&Jn.send(JSON.stringify(n))}function Lu(n){if(Ks=n,Jn&&Jn.readyState<=WebSocket.OPEN){Jn.readyState===WebSocket.OPEN&&($t(n),Ks=null);return}const e=new WebSocket(Zt.server);Jn=e,e.onopen=()=>{Wo=0,Ks&&($t(Ks),Ks=null)},e.onmessage=t=>{try{Y1(JSON.parse(String(t.data)))}catch{}},e.onclose=()=>{if(Jn===e)if(Jn=null,O.status==="in"&&Wo<4){O.status="connecting",ni();const t=O.code;jm=window.setTimeout(()=>Lu({t:"join",code:t}),800*2**Wo++),Wo===1&&Te("Connection lost, reconnecting…","bad")}else O.status!=="off"&&Iu(O.status==="in"||O.code?"Lost the connection to the room":"Can't reach the room server. Check your connection.")}}function t0(n,e){if(O.status==="off"){if(n=Jm(n)||"Climbing team",Rt!==Zt.lanes){try{sessionStorage.setItem(Yf,n),sessionStorage.setItem($f,e)}catch{}const t=Qm(Fr.seed,ta);t.set("create","1"),O.status="connecting",ni(),location.assign(`${location.pathname}?${t}`);return}Object.assign(O,{status:"connecting",code:"",error:"",createdHere:!0}),ni(),Lu({t:"create",name:n,seed:Fr.seed,level:ta,mode:e}),n0()}}function Kf(n){const e=Zm(n);if(e.length!==Zt.codeLength){O.error=`Room codes have ${Zt.codeLength} letters`,ni();return}O.status==="in"&&oa(!1,"",!1),Object.assign(O,{status:"connecting",code:e,error:"",createdHere:O.createdHere&&O.code===e}),ni(),Lu({t:"join",code:e}),n0()}function n0(){clearTimeout(Il),Il=window.setTimeout(()=>{O.status==="connecting"&&Iu(O.code?`Couldn't connect to room ${O.code}. Try again?`:"Can't reach the room server. Try again?")},15e3)}function G1(n,e){if(O.status!=="in"||O.mode!=="collab"||O.spotLocked)return;const t=un();t&&t.char===n&&t.role===e||$t({t:"pick",char:n,role:e})}const Pu="rockclimber.spot.";function V1(){const n=un();if(n){O.spotLocked=!0;try{sessionStorage.setItem(Pu+O.code,JSON.stringify(n))}catch{}ni()}}function W1(){const n=un();if(!n||O.status!=="in"||O.mode!=="collab")return;const e=n.role==="hands"?"feet":"hands",t=zt();if(!t){$t({t:"pick",char:n.char,role:e});return}$t({t:"to",id:t,m:{t:"swapAsk"}}),Te("Asked your partner to swap limbs…")}function ip(n,e){$t(e?{t:"swap",with:n}:{t:"to",id:n,m:{t:"swapNo"}})}const i0=[],oo=2e4;let yi=0,ao="",Du=0;function X1(){if(O.status!=="in"||O.mode!=="collab")return!1;const n=zt();if(!n)return!1;const e=performance.now();return ao===n&&e-Du<oo?(Fl(!0),!0):yi&&e-yi<oo?(Te("Waiting for your partner to agree…"),!0):(yi=e,setTimeout(()=>{yi===e&&(yi=0,Te("No answer from your partner: the climb carries on"))},oo),$t({t:"to",id:n,m:{t:"restartAsk"}}),Te("Asked your partner to restart the climb…"),!0)}Gf.ask=X1;function r0(){yi=0,ao="";for(const n of Uu)n(null);Ml(),Te("New attempt: back to the ground","good")}function Fl(n){const e=ao;if(!e||performance.now()-Du>oo){ao="";return}$t({t:"to",id:e,m:{t:n?"restartYes":"restartNo"}}),n?r0():ao=""}const Uu=[];function s0(){const n=O.remotes.size+1;let e=Math.max(1,Math.ceil(n/2));for(const t of Object.values(O.roles))t&&(e=Math.max(e,t.char+1));return Math.min(Zt.lanes,e)}const o0=[];function q1(n){try{sessionStorage.setItem(jf,n)}catch{}const e=new URLSearchParams(location.search);for(const i of["room","create","lanes","seed","level"])e.delete(i);const t=e.toString();location.replace(location.pathname+(t?"?"+t:""))}function oa(n=!0,e="",t=!0){clearTimeout(Il),clearTimeout(jm),$t({t:"leave"});const i=Jn;Jn=null,Ks=null,Wo=0,i?.close();for(const s of[...O.remotes.keys()])Jf(s);Ii.clear(),Object.assign(O,{status:"off",code:"",name:"",myId:"",mySlot:0,mode:"competitive",roles:{},spotLocked:!1}),vs.on=!1,Object.assign(Me,{limbs:"all",mirror:!1,ready:!0,waitMsg:""}),oc.visible=!0;const r=e||(n?"You left the room":"");if(t&&Rt>1){q1(r);return}e0({room:null,create:null}),ni(),r&&Te(r,e?"bad":"")}function Iu(n){if(Rt>1){oa(!1,n);return}oa(!1,"",!1),O.error=n,ni(),Te(n,"bad")}function rp(n,e){if(vs.on=!0,vs.mySlot=n,Ei.x=Rr[n]??Ei.x,e){Xu();return}const t=Ni();R.moves===0&&(!t||t.type==="ground")&&(R.state==="title"||R.state==="climb")&&xs("ground",void 0,Ei.x)}let Zf="",zo=null;function lf(n){const e=vs.mySlot;if(O.mode==="competitive")Object.assign(Me,{limbs:"all",mirror:!1,ready:!0,waitMsg:""}),rp(O.mySlot,!1);else{const t=un(),i=zt(),r=t?.role??"hands",s=t?.char??0,o=_n(s);Object.assign(Me,{limbs:r,mirror:r==="feet",ready:!!i,waitMsg:i?"":`Waiting for someone to take the ${r==="hands"?"feet":"hands"} of ${o}`});const a=`${s}${r}`,l=!n&&a!==Zf;if(Zf=a,rp(s,!n&&e!==s),l&&O.spotLocked)try{sessionStorage.setItem(Pu+O.code,JSON.stringify({char:s,role:r}))}catch{}oc.visible=!Me.mirror,Ko.limb=null,St.live=!1,rr.limb=null,sr.live=!1,yt.limb=null,Me.mirror&&(Eu(),R.clipCooldown=0),r==="hands"&&(eu=-1),R.selected&&(!Me.ready||!qu(R.selected,!0))&&Nt(null),l&&Te(`You're the ${r==="hands"?"Hands":"Feet"} of ${o}`,"good")}for(const t of O.remotes.values())j1(t);ni()}function Y1(n){if(n.t==="welcome"){if(clearTimeout(Il),n.seed!==Fr.seed||n.level!==ta||n.lanes!==Rt){$t({t:"leave"}),Jn?.close(),Jn=null,location.replace(Nl(n.code,n.seed,n.level));return}const e=O.status==="connecting"&&O.myId!=="";for(const i of[...O.remotes.keys()])Jf(i);Object.assign(O,{status:"in",code:n.code,myId:n.you,mySlot:n.slot,name:Jm(n.roomName),mode:n.mode==="collab"?"collab":"competitive",roles:n.roles??{}});for(const i of n.players)op(sp(i));if(Zf="",O.spotLocked=!1,lf(!0),O.mode==="collab"){let i=null;try{i=JSON.parse(sessionStorage.getItem(Pu+n.code)||"null")}catch{}if(i){const r=un();r&&r.char===i.char&&r.role===i.role?O.spotLocked=!0:(zo=i,$t({t:"pick",char:i.char,role:i.role}))}}e0({room:n.code,create:null}),ni();const t=O.mode==="collab"?`the ${un()?.role==="feet"?"Feet":"Hands"} of ${_n(Pn(""))}`:_n(O.mySlot);if(Te(e?"Reconnected ✓":`You're in ${O.name?"“"+O.name+"”":"room "+n.code} as ${t}`,"good"),!e)for(const i of a0)i()}else if(n.t==="join")op(sp(n.p)),Te("Someone joined the room","good");else if(n.t==="leave")O.remotes.get(n.id)&&Te(`${cc(n.id)} left the room`),Jf(n.id),delete O.roles[n.id],lf(!1);else if(n.t==="state")Z1(n.id,n.s);else if(n.t==="roles"){O.roles=n.roles;const e=un();zo&&e&&e.char===zo.char&&e.role===zo.role&&(O.spotLocked=!0,zo=null),lf(!1)}else if(n.t==="refused"){Te("That spot was just taken","bad");for(const e of o0)e()}else n.t==="from"?$1(n.id,n.m):n.t==="error"&&Iu(n.why==="no-room"?`No open room called ${O.code}`:n.why==="full"?`Room ${O.code} is full`:"The room server is busy. Try again soon.")}const sp=n=>({id:n.id,slot:n.slot,color:"",height:0,mode:"title",falls:0,time:0}),a0=[];function $1(n,e){if(n===zt()){if(e.t==="place"&&!Me.mirror){if(e.limb!=="lf"&&e.limb!=="rf"||!Array.isArray(e.p)||(yt.limb=null,Ko.limb=null,St.live=!1,R.state!=="climb"||I[e.limb].anim))return;const t=Gr(e.limb,Hu(e.p[0]/1e3,e.p[1]/1e3));if(!t.ok){$t({t:"to",id:n,m:{t:"refused",why:t.why||"Can't go there"}});return}zf.partner=!0;try{Yu(e.limb,t.hold)}finally{zf.partner=!1}}else if(e.t==="aim"&&!Me.mirror)if(Ko.limb=e.sel,Zo.d=e.w===1||e.w===-1?e.w:0,Zo.until=performance.now()+300,e.limb&&Array.isArray(e.p)&&e.p.length===3){const t=yt.limb!==e.limb||performance.now()>yt.until;yt.limb=e.limb,yt.target.set(e.p[0]/1e3,e.p[1]/1e3,e.p[2]/1e3),yt.until=performance.now()+400,t&&yt.p.copy(yt.target)}else yt.limb=null;else if(e.t==="ov"&&Me.mirror)Ko.limb=e.sel,e.m&&(St.target.set(e.m[0]/1e3,e.m[1]/1e3,e.m[2]/1e3),St.ok=e.m[3]===1,St.live||St.point.copy(St.target),St.glide=!0),St.live=!!e.m,e.v&&(rr.limb=e.v.limb,rr.ok=e.v.ok,rr.why=e.v.why,rr.at=performance.now()),sr.live=!!e.cp,e.cp&&(sr.point.set(e.cp[0]/1e3,e.cp[1]/1e3,e.cp[2]/1e3),sr.ok=e.cp[3]===1,sr.throwing=e.cp[4]===1);else if(e.t==="msg"&&Me.mirror)Te(e.text,e.kind);else if(e.t==="refused"&&Me.mirror)Te(e.why,"bad");else if(e.t==="swapAsk")for(const t of i0)t(n);else if(e.t==="swapNo")Te("Your partner kept their limbs","bad");else if(e.t==="jump"&&!Me.mirror&&Array.isArray(e.p)&&e.p.length===2)Zu(e.p[0]/1e3,e.p[1]/1e3,+e.pw||0);else if(e.t==="restartAsk"&&n===zt()){const t=performance.now();if(ao=n,Du=t,yi&&t-yi<oo)Fl(!0);else for(const i of Uu)i(n)}else if(e.t==="restartYes"&&n===zt())yi&&performance.now()-yi<oo+3e3&&r0();else if(e.t==="restartNo")yi=0,Te("Your partner wants to keep climbing","bad");else if(e.t==="clips"&&Me.mirror){Eu();for(const t of e.list)rc(t.x,t.y,null,-1);R.clipCooldown=e.wait}}}const lo=()=>Math.max(0,lt.pelvis.y-.88);function l0(n){return zi(Pn(n))}function op(n){if(O.remotes.has(n.id))return;n.color=l0(n.id);const e=Bm(n.color);e.group.visible=!1;const t={};for(const s of Cn)t[s]=new L;const i=new sS(new bm({depthTest:!1,transparent:!0}));i.renderOrder=30,i.visible=!1,Qe.add(i);const r={info:{...n},model:e,target:null,cur:t,grip:0,label:i,snap:null};O.remotes.set(n.id,r),f0(r),ni()}function j1(n){const e=l0(n.info.id);if(e!==n.info.color){const t=n.model.group.visible;n.model.dispose(),n.model=Bm(e),n.model.group.visible=t,n.info.color=e}f0(n)}function Jf(n){const e=O.remotes.get(n);e&&(ei.watch===n&&(ei.watch=null),e.model.dispose(),Qe.remove(e.label),e.label.material.map?.dispose(),e.label.material.dispose(),O.remotes.delete(n),ni())}const Ii=new Map;function K1(){const n=[],e=(t,i,r,s)=>{const o=r+.88;n.push({id:t,char:i,you:s,topped:Ii.has(t),place:0,pct:Math.max(0,Math.min(99,Math.round(r/(ze-.9)*100))),ledges:dr.filter(a=>o>a+.3).length})};if(O.mode==="collab"){const t=Pn("");for(let i=0;i<Zt.lanes;i++){const r=Cu(i);if(r===null){i===t&&e("",i,lo(),!0);continue}const s=r===""?null:O.remotes.get(r);e(r===""||i===t?"":r,i,s?s.info.height:lo(),i===t)}}else{e("",O.mySlot,lo(),!0);for(const t of O.remotes.values())e(t.info.id,t.info.slot,t.info.height,!1)}return n.sort((t,i)=>t.topped!==i.topped?t.topped?-1:1:t.topped?Ii.get(t.id)-Ii.get(i.id):i.pct-t.pct),n.forEach((t,i)=>{t.topped&&(t.place=i+1)}),n}function c0(){const n=[],e=t=>{if(O.mode!=="collab")return t===""?lo():O.remotes.get(t)?.info.height??0;const i=Cu(Pn(t));return i===""||i===null&&t===""?lo():i?O.remotes.get(i)?.info.height??0:0};n.push({id:"",char:Pn(""),label:O.mode==="collab"?`You · ${un()?.role==="feet"?"Feet":"Hands"}`:"You",you:!0,h:e(""),mode:R.state});for(const t of O.remotes.values())n.push({id:t.info.id,char:Pn(t.info.id),label:cc(t.info.id),you:!1,h:e(t.info.id),mode:t.info.mode});return n.sort((t,i)=>t.char-i.char||(t.you?-1:1))}let Qf=!1;function Z1(n,e){const t=O.remotes.get(n);if(!t||!Array.isArray(e.p)||e.p.length!==Cn.length*3)return;const i=!t.target;if(t.target=e.p,t.grip=e.g,t.snap=e,i&&(Cn.forEach((r,s)=>t.cur[r].set(e.p[s*3]/1e3,e.p[s*3+1]/1e3,e.p[s*3+2]/1e3)),t.model.group.visible=t.label.visible=!0),e.m==="topout"&&t.info.mode!=="topout"){const r=Me.mirror&&n===zt();r?Ii.has("")||Ii.set("",performance.now()):Ii.has(n)||Ii.set(n,performance.now()),r?Q1(e):Te(`${cc(n).split(" · ")[0]} reached the top! 🎉`,"good")}Object.assign(t.info,{height:e.h,mode:e.m,falls:e.f,time:e.tm}),Me.mirror&&n===zt()&&J1(e),Qf=!0}function J1(n){if(!(!n.hs||!n.bp)){for(let e=0;e<4;e++){const t=ut[e],i=I[t],r=n.hs[e]>=0?Dt[n.hs[e]]??null:null;i.hold!==r&&(i.hold=r,i.holdPos=r?cn(r,t):null)}n.gr&&(I.lh.grip=n.gr[0],I.rh.grip=n.gr[1]),typeof n.mv=="number"&&(R.moves=n.mv),R.time=n.tm,R.falls=n.f,R.state==="title"&&n.m!=="title"&&(R.state="climb"),n.m==="climb"&&R.state==="topout"&&(R.state="climb",R.celebrateT=-1)}}function Q1(n){R.time=n.tm,R.falls=n.f,typeof n.mv=="number"&&(R.moves=n.mv),qm()}function f0(n){const e=cc(n.info.id).split(" · ")[0],t=document.createElement("canvas"),i=t.getContext("2d"),r='700 30px "Trebuchet MS", system-ui, sans-serif';i.font=r;const s=Math.ceil(i.measureText(e).width)+44,o=48;t.width=s,t.height=o,i.font=r,i.fillStyle="rgba(20,16,20,.78)",i.beginPath(),i.roundRect(0,0,s,o,24),i.fill(),i.fillStyle=n.info.color,i.beginPath(),i.arc(22,24,8,0,Math.PI*2),i.fill(),i.fillStyle="#fff",i.textBaseline="middle",i.fillText(e,36,26),n.label.material.map?.dispose();const a=new aS(t);a.colorSpace=on,n.label.material.map=a,n.label.material.needsUpdate=!0,n.label.scale.set(.32*(s/o),.32,1)}function eb(){const n=ei.watch??(Me.mirror?zt():null);if(!n)return null;const e=O.remotes.get(n);return!e||!e.target?(ei.watch&&(ei.watch=null),null):e.cur.pelvis}function Ol(n){if(n&&O.mode==="collab"&&O.roles[n]?.role==="feet"){const e=Cu(Pn(n));n=e===""?null:e}n&&O.mode==="collab"&&Me.mirror&&n===zt()&&(n=null),ei.watch=n&&O.remotes.has(n)?n:null}function tb(){if(Me.mirror){const n=zt(),e=n?O.remotes.get(n):null;if(e&&e.target)return{leader:e.model.harnessPt}}return{leader:v1}}function nb(n,e,t){const i=zt();i&&$t({t:"to",id:i,m:{t:"jump",p:[Math.round(n*1e3),Math.round(e*1e3)],pw:t}})}let cf=0,ff=0,ap="",eu=-1,uf=0,hf=0,lp="",df=!1;const ib=new L;function rb(){const n=yt.limb&&performance.now()<yt.until&&!I[yt.limb].anim?yt.limb:null;if(!n||R.state!=="climb"){St.live=!1;return}const e=Hu(yt.p.x,yt.p.y);if(!e){St.live=!1;return}const t=Gr(n,e);St.live=!0,St.ok=t.ok,St.why=t.why||"",St.glide=!1,St.point.copy(e.point).addScaledVector(pa(e.point.x,e.point.y,ib),.03),St.target.copy(St.point)}const pn={p:new Array(Cn.length*3).fill(0),g:0,h:0,m:"",f:0,tm:0},cp=[-1,-1,-1,-1],al=[0,0,0],pf=[100,100];function sb(n){if(O.status==="in"){R.state==="topout"&&ap!=="topout"&&!Ii.has("")&&Ii.set("",performance.now());const t=!Me.mirror;if(t&&O.mode==="collab"){const i=zt();i&&eu!==Bt.length&&(eu=Bt.length,$t({t:"to",id:i,m:{t:"clips",list:Bt.map(r=>({x:r.x,y:r.y})),wait:R.clipCooldown}}))}if(Me.mirror){const i=zt(),r=Z.active&&(Z.limb==="lf"||Z.limb==="rf")&&!I[Z.limb].anim?Z.limb:null,s=R.selected==="lf"||R.selected==="rf"?R.selected:null;uf+=n;const o=Hf.d,a=`${s}|${r}|${o}`,l=a!==lp;i&&(r||o||l)&&(uf>=1/Zt.collabHz||l)&&(uf=0,lp=a,$t({t:"to",id:i,m:{t:"aim",sel:s,limb:r,...r?{p:[Math.round(Z.p.x*1e3),Math.round(Z.p.y*1e3),Math.round(Z.p.z*1e3)]}:{},...o?{w:o}:{}}}))}if(t&&O.mode==="collab"){const i=zt();if(yt.limb&&yt.p.lerp(yt.target,1-Math.exp(-n*Zt.smooth)),rb(),Zo.d&&performance.now()<Zo.until&&R.state==="climb"&&!R.selected&&Ni()?(Wu(Zo.d,n),df=!0):df&&(Zs(),df=!1),hf+=n,i&&hf>=1/Zt.collabHz){hf=0;const r=s=>[Math.round(s.x*1e3),Math.round(s.y*1e3),Math.round(s.z*1e3)];$t({t:"to",id:i,m:{t:"ov",sel:R.selected,m:ct.live?[...r(ct.point),ct.ok?1:0]:null,v:yt.limb&&St.live?{limb:yt.limb,ok:St.ok,why:St.why}:null,cp:(R.clipMode||xe.on)&&fe.live?[...r(fe.point),fe.ok?1:0,xe.on?1:0]:null}})}}if(cf+=n,t&&cf>=1/(O.mode==="collab"?Zt.collabHz:Zt.sendHz)){cf=0;for(let i=0;i<Cn.length;i++){const r=lt[Cn[i]];pn.p[i*3]=Math.round(r.x*1e3),pn.p[i*3+1]=Math.round(r.y*1e3),pn.p[i*3+2]=Math.round(r.z*1e3)}if(pn.g=(I.lh.hold&&!I.lh.anim?1:0)|(I.rh.hold&&!I.rh.anim?2:0),pn.h=Math.round(lo()*10)/10,pn.m=R.state,pn.f=R.falls,pn.tm=Math.round(R.time),O.mode==="collab"){for(let i=0;i<4;i++){const r=I[ut[i]],s=r.anim?r.anim.hold:r.hold;cp[i]=s?s.id:-1}al[0]=Math.round(lt.pelvis.x*1e3),al[1]=Math.round(lt.pelvis.y*1e3),al[2]=Math.round(lt.pelvis.z*1e3),pf[0]=Math.round(I.lh.grip),pf[1]=Math.round(I.rh.grip),pn.hs=cp,pn.bp=al,pn.gr=pf,pn.mv=R.moves}else delete pn.hs,delete pn.bp,delete pn.gr,delete pn.mv;$t({t:"state",s:pn})}}if(ap=R.state,O.status==="in"&&O.mode==="collab"){const t=Me.mirror?zt():null,i=t?O.remotes.get(t):null;oc.visible=!Me.mirror||!(i&&i.target)}const e=1-Math.exp(-n*Zt.smooth);_l=null;for(const t of O.remotes.values()){if(!t.target)continue;const i=t.target;for(let s=0;s<Cn.length;s++)t.cur[Cn[s]].lerp(u0.set(i[s*3]/1e3,i[s*3+1]/1e3,i[s*3+2]/1e3),e);const r=ob(t);Me.mirror&&t.info.id===zt()&&(_l=r),t.model.render(r,null,t.info.mode==="falling",(t.grip&1)>0,(t.grip&2)>0),t.label.position.copy(t.cur.head).y+=.36,t.label.visible=!(Me.mirror&&t.info.id===zt())}Im.pose=_l,Xl.send=Me.mirror&&zt()?nb:null,ff+=n,Qf&&ff>.5&&(ff=0,Qf=!1,ni())}const u0=new L;let _l=null;const h0=()=>_l,Wn={};for(const n of Cn)Wn[n]=new L;const fp=new L,up=new L;function ob(n){const e=Z.active&&Me.mirror&&(Z.limb==="lf"||Z.limb==="rf")&&!I[Z.limb].anim?Z.limb:null;if(!e||n.info.id!==zt())return n.cur;for(const r of Cn)Wn[r].copy(n.cur[r]);const t=e==="lf",i=t?Wn.lHip:Wn.rHip;return fp.subVectors(Wn.rHip,Wn.lHip).normalize(),up.copy(fp).multiplyScalar(t?-.9:.9).add(u0.set(0,.1,.8)),Ho(i,I[e].eff,Kt.TH,Kt.SH,up,t?Wn.lKn:Wn.rKn,t?Wn.lFt:Wn.rFt),Di(t?Wn.lKn:Wn.rKn,.07),Wn}function ab(){const n=new URLSearchParams(location.search);if(Rt===Zt.lanes)if(n.has("create")){let t="",i="competitive";try{t=sessionStorage.getItem(Yf)||"",sessionStorage.removeItem(Yf),sessionStorage.getItem($f)==="collab"&&(i="collab"),sessionStorage.removeItem($f)}catch{}t0(t||"Climbing team",i)}else n.get("room")&&Kf(n.get("room"));else n.get("room")&&z1()&&Kf(n.get("room"));bu.push((t,i,r)=>{const s=zt();s?$t({t:"to",id:s,m:{t:"place",limb:t,p:[Math.round(i*1e3),Math.round(r*1e3)]}}):Te(Me.waitMsg,"bad")}),Su.send=(t,i)=>{if(O.status==="in"&&O.mode==="collab"&&!Me.mirror){const r=zt();r&&$t({t:"to",id:r,m:{t:"msg",text:t,kind:i}})}},addEventListener("pagehide",()=>{O.status!=="off"&&oa(!1,"",!1)});let e="";try{e=sessionStorage.getItem(jf)||"",sessionStorage.removeItem(jf)}catch{}e&&setTimeout(()=>Te(e),400)}const Ve={yaw:0,look:0,zoom:1,focus:Q(0,1.5,.4),pos:Q(0,2,7)};function hp(){Ve.yaw=0,Ve.look=0,Ve.zoom=1}const lb=()=>Wt.aspect<.75?7.6:5.6,Zr=Q(),Ki=Q();function cb(n,e){if(R.state==="topout"&&R.celebrateT>=0){const s=R.celebrateT/Za.orbitTime*Math.PI*2;Ve.focus.lerp(Zr.set(ge.P.x,ge.P.y+.5,ge.P.z),1-Math.exp(-n*3)),Ki.set(Ve.focus.x+Math.sin(s)*Za.dist,ge.P.y+Za.height,Ve.focus.z+Math.cos(s)*Za.dist),Ve.pos.lerp(Ki,1-Math.exp(-n*3))}else if(R.state==="title"){const o=Math.sin(e*.12)*.55,a=vs.on?Ei.x:0;Ve.focus.lerp(Zr.set(a,7+Math.sin(e*.15)*3,0),1-Math.exp(-n*2)),Ve.pos.lerp(Ki.set(Ve.focus.x+Math.sin(o)*19,Ve.focus.y+1,Ve.focus.z+Math.cos(o)*19),1-Math.exp(-n*2))}else{const s=eb()??(R.state==="falling"&&an.rag?an.rag.p.pelvis:ge.P);Zr.set(s.x*(Rt>1?1:.85),s.y+.75+Ve.look,Math.max(s.z,Oe(s.x,s.y+Ve.look)+.2)),Zr.y=Math.max(Zr.y,1.2);const o=lb()*Ve.zoom,a=-.35+Ve.zoom*.25;Ve.focus.lerp(Zr,1-Math.exp(-n*(R.state==="falling"?5:4))),Ki.set(Ve.focus.x+Math.sin(Ve.yaw)*o,Ve.focus.y+a,Ve.focus.z+Math.cos(Ve.yaw)*o),Ki.y=Math.max(Ki.y,dl(Ki.x,Ki.z)+.6),Ve.pos.lerp(Ki,1-Math.exp(-n*5))}Wt.position.copy(Ve.pos),Wt.lookAt(Ve.focus);const t=R.state==="title"?Zr.set(vs.on?Ei.x:0,8,0):Ve.focus;Oi.target.position.copy(t),Oi.position.copy(t).addScaledVector(gS,30);const i=R.state==="title"?14:4.5,r=Oi.shadow.camera;r.right!==i&&(r.left=-i,r.right=i,r.top=i,r.bottom=-i,r.updateProjectionMatrix())}const Sn={up:!1,down:!1,left:!1,right:!1,fine:!1},dp={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},mf=new L,pp=new L,gf={x:0,y:0};function d0(){return mf.set(Z.x,Z.y,Oe(Z.x,Math.min(Z.y,ze))+.02).project(Wt),gf.x=(mf.x+1)/2*innerWidth,gf.y=(1-mf.y)/2*innerHeight,gf}function Nu(n,e,t,i){const r=I[n];return i.set(e,t,Oe(e,Math.min(t,ze))+(r.hand?Zn.handLift:Zn.footLift)),Di(i,r.hand?.05:.056)}function _f(n,e,t){const i=hr(n);if(i[n]=Nu(n,e,t,pp),!Hr(i,ge.P).ok)return!1;const r=Me.mirror&&(n==="lf"||n==="rf")?Im.pose:null;if(r){const s=n==="lf"?r.lHip:r.rHip;if(s&&s.distanceTo(pp)>Kt.TH+Kt.SH-.02)return!1}return!0}function fb(n){if(_f(n,Z.x,Z.y)){Z.lx=Z.x,Z.ly=Z.y;return}const e=Bi(n,ft),t=e.x,i=e.y;if(!_f(n,t,i))return;let r=0,s=1;for(let o=0;o<7;o++){const a=(r+s)/2;_f(n,t+(Z.x-t)*a,i+(Z.y-i)*a)?r=a:s=a}Z.lx=t+(Z.x-t)*r,Z.ly=i+(Z.y-i)*r}function p0(n){if(Z.active&&Z.limb===n)return;const e=I[n];Z.active=!0,Z.limb=n,Z.x=Z.lx=e.eff.x,Z.y=Z.ly=e.eff.y,Z.vx=Z.vy=0,Nu(n,Z.lx,Z.ly,Z.p)}function m0(n,e,t){Z.x=dt(e,-10,10),Z.y=dt(t,-.2,ze+.35);const i=Z.x,r=Z.y;fb(n),Z.x=Z.lx,Z.y=Z.ly;const s=Me.mirror?Hu(Z.x,Z.y):(()=>{const o=d0();return Br(o.x,o.y)})();if(ct.live=!1,ct.pending=!1,s){if(Me.mirror){const o=rr.limb===n&&performance.now()-rr.at<700;ru(s,{ok:o&&rr.ok,why:o?rr.why:""}),ct.pending=!o}else ru(s,Gr(n,s));ct.live=!0}return Nu(n,Z.lx,Z.ly,Z.p),Math.hypot(Z.lx-i,Z.ly-r)<.01}function Fu(n,e,t){return R.state!=="climb"||I[n].anim?!1:(p0(n),Z.src="pointer",m0(n,e,t))}const Ou=n=>Z.active&&Z.limb===n&&!I[n].anim;function ku(n){if(!Ou(n))return;if(Me.mirror&&(n==="lf"||n==="rf")){for(const t of bu)t(n,Z.x,Z.y);Nt(null);return}const e=d0();P0(n,e.x,e.y)}const g0=n=>n.target instanceof Element&&!!n.target.closest("input, textarea, dialog[open]");function mp(){const n=document.activeElement;n&&n.tagName==="BUTTON"&&n.blur()}function ub(){addEventListener("keydown",n=>{if(g0(n))return;Sn.fine=n.shiftKey;const e=dp[n.key];if(e){Sn[e]=!0,n.preventDefault(),mp();return}if((n.key==="Enter"||n.key===" ")&&R.state==="climb"){if(n.preventDefault(),mp(),n.repeat)return;if(xe.on){Au();return}if(et.on){ju();return}if(R.clipMode){$u(fe.x,fe.y);return}if(!R.selected)return;ku(R.selected)}}),addEventListener("keyup",n=>{(n.key==="Enter"||n.key===" ")&&(xe.charging&&Ru(),et.charging&&Ku()),Sn.fine=n.shiftKey;const e=dp[n.key];e&&(Sn[e]=!1)}),addEventListener("blur",()=>{Sn.up=Sn.down=Sn.left=Sn.right=Sn.fine=!1})}const br={x:0,y:0};function hb(n,e,t,i){if(i&&(fe.kb=!0),!fe.kb){br.x=br.y=0;return}const r=Math.hypot(e,t)||1,s=Sn.fine?Zn.fineSpeed:Zn.speed,o=1-Math.exp(-n*(i?Zn.accel:Zn.decel));br.x+=(e/r*s-br.x)*o,br.y+=(t/r*s-br.y)*o;const a=ft.chest.x,l=ft.chest.y+.2;let c=fe.x+br.x*n,f=fe.y+br.y*n;const h=c-a,d=f-l,m=Math.hypot(h,d),g=1.3;m>g&&(c=a+h/m*g,f=l+d/m*g),fe.x=c,fe.y=dt(f,.2,ze-.05);const _=hc(fe.x,fe.y);fe.ok=_.ok,fe.why=_.why,fe.live=!0,fe.point.set(fe.x,fe.y,Oe(fe.x,Math.min(fe.y,ze))+.03)}function db(n){const e=(Sn.right?1:0)-(Sn.left?1:0),t=(Sn.up?1:0)-(Sn.down?1:0),i=e!==0||t!==0,r=R.selected;if(Hf.d=0,R.state==="climb"&&xe.on){Zs(),N1(e,t,n);return}if(R.state==="climb"&&et.on){Zs(),_E(e,t,n);return}if(R.state==="climb"&&R.clipMode){Zs(),hb(n,e,t,i);return}if(R.state!=="climb"||!r||I[r].anim){Z.active=!1,Z.limb=null;const f=R.state==="climb"&&!r&&e!==0&&!!Ni();Me.mirror?Hf.d=f?Math.sign(e):0:Me.limbs!=="hands"&&(f?Wu(e,n):Zs());const h=f&&Me.limbs!=="hands";if(i&&R.state!=="title"){const d=Sn.fine?.35:1;h||(Ve.yaw=dt(Ve.yaw-e*Zn.lookSpeed*d*n,-1.1,1.1)),Ve.look=dt(Ve.look+t*Zn.lookSpeed*3*d*n,-6,9)}return}if(Zs(),Z.limb!==r&&(Z.active=!1),i&&Z.src!=="keys"&&(Z.src="keys",Z.vx=Z.vy=0),i&&p0(r),!Z.active||Z.src!=="keys")return;const s=Math.hypot(e,t)||1,o=Sn.fine?Zn.fineSpeed:Zn.speed,a=1-Math.exp(-n*(i?Zn.accel:Zn.decel));Z.vx+=(e/s*o-Z.vx)*a,Z.vy+=(t/s*o-Z.vy)*a;const l=Z.lx,c=Z.ly;m0(r,Z.lx+Z.vx*n,Z.ly+Z.vy*n),n>0&&i&&(Z.vx=(Z.lx-l)/n,Z.vy=(Z.ly-c)/n)}const pb=new rs(.085,.115,16),aa={},nr=new On,Jo=new zr({color:"#4fd8ff",transparent:!0,opacity:.95,depthTest:!1,toneMapped:!1}),Lr=new On,kl=new zr({color:"#ffffff",transparent:!0,opacity:.95,depthTest:!1,toneMapped:!1}),Li=new On,Bu=new zr({color:"#ffffff",transparent:!0,opacity:.85,depthTest:!1,toneMapped:!1}),mb={lh:"lHa",rh:"rHa",lf:"lFt",rf:"rFt"};function gb(){for(const o of ut){const a=new Ae(pb,new zr({color:"#ffffff",transparent:!0,opacity:.9,depthTest:!1,toneMapped:!1}));a.renderOrder=20,Qe.add(a),aa[o]=a}const n=new Ae(new rs(.075,.11,18),kl),e=new Ae(new pu(.035,10),kl);n.renderOrder=e.renderOrder=21,nr.add(n,e),nr.visible=!1,Qe.add(nr);const t=new Ae(new rs(.08,.105,18),Bu);t.renderOrder=21,Li.add(t),Li.visible=!1,Qe.add(Li);const i=new Ae(new rs(.11,.15,24),Jo),r=new Ae(new rs(0,.03,12),Jo),s=new Ae(new da(.02,.1),Jo);s.position.y=-.07,i.renderOrder=r.renderOrder=s.renderOrder=22,Lr.add(i,r,s),Lr.visible=!1,Qe.add(Lr)}const mi=new L,tu=new L,nu=new L,iu=24;function _b(n,e){mi.copy(n.position).project(Wt);const t=I[e].side,i=(tu.x+nu.x)/2,r=(tu.y+nu.y)/2,s=2*iu/innerWidth,o=2*iu/innerHeight;mi.x=t*Math.max(t*mi.x,t*i+s),mi.y=I[e].hand?Math.max(mi.y,r+o):Math.min(mi.y,r-o),n.position.copy(mi.unproject(Wt))}function vb(n,e){let t=null,i=iu;for(const r of ut){const s=aa[r];if(!s.visible||I[r].anim||(mi.copy(s.position).project(Wt),Math.abs(mi.z)>1))continue;const o=Math.hypot((mi.x+1)*innerWidth/2-n,(1-mi.y)*innerHeight/2-e);o<i&&(t=r,i=o)}return t}function xb(n,e){const t=R.state==="climb",i=h0(),r=t&&Cl.matches;r&&(Wt.updateMatrixWorld(),tu.copy((i||lt).chest).project(Wt),nu.copy((i||lt).pelvis).project(Wt));for(const a of ut){const l=aa[a],c=I[a];if(l.visible=t&&(i?!0:!c.anim),!l.visible)continue;l.position.copy(i?i[mb[a]]:c.eff),r&&_b(l,a),l.lookAt(Wt.position);const f=R.selected===a||Ko.limb===a;l.material.color.set(f?"#ffe066":c.hand?U0(c.grip):"#ffffff"),l.material.opacity=f?1:.8,l.scale.setScalar(f?1.25+Math.sin(e*8)*.12:sn?1.15:1)}const s=xe.on||et.on,o=(R.clipMode||s)&&fe.live?fe:Me.mirror&&sr.live?sr:null;if(Lr.visible=t&&!!o,o){Lr.position.copy(o.point),Lr.lookAt(Wt.position);const a=xe.on||o===sr&&sr.throwing;Jo.color.set(a?"#ffe066":et.on?"#ffffff":o.ok?"#4fd8ff":"#ff3b30"),Lr.scale.setScalar(1+Math.sin(e*7)*.08)}ct.flash>0&&(ct.flash-=n),nr.visible=t&&(ct.live||ct.flash>0),nr.visible&&(nr.position.copy(ct.point),nr.lookAt(Wt.position),kl.color.set(ct.pending?"#cfcfcf":ct.ok?"#ffffff":"#ff3b30"),nr.scale.setScalar((ct.ok||ct.pending?1:1.15)+Math.sin(e*9)*.08)),Li.visible=t&&St.live,Li.visible&&St.glide&&St.point.lerp(St.target,1-Math.exp(-n*14)),Li.visible&&(Li.position.copy(St.point),Li.lookAt(Wt.position),Bu.color.set(St.ok?"#ffffff":"#ff3b30"),Li.scale.setScalar((St.ok?1:1.15)+Math.sin(e*9+1.5)*.08))}function Mb(){const n=t=>t.visible?t.position.toArray().map(i=>+i.toFixed(3)):null,e=t=>"#"+t.color.getHexString();return{rings:Object.fromEntries(ut.map(t=>[t,{at:n(aa[t]),color:e(aa[t].material)}])),mine:{at:n(nr),color:e(kl)},partner:{at:n(Li),color:e(Bu)},clip:{at:n(Lr),color:e(Jo)}}}const gp="rockclimber.seenFullscreenTour",ll=[{id:"zones",title:"Four areas, four limbs",text:"Start a drag in one of the four areas to move that limb. The top half controls your hands and the bottom half your feet. Release when the limb reaches a hold."},{id:"release",title:"Double-tap to let go",text:"Double-tap the upper left to release your left hand, or the upper right to release your right hand. You need enough support from your other limbs."},{id:"tools",title:"Tools stay within reach",text:"Chalk up from the bottom bar. Tap Clip bolt, then tap the rock to place it. You can also tap a hand’s area once and use Let go."},{id:"stats",title:"Track your climb",text:"The line on the right tracks your progress to the summit. The arrow at the top left shows or hides height and time."},{id:"levels",title:"Levels and full screen",text:"Tap your current level at the top right to see all levels. The button above it exits full screen."}],zu=()=>document.body.classList.contains("focus"),yb=()=>F("focusTour").open;function Sb(n,e){const t=n<innerWidth/2;return e<innerHeight/2?t?"lh":"rh":t?"lf":"rf"}function bb(){const n=F("focusTour"),e=F("focusTourNext"),t=F("btnFocusStats"),i=document.documentElement;let r=0,s=!1,o=!1;try{s=localStorage.getItem(gp)==="1"}catch{}function a(f){document.body.classList.toggle("focus-stats",f),t.setAttribute("aria-expanded",String(f)),t.setAttribute("aria-label",f?"Hide height and time":"Show height and time")}function l(){const{id:f,title:h,text:d}=ll[r];document.body.dataset.focusStep=n.dataset.step=f,F("focusTourCount").textContent=`Step ${r+1} of ${ll.length}`,F("focusTourTitle").textContent=h,F("focusTourText").textContent=d,e.textContent=r===ll.length-1?"Done":"Next",a(f==="stats"),F("focusTourTitle").focus()}function c(){n.open&&n.close(),a(!1),document.body.classList.remove("focus")}F("btnFocus").addEventListener("click",async()=>{document.body.classList.add("focus"),a(!1);try{await i.requestFullscreen?.()}catch{}!zu()||s||n.open||(r=0,n.showModal(),l())}),F("btnUnfocus").addEventListener("click",()=>{c(),document.fullscreenElement===i&&document.exitFullscreen().catch(()=>{}),F("btnFocus").focus()}),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement===i?o=!0:o&&(o=!1,c())}),t.addEventListener("click",()=>a(t.getAttribute("aria-expanded")!=="true")),e.addEventListener("click",()=>{if(r<ll.length-1){r+=1,l();return}s=!0;try{localStorage.setItem(gp,"1")}catch{}n.close()}),n.addEventListener("close",()=>{delete document.body.dataset.focusStep,delete n.dataset.step,a(!1)})}const yo=n=>n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),wr=(n,e)=>{F(n).style.display=e?"":"none"},Eb=()=>O.mode==="collab"?Zt.lanes*2:Zt.maxPlayers,_p=new Map;async function vp(n,e,t){try{if(await navigator.clipboard.writeText(n),Te(`${e} copied`,"good"),t){const i=t.dataset.label||t.textContent||"";t.dataset.label=i,t.textContent="Copied ✓",t.classList.add("copied"),clearTimeout(_p.get(t)),_p.set(t,window.setTimeout(()=>{t.textContent=i,t.classList.remove("copied")},3e3))}}catch{const i=F("roomLink");i.value=n,i.select(),Te("Press Ctrl+C / ⌘C to copy")}}function _0(){const n=F("roomList"),e=O.status==="in";if(n.style.display=e?"":"none",!e)return;const t=ei.watch;F("roomListRows").innerHTML=c0().map(i=>{const r=i.you?!t:t===i.id||O.mode==="collab"&&!!t&&Pn(t)===i.char&&!i.you,s=i.mode==="topout"?"🏁":i.mode==="title"?"…":`${i.h.toFixed(1)} m`;return`<button data-id="${i.id}" class="${r?"on":""}" title="${i.you?"Back to your climb":"Watch "+yo(i.label)}"><i style="background:${zi(i.char)}"></i><span class="n">${yo(i.label)}</span><span class="h">${s}</span><kbd>${i.char+1}</kbd></button>`}).join("")}const xp=n=>n+(n===1?"st":n===2?"nd":n===3?"rd":"th"),wb=["🥇","🥈","🥉"];let Mp=0,yp=!1;function Tb(){const n=O.status==="in"?K1():[],e=F("winRoom"),t=n.length>1||O.status==="in"&&O.mode==="collab"&&n.length===1;if(e.style.display=t?"":"none",!t){F("winTitle").textContent="Congratulations!",F("winSub").textContent="You reached the top of the climb";return}const i=n.find(o=>o.you),r=n.length,s=O.name?"“"+O.name+"”":"room "+O.code;r===1?(F("winTitle").textContent="Top out together! 🤝",F("winSub").textContent=`${_n(i.char)} in ${s}`):(F("winTitle").textContent=i.place===1?O.mode==="collab"?"Your team is first! 🏆":"First to the top! 🏆":"You reached the top!",F("winSub").textContent=`${i.place?xp(i.place):"—"} of ${r} in ${s}`),e.innerHTML=n.map(o=>{const a=o.topped?"🏁 Reached the top":`${o.pct}% up · ${o.ledges===0?"below ledge 1":o.ledges===1?"past ledge 1":"past both ledges"}`,l=o.topped?wb[o.place-1]??xp(o.place):"…",c=o.you?O.mode==="collab"?`You (${_n(o.char)})`:"You":_n(o.char);return`<div class="wr${o.you?" me":""}"><span class="wb">${l}</span><i style="background:${zi(o.char)}"></i><span class="wn">${yo(c)}</span><span class="ws">${a}</span><span class="wbar"><b style="width:${o.topped?100:o.pct}%;background:${zi(o.char)}"></b></span></div>`}).join("")}let vf=null,Sp="";function Ab(){const n=F("watchBanner");if(n.style.display!=="none"){const o=F("hint"),a=o.style.visibility==="hidden"?null:o.getBoundingClientRect().top;n.style.bottom=a==null||!o.textContent?"":`${Math.round(innerHeight-a+10)}px`}const e=!F("win").classList.contains("hidden");e&&(!yp||(Mp=(Mp+1)%15)===0)&&Tb(),yp=e;const t=`${ei.watch}|${Me.ready}|${Me.waitMsg}`;if(t===Sp)return;Sp=t,vf=ei.watch,_0();const i=F("watchBanner"),r=vf?O.remotes.get(vf):null,s=O.status==="in"&&!Me.ready;i.style.display=r||s?"":"none",F("hint").style.visibility=r?"hidden":"",r?i.innerHTML=`👁 Watching <b style="color:${zi(Pn(r.info.id))}">${yo(_n(Pn(r.info.id)))}</b><button id="btnBackToMe">Back to me${sn?"":` (${Pn("")+1})`}</button>`:s&&(i.innerHTML=`⏳ ${yo(Me.waitMsg)}<button id="btnOpenSpots">Selections</button>`)}function Rb(n){if(O.status!=="in")return;if(n===Pn("")){Ol(null);return}const e=[...O.remotes.values()].find(t=>Pn(t.info.id)===n&&t.target);e&&Ol(e.info.id)}let $n=-1,pi=null,Si=null;const xf=n=>{wr("spotStep1",n===1),wr("spotStep2",n===2),wr("spotView",n===3)};function Bl(n){const e={};for(const[t,i]of Object.entries(O.roles))i&&i.char===n&&(e[i.role]=t);return e}const la=n=>!!n&&n===O.myId;function Cb(){const n=s0();F("spotClimbers").innerHTML=Array.from({length:n},(e,t)=>{const i=Bl(t),r=["hands","feet"].filter(o=>!i[o]||la(i[o])),s=o=>la(i[o])?"you (not confirmed)":i[o]?"taken":"free";return`<button class="sclimb" data-char="${t}" ${r.length?"":"disabled"}><i style="background:${zi(t)}"></i><span class="st"><b>${_n(t)}</b><span>✋ Hands: ${s("hands")} · 🦶 Feet: ${s("feet")}</span></span><span class="go">${r.length?"›":"Full"}</span></button>`}).join("")}function v0(){const n=Bl($n);F("spotRoleTitle").innerHTML=`<i class="dot" style="background:${zi($n)}"></i>${_n($n)}: hands or feet?`;const e=(t,i,r,s)=>{const o=!!n[t]&&!la(n[t]);return`<button class="srole${pi===t?" on":""}" data-role="${t}" ${o?"disabled":""}><span class="ri2">${i}</span><span class="st"><b>${r}</b><span>${o?"Taken":s}</span></span></button>`};F("spotRoles").innerHTML=e("hands","✋","Hands","Q / E to move the hands · clips · chalk")+e("feet","🦶","Feet","A / D to move the feet"),F("spotConfirm").disabled=!pi||!!Si,F("spotConfirm").textContent=Si?"Confirming…":"Confirm"}function Lb(){const n=s0(),e=un();F("spotViewLead").textContent=e?`You're the ${e.role==="hands"?"Hands":"Feet"} of ${_n(e.char)}. Your climber is fixed; you can swap hands and feet with your partner.`:"";const t=F("spotSwitch");if(t.style.display=e?"":"none",e){const i=e.role==="hands"?"feet":"hands",r=!!Bl(e.char)[i];t.innerHTML=`🔄 Switch to ${i==="hands"?"✋ Hands":"🦶 Feet"}<small>${r?"asks your partner to swap":"free: switch now"}</small>`}F("spotTable").innerHTML=Array.from({length:n},(i,r)=>{const s=Bl(r),o=a=>`<span class="${la(s[a])?"me":s[a]?"taken":"free"}">${a==="hands"?"✋ Hands":"🦶 Feet"}<small>${la(s[a])?"You":s[a]?"Taken":"Waiting for someone"}</small></span>`;return`<div class="srow"><span class="sname"><i style="background:${zi(r)}"></i>${_n(r)}</span>${o("hands")}${o("feet")}</div>`}).join("")}function eo(){if(O.spotLocked){xf(3),Lb();return}$n>=0?(xf(2),v0()):(xf(1),Cb())}const cl=()=>{O.mode!=="collab"||O.status!=="in"||(O.spotLocked||($n=-1,pi=null,Si=null),eo(),F("spotPanel").classList.remove("hidden"))},Mf=()=>{F("spotPanel").classList.add("hidden"),O.createdHere&&O.spotLocked&&!bp&&(bp=!0,F("roomPanel").classList.remove("hidden"),ts())};let bp=!1;function x0(){const n=un();Si&&n&&n.char===Si.char&&n.role===Si.role&&(Si=null,V1(),Te(`You're the ${n.role==="hands"?"Hands":"Feet"} of ${_n(n.char)} ✓`,"good"))}function Pb(){const n=F("mySpotBadge"),e=O.status==="in"&&O.mode==="collab"?un():null;n.style.display=e?"":"none",e&&(n.innerHTML=`<i style="background:${zi(e.char)}"></i><span>${_n(e.char)} · ${e.role==="hands"?"✋ Hands":"🦶 Feet"}</span>${O.spotLocked?"":"<em>choose</em>"}`)}function ts(){_0(),Pb(),Si&&x0(),F("spotPanel").classList.contains("hidden")||eo();const n=O.status,e=n==="in",t=n==="off"&&F("roomModes").dataset.on==="1";wr("roomOff",n==="off"&&!t),wr("roomModes",t),wr("roomBusy",n==="connecting"),wr("roomOn",e),F("roomBusy").textContent=O.code?`Joining room ${O.code}…`:"Setting up the room wall…",F("roomErr").textContent=n==="off"?O.error:"",F("roomTitle").textContent=e?`👥 ${O.name||"Room "+O.code}`:"👥 Climb together",F("roomLead").style.display=e||t?"none":"";const i=O.remotes.size+1,r=F("roomCount");r.textContent=e?String(i):"",r.style.display=e?"":"none",F("roomBtnTxt").textContent=e?`Room ${O.code}`:n==="connecting"?"Connecting…":"Create Room",F("btnRoom").classList.toggle("on",e),e&&(F("roomCode").textContent=O.code,F("roomLink").value=Nl(),F("roomCountTxt").textContent=`${i} / ${Eb()} ${O.mode==="collab"?"people":"climbers"}`,F("roomModeTxt").textContent=O.mode==="collab"?`🤝 Collaborative · you're ${un()?.role==="feet"?"the Feet":"the Hands"} of ${_n(Pn(""))}`:"🏁 Competitive",wr("btnChangeSpot",O.mode==="collab"),F("btnChangeSpot").textContent=O.spotLocked?"Selections":"Choose climber",F("roomPlayers").innerHTML=c0().map(s=>{const o=s.you?"":s.mode==="topout"?"🏁 top":s.mode==="falling"?"falling":s.mode==="title"?"getting ready":`${s.h.toFixed(1)} m`;return`<div class="prow"><i style="background:${zi(s.char)}"></i><span class="pn">${yo(s.label)}</span>${s.you?"<em>you</em>":""}<span class="ph">${o}</span></div>`}).join(""))}function Db(){const n=F("roomPanel"),e=F("roomNameIn"),t=F("roomCodeIn"),i=F("roomModes"),r=()=>{n.classList.remove("hidden"),ts()},s=()=>{n.classList.add("hidden"),i.dataset.on="",ts()};F("btnRoom").addEventListener("click",r),F("roomClose").addEventListener("click",s),n.addEventListener("pointerdown",d=>{d.target===n&&s()});const o=()=>{i.dataset.on="1",ts()};F("btnCreateRoom").addEventListener("click",o),e.addEventListener("keydown",d=>{d.key==="Enter"&&o()}),F("btnModeBack").addEventListener("click",()=>{i.dataset.on="",ts()}),i.addEventListener("click",d=>{const m=d.target,g=m.closest(".mhelp"),_=m.closest(".mpick");if(g){const u=g.closest(".modecard").classList.toggle("open");g.setAttribute("aria-expanded",String(u));return}_&&(i.dataset.on="",t0(e.value,_.dataset.mode))});const a=()=>Kf(t.value);F("btnJoinRoom").addEventListener("click",a),t.addEventListener("input",()=>{t.value=Zm(t.value)}),t.addEventListener("keydown",d=>{d.key==="Enter"&&a()}),F("btnCopyCode").addEventListener("click",()=>vp(O.code,"Room code",F("btnCopyCode"))),F("btnCopyLink").addEventListener("click",()=>vp(Nl(),"Link",F("btnCopyLink")));const l=F("btnShareRoom");navigator.share||(l.style.display="none"),l.addEventListener("click",()=>{navigator.share?.({title:"Rockclimber",text:`Climb with me! Room ${O.code}`,url:Nl()}).catch(()=>{})}),F("btnLeaveRoom").addEventListener("click",()=>oa()),F("btnChangeSpot").addEventListener("click",()=>{s(),cl()}),F("mySpotBadge").addEventListener("click",cl),F("spotClimbers").addEventListener("click",d=>{const m=d.target.closest("button");if(!m||m.disabled)return;$n=Number(m.dataset.char);const g=un();pi=g&&g.char===$n?g.role:null,eo()}),F("spotRoles").addEventListener("click",d=>{const m=d.target.closest("button");!m||m.disabled||(pi=m.dataset.role,v0())}),F("spotBack").addEventListener("click",()=>{$n=-1,pi=null,Si=null,eo()}),F("spotConfirm").addEventListener("click",()=>{if($n<0||!pi)return;const d=un();Si={char:$n,role:pi},d&&d.char===$n&&d.role===pi?x0():G1($n,pi),eo()}),o0.push(()=>{Si=null,$n=-1,pi=null,eo()}),F("spotViewDone").addEventListener("click",Mf),F("spotSwitch").addEventListener("click",()=>{W1()});let c="";i0.push(d=>{const m=un();m&&(c=d,F("swapAskText").textContent=`Your partner on ${_n(m.char)} wants to swap: you'd take the ${m.role==="hands"?"feet (A / D)":"hands (Q / E, clips, chalk)"}.`,F("swapAsk").classList.remove("hidden"))}),F("swapYes").addEventListener("click",()=>{F("swapAsk").classList.add("hidden"),ip(c,!0)}),F("swapNo").addEventListener("click",()=>{F("swapAsk").classList.add("hidden"),ip(c,!1)});let f=0;const h=()=>{F("restartAsk").classList.add("hidden"),clearTimeout(f)};Uu.push(d=>{if(!d){h();return}F("restartAsk").classList.remove("hidden"),clearTimeout(f),f=window.setTimeout(()=>{F("restartAsk").classList.contains("hidden")||h()},2e4)}),F("restartYes").addEventListener("click",()=>{h(),Fl(!0)}),F("restartNo").addEventListener("click",()=>{h(),Fl(!1)}),F("spotClose").addEventListener("click",Mf),a0.push(()=>{O.mode==="collab"&&!O.spotLocked&&(n.classList.add("hidden"),cl())}),addEventListener("keydown",d=>{d.key==="Escape"&&(F("spotPanel").classList.contains("hidden")?n.classList.contains("hidden")||(s(),d.stopImmediatePropagation()):(Mf(),d.stopImmediatePropagation()))},!0),H1(ts),F("roomListRows").addEventListener("click",d=>{const m=d.target.closest("button");m&&(Ol(m.dataset.id||null),m.blur())}),F("watchBanner").addEventListener("click",d=>{const m=d.target.id;m==="btnBackToMe"&&Ol(null),m==="btnOpenSpots"&&cl()}),ts(),new URLSearchParams(location.search).has("create")&&r()}const M0="rockclimber.seenMobileControls",y0="rockclimber.seenIntro",zl="rockclimber.progress.v1"+(Lt>1?".L"+Lt:""),S0=()=>`${Fr.seed}|${ta}|${Rt}|${Dt.length}`,fc=n=>{try{return localStorage.getItem(n)}catch{return null}},Hl=(n,e)=>{try{e==null?localStorage.removeItem(n):localStorage.setItem(n,e)}catch{}},b0=()=>fc(y0)==="1",E0=()=>fc(M0)==="1",Ub=n=>{Hl(y0,"1"),n&&Hl(M0,"1")},Ep=n=>{const e={};for(const t of Object.keys(n.holds))e[t]=n.holds[t].id;return{h:e,P:[n.P.x,n.P.y,n.P.z]}};function wp(n){const e={};for(const t of Object.keys(n.h)){const i=Dt[n.h[t]];if(!i)return null;e[t]=i}return{holds:e,P:ge.P.clone().set(n.P[0],n.P[1],n.P[2])}}let Tp=0;function Ib(n){if(R.state==="topout"){fc(zl)&&Hl(zl,null);return}(Tp+=n)<1||(Tp=0,w0())}function w0(){if(R.state!=="climb")return;const n=dc();if(!n)return;const e={wall:S0(),stance:Ep(n),clips:Rt>1?[]:Bt.map(t=>({x:t.x,y:t.y,by:t.by,st:t.stance?Ep(t.stance):null})),moves:R.moves,falls:R.falls,time:R.time,best:R.best,chalk:R.chalk,checkpoint:R.checkpoint,checkpointX:R.checkpointX,wait:R.clipCooldown,grip:[I.lh.grip,I.rh.grip]};Hl(zl,JSON.stringify(e))}function T0(){let n;try{n=JSON.parse(fc(zl)||"null")}catch{return!1}if(!n||n.wall!==S0())return!1;const e=wp(n.stance);if(!e)return!1;if(Rt===1)for(const t of n.clips)rc(t.x,t.y,t.st?wp(t.st):null,t.by);return Ss(e.holds,e.P),I.lh.grip=n.grip[0],I.rh.grip=n.grip[1],Object.assign(R,{moves:n.moves,falls:n.falls,time:n.time,best:n.best,chalk:n.chalk,checkpoint:n.checkpoint,checkpointX:n.checkpointX,clipCooldown:n.wait,started:n.moves>0}),!0}const Nb={q:"lh",e:"rh",a:"lf",d:"rf"};let us=null,Le=null,js=null;const Vn=new Map;let co=null;const Fb={lh:"lHa",rh:"rHa",lf:"lFt",rf:"rFt"},vl=()=>R.state==="climb"&&!R.clipMode&&!xe.on&&!et.on;function Ap(){co=null,Le?.dragging&&Z.src==="pointer"&&Z.limb===Le.limb&&(Z.active=!1,ct.live=!1),Le=null,us=null}const Rp=()=>!!(Le&&Le.dragging),fl=new L;function A0(n){return fl.copy(n).project(Wt),{x:(fl.x+1)/2*innerWidth,y:(1-fl.y)/2*innerHeight,z:fl.z}}function xl(n,e,t=sn?46:32,i=null){let r=null,s=t;for(const o of ut){if(I[o].anim||o===i)continue;const a=A0(I[o].eff);if(a.z>1)continue;const l=Math.hypot(a.x-n,a.y-e);l<s&&(s=l,r=o)}return r?{id:r,d:s}:null}const R0=n=>!n.ground&&!(n.hold&&xo.has(n.hold.type))&&n.point.y<ze;function Ob(n){const e=hc(n.point.x,n.point.y,R0(n));fe.x=n.point.x,fe.y=n.point.y,fe.ok=e.ok,fe.why=e.why,fe.live=!0,fe.point.copy(n.point).addScaledVector(pa(n.point.x,n.point.y,L0),.03)}function kb(n,e){const t=Br(n,e);if(!t){Te("Point at the rock","bad");return}Ob(t),$u(t.point.x,t.point.y,R0(t))}const Gl=new dS,Cp=new Ge;let fo=null;function Br(n,e){return fo=fo||[mt.face,mt.lip,mt.ground,...Mu,...ic],Cp.set(n/innerWidth*2-1,-(e/innerHeight)*2+1),Gl.setFromCamera(Cp,Wt),C0(Gl.intersectObjects(fo,!1)[0])}const Lp=new L,Bb=new L(0,0,-1);function Hu(n,e){if(fo=fo||[mt.face,mt.lip,mt.ground,...Mu,...ic],e<.12){const t=new L(n,.02,Oe(n,0)+.3);return{point:t,hold:ml("ground",t,.6),ground:!0}}return Lp.set(n,e,Oe(n,Math.min(e,ze-.001))+1.2),Gl.set(Lp,Bb),C0(Gl.intersectObjects(fo,!1)[0])}function C0(n){if(!n)return null;const e=n.object,t=n.point.clone();return e.userData.hold?{point:t,hold:e.userData.hold}:e.userData.ledgeY!=null?{point:t,hold:ml("ledge",t,.45)}:e===mt.lip?{point:t,hold:t.y>ze-.25?ml("top",t,.5):null}:e===mt.ground?{point:t,hold:ml("ground",t,.6),ground:!0}:{point:t,hold:null}}const L0=new L;function ru(n,e,t=0){ct.ok=e.ok,ct.why=e.why||"",ct.point.copy(n.point).addScaledVector(pa(n.point.x,n.point.y,L0),.03),t&&(ct.flash=t)}function P0(n,e,t){const i=Br(e,t),r=Gr(n,i);if(r.ok){ct.flash=0,Yu(n,r.hold);return}i&&ru(i,r,1.1),Te(r.why,"bad")}function zb(n,e,t){if(R.state!=="climb")return;if(xe.on||et.on){const o=Br(n,e);o&&(xe.on?lc:ca)(o.point.x,o.point.y);return}if(R.clipMode){kb(n,e);return}if(t.zone){const o=t.zone,a=co,l=performance.now();if(co=null,I[o].anim)return;if(I[o].hand&&l-t.t<=300){if(a?.id===o&&l-a.t<=360&&Math.hypot(n-a.x,e-a.y)<=44){Wl(o);return}co={id:o,x:n,y:e,t:l}}Nt(o);return}const i=R.selected;if(t.mobile){const{ring:o}=t;if(o){Nt(o===i?null:o);return}if(!i)return}else{if(!i){const l=xl(n,e);l&&Nt(l.id);return}const o=xl(n,e,void 0,i);if(o&&o.d<28){Nt(o.id);return}const a=xl(n,e);if(!Ou(i)&&a&&a.id===i&&a.d<22){Nt(null);return}}const r=Br(n,e);if(!r)return;Fu(i,r.point.x,r.point.y)?ku(i):Te("Out of reach: the hand/foot stops at the edge of its reach","bad")}function Hb(){if(ct.live=!1,R.clipMode||Z.active&&Z.src==="keys")return;const n=R.selected;if(n&&Ou(n)&&(ct.live=!0),us&&vl()&&Le?.dragging&&n&&Le.limb===n&&!I[n].anim){const e=Br(us.x,us.y);e&&Fu(n,e.point.x,e.point.y)}}function Ml(){F("win").classList.add("hidden"),w1(),Xu(),R.state="climb"}function Gb(){const n=i=>i.pointerType==="mouse";Yi.addEventListener("pointerdown",i=>{if(n(i))return;if(Yi.setPointerCapture(i.pointerId),Vn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Vn.size===2){const[m,g]=[...Vn.values()];js={d:Math.hypot(m.x-g.x,m.y-g.y),zoom:Ve.zoom},Ap();return}if(Vn.size>1)return;const r=Cl.matches,s=r&&zu(),{clientX:o,clientY:a,pointerId:l}=i,c=vl(),f=s&&c?Sb(o,a):null,h=r&&!s&&c?vb(o,a):null,d=c?f??(r?R.selected??h:xl(o,a)?.id??null):null;if(Le={pointerId:l,mobile:r,ring:h,zone:f,x:o,y:a,lx:o,ly:a,offsetX:0,offsetY:0,t:performance.now(),limb:d,moved:!1,dragging:!1},r&&d){const m=h0(),g=m?m[Fb[d]]:I[d].eff,_=A0(g);Le.offsetX=_.x-o,Le.offsetY=_.y-a}}),Yi.addEventListener("pointerleave",()=>{Vn.size||(us=null)}),Yi.addEventListener("pointermove",i=>{if(n(i)||!Vn.has(i.pointerId))return;if(Vn.set(i.pointerId,{x:i.clientX,y:i.clientY}),js&&Vn.size===2){const[o,a]=[...Vn.values()];Ve.zoom=dt(js.zoom*js.d/Math.max(20,Math.hypot(o.x-a.x,o.y-a.y)),.45,2.6);return}if(!Le||Le.pointerId!==i.pointerId)return;const r=i.clientX-Le.lx,s=i.clientY-Le.ly;!Le.moved&&Math.hypot(i.clientX-Le.x,i.clientY-Le.y)>10&&(Le.moved=!0,co=null),Le.limb&&Le.moved&&!Le.dragging&&vl()&&!I[Le.limb].anim&&(R.selected!==Le.limb&&Nt(Le.limb),Le.dragging=R.selected===Le.limb,Le.dragging||(Le.limb=null)),Le.dragging&&(us={x:i.clientX+Le.offsetX,y:i.clientY+Le.offsetY},Z.src="pointer"),!Le.limb&&!Le.zone&&Le.moved&&R.state!=="title"&&(Ve.yaw=dt(Ve.yaw-r*.005,-1.1,1.1),Ve.look=dt(Ve.look+s*.012,-6,9)),Le.lx=i.clientX,Le.ly=i.clientY});const e=i=>{if(!n(i)&&(Vn.delete(i.pointerId),Vn.size<2&&(js=null),!(!Le||Le.pointerId!==i.pointerId))){if(vl()&&Le.dragging&&Le.limb&&R.selected===Le.limb){const r=Br(i.clientX+Le.offsetX,i.clientY+Le.offsetY);r&&Fu(Le.limb,r.point.x,r.point.y),ku(Le.limb)}else!Le.moved&&performance.now()-Le.t<600&&zb(i.clientX,i.clientY,Le);Le=null,us=null}};Yi.addEventListener("pointerup",e);const t=i=>{Vn.delete(i.pointerId)&&(Le?.pointerId===i.pointerId&&Ap(),Vn.size<2&&(js=null))};Yi.addEventListener("pointercancel",t),Yi.addEventListener("lostpointercapture",t),Yi.addEventListener("wheel",i=>i.preventDefault(),{passive:!1}),Yi.addEventListener("contextmenu",i=>i.preventDefault()),F("hud").addEventListener("pointerdown",()=>{co=null});for(const i of document.querySelectorAll("#limbPad button"))i.addEventListener("click",()=>{const r=i.dataset.l;R.state!=="climb"||I[r].anim||Nt(R.selected===r?null:r)});F("btnChalk").addEventListener("click",su),F("btnLetGo").addEventListener("click",()=>{R.selected&&Wl(R.selected)}),F("btnClip").addEventListener("click",()=>{Xo(),R.clipMode&&(or(),ar())}),F("btnCam").addEventListener("click",hp),F("btnHelp").addEventListener("click",()=>{F("title").classList.remove("hidden"),F("btnStart").textContent=R.state==="title"?"Start climbing":"Resume"}),F("btnRestart").addEventListener("click",()=>{R.state==="title"||Gf.ask?.()||(Ml(),Te("New attempt","good"))}),F("btnStart").addEventListener("click",()=>{F("title").classList.add("hidden");const i=Cl.matches,r=i&&b0()&&!E0();Ub(i),R.state==="title"&&(Ml(),Ve.pos.set(0,3,9),r&&T0()&&Te("Welcome back! Carry on from where you left off","good"))}),F("btnAgain").addEventListener("click",()=>{Gf.ask?.()||Ml()}),addEventListener("keydown",i=>{if(g0(i))return;const r=Nb[i.key.toLowerCase()];if(r){const s=r;R.state==="climb"&&!I[s].anim&&(R.clipMode&&Xo(!1),or(),ar(),Nt(R.selected===s?null:s))}else i.key==="Escape"?xe.on?or():et.on?ar():R.clipMode?Xo(!1):Nt(null):(i.key==="t"||i.key==="T")&&!i.repeat?(ar(),Tu()):(i.key==="j"||i.key==="J")&&!i.repeat?(or(),k0()):i.key==="c"||i.key==="C"?su():(i.key==="x"||i.key==="X")&&R.selected?Wl(R.selected):(i.key==="b"||i.key==="B")&&!i.repeat?Xo():i.key==="r"||i.key==="R"?hp():i.key==="h"||i.key==="H"?F("btnHelp").click():i.key>="1"&&i.key<="4"&&!i.repeat?Rb(Number(i.key)-1):i.key==="+"||i.key==="="?Ve.zoom=dt(Ve.zoom/1.12,.45,2.6):(i.key==="-"||i.key==="_")&&(Ve.zoom=dt(Ve.zoom*1.12,.45,2.6))})}const F=n=>document.getElementById(n);let hs=0;function Gu(n){const e=Math.ceil(n);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}const to=[];function D0(n,e,t){const i=F("toast");i.textContent=n,i.className="show "+e,hs=t}function Te(n,e=""){const t=F("toast");if(hs<=0||t.textContent===n){D0(n,e,1.6);return}to.some(i=>i.msg===n)||(to.push({msg:n,kind:e}),to.length>3&&to.shift(),hs>.9&&(hs=.9))}function pr(n,e=""){Te(n,e),Su.send?.(n,e)}function Vb(n){const e=Math.floor(n/60),t=n-e*60;return e+":"+(t<10?"0":"")+t.toFixed(1)}function Wb(n){return n=Math.floor(n),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")}const U0=n=>n>55?"#5be39a":n>25?"#ffc44d":"#ff5a4f";function I0(n){F("fade").style.opacity=String(n)}function Xb(n){for(const e of document.querySelectorAll("#limbPad button"))e.classList.toggle("sel",e.dataset.l===n)}function qb(n,e,t){F("wTime").textContent=Wb(n),F("wMoves").textContent=String(e),F("wFalls").textContent=String(t),F("win").classList.remove("hidden")}function Yb(){for(const n of dr){const e=document.createElement("div");e.className="mark",e.style.bottom=n/ze*100+"%",F("progTrack").insertBefore(e,F("progDot"))}}let yf=0;function $b(n){if(hs>0&&(hs-=n,hs<=0)){const c=to.shift();c?D0(c.msg,c.kind,to.length?1.1:1.6):F("toast").classList.remove("show")}if(yf+=n,yf<.05)return;yf=0;const e=R.state==="falling"&&an.rag?Math.max(0,an.rag.p.pelvis.y-.88):Math.max(0,ge.P.y-.88);F("height").innerHTML=e.toFixed(1)+"<span>m</span>",F("timer").textContent=Vb(R.time),F("movesTxt").textContent=R.moves+" moves",F("fallsTxt").textContent=R.falls+(R.falls===1?" fall":" falls"),F("progDot").style.bottom=dt(e/(ze-.2),0,1)*100+"%",F("progFill").style.height=dt(R.best/(ze-.2),0,1)*100+"%";for(const[c,f]of[["lh","gL"],["rh","gR"]]){const h=I[c].grip;F(f).style.width=h+"%",F(f).style.background=U0(h)}F("chalkN").textContent=String(R.chalk),F("hud").style.opacity=R.celebrateT>=0?"0":"1",F("btnChalk").disabled=R.chalk<=0||R.state!=="climb";const t=R.selected?I[R.selected]:null;F("btnLetGo").disabled=R.state!=="climb"||!t||!t.hand||!t.hold||!!t.anim;const i=F("btnClip"),r=R.clipCooldown>0;i.disabled=R.state!=="climb"||r,i.classList.toggle("loading",r),i.classList.toggle("active",R.clipMode),i.style.setProperty("--fill",(r?(1-R.clipCooldown/jo.cooldown)*100:100)+"%"),F("clipTxt").textContent=r?`Rope ${Gu(R.clipCooldown)}`:R.clipMode?"Cancel":"Clip bolt";for(const c of document.querySelectorAll("#limbPad button"))c.classList.toggle("busy",!!I[c.dataset.l].anim);F("vignette").style.opacity=String(R.state==="climb"?dt((30-Math.min(I.lh.grip,I.rh.grip))/30,0,1):0);let s="",o=!1;const a=zu();if(R.state==="climb"){const c=R.selected;R.clipMode?fe.live&&!fe.ok?(o=!0,s="✕ "+fe.why):s=sn?fe.live?"Tap to clip here · Esc to cancel":"Tap the rock to place your clip":"Arrows move the clip · Enter places it · Esc cancels":c?(s=a?I[c].name:sn?`${I[c].name}: drag anywhere and release to place`:`${I[c].name}: arrows move it · Enter grabs · Esc puts it back`,ct.live&&ct.pending?s="Checking that spot with your partner…":(ct.live||ct.flash>0)&&(o=!ct.ok,s=ct.ok?Rp()?"Release to place":a?I[c].name:sn?"Tap here to place":I[c].hand?"Enter to grab here · Esc to put it back":"Enter to place it here · Esc to put it back":"✕ "+ct.why),!Rp()&&I[c].hold&&!ya(Ms().filter(f=>f!==c))&&(o=!0,s=`⚠ Letting go with the ${I[c].name.toLowerCase()} will make you fall`)):a?s="":!sn&&Ni()&&Me.limbs==="feet"?s=`← → walk along the ${Ni().type} · A or D picks a foot`:!sn&&Ni()&&R.moves>0&&Me.limbs==="all"?s=`← → walk along the ${Ni().type}, or select a hand or foot to climb`:Me.limbs==="feet"?s=sn?"Tap a foot circle, then drag anywhere":"Press A or D to pick a foot, then the arrows to move it · Enter places it":Me.limbs==="hands"?s=sn?"Tap a hand circle, then drag anywhere":"Press Q or E to pick a hand, then the arrows to move it · Enter grabs":sn?s="Tap a hand or foot circle, then drag anywhere":s=R.moves===0?"Press Q or E to pick a hand, then the arrows to move it":"Q / E hands · A / D feet · arrows move · Enter grabs"}else R.state==="falling"?s=an.rag&&an.rag.bolt?"The rope caught you at your last clip…":"Falling…":R.state==="mantle"?s="Pulling up onto the ledge…":R.state==="topout"&&(s=R.celebrateT>=0?"":"Mantling onto the summit!");const l=F("hint");l.textContent=s,l.classList.toggle("warn",o),l.style.opacity=s?"1":"0"}const an={rag:null,t:0,pulled:!1},jb=[["head","chest"],["chest","pelvis"],["lSh","rSh"],["lSh","chest"],["rSh","chest"],["lSh","pelvis"],["rSh","pelvis"],["lHip","rHip"],["lHip","pelvis"],["rHip","pelvis"],["lHip","chest"],["rHip","chest"],["lSh","lEl"],["lEl","lHa"],["rSh","rEl"],["rEl","rHa"],["lHip","lKn"],["lKn","lFt"],["rHip","rKn"],["rKn","rFt"],["head","lSh"],["head","rSh"],["lSh","rHip"],["rSh","lHip"]];function Vu(n,e=!1){R.state="falling",R.falls++,an.t=0,R.clipMode=!1,an.pulled=e,Nt(null),pr(n||"Falling!","bad");const t={},i={};for(const a of Cn)t[a]=lt[a].clone(),i[a]=lt[a].clone().add(Q((Math.random()-.5)*.006,.004,-.014));const r=u1(),s=Q();r&&(s.copy(r.ropePt),Math.abs(s.x-t.pelvis.x)>1.2&&(s.x=t.pelvis.x+Math.sign(s.x-t.pelvis.x)*1.2,s.z=Oe(s.x,s.y)+.05));const o=r?t.pelvis.distanceTo(s)+.6:0;an.rag={p:t,q:i,links:jb.map(([a,l])=>[a,l,t[a].distanceTo(t[l])]),bolt:r,anchor:s,len:o,maxLen:o+.45};for(const a of ut)I[a].hold=null,I[a].anim=null,I[a].holdPos=null}const Pp=Q();function Kb(n,e){const t=9.8*e*e;for(const i of Cn){const r=n.p[i],s=n.q[i],o=(r.x-s.x)*.995,a=(r.y-s.y)*.995,l=(r.z-s.z)*.995;s.copy(r),r.x+=o,r.y+=a-t,r.z+=l}for(let i=0;i<10;i++){for(const[r,s,o]of n.links){const a=n.p[r],l=n.p[s],c=Pp.subVectors(l,a),f=c.length()||1e-6,h=(f-o)/f*.5;a.addScaledVector(c,h),l.addScaledVector(c,-h)}if(n.bolt){const r=n.p.pelvis,s=Pp.subVectors(r,n.anchor),o=s.length();o>n.len&&(r.copy(n.anchor).addScaledVector(s,n.len/o),n.len=Math.min(n.maxLen,n.len+.0015))}for(const r of Cn){const s=n.p[r],o=n.q[r];s.y<.05&&(s.y=.05,o.x=In(o.x,s.x,.6),o.z=In(o.z,s.z,.6));for(const l of dr){const c=l+.1;s.y<c&&o.y>=c-.02&&Jl(s.x)&&s.z<Oe(s.x,l)+.42&&(s.y=c,o.x=In(o.x,s.x,.6),o.z=In(o.z,s.z,.6))}const a=Oe(s.x,s.y)+.07;s.z<a&&(s.z=a,o.x=In(o.x,s.x,.3),o.y=In(o.y,s.y,.15))}}}function Zb(n){const e=an.rag;if(!e)return;an.t+=n;const t=Math.max(1,Math.round(n/(1/120)));for(let i=0;i<t;i++)Kb(e,n/t);for(const i of Cn)lt[i].copy(e.p[i]);an.t>Qc-.5&&an.t-n<=Qc-.5&&I0(.85),an.t>Qc&&Jb()}function Jb(){const n=an.rag&&an.rag.bolt;let e=null;if(n)for(let t=Bt.indexOf(n);t>=0&&!e;t--)e=Bt[t].stance;e?Ss(e.holds,e.P):R.checkpoint!=null?xs("ledge",R.checkpoint,R.checkpointX):xs("ground",void 0,Ei.x),an.rag=null,R.state="climb",R.pumpWarned=!1,setTimeout(()=>I0(0),60),pr("Back on the rock","good")}const Ie={t:0,y:0,front:0,start:Q(),low:Q(),press:Q(),end:Q(),lf:null,rf:null,lfAt:Q(),rfAt:Q(),lfOver:Q(),rfOver:Q()},Qb=Q(),Dp=Q(),Vl=Q();function eE(n){R.state="mantle",Ie.t=0,Ie.y=n,Nt(null);const e=(I.lh.hold.x+I.rh.hold.x)/2;Ie.lf=ra("ledge",e-tr.stance,n),Ie.rf=ra("ledge",e+tr.stance,n),Ie.lfAt.copy(cn(Ie.lf,"lf")),Ie.rfAt.copy(cn(Ie.rf,"rf")),Ie.front=Math.max(I.lh.hold.z,I.rh.hold.z)+.18,Ie.lfOver.copy(Ie.lfAt).add(Vl.set(0,.18,.32)),Ie.rfOver.copy(Ie.rfAt).add(Vl.set(0,.18,.32));const t=(Ie.lf.x+Ie.rf.x)/2,i=Math.max(ge.P.z,Ie.front+.25);Ie.start.copy(ge.P),Ie.low.set(In(ge.P.x,t,.5),n-.1,i),Ie.press.set(t,n+.15,Ie.front+.22),Ie.end.copy(Hr({lh:null,rh:null,lf:Ie.lfAt,rf:Ie.rfAt},Q(t,n+.85,Ie.lf.z+.4)).P),pr("Mantling onto the ledge","good")}function tE(n,e){const t=I[n];return e.copy(Bi(n,ft)).add(Vl.set(t.side*.08,-.8,.12)),e.y<Ie.y+.1&&(e.z=Math.max(e.z,Ie.front+.12)),e}function nE(n,e,t,i){const r=n==="lf"?Ie.lfOver:Ie.rfOver,s=n==="lf"?Ie.lfAt:Ie.rfAt;return e<t?tE(n,i):e<t+.12?i.copy(r):i.copy(s)}function iE(n,e){Ie.t+=n,R.clipCooldown>0&&(R.clipCooldown=Math.max(0,R.clipCooldown-n));const t=dt(Ie.t/Fd.dur,0,1),i=Qb;t<.4?i.lerpVectors(Ie.start,Ie.low,Yo(t/.4)):t<.65?i.lerpVectors(Ie.low,Ie.press,Yo((t-.4)/.25)):i.lerpVectors(Ie.press,Ie.end,Yo((t-.65)/.35)),ge.P.copy(i),wi(i,null,ft,!0);for(const r of ut){const s=I[r];let o,a=12;s.hand?(o=t<.8?s.holdPos:Dp.copy(Bi(r,ft)).add(Vl.set(s.side*.12,-.5,.2)),a=t<.8?30:6):o=nE(r,t,r==="lf"?.4:.66,Dp),s.eff.lerp(o,1-Math.exp(-n*a)),!s.hand&&s.eff.y<Ie.y+.05&&(s.eff.z=Math.max(s.eff.z,Ie.front+.08*Bn(0,1,1-t)))}xa(i,null,!0);for(const r of[lt.lEl,lt.rEl,lt.lKn,lt.rKn])Di(r,.07);Ie.t>=Fd.dur+.15&&rE()}function rE(n){const e=[I.lh.grip,I.rh.grip];Ss({lf:Ie.lf,rf:Ie.rf},Ie.end),I.lh.grip=e[0],I.rh.grip=e[1],R.state="climb",R.checkpoint!==Ie.y&&(R.checkpoint=Ie.y,R.checkpointX=(Ie.lf.x+Ie.rf.x)/2,R.chalk=Jt.chalkUses,pr("Checkpoint! Rest on the ledge","good"))}const yl=[],sE=new gu(.035,0),oE=new zr({color:"#ffffff",transparent:!0,opacity:.9});function aE(n){for(let e=0;e<14;e++){const t=new Ae(sE,oE.clone());t.position.copy(n),yl.push({m:t,v:Q((Math.random()-.5)*.8,Math.random()*.6,Math.random()*.5+.1),t:0}),Qe.add(t)}}function lE(n){for(let e=yl.length-1;e>=0;e--){const t=yl[e];t.t+=n,t.m.position.addScaledVector(t.v,n),t.v.multiplyScalar(.94),t.m.material.opacity=Math.max(0,.9-t.t*1.1),t.m.scale.setScalar(1+t.t*3),t.m.rotation.x+=n*4,t.t>.85&&(Qe.remove(t.m),t.m.material.dispose(),yl.splice(e,1))}}function Ss(n,e){for(const t of ut){const i=I[t];i.anim=null,i.grip=100,i.hold=n[t]||null,i.holdPos=i.hold?cn(i.hold,t):null}ge.P.copy(e),ge.target.copy(e),wi(ge.P,hr(),ft);for(const t of ut){const i=I[t];i.holdPos?i.eff.copy(i.holdPos):i.eff.copy(Bi(t,ft)).add(i.hand?Q(i.side*.1,-.52,.15):Q(i.side*.05,-.82,.12))}}function xs(n,e,t=0){const i=ra(n,t-tr.stance,e),r=ra(n,t+tr.stance,e),s=Hr({lh:null,rh:null,lf:cn(i,"lf"),rf:cn(r,"rf")},Q((i.x+r.x)/2,i.y+.85,i.z+.4));Ss({lf:i,rf:r},s.P)}function Ni(){const n=I.lf,e=I.rf,t=n.anim?n.anim.hold:n.hold,i=e.anim?e.anim.hold:e.hold;return!t||!i||t.type!==i.type||t.type!=="ground"&&t.type!=="ledge"||Math.abs(t.y-i.y)>.01?null:{type:t.type,y:t.y}}const Er={on:!1,x:0};function Zs(){Er.on=!1}function Wu(n,e){if(R.state!=="climb"||!Ma(!0))return;const t=Ni();if(!t){Er.on=!1;return}if(!Er.on){Er.on=!0,Er.x=((I.lf.anim?I.lf.anim.hold:I.lf.hold).x+(I.rf.anim?I.rf.anim.hold:I.rf.hold).x)/2;for(const m of["lh","rh"])I[m].hold&&!I[m].anim&&uc(m);Nt(null)}const i=I.lf.anim?I.lf.anim.hold:I.lf.hold,r=I.rf.anim?I.rf.anim.hold:I.rf.hold,s=(i.x+r.x)/2,o=Dt.filter(m=>m.type===t.type&&Math.abs(m.y-t.y)<.01).map(m=>m.x).sort((m,g)=>m-g);let a=0;for(let m=1;m<o.length;m++)Math.abs(o[m]-s)<Math.abs(o[a]-s)&&(a=m);let l=a,c=a;for(;l>0&&o[l]-o[l-1]<=.35;)l--;for(;c<o.length-1&&o[c+1]-o[c]<=.35;)c++;const f=o[l],h=o[c];if(Er.x=dt(Er.x+n*tr.speed*e,Math.max(f+tr.stance,s-.25),Math.min(h-tr.stance,s+.25)),R.started=!0,I.lf.anim||I.rf.anim)return;const d=n>0?["lf","rf"]:["rf","lf"];for(const m of d){const g=I[m],_=ra(t.type,Er.x+g.side*tr.stance,t.y),p=m==="lf"?r:i;if(_&&_!==g.hold&&(m==="lf"?_.x<p.x-.15:_.x>p.x+.15)){g.anim={from:g.eff.clone(),hold:_,toPos:cn(_,m),t:0,dur:tr.stepTime},g.hold=null,g.holdPos=null;return}}}function cE(n,e){const t={bar:0,jug:0,horn:0,ledge:0,rail:1,edge:1,pinch:1,pocket:2,sloper:2,chip:3,crimp:3},i=Dt.filter(o=>ga(o)&&o.type!=="top").filter(o=>o.y>n+.75&&o.y<n+1.18&&Math.abs(o.x-e)<1).sort((o,a)=>((t[o.type]??2)-(t[a.type]??2))*.3+Math.abs(o.x-e)-Math.abs(a.x-e)),r=Dt.filter(o=>_a(o)&&o.y>n-.88&&o.y<n-.38&&Math.abs(o.x-e)<.9).sort((o,a)=>Math.abs(o.x-e)-Math.abs(a.x-e)),s=Q(e,n,vo(e,n));for(const o of i.slice(0,6))for(const a of i.slice(0,6))if(!(a.x<o.x||a===o&&a.use!=="match-hands"&&a.use!=="shared"||a.x-o.x>.85))for(const l of r.slice(0,5))for(const c of r.slice(0,5)){if(c.x<l.x-.05||c===l&&c.use!=="match-feet"&&c.use!=="shared"||(o===l||o===c||a===l||a===c)&&o.use!=="shared")continue;const f={lh:o,rh:a,lf:l,rf:c},h={lh:cn(o,"lh"),rh:cn(a,"rh"),lf:cn(l,"lf"),rf:cn(c,"rf")},d=Hr(h,s);if(d.ok)return Ss(f,d.P),!0}return!1}function Xu(){for(const n of yu)n();Eu(),GS(),r1(),an.rag=null,xs("ground",void 0,Ei.x),Nt(null),oc.visible=!Me.mirror,Ve.yaw=0,Ve.look=0}function qu(n,e=!1){if(!n)return!0;const t=Me.ready?Me.limbs==="hands"&&!I[n].hand?"Your partner moves the feet":Me.limbs==="feet"&&I[n].hand?"Your partner moves the hands":"":Me.waitMsg;return t&&!e&&Te(t,"bad"),!t}function Ma(n=!1){return!Me.ready&&!n?Te(Me.waitMsg,"bad"):Me.mirror&&!n&&Te("Your partner (on the hands) does that","bad"),Me.ready&&!Me.mirror}function Nt(n){n&&!qu(n)||(n&&(ei.watch=null),R.selected=n,ct.live=!1,Xb(n))}function fE(n){const e=[];for(const t of ut){const i=I[t];(i.hold===n||i.anim&&i.anim.hold===n)&&e.push(t)}return e}const uE={top:"Get your hands over the lip first",crimp:"Too thin and sloping for a foot",sloper:"Too round for a foot: it would slide off",pinch:"Nothing to stand on: that fin is for pinching",pocket:"Too small for a foot: fingers only"};function N0(n,e){const t=I[n],i=e.use;if(t.hand&&!ga(e))return"Hands can't hold the ground";if(!t.hand&&!_a(e))return uE[e.type]??"Nothing there to stand on";if(t.hold===e)return"Already there";const r=fE(e).filter(s=>s!==n);return r.length?i==="shared"?r.length>=2?"No room for another limb":null:i==="match-hands"||i==="match-feet"?null:i==="either"?r.some(s=>I[s].hand!==t.hand)?"Hand and foot can't share that hold":"One limb at a time on that hold":"Only one hand fits on that hold":null}function Gr(n,e){const t=I[n];if(!e)return{ok:!1,why:"Pick a spot on the rock"};let i=e.hold;if(!i&&!e.ground){let o=t.hand?.14:.16;for(const a of Dt){if(!a.mesh)continue;const l=kS(a,e.point);l<o&&(o=l,i=a)}}if(!i)return t.hand?{ok:!1,why:e.ground?"Hands can't hold the ground":"Nothing to grip there"}:{ok:!1,why:e.ground?"Too far from the wall":"No foothold there"};const r=N0(n,i);if(r)return{ok:!1,why:r};const s=hr(n);return s[n]=cn(i,n),Hr(s,ge.P).ok?{ok:!0,hold:i,at:s[n]}:{ok:!1,why:"Out of reach"}}function Ms(){return ut.filter(n=>I[n].hold&&!I[n].anim)}function ya(n){return n.some(e=>I[e].hand)?!0:n.some(e=>xo.has(I[e].hold.type))}function Yu(n,e){const t=I[n];if(R.state!=="climb"||t.anim)return;if(Me.mirror){if(n==="lf"||n==="rf")for(const r of bu)r(n,e.pos.x,e.pos.y);Nt(null);return}const i=Ms().filter(r=>r!==n);if(!ya(i)&&Math.max(...Ms().map(s=>I[s].hold.y),0)<1){zf.partner?(Su.send?.("Grab a hold with a hand first","bad"),Te("Your partner needs a hand on first","bad")):Te("Grab a hold with a hand first","bad");return}R.started=!0,t.anim={from:t.eff.clone(),hold:e,toPos:cn(e,n),t:0,dur:t.hand?.34:.4},t.hold=null,t.holdPos=null,R.moves++,Nt(null)}function hE(n,e){const t=I[n];if(t.anim=null,t.hold=e,t.holdPos=cn(e,n),t.hand&&e.mesh&&!e.chalked&&HS(e),t.hand&&e.type==="top"){qm();return}if(t.hand&&e.type==="ledge"){const i=I[n==="lh"?"rh":"lh"],r=Ni();if(i.hold&&i.hold.type==="ledge"&&Math.abs(i.hold.y-e.y)<.01&&!(r&&r.type==="ledge"&&Math.abs(r.y-e.y)<.01)){eE(e.y);return}}if(!t.hand&&e.type==="ledge"){const i=I[n==="lf"?"rf":"lf"];i.hold&&i.hold.type==="ledge"&&R.checkpoint!==e.y&&(R.checkpoint=e.y,R.checkpointX=(e.x+i.hold.x)/2,R.chalk=Jt.chalkUses,pr("Checkpoint! Rest on the ledge","good"))}}function uc(n,e){const t=I[n];t.hold=null,t.holdPos=null,t.anim=null,e&&Te(e,"bad")}function Wl(n){const e=I[n];if(!(R.state!=="climb"||!e.hand||e.anim||!qu(n)||!e.hold)){if(!ya(Ms().filter(t=>t!==n))){Te("Can't let go: you'd fall","bad");return}uc(n),Nt(null),Te(`Shaking out the ${e.name.toLowerCase()}`,"good")}}function Xo(n=!R.clipMode){if(R.state!=="climb"){R.clipMode=!1;return}if(!(n&&!Ma())){if(n&&R.clipCooldown>0){Te(`Next clip in ${Gu(R.clipCooldown)}`,"bad");return}R.clipMode=n,n&&(ei.watch=null),fe.live=!1,n&&(Nt(null),fe.x=ft.chest.x,fe.y=ft.chest.y+.3,fe.kb=!0)}}const Sf=Q();function hc(n,e,t=!0){return t?e<jo.minY?{ok:!1,why:"Too low: clip higher up"}:e>ze-.2?{ok:!1,why:"Clip into the face below the lip"}:D1(e)?{ok:!1,why:"Too smooth to clip here: throw the rope onto a rock feature (T)"}:dr.some(i=>Jl(n)&&Math.abs(e-i)<.3)?{ok:!1,why:"Clip into the wall, not the ledge"}:(Sf.set(n,e,Oe(n,e)),Math.min(Sf.distanceTo(ft.lSh),Sf.distanceTo(ft.rSh))>jo.reach?{ok:!1,why:"Out of reach"}:Bt.some(i=>Math.hypot(i.x-n,i.y-e)<jo.minGap)?{ok:!1,why:"Too close to another clip"}:{ok:!0,why:""}):{ok:!1,why:"Clip into the rock face"}}function dc(){if(R.state!=="climb")return null;const n={};for(const e of ut){const t=I[e],i=t.anim?t.anim.hold:t.hold;i&&(n[e]=i)}return Object.keys(n).length?{holds:n,P:ge.P.clone()}:null}function $u(n,e,t=!0){if(R.state!=="climb")return!1;if(R.clipCooldown>0)return Te(`Next clip in ${Gu(R.clipCooldown)}`,"bad"),!1;const i=hc(n,e,t);return i.ok?(rc(n,e,dc(),-1),R.clipCooldown=jo.cooldown,R.clipMode=!1,fe.live=!1,R.started=!0,pr("Clipped ✓","good"),!0):(Te(i.why,"bad"),!1)}function su(){if(!(R.state!=="climb"||R.chalk<=0||!Ma())){R.chalk--;for(const n of["lh","rh"])I[n].grip=Math.min(100,I[n].grip+Jt.chalkBoost),aE(I[n].eff);R.pumpWarned=!1,Te("Chalked up","good")}}const Up={lh:{hold:null,t:0},rh:{hold:null,t:0}},dE=Q();function pE(n,e,t){const i=Jt.comfort,r=I[n],s=r.hold;if(!i.holds.includes(s.type)||e>i.maxDrain||!t||ut.some(h=>!I[h].hold||I[h].anim)||!["lf","rf"].every(h=>I[h].hold.y<ge.P.y-.3))return!1;const o=dE.copy(Bi(n,ft)),a=r.holdPos,l=a.distanceTo(o)/Cm,c=a.y-o.y,f=(a.x-o.x)*r.side;return l>=i.reach[0]&&l<=i.reach[1]&&c>=i.up[0]&&c<=i.up[1]&&f<=i.side}function mE(n){const e=Ms();if(!ya(e)){Vu(e.length?"No hands on the rock!":"Lost all contact!");return}const t=e.filter(_=>I[_].hand),i=e.filter(_=>!I[_].hand),r=ge.P,s=Pm(r.x,r.y);let o=0;for(const _ of i){const p=I[_].hold,u=dt((r.y-p.y-.1)/.5,0,1);o+=u*ia[p.type].foot*.45}o*=dt(1-Math.max(0,s)*1.1,.25,1),o=Math.min(o,.9),t.length||(o=1);let a=1e9,l=-1e9;for(const _ of e){const p=I[_].holdPos.x;a=Math.min(a,p),l=Math.max(l,p)}const c=r.x<a?a-r.x:r.x>l?r.x-l:0,f=1+Math.max(0,c-.05)*4;ge.sway=In(ge.sway,dt((c-.05)*.6,0,.12),n*3),c>.35?(R.balanceT+=n,R.balanceT>1.2&&(pr("Off balance! Shift your weight","bad"),R.balanceT=-3)):R.balanceT=Math.min(R.balanceT,0);const h=(1-o)*f;let d=0;const m={};for(const _ of t)m[_]=1/(.25+Math.abs(I[_].holdPos.x-r.x)),d+=m[_];for(const _ of["lh","rh"]){const p=I[_];if(p.hold&&!p.anim){const u=p.hold,x=h*m[_]/d;let v=ia[u.type].hand;u.type==="sloper"&&u.y<r.y+.75&&(v*=1.6);const S=Up[_];S.hold!==u&&(S.hold=u,S.t=0),S.t+=n;const C=Jt.drain*x*v,A=Jt.comfort;let T=-Math.max(Jt.holdMin,C);if(pE(_,C,f<=1.0001)){const U=S.t;U<A.fresh?T=A.regen:U<A.fade?T=A.regen*(1-(U-A.fresh)/(A.fade-A.fresh)):(T=-In(Jt.holdMin,A.numbMax,dt((U-A.fade)/(A.numbFull-A.fade),0,1)),R.numbWarned||(R.numbWarned=!0,Te(sn?"Your hand is going numb: move it, or tap Let go to shake out":"Your hand is going numb: move it, or shake out (X)","bad")))}if(p.grip+=T*n,p.grip<=0){p.grip=0,uc(_,(_==="lh"?"Left":"Right")+" hand pumped out!");return}}else p.grip+=Jt.freeRegen*n,Up[_].hold=null;p.grip=Math.min(100,p.grip)}const g=Math.min(I.lh.grip,I.rh.grip);g<25&&!R.pumpWarned&&(R.pumpWarned=!0,Te(sn?"Forearms pumping! Tap Let go to shake out a hand, or chalk up":"Forearms pumping! Shake out a hand (X) or chalk up (C)","bad")),g>50&&(R.pumpWarned=!1)}const gE=Q(),Ip=Q();function Np(n,e){R.clipCooldown>0&&(R.clipCooldown=Math.max(0,R.clipCooldown-n));for(const o of ut){const a=I[o];if(a.anim&&(a.anim.t+=n/a.anim.dur,a.anim.t>=1&&hE(o,a.anim.hold),R.state!=="climb"))return}if(Me.mirror||mE(n),R.state!=="climb"&&R.state!=="title")return;const t=hr(),i=Z.active&&Z.limb&&!I[Z.limb].anim?Z.limb:null;i&&(t[i]=Z.p);const r=!Me.mirror&&yt.limb&&yt.limb!==i&&performance.now()<yt.until&&!I[yt.limb].anim?yt.limb:null;r&&(t[r]=yt.p),ge.target.copy(Hr(t,ge.P).P),ge.P.lerp(ge.target,1-Math.exp(-n*7)),ge.P.z=vo(ge.P.x,ge.P.y);const s=ge.P.clone();s.x+=Math.sin(e*2.2)*ge.sway,s.y+=Math.sin(e*1.6)*.006,wi(s,t,ft);for(const o of ut){const a=I[o];if(o===i||o===r)a.eff.lerp(o===i?Z.p:yt.p,1-Math.exp(-n*Zn.follow)),Di(a.eff,.05);else if(a.anim){const l=Yo(Math.min(a.anim.t,1));a.eff.lerpVectors(a.anim.from,a.anim.toPos,l),a.eff.z+=Math.sin(Math.PI*l)*.2,a.eff.y+=Math.sin(Math.PI*l)*.05,Di(a.eff,.05)}else if(a.hold)a.eff.lerp(a.holdPos,1-Math.exp(-n*25)),a.hand&&a.grip<25&&(a.eff.x+=Math.sin(e*60+a.side)*.004);else{const l=gE.copy(Bi(o,ft)).add(a.hand?Ip.set(a.side*.12,-.5,.2):Ip.set(a.side*.05,-.82,.12));a.hand&&a.grip<95&&Ms().length>=2&&(l.x+=Math.sin(e*18)*.05),l.y=Math.max(l.y,.06),Di(l,.06),a.eff.lerp(l,1-Math.exp(-n*6)),Di(a.eff,.05)}}xa(s,t),R.best=Math.max(R.best,Math.max(0,ge.P.y-.88))}const et={on:!1,charging:!1,power:0,chargeT:0,fly:null},Xl={send:null},ql=()=>Ne.jumps.length>0||ki.length>0;function F0(n,e){return ki.find(t=>e>t.y-1.5&&e<t.y+.8&&Math.sign(n-t.x)===t.from)??null}function O0(n,e){const t=Ne.jumps.find(([s])=>s>e-1.2&&s<e+1),i=t?null:F0(n,e);if(!t&&!i)return[];const r=t?s=>s.y>t[1]&&s.y<t[1]+.6:s=>Math.sign(s.x-i.x)===-i.from&&Math.abs(s.x-i.x)>=Ht.clear&&s.y>i.y+.3&&s.y<i.y+1.4;return Dt.filter(s=>ga(s)&&s.type!=="ground"&&r(s)&&Math.hypot(s.x-n,s.y-e)<=ti.range*.97).sort((s,o)=>Math.hypot(s.x-n,s.y-e)-Math.hypot(o.x-n,o.y-e))}const Gt=new L,Kn=new L,ou=new L,Fp=new L;function Sa(n){return n.copy(ft.lSh).add(ft.rSh).multiplyScalar(.5)}function pc(){return ql()?R.state!=="climb"?"Get on the rock first":et.fly?"Already in the air":!I.lf.hold||!I.rf.hold||I.lf.anim||I.rf.anim?"Both feet on holds to push off":I.lf.hold.type==="ground"&&I.rf.hold.type==="ground"?"Climb onto the rock first":"":"Nothing to jump to on this wall"}function k0(n=!et.on){if(!n){ar();return}if(Me.limbs==="hands"){Te("Your partner (on the feet) jumps","bad");return}if(!Xl.send&&!Ma())return;const e=pc();if(e){Te(e,"bad");return}Nt(null),R.clipMode=!1,ei.watch=null,et.on=!0,et.charging=!1,et.power=0,Sa(Gt);const t=F0(Gt.x,Gt.y);t?ca(t.x-t.from*Ht.side,Gt.y+.9):ca(Gt.x,Math.min(ze-.2,Gt.y+1.7)),Te(sn?"Tap the rock to aim · hold Jump, let go at the mark":"Aim with the arrows · hold Space, let go to jump","good")}function ar(){et.on=!1,et.charging=!1,fe.live=!1}function ca(n,e){Sa(Gt),Kn.set(n-Gt.x,e-Gt.y,0),Kn.length()>ti.range&&Kn.setLength(ti.range),Kn.y<.2&&(Kn.y=.2),fe.x=Gt.x+Kn.x,fe.y=Math.min(ze+.1,Gt.y+Kn.y),fe.point.set(fe.x,fe.y,Oe(fe.x,Math.min(fe.y,ze-.01))+.06),fe.live=!0,fe.ok=!0,fe.why=""}function _E(n,e,t){ca(fe.x+n*ti.aimSpeed*t,fe.y+e*ti.aimSpeed*t)}function ju(){et.on&&!et.charging&&(et.charging=!0,et.chargeT=0,et.power=0)}function B0(){return Sa(Gt),Math.min(1,Math.hypot(fe.x-Gt.x,fe.y-Gt.y)/ti.range)}function Ku(n=et.power){if(!et.on||!et.charging)return;et.charging=!1;const e=fe.x,t=fe.y;if(ar(),Xl.send){Xl.send(e,t,n);return}Zu(e,t,n)}function vE(n,e){let t=null,i=ti.catchR;for(const r of Dt){if(!ga(r)||r.type==="ground")continue;const s=Math.hypot(r.x-n,r.y-e);s<i&&(i=s,t=r)}return t}function z0(n){const e=n.use==="shared"||n.use==="match-hands",t=n.x<ge.P.x?"lh":"rh",i=t==="lh"?"rh":"lh",r=[];e&&r.push({lh:n,rh:n});for(const o of Dt)o!==n&&ga(o)&&o.type!=="ground"&&Math.hypot(o.x-n.x,o.y-n.y)<.55&&(i==="lh"?o.x<n.x:o.x>n.x)&&r.push({[t]:n,[i]:o});r.push({[t]:n});const s=ou.set(n.x,n.y-.95,vo(n.x,n.y-.95));for(const o of r){const a={};for(const c of Object.keys(o))a[c]=cn(o[c],c);const l=Hr(a,s);if(l.ok)return{map:o,P:l.P.clone()}}return null}function Zu(n,e,t){if(pc())return!1;Sa(Gt),Kn.set(n-Gt.x,e-Gt.y,0),Kn.lengthSq()<1e-6&&Kn.set(0,1,0),Kn.setLength(Math.max(0,Math.min(1,t))*ti.range);const i=Gt.x+Kn.x,r=Gt.y+Kn.y,s=vE(i,r),o=s?z0(s):null,a=o?o.P:new L(i,r-.6,vo(i,Math.min(r-.6,ze-.5)));for(const l of ut){const c=I[l];c.hold=null,c.anim=null,c.holdPos=null}return et.fly={t:0,dur:ti.flight,from:ge.P.clone(),to:a,hold:o?s:null,map:o?o.map:{}},R.started=!0,!0}const xE=()=>!!et.fly;function ME(n,e){if(et.charging){et.chargeT+=n;const s=et.chargeT/ti.swing%1;et.power=s<.5?s*2:2-s*2}et.on&&R.state!=="climb"&&ar();const t=et.fly;if(!t)return;t.t+=n;const i=Math.min(1,t.t/t.dur),r=ge.P.lerpVectors(t.from,t.to,i);r.y+=Math.sin(i*Math.PI)*.25,r.z+=Math.sin(i*Math.PI)*.2,wi(r,null,ft,!0);for(const s of ut){const o=I[s],a=Bi(s,ft),l=o.hand?ou.copy(a).add(Fp.set(o.side*.12,.55,.08)):ou.copy(a).add(Fp.set(o.side*.08,-.75+Math.sin(e*10+o.side)*.03,.12));o.eff.lerp(l,1-Math.exp(-n*12))}if(xa(r,null,!0),!(i<1)){if(et.fly=null,!t.hold){Vu("Missed the jump!");return}Ss(t.map,t.to);for(const s of["lh","rh"])t.map[s]&&(I[s].grip=Math.max(5,I[s].grip-ti.catchCost));pr("Caught it! Get your feet on","good")}}function yE(n){if(pc())return!1;Sa(Gt);const e=Math.hypot(n.x-Gt.x,n.y-Gt.y)/ti.range;return e>1?!1:Zu(n.x,n.y,e)}function SE(){ar(),et.fly=null}yu.push(SE);const bE={ledge:.3,top:1,bar:.3,jug:.3,horn:.25,rail:.2,edge:.15,chip:.1,pinch:.1,pocket:.05,sloper:-.05,crimp:-.1},Op=Lt>1?1.3:1.1;function pt(n){return I[n].hold}function mc(n,e){const t=I[n];t.anim=null,t.hold=e,t.holdPos=e?cn(e,n):null,t.holdPos&&t.eff.copy(t.holdPos)}function ds(){ge.P.copy(Hr(hr(),ge.P).P),wi(ge.P,hr(),ft)}function EE(){const n=ge.P;let e=0;for(const t of["lf","rf"]){const i=pt(t);i&&(e+=dt((n.y-i.y-.1)/.5,0,1)*ia[i.type].foot*.45)}return 1-Math.min(e*H0(),.9)}function H0(){return Lt>1?dt(1-Math.max(0,Pm(ge.P.x,ge.P.y))*1.1,.25,1):1}function G0(n,e){let t=ia[n.type].hand;return n.type==="sloper"&&n.y<ge.P.y+.75&&(t*=1.6),Math.max(Jt.holdMin,Jt.drain*e*t)}function wE(n){const e=n.lh<=n.rh?"lh":"rh",t=e==="lh"?"rh":"lh",i=pt(t);if(!pt(e)||!i||!(pt("lf")||pt("rf")))return!1;const r=(98-n[e])/Jt.freeRegen,s=G0(i,EE())*r;return n[t]-s<30?!1:(n[e]=98,n[t]-=s,!0)}function TE(n){const e=ge.P;let t=0;for(const r of["lf","rf"]){const s=pt(r);s&&(t+=dt((e.y-s.y-.1)/.5,0,1)*ia[s.type].foot*.45)}t=Math.min(t*H0(),.9);const i=["lh","rh"].filter(r=>pt(r));i.length||(t=1);for(const r of["lh","rh"]){const s=pt(r);if(!s){n[r]=Math.min(100,n[r]+Jt.freeRegen*Op);continue}n[r]-=G0(s,(1-t)/i.length)*Op}}function os(n,e,t=.12){const i=I[n],r=i.hold?i.hold.y:i.hand?ge.P.y:Lt>1?ge.P.y-1.2:0;if(uo&&uo.id===n&&uo.h===e||e===i.hold||e.y<r+t||e.y>r+1.3||e.type==="ground"||!ut.filter(o=>o!==n&&I[o].hold).some(o=>I[o].hand||xo.has(I[o].hold.type))||!i.hand&&!I.lh.hold&&!I.rh.hold)return!1;if(!i.hand&&!xo.has(e.type)){const o=Math.min(I.lh.hold?.y??99,I.rh.hold?.y??99);if(e.y>o-.25)return!1}return Gr(n,{point:e.pos,hold:e}).ok}function V0(){const n=Ju();return fa.set(n,(fa.get(n)??0)+1),AE()??W0()??CE()}function AE(){if(Lt<2)return null;const n=ge.P;for(const e of["lf","rf"]){if(pt(e)||I[e].anim)continue;const t=e==="lf"?-1:1,i=n.x+t*.15,r=n.y-.7,s=Dt.filter(o=>_a(o)&&o.type!=="ground"&&o.y<n.y-.2&&o.y>n.y-1.2&&Math.abs(o.x-i)<.65).sort((o,a)=>Math.abs(o.y-r)+Math.abs(o.x-i)-Math.abs(a.y-r)-Math.abs(a.x-i));for(const o of s)if(Gr(e,{point:o.pos.clone(),hold:o}).ok)return{id:e,h:o}}return null}const fa=new Map,Ju=()=>ut.map(n=>I[n].hold?.id??-1).join(",");function Yl(){fa.clear()}function RE(n){for(const e of ki){if(n>e.y-Ht.below-2.4&&n<=e.y+.3)return e.x+e.from*Ht.side;if(n>e.y+.3&&n<e.y+Ht.above)return e.x-e.from*Ht.side}return null}function W0(){const n=ge.P;let e=null;for(const t of ut){const i=I[t],r=i.hold,s=r?r.y:i.hand?n.y:0;for(const o of Dt){if(o.y<s+.12||o.y>s+1.3||!os(t,o))continue;const a=i.hand?n.y+.9-s:n.y-.5-s;let l=(o.y-s)*.6+a*.8+(bE[o.type]??0)-Math.abs(o.x-n.x-i.side*.2)*.5;const c=ki.length?RE(o.y):null;c!=null&&(l-=Math.max(0,Math.abs(o.x-c)-.4)*.9),(!e||l>e.sc)&&(e={id:t,h:o,sc:l})}}return e}const kp=Q();function CE(){const n=ut.map(t=>[I[t].hold,I[t].holdPos]);kp.copy(ge.P);let e=null;for(const t of ut){const i=I[t],r=i.hold,s=r?r.y:i.hand?ge.P.y:0;if(r)for(const o of Dt){if(o.y<s-.6||o.y>s+.12||Math.abs(o.x-r.x)>1||!os(t,o,-.6))continue;i.hold=o,i.holdPos=cn(o,t),ds();const a=(fa.get(Ju())??0)>=2?null:W0();if(a&&!(a.id===t&&a.h===r)){const l=a.h.y-(I[a.id].hold?.y??ge.P.y)-(s-o.y)*.5;(!e||l>e.sc)&&(e={id:t,h:o,sc:l})}i.hold=r,i.holdPos=n[ut.indexOf(t)][1],ge.P.copy(kp),wi(ge.P,hr(),ft)}}return e}const Fi=[];function Bp(n,e){const t=ge.P,i=n%2?1:-1,r=Math.max(pt("lh")?.y??t.y+.75,pt("rh")?.y??t.y+.75),s=["lf","rf"].filter(f=>pt(f)).sort((f,h)=>pt(f).y-pt(h).y)[0],o=s?pt(s).y:0,a=e?[r+.2,r+.05]:[r+.42,r+.3,r+.55,r+.2],l=[o+.45,o+.35,o+.6,o+.25,t.y-.55],c=!e&&t.y-o>.65&&n%3!==2?l.concat(a):a.concat(l);for(const f of c)for(const h of[.18,-.18,.36,-.36,0,.54,-.54]){if(f>ze-.35)continue;const d=_t(t.x+i*h,f,e?"jug":"edge",.15);if(!d)continue;if(ut.some(g=>os(g,d)))return Fi.push(+d.y.toFixed(1)),!0;tf()}if(Lt>1)for(let f=r+.1;f<=r+.8;f+=.1)for(const h of[.1,-.1,.3,-.3,.5,-.5,.7,-.7,.9,-.9]){if(f>ze-.35)continue;const d=_t(t.x+h,f,"jug",.15);if(d){if(ut.some(m=>os(m,d)))return Fi.push(+d.y.toFixed(1)),!0;tf()}}if(Lt>1)for(let f=o+.2;f<=t.y-.3;f+=.1)for(const h of[.2,-.2,.4,-.4,.6,-.6,.8,-.8]){const d=_t(t.x+h,f,"edge",.1);if(d){if(os("lf",d)||os("rf",d))return Fi.push(+d.y.toFixed(1)),!0;tf()}}return!1}function LE(n){if(!ql()||!pt("lf")||!pt("rf"))return!1;wi(ge.P,hr(),ft);const e=O0((ft.lSh.x+ft.rSh.x)/2,(ft.lSh.y+ft.rSh.y)/2);for(const t of e){const i=z0(t);if(i){for(const r of ut)mc(r,i.map[r]??null);ge.P.copy(i.P),ds();for(const r of["lh","rh"])i.map[r]&&(n[r]=Math.max(5,n[r]-ti.catchCost));return PE(),!0}}return!1}function PE(){for(const n of["lf","rf"]){if(pt(n))continue;const e=ge.P,t=n==="lf"?-1:1,i=Dt.filter(r=>_a(r)&&r.y<e.y-.25&&r.y>e.y-1.15&&Math.abs(r.x-(e.x+t*.15))<.6).sort((r,s)=>Math.abs(r.y-(e.y-.7))+Math.abs(r.x-(e.x+t*.15))-Math.abs(s.y-(e.y-.7))-Math.abs(s.x-(e.x+t*.15)));for(const r of i)if(Gr(n,{point:r.pos.clone(),hold:r}).ok){mc(n,r),ds();break}}}let uo=null;function DE(){const n=["lf","rf"].filter(e=>pt(e)).sort((e,t)=>pt(t).y-pt(e).y);for(const e of n){const t=pt(e),i=Dt.filter(r=>r!==t&&_a(r)&&r.type!=="ground"&&r.y<t.y-.2&&r.y>t.y-.9&&Math.abs(r.x-t.x)<1).sort((r,s)=>s.y-r.y);for(const r of i)if(os(e,r,-.9))return mc(e,r),ds(),uo={id:e,h:t},!0}return!1}function bf(){return ut.map(n=>`${n}:${pt(n)?pt(n).type+"@"+pt(n).x.toFixed(2)+","+pt(n).y.toFixed(2):"-"}`).join(" ")}function UE(n=60){const e=performance.now();Fi.length=0;let t=0,i={ok:!1,moves:0,helpers:0,ms:0,helperYs:Fi};for(let r=0;r<8&&(i=IE(n-t),t+=i.helpers,!(!i.ok||i.helpers===0));r++);return{...i,helpers:t,ms:performance.now()-e,helperYs:Fi}}function IE(n){const e=performance.now();xs("ground",void 0,Ei.x),ds(),Yl();const t={lh:100,rh:100};let i=0,r=0,s=Jt.chalkUses,o=0;for(uo=null;i<700;){if(pt("lh")?.type==="top"||pt("rh")?.type==="top")return{ok:!0,moves:i,helpers:r,ms:performance.now()-e,helperYs:Fi};const a=pt("lh"),l=pt("rh");if(a&&l&&a.type==="ledge"&&l.type==="ledge"&&pt("lf")?.type!=="ledge"){xs("ledge",a.y,(a.x+l.x)/2),ds(),s=Jt.chalkUses;continue}const c=V0();if(!c||(fa.get(Ju())??0)>3){if(Yl(),LE(t)){i++;continue}if(r>=n||!Bp(r,!1)){if(Lt>1&&o<4&&DE()){o++,i++;continue}return{ok:!1,moves:i,helpers:r,ms:performance.now()-e,helperYs:Fi,stuckAt:ge.P.y,stance:bf()}}r++;continue}mc(c.id,c.h),ds(),i++,I[c.id].hand&&(uo=null),TE(t);for(let f=0;f<2&&Math.min(t.lh,t.rh)<75&&wE(t);f++);if(Math.min(t.lh,t.rh)<40&&s>0&&(s--,t.lh=Math.min(100,t.lh+Jt.chalkBoost),t.rh=Math.min(100,t.rh+Jt.chalkBoost)),Math.min(t.lh,t.rh)<=(Lt>1?20:5)){if(r>=n)return{ok:!1,moves:i,helpers:r,ms:performance.now()-e,helperYs:Fi,stuckAt:ge.P.y,stance:bf()};Bp(r,!0),r++,t.lh=t.rh=60}}return{ok:!1,moves:i,helpers:r,ms:performance.now()-e,helperYs:Fi,stuckAt:ge.P.y,stance:bf()}}const Yn=n=>document.getElementById(n);function zp(n,e,t,i,r,s){const o=Yn(n);o.addEventListener("pointerdown",l=>{l.preventDefault(),e()?i():t()});const a=()=>{s()&&r()};o.addEventListener("pointerup",a),o.addEventListener("pointerleave",a),o.addEventListener("pointercancel",a),o.addEventListener("contextmenu",l=>l.preventDefault())}function NE(){Yn("btnThrow").style.display=qf()?"":"none",Yn("btnJump").style.display=ql()?"":"none",Yn("moveRow").style.display=qf()||ql()?"":"none",zp("btnThrow",()=>xe.on,()=>{ar(),Tu(!0)},Au,()=>Ru(),()=>xe.charging),zp("btnJump",()=>et.on,()=>{or(),k0(!0)},ju,()=>Ku(),()=>et.charging)}function FE(){const n=xe.on,e=et.on,t=R.state==="climb"&&(n||e);if(Yn("power").classList.toggle("hidden",!t),Yn("btnThrow").classList.toggle("active",n),Yn("btnJump").classList.toggle("active",e),Yn("throwTxt").textContent=xe.wait>0?`Rope ${Math.ceil(xe.wait)} s`:n?sn?"Hold · throw":"Throwing":"Throw rope",Yn("jumpTxt").textContent=e?sn?"Hold · jump":"Jumping":"Jump",!t)return;const r=n?xe.power:et.power,s=n?$m():B0();Yn("powerFill").style.width=(r*100).toFixed(1)+"%",Yn("powerTick").style.left=(s*100).toFixed(1)+"%",Yn("powerLbl").textContent=n?"THROW":"JUMP";const o=n?xe.charging:et.charging,a=Yn("hint");a.classList.remove("warn"),a.textContent=o?"Let go when the bar reaches the mark":sn?`Tap the rock to aim · hold ${n?"Throw":"Jump"}, let go at the mark`:"Arrows aim · hold Space, let go at the mark · Esc stops",a.style.opacity="1"}DS();e1();U1();const Qu=Rr.map(n=>(Ei.x=n,UE())),OE=Qu[0];Qu.forEach((n,e)=>{n.ok||console.warn(`Route check failed (lane ${e})`,Fr,n)});Ei.x=Rr[0];Yl();h1();M1();gb();Yb();Gb();bb();ub();Db();C1();NE();ab();Xu();b0()&&(Cl.matches&&!E0()?document.getElementById("btnStart").textContent="Resume":(document.getElementById("title").classList.add("hidden"),Xm(),R.state="climb",T0()&&setTimeout(()=>Te("Welcome back! Carry on from where you left off","good"),300)));addEventListener("pagehide",w0);xa(ge.P,hr());function kE(){if(R.state!=="climb")return null;for(const n of ut)if(I[n].anim)return I[n].anim.toPos;return ct.live||ct.flash>0?ct.point:R.selected?I[R.selected].eff:null}const BE=new hS;let Hp=0;function X0(){const n=Math.min(BE.getDelta(),.05);Hp+=n;const e=Hp,t=!vs.on&&(yb()||A1());if(!t){k1(n);const i=xE();ME(n,e),R.state==="climb"?(R.started&&(R.time+=n),i||Np(n,e)):R.state==="mantle"?(R.time+=n,iE(n)):R.state==="falling"?(R.time+=n,Zb(n)):R.state==="topout"?P1(n,e):Np(n,e)}y1(lt,kE(),R.state==="falling"),sb(n);{const i=tb();_1(i.leader.clone(),i.team)}cb(n,e),t||(Hb(),db(n)),xb(n,e),lE(n),IS(n,e),$b(n),FE(),Ab(),Ib(n),Ti.render(Qe,Wt),requestAnimationFrame(X0)}X0();window.__game={markers:Mb,camera:Wt,renderer:Ti,scene:Qe,room:O,ctrl:Me,game:R,kbAim:Z,preview:ct,limbs:I,spine:so,route:Fr,routeCheck:OE,routeChecks:Qu,laneStarts:Rr,botMove:V0,resetBotMemory:Yl,level:Ne,hooks:Mo,throwAtFeature:F1,throwBlocked:Ym,inThrowReach:O1,throwSt:xe,jumpToHold:yE,jumpTargets:O0,jumpBlocked:pc,jumpSt:et,jump:{aim:ca,charge:ju,release:Ku,ideal:B0},holds:Dt,body:ge,pose:lt,bolts:Bt,cam:Ve,select:Nt,tryMove:Yu,evaluatePlacement:Gr,useRule:N0,rockHit:Br,placeAt:P0,chalkUp:su,letGo:Wl,toggleClipMode:Xo,placeClip:$u,evaluateClip:hc,standingOn:Ni,walk:Wu,startFall:Vu,standOn:xs,findStanceNear:cE,setStance:Ss,contactPos:cn,surf:Oe,clearOfRock:Di};
