(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Br="174",Yi={ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,xl=1,Sd=2,ah=1,rh=2,Fn=3,Jn=0,Ze=1,Ke=2,jn=0,qi=1,vl=2,yl=3,Ml=4,bd=5,pi=100,wd=101,Ed=102,Td=103,Ad=104,Cd=200,Pd=201,Rd=202,Ld=203,Wa=204,Xa=205,Id=206,Fd=207,Dd=208,kd=209,Nd=210,Ud=211,Od=212,Bd=213,zd=214,$a=0,Ya=1,qa=2,es=3,ja=4,Ka=5,Za=6,Ja=7,lh=0,Gd=1,Hd=2,Kn=0,Vd=1,Wd=2,Xd=3,ch=4,$d=5,Yd=6,qd=7,hh=300,ns=301,is=302,Qa=303,tr=304,zo=306,er=1e3,mi=1001,nr=1002,xn=1003,jd=1004,Vs=1005,sn=1006,Ko=1007,gi=1008,Un=1009,dh=1010,uh=1011,Cs=1012,zr=1013,_i=1014,Dn=1015,Ds=1016,Gr=1017,Hr=1018,ss=1020,ph=35902,fh=1021,mh=1022,_n=1023,gh=1024,_h=1025,ji=1026,os=1027,xh=1028,Vr=1029,vh=1030,Wr=1031,Xr=1033,bo=33776,wo=33777,Eo=33778,To=33779,ir=35840,sr=35841,or=35842,ar=35843,rr=36196,lr=37492,cr=37496,hr=37808,dr=37809,ur=37810,pr=37811,fr=37812,mr=37813,gr=37814,_r=37815,xr=37816,vr=37817,yr=37818,Mr=37819,Sr=37820,br=37821,Ao=36492,wr=36494,Er=36495,yh=36283,Tr=36284,Ar=36285,Cr=36286,Kd=3200,Zd=3201,Mh=0,Jd=1,qn="",pe="srgb",as="srgb-linear",Ro="linear",he="srgb",wi=7680,Sl=519,Qd=512,tu=513,eu=514,Sh=515,nu=516,iu=517,su=518,ou=519,Pr=35044,bl="300 es",kn=2e3,Lo=2001;class Mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Co=Math.PI/180,Rr=180/Math.PI;function Zn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[s&255]+Ne[s>>8&255]+Ne[s>>16&255]+Ne[s>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function au(s,t){return(s%t+t)%t}function Zo(s,t,e){return(1-e)*s+e*t}function bn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ru={DEG2RAD:Co};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*i+t.x,this.y=o*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,o,a,r,l,h){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,l,h)}set(t,e,n,i,o,a,r,l,h){const c=this.elements;return c[0]=t,c[1]=i,c[2]=r,c[3]=e,c[4]=o,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],h=n[1],c=n[4],d=n[7],p=n[2],u=n[5],g=n[8],_=i[0],m=i[3],f=i[6],M=i[1],S=i[4],x=i[7],y=i[2],E=i[5],P=i[8];return o[0]=a*_+r*M+l*y,o[3]=a*m+r*S+l*E,o[6]=a*f+r*x+l*P,o[1]=h*_+c*M+d*y,o[4]=h*m+c*S+d*E,o[7]=h*f+c*x+d*P,o[2]=p*_+u*M+g*y,o[5]=p*m+u*S+g*E,o[8]=p*f+u*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*r*h-n*o*c+n*r*l+i*o*h-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],d=c*a-r*h,p=r*l-c*o,u=h*o-a*l,g=e*d+n*p+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*h-c*n)*_,t[2]=(r*n-i*a)*_,t[3]=p*_,t[4]=(c*e-i*l)*_,t[5]=(i*o-r*e)*_,t[6]=u*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,a,r){const l=Math.cos(o),h=Math.sin(o);return this.set(n*l,n*h,-n*(l*a+h*r)+a+t,-i*h,i*l,-i*(-h*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jo=new Kt;function bh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lu(){const s=Ps("canvas");return s.style.display="block",s}const wl={};function di(s){s in wl||(wl[s]=!0,console.warn(s))}function cu(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function hu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function du(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const El=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){const s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(i,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===he&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?Ro:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,a){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:he,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),s}const ae=uu();function Nn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ki(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ei;class pu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ei===void 0&&(Ei=Ps("canvas")),Ei.width=t.width,Ei.height=t.height;const n=Ei.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ei}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ps("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=Nn(o[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fu=0;class $r{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push(Qo(i[a].image)):o.push(Qo(i[a]))}else o=Qo(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Qo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mu=0;class Oe extends Mi{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=mi,i=mi,o=sn,a=gi,r=_n,l=Un,h=Oe.DEFAULT_ANISOTROPY,c=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Zn(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=h,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=hh;Oe.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,h=l[0],c=l[4],d=l[8],p=l[1],u=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(c-p)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+p)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(h+1)/2,x=(u+1)/2,y=(f+1)/2,E=(c+p)/4,P=(d+_)/4,A=(g+m)/4;return S>x&&S>y?S<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(S),i=E/n,o=P/n):x>y?x<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(x),n=E/i,o=A/i):y<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(y),n=P/o,i=A/o),this.set(n,i,o,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(p-c)*(p-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(p-c)/M,this.w=Math.acos((h+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gu extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Oe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends gu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wh extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _u extends Oe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,a,r){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3];const p=o[a+0],u=o[a+1],g=o[a+2],_=o[a+3];if(r===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(r===1){t[e+0]=p,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==p||h!==u||c!==g){let m=1-r;const f=l*p+h*u+c*g+d*_,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const y=Math.sqrt(S),E=Math.atan2(y,f*M);m=Math.sin(m*E)/y,r=Math.sin(r*E)/y}const x=r*M;if(l=l*m+p*x,h=h*m+u*x,c=c*m+g*x,d=d*m+_*x,m===1-r){const y=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=y,h*=y,c*=y,d*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,a){const r=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=o[a],p=o[a+1],u=o[a+2],g=o[a+3];return t[e]=r*g+c*d+l*u-h*p,t[e+1]=l*g+c*p+h*d-r*u,t[e+2]=h*g+c*u+r*p-l*d,t[e+3]=c*g-r*d-l*p-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,h=r(n/2),c=r(i/2),d=r(o/2),p=l(n/2),u=l(i/2),g=l(o/2);switch(a){case"XYZ":this._x=p*c*d+h*u*g,this._y=h*u*d-p*c*g,this._z=h*c*g+p*u*d,this._w=h*c*d-p*u*g;break;case"YXZ":this._x=p*c*d+h*u*g,this._y=h*u*d-p*c*g,this._z=h*c*g-p*u*d,this._w=h*c*d+p*u*g;break;case"ZXY":this._x=p*c*d-h*u*g,this._y=h*u*d+p*c*g,this._z=h*c*g+p*u*d,this._w=h*c*d-p*u*g;break;case"ZYX":this._x=p*c*d-h*u*g,this._y=h*u*d+p*c*g,this._z=h*c*g-p*u*d,this._w=h*c*d+p*u*g;break;case"YZX":this._x=p*c*d+h*u*g,this._y=h*u*d+p*c*g,this._z=h*c*g-p*u*d,this._w=h*c*d-p*u*g;break;case"XZY":this._x=p*c*d-h*u*g,this._y=h*u*d-p*c*g,this._z=h*c*g+p*u*d,this._w=h*c*d+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],a=e[1],r=e[5],l=e[9],h=e[2],c=e[6],d=e[10],p=n+r+d;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-l)*u,this._y=(o-h)*u,this._z=(a-i)*u}else if(n>r&&n>d){const u=2*Math.sqrt(1+n-r-d);this._w=(c-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(o+h)/u}else if(r>d){const u=2*Math.sqrt(1+r-n-d);this._w=(o-h)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+c)/u}else{const u=2*Math.sqrt(1+d-n-r);this._w=(a-i)/u,this._x=(o+h)/u,this._y=(l+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,a=t._w,r=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*r+i*h-o*l,this._y=i*c+a*l+o*r-n*h,this._z=o*c+a*h+n*l-i*r,this._w=a*c-n*r-i*l-o*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,r),d=Math.sin((1-e)*c)/h,p=Math.sin(e*c)/h;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=i*d+this._y*p,this._z=o*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,a=t.y,r=t.z,l=t.w,h=2*(a*i-r*n),c=2*(r*e-o*i),d=2*(o*n-a*e);return this.x=e+l*h+a*d-r*c,this.y=n+l*c+r*h-o*d,this.z=i+l*d+o*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=i*l-o*r,this.y=o*a-n*l,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ta.copy(this).projectOnVector(t),this.sub(ta)}reflect(t){return this.sub(ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ta=new R,Al=new Qn;class ks{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(o,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(t.matrixWorld),this.union(Ws)}const i=t.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(us),Xs.subVectors(this.max,us),Ti.subVectors(t.a,us),Ai.subVectors(t.b,us),Ci.subVectors(t.c,us),Gn.subVectors(Ai,Ti),Hn.subVectors(Ci,Ai),oi.subVectors(Ti,Ci);let e=[0,-Gn.z,Gn.y,0,-Hn.z,Hn.y,0,-oi.z,oi.y,Gn.z,0,-Gn.x,Hn.z,0,-Hn.x,oi.z,0,-oi.x,-Gn.y,Gn.x,0,-Hn.y,Hn.x,0,-oi.y,oi.x,0];return!ea(e,Ti,Ai,Ci,Xs)||(e=[1,0,0,0,1,0,0,0,1],!ea(e,Ti,Ai,Ci,Xs))?!1:($s.crossVectors(Gn,Hn),e=[$s.x,$s.y,$s.z],ea(e,Ti,Ai,Ci,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new R,new R,new R,new R,new R,new R,new R,new R],pn=new R,Ws=new ks,Ti=new R,Ai=new R,Ci=new R,Gn=new R,Hn=new R,oi=new R,us=new R,Xs=new R,$s=new R,ai=new R;function ea(s,t,e,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){ai.fromArray(s,o);const r=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),l=t.dot(ai),h=e.dot(ai),c=n.dot(ai);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>r)return!1}return!0}const xu=new ks,ps=new R,na=new R;class Ns{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xu.setFromPoints(t).getCenter(n);let i=0;for(let o=0,a=t.length;o<a;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);const e=ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(na)),this.expandByPoint(ps.copy(t.center).sub(na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new R,ia=new R,Ys=new R,Vn=new R,sa=new R,qs=new R,oa=new R;class Us{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ia.copy(t).add(e).multiplyScalar(.5),Ys.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(ia);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Ys),r=Vn.dot(this.direction),l=-Vn.dot(Ys),h=Vn.lengthSq(),c=Math.abs(1-a*a);let d,p,u,g;if(c>0)if(d=a*l-r,p=a*r-l,g=o*c,d>=0)if(p>=-g)if(p<=g){const _=1/c;d*=_,p*=_,u=d*(d+a*p+2*r)+p*(a*d+p+2*l)+h}else p=o,d=Math.max(0,-(a*p+r)),u=-d*d+p*(p+2*l)+h;else p=-o,d=Math.max(0,-(a*p+r)),u=-d*d+p*(p+2*l)+h;else p<=-g?(d=Math.max(0,-(-a*o+r)),p=d>0?-o:Math.min(Math.max(-o,-l),o),u=-d*d+p*(p+2*l)+h):p<=g?(d=0,p=Math.min(Math.max(-o,-l),o),u=p*(p+2*l)+h):(d=Math.max(0,-(a*o+r)),p=d>0?o:Math.min(Math.max(-o,-l),o),u=-d*d+p*(p+2*l)+h);else p=a>0?-o:o,d=Math.max(0,-(a*p+r)),u=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ia).addScaledVector(Ys,p),u}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,o=t.radius*t.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,a,r,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,i=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,i=(t.min.x-p.x)*h),c>=0?(o=(t.min.y-p.y)*c,a=(t.max.y-p.y)*c):(o=(t.max.y-p.y)*c,a=(t.min.y-p.y)*c),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),d>=0?(r=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(r=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,o){sa.subVectors(e,t),qs.subVectors(n,t),oa.crossVectors(sa,qs);let a=this.direction.dot(oa),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Vn.subVectors(this.origin,t);const l=r*this.direction.dot(qs.crossVectors(Vn,qs));if(l<0)return null;const h=r*this.direction.dot(sa.cross(Vn));if(h<0||l+h>a)return null;const c=-r*Vn.dot(oa);return c<0?null:this.at(c/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,i,o,a,r,l,h,c,d,p,u,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,l,h,c,d,p,u,g,_,m)}set(t,e,n,i,o,a,r,l,h,c,d,p,u,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=o,f[5]=a,f[9]=r,f[13]=l,f[2]=h,f[6]=c,f[10]=d,f[14]=p,f[3]=u,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),o=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const p=a*c,u=a*d,g=r*c,_=r*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=u+g*h,e[5]=p-_*h,e[9]=-r*l,e[2]=_-p*h,e[6]=g+u*h,e[10]=a*l}else if(t.order==="YXZ"){const p=l*c,u=l*d,g=h*c,_=h*d;e[0]=p+_*r,e[4]=g*r-u,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-r,e[2]=u*r-g,e[6]=_+p*r,e[10]=a*l}else if(t.order==="ZXY"){const p=l*c,u=l*d,g=h*c,_=h*d;e[0]=p-_*r,e[4]=-a*d,e[8]=g+u*r,e[1]=u+g*r,e[5]=a*c,e[9]=_-p*r,e[2]=-a*h,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const p=a*c,u=a*d,g=r*c,_=r*d;e[0]=l*c,e[4]=g*h-u,e[8]=p*h+_,e[1]=l*d,e[5]=_*h+p,e[9]=u*h-g,e[2]=-h,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,u=a*h,g=r*l,_=r*h;e[0]=l*c,e[4]=_-p*d,e[8]=g*d+u,e[1]=d,e[5]=a*c,e[9]=-r*c,e[2]=-h*c,e[6]=u*d+g,e[10]=p-_*d}else if(t.order==="XZY"){const p=a*l,u=a*h,g=r*l,_=r*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=p*d+_,e[5]=a*c,e[9]=u*d-g,e[2]=g*d-u,e[6]=r*c,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,yu)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Wn.crossVectors(n,Qe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Wn.crossVectors(n,Qe)),Wn.normalize(),js.crossVectors(Qe,Wn),i[0]=Wn.x,i[4]=js.x,i[8]=Qe.x,i[1]=Wn.y,i[5]=js.y,i[9]=Qe.y,i[2]=Wn.z,i[6]=js.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],h=n[12],c=n[1],d=n[5],p=n[9],u=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],S=n[7],x=n[11],y=n[15],E=i[0],P=i[4],A=i[8],b=i[12],v=i[1],T=i[5],D=i[9],O=i[13],V=i[2],U=i[6],k=i[10],z=i[14],B=i[3],K=i[7],Q=i[11],pt=i[15];return o[0]=a*E+r*v+l*V+h*B,o[4]=a*P+r*T+l*U+h*K,o[8]=a*A+r*D+l*k+h*Q,o[12]=a*b+r*O+l*z+h*pt,o[1]=c*E+d*v+p*V+u*B,o[5]=c*P+d*T+p*U+u*K,o[9]=c*A+d*D+p*k+u*Q,o[13]=c*b+d*O+p*z+u*pt,o[2]=g*E+_*v+m*V+f*B,o[6]=g*P+_*T+m*U+f*K,o[10]=g*A+_*D+m*k+f*Q,o[14]=g*b+_*O+m*z+f*pt,o[3]=M*E+S*v+x*V+y*B,o[7]=M*P+S*T+x*U+y*K,o[11]=M*A+S*D+x*k+y*Q,o[15]=M*b+S*O+x*z+y*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],a=t[1],r=t[5],l=t[9],h=t[13],c=t[2],d=t[6],p=t[10],u=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+o*l*d-i*h*d-o*r*p+n*h*p+i*r*u-n*l*u)+_*(+e*l*u-e*h*p+o*a*p-i*a*u+i*h*c-o*l*c)+m*(+e*h*d-e*r*u-o*a*d+n*a*u+o*r*c-n*h*c)+f*(-i*r*c-e*l*d+e*r*p+i*a*d-n*a*p+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],h=t[7],c=t[8],d=t[9],p=t[10],u=t[11],g=t[12],_=t[13],m=t[14],f=t[15],M=d*m*h-_*p*h+_*l*u-r*m*u-d*l*f+r*p*f,S=g*p*h-c*m*h-g*l*u+a*m*u+c*l*f-a*p*f,x=c*_*h-g*d*h+g*r*u-a*_*u-c*r*f+a*d*f,y=g*d*l-c*_*l-g*r*p+a*_*p+c*r*m-a*d*m,E=e*M+n*S+i*x+o*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/E;return t[0]=M*P,t[1]=(_*p*o-d*m*o-_*i*u+n*m*u+d*i*f-n*p*f)*P,t[2]=(r*m*o-_*l*o+_*i*h-n*m*h-r*i*f+n*l*f)*P,t[3]=(d*l*o-r*p*o-d*i*h+n*p*h+r*i*u-n*l*u)*P,t[4]=S*P,t[5]=(c*m*o-g*p*o+g*i*u-e*m*u-c*i*f+e*p*f)*P,t[6]=(g*l*o-a*m*o-g*i*h+e*m*h+a*i*f-e*l*f)*P,t[7]=(a*p*o-c*l*o+c*i*h-e*p*h-a*i*u+e*l*u)*P,t[8]=x*P,t[9]=(g*d*o-c*_*o-g*n*u+e*_*u+c*n*f-e*d*f)*P,t[10]=(a*_*o-g*r*o+g*n*h-e*_*h-a*n*f+e*r*f)*P,t[11]=(c*r*o-a*d*o-c*n*h+e*d*h+a*n*u-e*r*u)*P,t[12]=y*P,t[13]=(c*_*i-g*d*i+g*n*p-e*_*p-c*n*m+e*d*m)*P,t[14]=(g*r*i-a*_*i-g*n*l+e*_*l+a*n*m-e*r*m)*P,t[15]=(a*d*i-c*r*i+c*n*l-e*d*l-a*n*p+e*r*p)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,h=o*a,c=o*r;return this.set(h*a+n,h*r-i*l,h*l+i*r,0,h*r+i*l,c*r+n,c*l-i*a,0,h*l-i*r,c*l+i*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,a){return this.set(1,n,o,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,h=o+o,c=a+a,d=r+r,p=o*h,u=o*c,g=o*d,_=a*c,m=a*d,f=r*d,M=l*h,S=l*c,x=l*d,y=n.x,E=n.y,P=n.z;return i[0]=(1-(_+f))*y,i[1]=(u+x)*y,i[2]=(g-S)*y,i[3]=0,i[4]=(u-x)*E,i[5]=(1-(p+f))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+S)*P,i[9]=(m-M)*P,i[10]=(1-(p+_))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Pi.set(i[0],i[1],i[2]).length();const a=Pi.set(i[4],i[5],i[6]).length(),r=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);const h=1/o,c=1/a,d=1/r;return fn.elements[0]*=h,fn.elements[1]*=h,fn.elements[2]*=h,fn.elements[4]*=c,fn.elements[5]*=c,fn.elements[6]*=c,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,e.setFromRotationMatrix(fn),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,i,o,a,r=kn){const l=this.elements,h=2*o/(e-t),c=2*o/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let u,g;if(r===kn)u=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Lo)u=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,a,r=kn){const l=this.elements,h=1/(e-t),c=1/(n-i),d=1/(a-o),p=(e+t)*h,u=(n+i)*c;let g,_;if(r===kn)g=(a+o)*d,_=-2*d;else if(r===Lo)g=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new R,fn=new me,vu=new R(0,0,0),yu=new R(1,1,1),Wn=new R,js=new R,Qe=new R,Cl=new me,Pl=new Qn;class yn{constructor(t=0,e=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],a=i[4],r=i[8],l=i[1],h=i[5],c=i[9],d=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-te(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Yr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mu=0;const Rl=new R,Ri=new Qn,Pn=new me,Ks=new R,fs=new R,Su=new R,bu=new Qn,Ll=new R(1,0,0),Il=new R(0,1,0),Fl=new R(0,0,1),Dl={type:"added"},wu={type:"removed"},Li={type:"childadded",child:null},aa={type:"childremoved",child:null};class Ae extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new R,e=new yn,n=new Qn,i=new R(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new Kt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(t,e){return Ri.setFromAxisAngle(t,e),this.quaternion.premultiply(Ri),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ks.copy(t):Ks.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(fs,Ks,this.up):Pn.lookAt(Ks,fs,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ri.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ri.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dl),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),aa.child=t,this.dispatchEvent(aa),aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dl),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,t,Su),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,h=this.material.length;l<h;l++)r.push(o(t.materials,this.material[l]));i.material=r}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),p=a(t.skeletons),u=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(r){const l=[];for(const h in r){const c=r[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new R(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new R,Rn=new R,ra=new R,Ln=new R,Ii=new R,Fi=new R,kl=new R,la=new R,ca=new R,ha=new R,da=new fe,ua=new fe,pa=new fe;class hn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){mn.subVectors(i,e),Rn.subVectors(n,e),ra.subVectors(t,e);const a=mn.dot(mn),r=mn.dot(Rn),l=mn.dot(ra),h=Rn.dot(Rn),c=Rn.dot(ra),d=a*h-r*r;if(d===0)return o.set(0,0,0),null;const p=1/d,u=(h*l-r*c)*p,g=(a*c-r*l)*p;return o.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,o,a,r,l){return this.getBarycoord(t,e,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(r,Ln.z),l)}static getInterpolatedAttribute(t,e,n,i,o,a){return da.setScalar(0),ua.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,n),pa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(da,o.x),a.addScaledVector(ua,o.y),a.addScaledVector(pa,o.z),a}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Rn.subVectors(t,e),mn.cross(Rn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),mn.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let a,r;Ii.subVectors(i,n),Fi.subVectors(o,n),la.subVectors(t,n);const l=Ii.dot(la),h=Fi.dot(la);if(l<=0&&h<=0)return e.copy(n);ca.subVectors(t,i);const c=Ii.dot(ca),d=Fi.dot(ca);if(c>=0&&d<=c)return e.copy(i);const p=l*d-c*h;if(p<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Ii,a);ha.subVectors(t,o);const u=Ii.dot(ha),g=Fi.dot(ha);if(g>=0&&u<=g)return e.copy(o);const _=u*h-l*g;if(_<=0&&h>=0&&g<=0)return r=h/(h-g),e.copy(n).addScaledVector(Fi,r);const m=c*g-u*d;if(m<=0&&d-c>=0&&u-g>=0)return kl.subVectors(o,i),r=(d-c)/(d-c+(u-g)),e.copy(i).addScaledVector(kl,r);const f=1/(m+_+p);return a=_*f,r=p*f,e.copy(n).addScaledVector(Ii,a).addScaledVector(Fi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function fa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=au(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=fa(a,o,t+1/3),this.g=fa(a,o,t),this.b=fa(a,o,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=pe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return ae.fromWorkingColorSpace(Ue.copy(this),t),Math.round(te(Ue.r*255,0,255))*65536+Math.round(te(Ue.g*255,0,255))*256+Math.round(te(Ue.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,o=Ue.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let l,h;const c=(r+a)/2;if(r===a)l=0,h=0;else{const d=a-r;switch(h=c<=.5?d/(a+r):d/(2-a-r),a){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=pe){ae.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Zs);const n=Zo(Xn.h,Zs.h,e),i=Zo(Xn.s,Zs.s,e),o=Zo(Xn.l,Zs.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Bt;Bt.NAMES=Eh;let Eu=0;class ei extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=qi,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Xa&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=i(t.textures),a=i(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qt extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new R,Js=new Ft;let Tu=0;class vn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pr,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pr&&(t.usage=this.usage),t}}class Th extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ah extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Au=0;const rn=new me,ma=new Ae,Di=new R,tn=new ks,ms=new ks,Ie=new R;class Ce extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bh(t)?Ah:Th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Kt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ma.lookAt(t),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];tn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];ms.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(tn.min,ms.min),tn.expandByPoint(Ie),Ie.addVectors(tn.max,ms.max),tn.expandByPoint(Ie)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(n);let i=0;for(let o=0,a=t.count;o<a;o++)Ie.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let h=0,c=r.count;h<c;h++)Ie.fromBufferAttribute(r,h),l&&(Di.fromBufferAttribute(t,h),Ie.add(Di)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<n.count;A++)r[A]=new R,l[A]=new R;const h=new R,c=new R,d=new R,p=new Ft,u=new Ft,g=new Ft,_=new R,m=new R;function f(A,b,v){h.fromBufferAttribute(n,A),c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,v),p.fromBufferAttribute(o,A),u.fromBufferAttribute(o,b),g.fromBufferAttribute(o,v),c.sub(h),d.sub(h),u.sub(p),g.sub(p);const T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(T),m.copy(d).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(T),r[A].add(_),r[b].add(_),r[v].add(_),l[A].add(m),l[b].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){const v=M[A],T=v.start,D=v.count;for(let O=T,V=T+D;O<V;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new R,x=new R,y=new R,E=new R;function P(A){y.fromBufferAttribute(i,A),E.copy(y);const b=r[A];S.copy(b),S.sub(y.multiplyScalar(y.dot(b))).normalize(),x.crossVectors(E,b);const T=x.dot(l[A])<0?-1:1;a.setXYZW(A,S.x,S.y,S.z,T)}for(let A=0,b=M.length;A<b;++A){const v=M[A],T=v.start,D=v.count;for(let O=T,V=T+D;O<V;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);const i=new R,o=new R,a=new R,r=new R,l=new R,h=new R,c=new R,d=new R;if(t)for(let p=0,u=t.count;p<u;p+=3){const g=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,o),d.subVectors(i,o),c.cross(d),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),r.add(c),l.add(c),h.add(c),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),o.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),c.subVectors(a,o),d.subVectors(i,o),c.cross(d),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(r,l){const h=r.array,c=r.itemSize,d=r.normalized,p=new h.constructor(l.length*c);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){r.isInterleavedBufferAttribute?u=l[_]*r.data.stride+r.offset:u=l[_]*c;for(let f=0;f<c;f++)p[g++]=h[u++]}return new vn(p,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],h=t(l,n);e.setAttribute(r,h)}const o=this.morphAttributes;for(const r in o){const l=[],h=o[r];for(let c=0,d=h.length;c<d;c++){const p=h[c],u=t(p,n);l.push(u)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const h=a[r];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,p=h.length;d<p;d++){const u=h[d];c.push(u.toJSON(t.data))}c.length>0&&(i[l]=c,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const c=i[h];this.setAttribute(h,c.clone(e))}const o=t.morphAttributes;for(const h in o){const c=[],d=o[h];for(let p=0,u=d.length;p<u;p++)c.push(d[p].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new me,ri=new Us,Qs=new Ns,Ul=new R,to=new R,eo=new R,no=new R,ga=new R,io=new R,Ol=new R,so=new R;class N extends Ae{constructor(t=new Ce,e=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(o&&r){io.set(0,0,0);for(let l=0,h=o.length;l<h;l++){const c=r[l],d=o[l];c!==0&&(ga.fromBufferAttribute(d,t),a?io.addScaledVector(ga,c):io.addScaledVector(ga.sub(e),c))}e.add(io)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(o),ri.copy(t.ray).recast(t.near),!(Qs.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Qs,Ul)===null||ri.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Nl.copy(o).invert(),ri.copy(t.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let i;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,h=o.attributes.uv,c=o.attributes.uv1,d=o.attributes.normal,p=o.groups,u=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=a[m.materialIndex],M=Math.max(m.start,u.start),S=Math.min(r.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,y=S;x<y;x+=3){const E=r.getX(x),P=r.getX(x+1),A=r.getX(x+2);i=oo(this,f,t,n,h,c,d,E,P,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(r.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const M=r.getX(m),S=r.getX(m+1),x=r.getX(m+2);i=oo(this,a,t,n,h,c,d,M,S,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],f=a[m.materialIndex],M=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=M,y=S;x<y;x+=3){const E=x,P=x+1,A=x+2;i=oo(this,f,t,n,h,c,d,E,P,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,f=_;m<f;m+=3){const M=m,S=m+1,x=m+2;i=oo(this,a,t,n,h,c,d,M,S,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Cu(s,t,e,n,i,o,a,r){let l;if(t.side===Ze?l=n.intersectTriangle(a,o,i,!0,r):l=n.intersectTriangle(i,o,a,t.side===Jn,r),l===null)return null;so.copy(r),so.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(so);return h<e.near||h>e.far?null:{distance:h,point:so.clone(),object:s}}function oo(s,t,e,n,i,o,a,r,l,h){s.getVertexPosition(r,to),s.getVertexPosition(l,eo),s.getVertexPosition(h,no);const c=Cu(s,t,e,n,to,eo,no,Ol);if(c){const d=new R;hn.getBarycoord(Ol,to,eo,no,d),i&&(c.uv=hn.getInterpolatedAttribute(i,r,l,h,d,new Ft)),o&&(c.uv1=hn.getInterpolatedAttribute(o,r,l,h,d,new Ft)),a&&(c.normal=hn.getInterpolatedAttribute(a,r,l,h,d,new R),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const p={a:r,b:l,c:h,normal:new R,materialIndex:0};hn.getNormal(to,eo,no,p.normal),c.face=p,c.barycoord=d}return c}class J extends Ce{constructor(t=1,e=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const l=[],h=[],c=[],d=[];let p=0,u=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(d,2));function g(_,m,f,M,S,x,y,E,P,A,b){const v=x/P,T=y/A,D=x/2,O=y/2,V=E/2,U=P+1,k=A+1;let z=0,B=0;const K=new R;for(let Q=0;Q<k;Q++){const pt=Q*T-O;for(let Lt=0;Lt<U;Lt++){const Ht=Lt*v-D;K[_]=Ht*M,K[m]=pt*S,K[f]=V,h.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[f]=E>0?1:-1,c.push(K.x,K.y,K.z),d.push(Lt/P),d.push(1-Q/A),z+=1}}for(let Q=0;Q<A;Q++)for(let pt=0;pt<P;pt++){const Lt=p+pt+U*Q,Ht=p+pt+U*(Q+1),q=p+(pt+1)+U*(Q+1),at=p+(pt+1)+U*Q;l.push(Lt,Ht,at),l.push(Ht,q,at),B+=6}r.addGroup(u,B,b),u+=B,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new J(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){const t={};for(let e=0;e<s.length;e++){const n=rs(s[e]);for(const i in n)t[i]=n[i]}return t}function Pu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ch(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Ru={clone:rs,merge:Ge};var Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Ph extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new R,Bl=new Ft,zl=new Ft;class nn extends Ph{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Bl,zl),e.subVectors(zl,Bl)}setViewOffset(t,e,n,i,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Co*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;o+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ki=-90,Ni=1;class Fu extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new nn(ki,Ni,t,e);i.layers=this.layers,this.add(i);const o=new nn(ki,Ni,t,e);o.layers=this.layers,this.add(o);const a=new nn(ki,Ni,t,e);a.layers=this.layers,this.add(a);const r=new nn(ki,Ni,t,e);r.layers=this.layers,this.add(r);const l=new nn(ki,Ni,t,e);l.layers=this.layers,this.add(l);const h=new nn(ki,Ni,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,a,r,l]=e;for(const h of e)this.remove(h);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,h,c]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(d,p,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rh extends Oe{constructor(t,e,n,i,o,a,r,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,o,a,r,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Du extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new J(5,5,5),o=new On({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:jn});o.uniforms.tEquirect.value=e;const a=new N(i,o),r=e.minFilter;return e.minFilter===gi&&(e.minFilter=sn),new Fu(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(o)}}class Wt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ku={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,a=null;const r=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(h,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=c.position.distanceTo(d.position),u=.02,g=.005;h.inputState.pinching&&p>u+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=u-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(ku)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=o!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class qr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new qr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nu extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Uu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pr,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new R;class Io{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Io(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jr extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ui;const gs=new R,Oi=new R,Bi=new R,zi=new Ft,_s=new Ft,Lh=new me,ao=new R,xs=new R,ro=new R,Gl=new Ft,xa=new Ft,Hl=new Ft;class Ih extends Ae{constructor(t=new jr){if(super(),this.isSprite=!0,this.type="Sprite",Ui===void 0){Ui=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uu(e,5);Ui.setIndex([0,1,2,0,2,3]),Ui.setAttribute("position",new Io(n,3,0,!1)),Ui.setAttribute("uv",new Io(n,2,3,!1))}this.geometry=Ui,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),Lh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-Bi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const a=this.center;lo(ao.set(-.5,-.5,0),Bi,a,Oi,i,o),lo(xs.set(.5,-.5,0),Bi,a,Oi,i,o),lo(ro.set(.5,.5,0),Bi,a,Oi,i,o),Gl.set(0,0),xa.set(1,0),Hl.set(1,1);let r=t.ray.intersectTriangle(ao,xs,ro,!1,gs);if(r===null&&(lo(xs.set(-.5,.5,0),Bi,a,Oi,i,o),xa.set(0,1),r=t.ray.intersectTriangle(ao,ro,xs,!1,gs),r===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:hn.getInterpolation(gs,ao,xs,ro,Gl,xa,Hl,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function lo(s,t,e,n,i,o){zi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_s.x=o*zi.x-i*zi.y,_s.y=i*zi.x+o*zi.y):_s.copy(zi),s.copy(t),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(Lh)}const va=new R,Ou=new R,Bu=new Kt;class Yn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=va.subVectors(n,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(va),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bu.getNormalMatrix(t),i=this.coplanarPoint(va).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new Ns,co=new R;class Kr{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,o=new Yn,a=new Yn){this.planes=[t,e,n,i,o,a]}set(t,e,n,i,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,i=t.elements,o=i[0],a=i[1],r=i[2],l=i[3],h=i[4],c=i[5],d=i[6],p=i[7],u=i[8],g=i[9],_=i[10],m=i[11],f=i[12],M=i[13],S=i[14],x=i[15];if(n[0].setComponents(l-o,p-h,m-u,x-f).normalize(),n[1].setComponents(l+o,p+h,m+u,x+f).normalize(),n[2].setComponents(l+a,p+c,m+g,x+M).normalize(),n[3].setComponents(l-a,p-c,m-g,x-M).normalize(),n[4].setComponents(l-r,p-d,m-_,x-S).normalize(),e===kn)n[5].setComponents(l+r,p+d,m+_,x+S).normalize();else if(e===Lo)n[5].setComponents(r,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(t){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(t.matrixWorld),this.intersectsSphere(li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(co.x=i.normal.x>0?t.max.x:t.min.x,co.y=i.normal.y>0?t.max.y:t.min.y,co.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zr extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fo=new R,Do=new R,Vl=new me,vs=new Us,ho=new Ns,ya=new R,Wl=new R;class Fh extends Ae{constructor(t=new Ce,e=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Fo.fromBufferAttribute(e,i-1),Do.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fo.distanceTo(Do);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=o,t.ray.intersectsSphere(ho)===!1)return;Vl.copy(i).invert(),vs.copy(t.ray).applyMatrix4(Vl);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=this.isLineSegments?2:1,c=n.index,p=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=u,m=g-1;_<m;_+=h){const f=c.getX(_),M=c.getX(_+1),S=uo(this,t,vs,l,f,M,_);S&&e.push(S)}if(this.isLineLoop){const _=c.getX(g-1),m=c.getX(u),f=uo(this,t,vs,l,_,m,g-1);f&&e.push(f)}}else{const u=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=u,m=g-1;_<m;_+=h){const f=uo(this,t,vs,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=uo(this,t,vs,l,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function uo(s,t,e,n,i,o,a){const r=s.geometry.attributes.position;if(Fo.fromBufferAttribute(r,i),Do.fromBufferAttribute(r,o),e.distanceSqToSegment(Fo,Do,ya,Wl)>n)return;ya.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(ya);if(!(h<t.near||h>t.far))return{distance:h,point:Wl.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Xl=new R,$l=new R;class zu extends Fh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Xl.fromBufferAttribute(e,i),$l.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xl.distanceTo($l);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Dh extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yl=new me,Lr=new Us,po=new Ns,fo=new R;class kh extends Ae{constructor(t=new Ce,e=new Dh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=o,t.ray.intersectsSphere(po)===!1)return;Yl.copy(i).invert(),Lr.copy(t.ray).applyMatrix4(Yl);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let g=p,_=u;g<_;g++){const m=h.getX(g);fo.fromBufferAttribute(d,m),ql(fo,m,l,i,t,e,this)}}else{const p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=p,_=u;g<_;g++)fo.fromBufferAttribute(d,g),ql(fo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function ql(s,t,e,n,i,o,a){const r=Lr.distanceSqToPoint(s);if(r<e){const l=new R;Lr.closestPointToPoint(s,l),l.applyMatrix4(n);const h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;o.push({distance:h,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class He extends Oe{constructor(t,e,n,i,o,a,r,l,h){super(t,e,n,i,o,a,r,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nh extends Oe{constructor(t,e,n,i,o,a,r,l,h,c=ji){if(c!==ji&&c!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ji&&(n=_i),n===void 0&&c===os&&(n=ss),super(null,i,o,a,r,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Uh{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,h;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),h=n[i]-a,h<0)r=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(o-1);const c=n[i],p=n[i+1]-c,u=(a-c)/p;return(i+u)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const a=this.getPoint(i),r=this.getPoint(o),l=e||(a.isVector2?new Ft:new R);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,i=[],o=[],a=[],r=new R,l=new me;for(let u=0;u<=t;u++){const g=u/t;i[u]=this.getTangentAt(g,new R)}o[0]=new R,a[0]=new R;let h=Number.MAX_VALUE;const c=Math.abs(i[0].x),d=Math.abs(i[0].y),p=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],r),a[0].crossVectors(i[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),a[u]=a[u-1].clone(),r.crossVectors(i[u-1],i[u]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(te(i[u-1].dot(i[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(r,g))}a[u].crossVectors(i[u],o[u])}if(e===!0){let u=Math.acos(te(o[0].dot(o[t]),-1,1));u/=t,i[0].dot(r.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Jr(){let s=0,t=0,e=0,n=0;function i(o,a,r,l){s=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,h){i(a,r,h*(r-o),h*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,h,c,d){let p=(a-o)/h-(r-o)/(h+c)+(r-a)/c,u=(r-a)/c-(l-a)/(c+d)+(l-r)/d;p*=c,u*=c,i(a,r,p,u)},calc:function(o){const a=o*o,r=a*o;return s+t*o+e*a+n*r}}}const mo=new R,Ma=new Jr,Sa=new Jr,ba=new Jr;class Gu extends Uh{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,o=i.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let h,c;this.closed||r>0?h=i[(r-1)%o]:(mo.subVectors(i[0],i[1]).add(i[0]),h=mo);const d=i[r%o],p=i[(r+1)%o];if(this.closed||r+2<o?c=i[(r+2)%o]:(mo.subVectors(i[o-1],i[o-2]).add(i[o-1]),c=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(c),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ma.initNonuniformCatmullRom(h.x,d.x,p.x,c.x,g,_,m),Sa.initNonuniformCatmullRom(h.y,d.y,p.y,c.y,g,_,m),ba.initNonuniformCatmullRom(h.z,d.z,p.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(h.x,d.x,p.x,c.x,this.tension),Sa.initCatmullRom(h.y,d.y,p.y,c.y,this.tension),ba.initCatmullRom(h.z,d.z,p.z,c.z,this.tension));return n.set(Ma.calc(l),Sa.calc(l),ba.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Hu extends Uh{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qr extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],a=[],r=[],l=[],h=new R,c=new Ft;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){const u=n+d/e*i;h.x=t*Math.cos(u),h.y=t*Math.sin(u),a.push(h.x,h.y,h.z),r.push(0,0,1),c.x=(a[p]/t+1)/2,c.y=(a[p+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends Ce{constructor(t=1,e=1,n=1,i=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const h=this;i=Math.floor(i),o=Math.floor(o);const c=[],d=[],p=[],u=[];let g=0;const _=[],m=n/2;let f=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(u,2));function M(){const x=new R,y=new R;let E=0;const P=(e-t)/n;for(let A=0;A<=o;A++){const b=[],v=A/o,T=v*(e-t)+t;for(let D=0;D<=i;D++){const O=D/i,V=O*l+r,U=Math.sin(V),k=Math.cos(V);y.x=T*U,y.y=-v*n+m,y.z=T*k,d.push(y.x,y.y,y.z),x.set(U,P,k).normalize(),p.push(x.x,x.y,x.z),u.push(O,1-v),b.push(g++)}_.push(b)}for(let A=0;A<i;A++)for(let b=0;b<o;b++){const v=_[b][A],T=_[b+1][A],D=_[b+1][A+1],O=_[b][A+1];(t>0||b!==0)&&(c.push(v,T,O),E+=3),(e>0||b!==o-1)&&(c.push(T,D,O),E+=3)}h.addGroup(f,E,0),f+=E}function S(x){const y=g,E=new Ft,P=new R;let A=0;const b=x===!0?t:e,v=x===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*v,0),p.push(0,v,0),u.push(.5,.5),g++;const T=g;for(let D=0;D<=i;D++){const V=D/i*l+r,U=Math.cos(V),k=Math.sin(V);P.x=b*k,P.y=m*v,P.z=b*U,d.push(P.x,P.y,P.z),p.push(0,v,0),E.x=U*.5+.5,E.y=k*.5*v+.5,u.push(E.x,E.y),g++}for(let D=0;D<i;D++){const O=y+D,V=T+D;x===!0?c.push(V,V+1,O):c.push(V+1,V,O),A+=3}h.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Go extends qt{constructor(t=1,e=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Go(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ho extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],a=[];r(i),h(n),c(),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(o.slice(),3)),this.setAttribute("uv",new ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(M){const S=new R,x=new R,y=new R;for(let E=0;E<e.length;E+=3)u(e[E+0],S),u(e[E+1],x),u(e[E+2],y),l(S,x,y,M)}function l(M,S,x,y){const E=y+1,P=[];for(let A=0;A<=E;A++){P[A]=[];const b=M.clone().lerp(x,A/E),v=S.clone().lerp(x,A/E),T=E-A;for(let D=0;D<=T;D++)D===0&&A===E?P[A][D]=b:P[A][D]=b.clone().lerp(v,D/T)}for(let A=0;A<E;A++)for(let b=0;b<2*(E-A)-1;b++){const v=Math.floor(b/2);b%2===0?(p(P[A][v+1]),p(P[A+1][v]),p(P[A][v])):(p(P[A][v+1]),p(P[A+1][v+1]),p(P[A+1][v]))}}function h(M){const S=new R;for(let x=0;x<o.length;x+=3)S.x=o[x+0],S.y=o[x+1],S.z=o[x+2],S.normalize().multiplyScalar(M),o[x+0]=S.x,o[x+1]=S.y,o[x+2]=S.z}function c(){const M=new R;for(let S=0;S<o.length;S+=3){M.x=o[S+0],M.y=o[S+1],M.z=o[S+2];const x=m(M)/2/Math.PI+.5,y=f(M)/Math.PI+.5;a.push(x,1-y)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){const S=a[M+0],x=a[M+2],y=a[M+4],E=Math.max(S,x,y),P=Math.min(S,x,y);E>.9&&P<.1&&(S<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),y<.2&&(a[M+4]+=1))}}function p(M){o.push(M.x,M.y,M.z)}function u(M,S){const x=M*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const M=new R,S=new R,x=new R,y=new R,E=new Ft,P=new Ft,A=new Ft;for(let b=0,v=0;b<o.length;b+=9,v+=6){M.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),x.set(o[b+6],o[b+7],o[b+8]),E.set(a[v+0],a[v+1]),P.set(a[v+2],a[v+3]),A.set(a[v+4],a[v+5]),y.copy(M).add(S).add(x).divideScalar(3);const T=m(y);_(E,v+0,M,T),_(P,v+2,S,T),_(A,v+4,x,T)}}function _(M,S,x,y){y<0&&M.x===1&&(a[S]=M.x-1),x.x===0&&x.z===0&&(a[S]=y/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ho(t.vertices,t.indices,t.radius,t.details)}}class Os extends Ho{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Os(t.radius,t.detail)}}class tl extends Ho{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new tl(t.radius,t.detail)}}class Gt extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(i),h=r+1,c=l+1,d=t/r,p=e/l,u=[],g=[],_=[],m=[];for(let f=0;f<c;f++){const M=f*p-a;for(let S=0;S<h;S++){const x=S*d-o;g.push(x,-M,0),_.push(0,0,1),m.push(S/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<r;M++){const S=M+h*f,x=M+h*(f+1),y=M+1+h*(f+1),E=M+1+h*f;u.push(S,x,E),u.push(x,y,E)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.widthSegments,t.heightSegments)}}class el extends Ce{constructor(t=.5,e=1,n=32,i=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],h=[],c=[];let d=t;const p=(e-t)/i,u=new R,g=new Ft;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=o+m/n*a;u.x=d*Math.cos(f),u.y=d*Math.sin(f),l.push(u.x,u.y,u.z),h.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,c.push(g.x,g.y)}d+=p}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const M=f+m,S=M,x=M+n+1,y=M+n+2,E=M+1;r.push(S,x,E),r.push(x,y,E)}}this.setIndex(r),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class wn extends Ce{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let h=0;const c=[],d=new R,p=new R,u=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],S=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){const E=y/e;d.x=-t*Math.cos(i+E*o)*Math.sin(a+S*r),d.y=t*Math.cos(a+S*r),d.z=t*Math.sin(i+E*o)*Math.sin(a+S*r),g.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),m.push(E+x,1-S),M.push(h++)}c.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const S=c[f][M+1],x=c[f][M],y=c[f+1][M],E=c[f+1][M+1];(f!==0||a>0)&&u.push(S,x,E),(f!==n-1||l<Math.PI)&&u.push(x,y,E)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qe extends Ce{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],h=[],c=new R,d=new R,p=new R;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const _=g/i*o,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),c.x=t*Math.cos(_),c.y=t*Math.sin(_),p.subVectors(d,c).normalize(),l.push(p.x,p.y,p.z),h.push(g/i),h.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const _=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,f=(i+1)*(u-1)+g,M=(i+1)*u+g;a.push(_,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ht extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vu extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wu extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const jl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Xu{constructor(t,e,n){const i=this;let o=!1,a=0,r=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){r++,o===!1&&i.onStart!==void 0&&i.onStart(c,a,r),o=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,r),a===r&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,p=h.length;d<p;d+=2){const u=h[d],g=h[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null}}}const $u=new Xu;class nl{constructor(t){this.manager=t!==void 0?t:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}nl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Yu extends nl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=jl.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Ps("img");function l(){c(),jl.add(t,this),e&&e(this),o.manager.itemEnd(t)}function h(d){c(),i&&i(d),o.manager.itemError(t),o.manager.itemEnd(t)}function c(){r.removeEventListener("load",l,!1),r.removeEventListener("error",h,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class qu extends nl{constructor(t){super(t)}load(t,e,n,i){const o=new Oe,a=new Yu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class Vo extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ju extends Vo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new me,Kl=new R,Zl=new R;class Oh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Jl=new me,ys=new R,Ea=new R;class Ku extends Oh{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(ys),Ea.copy(n.position),Ea.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ea),n.updateMatrixWorld(),i.makeTranslation(-ys.x,-ys.y,-ys.z),Jl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl)}}class gn extends Vo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bh extends Ph{constructor(t=-1,e=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,a=o+h*this.view.width,r-=c*this.view.offsetY,l=r-c*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zu extends Oh{constructor(){super(new Bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ju extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qu extends Vo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class tp extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class ep{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ql(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ql();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ql(){return performance.now()}const tc=new me;class go{constructor(t,e,n=0,i=1/0){this.ray=new Us(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tc),this}intersectObject(t,e=!0,n=[]){return Ir(t,this,n,e),n.sort(ec),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)Ir(t[i],this,n,e);return n.sort(ec),n}}function ec(s,t){return s.distance-t.distance}function Ir(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let a=0,r=o.length;a<r;a++)Ir(o[a],t,e,!0)}}class nc{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class np extends zu{constructor(t=10,e=10,n=4473924,i=8947848){n=new Bt(n),i=new Bt(i);const o=e/2,a=t/e,r=t/2,l=[],h=[];for(let p=0,u=0,g=-r;p<=e;p++,g+=a){l.push(-r,0,g,r,0,g),l.push(g,0,-r,g,0,r);const _=p===o?n:i;_.toArray(h,u),u+=3,_.toArray(h,u),u+=3,_.toArray(h,u),u+=3,_.toArray(h,u),u+=3}const c=new Ce;c.setAttribute("position",new ne(l,3)),c.setAttribute("color",new ne(h,3));const d=new Zr({vertexColors:!0,toneMapped:!1});super(c,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class ip extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ic(s,t,e,n){const i=sp(n);switch(e){case fh:return s*t;case gh:return s*t;case _h:return s*t*2;case xh:return s*t/i.components*i.byteLength;case Vr:return s*t/i.components*i.byteLength;case vh:return s*t*2/i.components*i.byteLength;case Wr:return s*t*2/i.components*i.byteLength;case mh:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case Xr:return s*t*4/i.components*i.byteLength;case bo:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Eo:case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sr:case ar:return Math.max(s,16)*Math.max(t,8)/4;case ir:case or:return Math.max(s,8)*Math.max(t,8)/2;case rr:case lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ur:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case fr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _r:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case vr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case br:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ao:case wr:case Er:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yh:case Tr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ar:case Cr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sp(s){switch(s){case Un:case dh:return{byteLength:1,components:1};case Cs:case uh:case Ds:return{byteLength:2,components:1};case Gr:case Hr:return{byteLength:2,components:4};case _i:case zr:case Dn:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Br}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Br);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zh(){let s=null,t=!1,e=null,n=null;function i(o,a){e(o,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function op(s){const t=new WeakMap;function e(r,l){const h=r.array,c=r.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,h,c),r.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(h instanceof Uint16Array)r.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,r),d.length===0)s.bufferSubData(h,0,c);else{d.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<d.length;u++){const g=d[p],_=d[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,d[p]=_)}d.length=p+1;for(let u=0,g=d.length;u<g;u++){const _=d[u];s.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const c=t.get(r);(!c||c.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const h=t.get(r);if(h===void 0)t.set(r,e(r,l));else if(h.version<r.version){if(h.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,r,l),h.version=r.version}}return{get:i,remove:o,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sf=`PhysicalMaterial material;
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
#endif`,of=`struct PhysicalMaterial {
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
}`,af=`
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gf=`#if defined( USE_POINTS_UV )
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
#endif`,_f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,Rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,If=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Df=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xf=`float getShadowMask() {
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
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,F0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ap,alphahash_pars_fragment:rp,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:dp,aomap_fragment:up,aomap_pars_fragment:pp,batching_pars_vertex:fp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:_p,bsdfs:xp,iridescence_fragment:vp,bumpmap_pars_fragment:yp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:wp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Cp,common:Pp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Fp,emissivemap_fragment:Dp,emissivemap_pars_fragment:kp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Jp,envmap_vertex:Hp,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:$p,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:qp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Kp,lights_pars_begin:Zp,lights_toon_fragment:Qp,lights_toon_pars_fragment:tf,lights_phong_fragment:ef,lights_phong_pars_fragment:nf,lights_physical_fragment:sf,lights_physical_pars_fragment:of,lights_fragment_begin:af,lights_fragment_maps:rf,lights_fragment_end:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:uf,map_fragment:pf,map_pars_fragment:ff,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:xf,morphinstance_vertex:vf,morphcolor_vertex:yf,morphnormal_vertex:Mf,morphtarget_pars_vertex:Sf,morphtarget_vertex:bf,normal_fragment_begin:wf,normal_fragment_maps:Ef,normal_pars_fragment:Tf,normal_pars_vertex:Af,normal_vertex:Cf,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:Rf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:If,iridescence_pars_fragment:Ff,opaque_fragment:Df,packing:kf,premultiplied_alpha_fragment:Nf,project_vertex:Uf,dithering_fragment:Of,dithering_pars_fragment:Bf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:Gf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Wf,shadowmask_pars_fragment:Xf,skinbase_vertex:$f,skinning_pars_vertex:Yf,skinning_vertex:qf,skinnormal_vertex:jf,specularmap_fragment:Kf,specularmap_pars_fragment:Zf,tonemapping_fragment:Jf,tonemapping_pars_fragment:Qf,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:o0,background_vert:a0,background_frag:r0,backgroundCube_vert:l0,backgroundCube_frag:c0,cube_vert:h0,cube_frag:d0,depth_vert:u0,depth_frag:p0,distanceRGBA_vert:f0,distanceRGBA_frag:m0,equirect_vert:g0,equirect_frag:_0,linedashed_vert:x0,linedashed_frag:v0,meshbasic_vert:y0,meshbasic_frag:M0,meshlambert_vert:S0,meshlambert_frag:b0,meshmatcap_vert:w0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:A0,meshphong_vert:C0,meshphong_frag:P0,meshphysical_vert:R0,meshphysical_frag:L0,meshtoon_vert:I0,meshtoon_frag:F0,points_vert:D0,points_frag:k0,shadow_vert:N0,shadow_frag:U0,sprite_vert:O0,sprite_frag:B0},ft={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ge([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ge([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ge([ft.points,ft.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ge([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ge([ft.common,ft.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ge([ft.sprite,ft.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ge([ft.common,ft.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ge([ft.lights,ft.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Sn.physical={uniforms:Ge([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const _o={r:0,b:0,g:0},ci=new yn,z0=new me;function G0(s,t,e,n,i,o,a){const r=new Bt(0);let l=o===!0?0:1,h,c,d=null,p=0,u=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1;const y=g(S);y===null?f(r,l):y&&y.isColor&&(f(y,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,x){const y=g(x);y&&(y.isCubeTexture||y.mapping===zo)?(c===void 0&&(c=new N(new J(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:rs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),ci.copy(x.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(ci)),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==he,(d!==y||p!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,u=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new N(new Gt(2,2),new On({name:"BackgroundMaterial",uniforms:rs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=ae.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=y,p=y.version,u=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function f(S,x){S.getRGB(_o,Ch(s)),n.buffers.color.setClear(_o.r,_o.g,_o.b,x,a)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return r},setClearColor:function(S,x=1){r.set(S),l=x,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(r,l)},render:_,addToRenderList:m,dispose:M}}function H0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let o=i,a=!1;function r(v,T,D,O,V){let U=!1;const k=d(O,D,T);o!==k&&(o=k,h(o.object)),U=u(v,O,D,V),U&&g(v,O,D,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(v,T,D,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function h(v){return s.bindVertexArray(v)}function c(v){return s.deleteVertexArray(v)}function d(v,T,D){const O=D.wireframe===!0;let V=n[v.id];V===void 0&&(V={},n[v.id]=V);let U=V[T.id];U===void 0&&(U={},V[T.id]=U);let k=U[O];return k===void 0&&(k=p(l()),U[O]=k),k}function p(v){const T=[],D=[],O=[];for(let V=0;V<e;V++)T[V]=0,D[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:O,object:v,attributes:{},index:null}}function u(v,T,D,O){const V=o.attributes,U=T.attributes;let k=0;const z=D.getAttributes();for(const B in z)if(z[B].location>=0){const Q=V[B];let pt=U[B];if(pt===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor)),Q===void 0||Q.attribute!==pt||pt&&Q.data!==pt.data)return!0;k++}return o.attributesNum!==k||o.index!==O}function g(v,T,D,O){const V={},U=T.attributes;let k=0;const z=D.getAttributes();for(const B in z)if(z[B].location>=0){let Q=U[B];Q===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(Q=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(Q=v.instanceColor));const pt={};pt.attribute=Q,Q&&Q.data&&(pt.data=Q.data),V[B]=pt,k++}o.attributes=V,o.attributesNum=k,o.index=O}function _(){const v=o.newAttributes;for(let T=0,D=v.length;T<D;T++)v[T]=0}function m(v){f(v,0)}function f(v,T){const D=o.newAttributes,O=o.enabledAttributes,V=o.attributeDivisors;D[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),V[v]!==T&&(s.vertexAttribDivisor(v,T),V[v]=T)}function M(){const v=o.newAttributes,T=o.enabledAttributes;for(let D=0,O=T.length;D<O;D++)T[D]!==v[D]&&(s.disableVertexAttribArray(D),T[D]=0)}function S(v,T,D,O,V,U,k){k===!0?s.vertexAttribIPointer(v,T,D,V,U):s.vertexAttribPointer(v,T,D,O,V,U)}function x(v,T,D,O){_();const V=O.attributes,U=D.getAttributes(),k=T.defaultAttributeValues;for(const z in U){const B=U[z];if(B.location>=0){let K=V[z];if(K===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){const Q=K.normalized,pt=K.itemSize,Lt=t.get(K);if(Lt===void 0)continue;const Ht=Lt.buffer,q=Lt.type,at=Lt.bytesPerElement,vt=q===s.INT||q===s.UNSIGNED_INT||K.gpuType===zr;if(K.isInterleavedBufferAttribute){const ot=K.data,It=ot.stride,it=K.offset;if(ot.isInstancedInterleavedBuffer){for(let rt=0;rt<B.locationSize;rt++)f(B.location+rt,ot.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let rt=0;rt<B.locationSize;rt++)S(B.location+rt,pt/B.locationSize,q,Q,It*at,(it+pt/B.locationSize*rt)*at,vt)}else{if(K.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)f(B.location+ot,K.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let ot=0;ot<B.locationSize;ot++)S(B.location+ot,pt/B.locationSize,q,Q,pt*at,pt/B.locationSize*ot*at,vt)}}else if(k!==void 0){const Q=k[z];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(B.location,Q);break;case 3:s.vertexAttrib3fv(B.location,Q);break;case 4:s.vertexAttrib4fv(B.location,Q);break;default:s.vertexAttrib1fv(B.location,Q)}}}}M()}function y(){A();for(const v in n){const T=n[v];for(const D in T){const O=T[D];for(const V in O)c(O[V].object),delete O[V];delete T[D]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;const T=n[v.id];for(const D in T){const O=T[D];for(const V in O)c(O[V].object),delete O[V];delete T[D]}delete n[v.id]}function P(v){for(const T in n){const D=n[T];if(D[v.id]===void 0)continue;const O=D[v.id];for(const V in O)c(O[V].object),delete O[V];delete D[v.id]}}function A(){b(),a=!0,o!==i&&(o=i,h(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:A,resetDefaultState:b,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function V0(s,t,e){let n;function i(h){n=h}function o(h,c){s.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,d){d!==0&&(s.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function r(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let u=0;for(let g=0;g<d;g++)u+=c[g];e.update(u,n,1)}function l(h,c,d,p){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<h.length;g++)a(h[g],c[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,c,0,p,0,d);let g=0;for(let _=0;_<d;_++)g+=c[_]*p[_];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function W0(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==_n&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(P){const A=P===Ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Un&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Dn&&!A)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:y,maxSamples:E}}function X0(s){const t=this;let e=null,n=0,i=!1,o=!1;const a=new Yn,r=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const u=d.length!==0||p||n!==0||i;return i=p,n=d.length,u},this.beginShadows=function(){o=!0,c(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,p){e=c(d,p,0)},this.setState=function(d,p,u){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=s.get(d);if(!i||g===null||g.length===0||o&&!m)o?c(null):h();else{const M=o?0:n,S=M*4;let x=f.clippingState||null;l.value=x,x=c(g,p,S,u);for(let y=0;y!==S;++y)x[y]=e[y];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,p,u,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=u+_*4,M=p.matrixWorldInverse;r.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,x=u;S!==_;++S,x+=4)a.copy(d[S]).applyMatrix4(M,r),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function $0(s){let t=new WeakMap;function e(a,r){return r===Qa?a.mapping=ns:r===tr&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===Qa||r===tr)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Du(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const $i=4,sc=[.125,.215,.35,.446,.526,.582],fi=20,Ta=new Bh,oc=new Bt;let Aa=null,Ca=0,Pa=0,Ra=!1;const ui=(1+Math.sqrt(5))/2,Gi=1/ui,ac=[new R(-ui,Gi,0),new R(ui,Gi,0),new R(-Gi,0,ui),new R(Gi,0,ui),new R(0,ui,-Gi),new R(0,ui,Gi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Y0=new R;class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:a=256,position:r=Y0}=o;Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Aa,Ca,Pa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Aa=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ds,format:_n,colorSpace:as,depthBuffer:!1},i=lc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(o)),this._blurMaterial=j0(o,t,e)}return i}_compileMaterial(t){const e=new N(this._lodPlanes[0],t);this._renderer.compile(e,Ta)}_sceneToCubeUV(t,e,n,i,o){const l=new nn(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,u=d.toneMapping;d.getClearColor(oc),d.toneMapping=Kn,d.autoClear=!1;const g=new Qt({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),_=new N(new J,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(oc),m=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(l.up.set(0,h[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+c[M],o.y,o.z)):S===1?(l.up.set(0,0,h[M]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+c[M],o.z)):(l.up.set(0,h[M],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+c[M]));const x=this._cubeSize;xo(i,S*x,M>2?x:0,x,x),d.setRenderTarget(i),m&&d.render(_,l),d.render(t,l)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=u,d.autoClear=p,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new N(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;xo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=ac[(i-o-1)%ac.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",o),this._halfBlur(a,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,a,r){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new N(this._lodPlanes[i],h),p=h.uniforms,u=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*fi-1),_=o/g,m=isFinite(o)?1+Math.floor(c*_):fi;m>fi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const f=[];let M=0;for(let P=0;P<fi;++P){const A=P/_,b=Math.exp(-A*A/2);f.push(b),P===0?M+=b:P<m&&(M+=2*b)}for(let P=0;P<f.length;P++)f[P]=f[P]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-n;const x=this._sizeLods[i],y=3*x*(i>S-$i?i-S+$i:0),E=4*(this._cubeSize-x);xo(e,y,E,3*x,2*x),l.setRenderTarget(e),l.render(d,Ta)}}function q0(s){const t=[],e=[],n=[];let i=s;const o=s-$i+1+sc.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);e.push(r);let l=1/r;a>s-$i?l=sc[a-s+$i-1]:a===0&&(l=0),n.push(l);const h=1/(r-2),c=-h,d=1+h,p=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*u),S=new Float32Array(m*g*u),x=new Float32Array(f*g*u);for(let E=0;E<u;E++){const P=E%3*2/3-1,A=E>2?0:-1,b=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];M.set(b,_*g*E),S.set(p,m*g*E);const v=[E,E,E,E,E,E];x.set(v,f*g*E)}const y=new Ce;y.setAttribute("position",new vn(M,_)),y.setAttribute("uv",new vn(S,m)),y.setAttribute("faceIndex",new vn(x,f)),t.push(y),i>$i&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function lc(s,t,e){const n=new xi(s,t,e);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function j0(s,t,e){const n=new Float32Array(fi),i=new R(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:il(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function cc(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function hc(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function K0(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,h=l===Qa||l===tr,c=l===ns||l===is;if(h||c){let d=t.get(r);const p=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new rc(s)),d=h?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return h&&u&&u.height>0||c&&u&&i(u)?(e===null&&(e=new rc(s)),d=h?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function i(r){let l=0;const h=6;for(let c=0;c<h;c++)r[c]!==void 0&&l++;return l===h}function o(r){const l=r.target;l.removeEventListener("dispose",o);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Z0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&di("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function J0(s,t,e,n){const i={},o=new WeakMap;function a(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];const u=o.get(p);u&&(t.remove(u),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(d,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const u in p)t.update(p[u],s.ARRAY_BUFFER)}function h(d){const p=[],u=d.index,g=d.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let S=0,x=M.length;S<x;S+=3){const y=M[S+0],E=M[S+1],P=M[S+2];p.push(y,E,E,P,P,y)}}else if(g!==void 0){const M=g.array;_=g.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const y=S+0,E=S+1,P=S+2;p.push(y,E,E,P,P,y)}}else return;const m=new(bh(p)?Ah:Th)(p,1);m.version=_;const f=o.get(d);f&&t.remove(f),o.set(d,m)}function c(d){const p=o.get(d);if(p){const u=d.index;u!==null&&p.version<u.version&&h(d)}else h(d);return o.get(d)}return{get:r,update:l,getWireframeAttribute:c}}function Q0(s,t,e){let n;function i(p){n=p}let o,a;function r(p){o=p.type,a=p.bytesPerElement}function l(p,u){s.drawElements(n,u,o,p*a),e.update(u,n,1)}function h(p,u,g){g!==0&&(s.drawElementsInstanced(n,u,o,p*a,g),e.update(u,n,g))}function c(p,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,p,0,g);let m=0;for(let f=0;f<g;f++)m+=u[f];e.update(m,n,1)}function d(p,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)h(p[f]/a,u[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,p,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=u[M]*_[M];e.update(f,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function tm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=r*(o/3);break;case s.LINES:e.lines+=r*(o/2);break;case s.LINE_STRIP:e.lines+=r*(o-1);break;case s.LINE_LOOP:e.lines+=r*o;break;case s.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function em(s,t,e){const n=new WeakMap,i=new fe;function o(a,r,l){const h=a.morphTargetInfluences,c=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=c!==void 0?c.length:0;let p=n.get(r);if(p===void 0||p.count!==d){let v=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",v)};var u=v;p!==void 0&&p.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let y=r.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const P=new Float32Array(y*E*4*d),A=new wh(P,y,E,d);A.type=Dn,A.needsUpdate=!0;const b=x*4;for(let T=0;T<d;T++){const D=f[T],O=M[T],V=S[T],U=y*E*4*T;for(let k=0;k<D.count;k++){const z=k*b;g===!0&&(i.fromBufferAttribute(D,k),P[U+z+0]=i.x,P[U+z+1]=i.y,P[U+z+2]=i.z,P[U+z+3]=0),_===!0&&(i.fromBufferAttribute(O,k),P[U+z+4]=i.x,P[U+z+5]=i.y,P[U+z+6]=i.z,P[U+z+7]=0),m===!0&&(i.fromBufferAttribute(V,k),P[U+z+8]=i.x,P[U+z+9]=i.y,P[U+z+10]=i.z,P[U+z+11]=V.itemSize===4?i.w:1)}}p={count:d,texture:A,size:new Ft(y,E)},n.set(r,p),r.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:o}}function nm(s,t,e,n){let i=new WeakMap;function o(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){const p=l.skeleton;i.get(p)!==h&&(p.update(),i.set(p,h))}return d}function a(){i=new WeakMap}function r(l){const h=l.target;h.removeEventListener("dispose",r),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const Gh=new Oe,dc=new Nh(1,1),Hh=new wh,Vh=new _u,Wh=new Rh,uc=[],pc=[],fc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=uc[i];if(o===void 0&&(o=new Float32Array(i),uc[i]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,s[a].toArray(o,r)}return o}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wo(s,t){let e=pc[t];e===void 0&&(e=new Int32Array(t),pc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function rm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;gc.set(n),s.uniformMatrix2fv(this.addr,!1,gc),Le(e,n)}}function lm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;mc.set(n),s.uniformMatrix3fv(this.addr,!1,mc),Le(e,n)}}function cm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,n))return;fc.set(n),s.uniformMatrix4fv(this.addr,!1,fc),Le(e,n)}}function hm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function xm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(dc.compareFunction=Sh,o=dc):o=Gh,e.setTexture2D(t||o,i)}function vm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vh,i)}function ym(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Wh,i)}function Mm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hh,i)}function Sm(s){switch(s){case 5126:return im;case 35664:return sm;case 35665:return om;case 35666:return am;case 35674:return rm;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return dm;case 35668:case 35672:return um;case 35669:case 35673:return pm;case 5125:return fm;case 36294:return mm;case 36295:return gm;case 36296:return _m;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return Mm}}function bm(s,t){s.uniform1fv(this.addr,t)}function wm(s,t){const e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Em(s,t){const e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Tm(s,t){const e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function Am(s,t){const e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cm(s,t){const e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pm(s,t){const e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Rm(s,t){s.uniform1iv(this.addr,t)}function Lm(s,t){s.uniform2iv(this.addr,t)}function Im(s,t){s.uniform3iv(this.addr,t)}function Fm(s,t){s.uniform4iv(this.addr,t)}function Dm(s,t){s.uniform1uiv(this.addr,t)}function km(s,t){s.uniform2uiv(this.addr,t)}function Nm(s,t){s.uniform3uiv(this.addr,t)}function Um(s,t){s.uniform4uiv(this.addr,t)}function Om(s,t,e){const n=this.cache,i=t.length,o=Wo(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Gh,o[a])}function Bm(s,t,e){const n=this.cache,i=t.length,o=Wo(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vh,o[a])}function zm(s,t,e){const n=this.cache,i=t.length,o=Wo(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Wh,o[a])}function Gm(s,t,e){const n=this.cache,i=t.length,o=Wo(e,i);Re(n,o)||(s.uniform1iv(this.addr,o),Le(n,o));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hh,o[a])}function Hm(s){switch(s){case 5126:return bm;case 35664:return wm;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return Cm;case 35676:return Pm;case 5124:case 35670:return Rm;case 35667:case 35671:return Lm;case 35668:case 35672:return Im;case 35669:case 35673:return Fm;case 5125:return Dm;case 36294:return km;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Gm}}class Vm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sm(e.type)}}class Wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hm(e.type)}}class Xm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(t,e[r.id],n)}}}const La=/(\w+)(\])?(\[|\.)?/g;function _c(s,t){s.seq.push(t),s.map[t.id]=t}function $m(s,t,e){const n=s.name,i=n.length;for(La.lastIndex=0;;){const o=La.exec(n),a=La.lastIndex;let r=o[1];const l=o[2]==="]",h=o[3];if(l&&(r=r|0),h===void 0||h==="["&&a+2===i){_c(e,h===void 0?new Vm(r,s,t):new Wm(r,s,t));break}else{let d=e.map[r];d===void 0&&(d=new Xm(r),_c(e,d)),e=d}}}class Po{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),a=t.getUniformLocation(e,o.name);$m(o,a,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function xc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ym=37297;let qm=0;function jm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const vc=new Kt;function Km(s){ae._getMatrix(vc,ae.workingColorSpace,s);const t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Ro:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+jm(s.getShaderSource(t),a)}else return i}function Zm(s,t){const e=Km(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jm(s,t){let e;switch(t){case Vd:e="Linear";break;case Wd:e="Reinhard";break;case Xd:e="Cineon";break;case ch:e="ACESFilmic";break;case Yd:e="AgX";break;case qd:e="Neutral";break;case $d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vo=new R;function Qm(){ae.getLuminanceCoefficients(vo);const s=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function eg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ng(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:r}}return e}function bs(s){return s!==""}function Mc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fr(s){return s.replace(ig,og)}const sg=new Map;function og(s,t){let e=Jt[t];if(e===void 0){const n=sg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fr(e)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(s){return s.replace(ag,rg)}function rg(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function wc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function dg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Gd:t="ENVMAP_BLENDING_MIX";break;case Hd:t="ENVMAP_BLENDING_ADD";break}return t}function ug(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pg(s,t,e,n){const i=s.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=lg(e),h=cg(e),c=hg(e),d=dg(e),p=ug(e),u=tg(e),g=eg(o),_=i.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),f.length>0&&(f+=`
`)):(m=[wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),f=[wc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kn?"#define TONE_MAPPING":"",e.toneMapping!==Kn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Kn?Jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Zm("linearToOutputTexel",e.outputColorSpace),Qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),a=Fr(a),a=Mc(a,e),a=Sc(a,e),r=Fr(r),r=Mc(r,e),r=Sc(r,e),a=bc(a),r=bc(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=M+m+a,x=M+f+r,y=xc(i,i.VERTEX_SHADER,S),E=xc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,y),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(T){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(y).trim(),V=i.getShaderInfoLog(E).trim();let U=!0,k=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,y,E);else{const z=yc(i,y,"vertex"),B=yc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+z+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||V==="")&&(k=!1);k&&(T.diagnostics={runnable:U,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:f}})}i.deleteShader(y),i.deleteShader(E),A=new Po(i,_),b=ng(i,_)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,Ym)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=E,this}let fg=0;class mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gg(t),e.set(t,n)),n}}class gg{constructor(t){this.id=fg++,this.code=t,this.usedTimes=0}}function _g(s,t,e,n,i,o,a){const r=new Yr,l=new mg,h=new Set,c=[],d=i.logarithmicDepthBuffer,p=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,v,T,D,O){const V=D.fog,U=O.geometry,k=b.isMeshStandardMaterial?D.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),B=z&&z.mapping===zo?z.image.height:null,K=g[b.type];b.precision!==null&&(u=i.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pt=Q!==void 0?Q.length:0;let Lt=0;U.morphAttributes.position!==void 0&&(Lt=1),U.morphAttributes.normal!==void 0&&(Lt=2),U.morphAttributes.color!==void 0&&(Lt=3);let Ht,q,at,vt;if(K){const ce=Sn[K];Ht=ce.vertexShader,q=ce.fragmentShader}else Ht=b.vertexShader,q=b.fragmentShader,l.update(b),at=l.getVertexShaderID(b),vt=l.getFragmentShaderID(b);const ot=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),it=O.isInstancedMesh===!0,rt=O.isBatchedMesh===!0,St=!!b.map,Rt=!!b.matcap,Tt=!!z,L=!!b.aoMap,ut=!!b.lightMap,mt=!!b.bumpMap,gt=!!b.normalMap,ct=!!b.displacementMap,zt=!!b.emissiveMap,bt=!!b.metalnessMap,I=!!b.roughnessMap,w=b.anisotropy>0,X=b.clearcoat>0,tt=b.dispersion>0,nt=b.iridescence>0,Z=b.sheen>0,Dt=b.transmission>0,dt=w&&!!b.anisotropyMap,wt=X&&!!b.clearcoatMap,ee=X&&!!b.clearcoatNormalMap,lt=X&&!!b.clearcoatRoughnessMap,At=nt&&!!b.iridescenceMap,Vt=nt&&!!b.iridescenceThicknessMap,Xt=Z&&!!b.sheenColorMap,Ct=Z&&!!b.sheenRoughnessMap,ie=!!b.specularMap,Zt=!!b.specularColorMap,ge=!!b.specularIntensityMap,G=Dt&&!!b.transmissionMap,_t=Dt&&!!b.thicknessMap,j=!!b.gradientMap,et=!!b.alphaMap,Mt=b.alphaTest>0,yt=!!b.alphaHash,jt=!!b.extensions;let ye=Kn;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ye=s.toneMapping);const ke={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Ht,fragmentShader:q,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:rt,batchingColor:rt&&O._colorsTexture!==null,instancing:it,instancingColor:it&&O.instanceColor!==null,instancingMorph:it&&O.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:as,alphaToCoverage:!!b.alphaToCoverage,map:St,matcap:Rt,envMap:Tt,envMapMode:Tt&&z.mapping,envMapCubeUVHeight:B,aoMap:L,lightMap:ut,bumpMap:mt,normalMap:gt,displacementMap:p&&ct,emissiveMap:zt,normalMapObjectSpace:gt&&b.normalMapType===Jd,normalMapTangentSpace:gt&&b.normalMapType===Mh,metalnessMap:bt,roughnessMap:I,anisotropy:w,anisotropyMap:dt,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:ee,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:nt,iridescenceMap:At,iridescenceThicknessMap:Vt,sheen:Z,sheenColorMap:Xt,sheenRoughnessMap:Ct,specularMap:ie,specularColorMap:Zt,specularIntensityMap:ge,transmission:Dt,transmissionMap:G,thicknessMap:_t,gradientMap:j,opaque:b.transparent===!1&&b.blending===qi&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:Mt,alphaHash:yt,combine:b.combine,mapUv:St&&_(b.map.channel),aoMapUv:L&&_(b.aoMap.channel),lightMapUv:ut&&_(b.lightMap.channel),bumpMapUv:mt&&_(b.bumpMap.channel),normalMapUv:gt&&_(b.normalMap.channel),displacementMapUv:ct&&_(b.displacementMap.channel),emissiveMapUv:zt&&_(b.emissiveMap.channel),metalnessMapUv:bt&&_(b.metalnessMap.channel),roughnessMapUv:I&&_(b.roughnessMap.channel),anisotropyMapUv:dt&&_(b.anisotropyMap.channel),clearcoatMapUv:wt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(b.sheenRoughnessMap.channel),specularMapUv:ie&&_(b.specularMap.channel),specularColorMapUv:Zt&&_(b.specularColorMap.channel),specularIntensityMapUv:ge&&_(b.specularIntensityMap.channel),transmissionMapUv:G&&_(b.transmissionMap.channel),thicknessMapUv:_t&&_(b.thicknessMap.channel),alphaMapUv:et&&_(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(gt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(St||et),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:O.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Lt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:St&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&b.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ke.vertexUv1s=h.has(1),ke.vertexUv2s=h.has(2),ke.vertexUv3s=h.has(3),h.clear(),ke}function f(b){const v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(const T in b.defines)v.push(T),v.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(M(v,b),S(v,b),v.push(s.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function M(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){r.disableAll(),v.supportsVertexTextures&&r.enable(0),v.instancing&&r.enable(1),v.instancingColor&&r.enable(2),v.instancingMorph&&r.enable(3),v.matcap&&r.enable(4),v.envMap&&r.enable(5),v.normalMapObjectSpace&&r.enable(6),v.normalMapTangentSpace&&r.enable(7),v.clearcoat&&r.enable(8),v.iridescence&&r.enable(9),v.alphaTest&&r.enable(10),v.vertexColors&&r.enable(11),v.vertexAlphas&&r.enable(12),v.vertexUv1s&&r.enable(13),v.vertexUv2s&&r.enable(14),v.vertexUv3s&&r.enable(15),v.vertexTangents&&r.enable(16),v.anisotropy&&r.enable(17),v.alphaHash&&r.enable(18),v.batching&&r.enable(19),v.dispersion&&r.enable(20),v.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reverseDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),b.push(r.mask)}function x(b){const v=g[b.type];let T;if(v){const D=Sn[v];T=Ru.clone(D.uniforms)}else T=b.uniforms;return T}function y(b,v){let T;for(let D=0,O=c.length;D<O;D++){const V=c[D];if(V.cacheKey===v){T=V,++T.usedTimes;break}}return T===void 0&&(T=new pg(s,v,b,o),c.push(T)),T}function E(b){if(--b.usedTimes===0){const v=c.indexOf(b);c[v]=c[c.length-1],c.pop(),b.destroy()}}function P(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:y,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:A}}function xg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,l){s.get(a)[r]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ec(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function a(d,p,u,g,_,m){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=u,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),t++,f}function r(d,p,u,g,_,m){const f=a(d,p,u,g,_,m);u.transmission>0?n.push(f):u.transparent===!0?i.push(f):e.push(f)}function l(d,p,u,g,_,m){const f=a(d,p,u,g,_,m);u.transmission>0?n.unshift(f):u.transparent===!0?i.unshift(f):e.unshift(f)}function h(d,p){e.length>1&&e.sort(d||vg),n.length>1&&n.sort(p||Ec),i.length>1&&i.sort(p||Ec)}function c(){for(let d=t,p=s.length;d<p;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:r,unshift:l,finish:c,sort:h}}function yg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let a;return o===void 0?(a=new Tc,s.set(n,[a])):i>=o.length?(a=new Tc,o.push(a)):a=o[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Bt};break;case"SpotLight":e={position:new R,direction:new R,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Sg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let bg=0;function wg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Eg(s){const t=new Mg,e=Sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new R);const i=new R,o=new me,a=new me;function r(h){let c=0,d=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,_=0,m=0,f=0,M=0,S=0,x=0,y=0,E=0,P=0;h.sort(wg);for(let b=0,v=h.length;b<v;b++){const T=h[b],D=T.color,O=T.intensity,V=T.distance,U=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)c+=D.r*O,d+=D.g*O,p+=D.b*O;else if(T.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(T.sh.coefficients[k],O);P++}else if(T.isDirectionalLight){const k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const z=T.shadow,B=e.get(T);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=T.shadow.matrix,M++}n.directional[u]=k,u++}else if(T.isSpotLight){const k=t.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(D).multiplyScalar(O),k.distance=V,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,n.spot[_]=k;const z=T.shadow;if(T.map&&(n.spotLightMap[y]=T.map,y++,z.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[_]=z.matrix,T.castShadow){const B=e.get(T);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=U,x++}_++}else if(T.isRectAreaLight){const k=t.get(T);k.color.copy(D).multiplyScalar(O),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=k,m++}else if(T.isPointLight){const k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){const z=T.shadow,B=e.get(T);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=k,g++}else if(T.isHemisphereLight){const k=t.get(T);k.skyColor.copy(T.color).multiplyScalar(O),k.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[f]=k,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=p;const A=n.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==y||A.numLightProbes!==P)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,A.directionalLength=u,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=y,A.numLightProbes=P,n.version=bg++)}function l(h,c){let d=0,p=0,u=0,g=0,_=0;const m=c.matrixWorldInverse;for(let f=0,M=h.length;f<M;f++){const S=h[f];if(S.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(S.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),o.copy(S.matrixWorld),o.premultiply(m),a.extractRotation(o),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:r,setupView:l,state:n}}function Ac(s){const t=new Eg(s),e=[],n=[];function i(c){h.camera=c,e.length=0,n.length=0}function o(c){e.push(c)}function a(c){n.push(c)}function r(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function Tg(s){let t=new WeakMap;function e(i,o=0){const a=t.get(i);let r;return a===void 0?(r=new Ac(s),t.set(i,[r])):o>=a.length?(r=new Ac(s),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`;function Pg(s,t,e){let n=new Kr;const i=new Ft,o=new Ft,a=new fe,r=new Vu({depthPacking:Zd}),l=new Wu,h={},c=e.maxTextureSize,d={[Jn]:Ze,[Ze]:Jn,[Ke]:Ke},p=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Ag,fragmentShader:Cg}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new N(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let f=this.type;this.render=function(E,P,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),v=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),D=s.state;D.setBlending(jn),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=f!==Fn&&this.type===Fn,V=f===Fn&&this.type!==Fn;for(let U=0,k=E.length;U<k;U++){const z=E[U],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const K=B.getFrameExtents();if(i.multiply(K),o.copy(B.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(o.x=Math.floor(c/K.x),i.x=o.x*K.x,B.mapSize.x=o.x),i.y>c&&(o.y=Math.floor(c/K.y),i.y=o.y*K.y,B.mapSize.y=o.y)),B.map===null||O===!0||V===!0){const pt=this.type!==Fn?{minFilter:xn,magFilter:xn}:{};B.map!==null&&B.map.dispose(),B.map=new xi(i.x,i.y,pt),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const Q=B.getViewportCount();for(let pt=0;pt<Q;pt++){const Lt=B.getViewport(pt);a.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),D.viewport(a),B.updateMatrices(z,pt),n=B.getFrustum(),x(P,A,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Fn&&M(B,A),B.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(b,v,T)};function M(E,P){const A=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xi(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,A,p,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,A,u,_,null)}function S(E,P,A,b){let v=null;const T=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)v=T;else if(v=A.isPointLight===!0?l:r,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const D=v.uuid,O=P.uuid;let V=h[D];V===void 0&&(V={},h[D]=V);let U=V[O];U===void 0&&(U=v.clone(),V[O]=U,P.addEventListener("dispose",y)),v=U}if(v.visible=P.visible,v.wireframe=P.wireframe,b===Fn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:d[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const D=s.properties.get(v);D.light=A}return v}function x(E,P,A,b,v){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Fn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=t.update(E),V=E.material;if(Array.isArray(V)){const U=O.groups;for(let k=0,z=U.length;k<z;k++){const B=U[k],K=V[B.materialIndex];if(K&&K.visible){const Q=S(E,K,b,v);E.onBeforeShadow(s,E,P,A,O,Q,B),s.renderBufferDirect(A,null,O,Q,E,B),E.onAfterShadow(s,E,P,A,O,Q,B)}}}else if(V.visible){const U=S(E,V,b,v);E.onBeforeShadow(s,E,P,A,O,U,null),s.renderBufferDirect(A,null,O,U,E,null),E.onAfterShadow(s,E,P,A,O,U,null)}}const D=E.children;for(let O=0,V=D.length;O<V;O++)x(D[O],P,A,b,v)}function y(E){E.target.removeEventListener("dispose",y);for(const A in h){const b=h[A],v=E.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}const Rg={[$a]:Ya,[qa]:Za,[ja]:Ja,[es]:Ka,[Ya]:$a,[Za]:qa,[Ja]:ja,[Ka]:es};function Lg(s,t){function e(){let G=!1;const _t=new fe;let j=null;const et=new fe(0,0,0,0);return{setMask:function(Mt){j!==Mt&&!G&&(s.colorMask(Mt,Mt,Mt,Mt),j=Mt)},setLocked:function(Mt){G=Mt},setClear:function(Mt,yt,jt,ye,ke){ke===!0&&(Mt*=ye,yt*=ye,jt*=ye),_t.set(Mt,yt,jt,ye),et.equals(_t)===!1&&(s.clearColor(Mt,yt,jt,ye),et.copy(_t))},reset:function(){G=!1,j=null,et.set(-1,0,0,0)}}}function n(){let G=!1,_t=!1,j=null,et=null,Mt=null;return{setReversed:function(yt){if(_t!==yt){const jt=t.get("EXT_clip_control");_t?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Mt;Mt=null,this.setClear(ye)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?ot(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(yt){j!==yt&&!G&&(s.depthMask(yt),j=yt)},setFunc:function(yt){if(_t&&(yt=Rg[yt]),et!==yt){switch(yt){case $a:s.depthFunc(s.NEVER);break;case Ya:s.depthFunc(s.ALWAYS);break;case qa:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case ja:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=yt}},setLocked:function(yt){G=yt},setClear:function(yt){Mt!==yt&&(_t&&(yt=1-yt),s.clearDepth(yt),Mt=yt)},reset:function(){G=!1,j=null,et=null,Mt=null,_t=!1}}}function i(){let G=!1,_t=null,j=null,et=null,Mt=null,yt=null,jt=null,ye=null,ke=null;return{setTest:function(ce){G||(ce?ot(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(ce){_t!==ce&&!G&&(s.stencilMask(ce),_t=ce)},setFunc:function(ce,dn,Tn){(j!==ce||et!==dn||Mt!==Tn)&&(s.stencilFunc(ce,dn,Tn),j=ce,et=dn,Mt=Tn)},setOp:function(ce,dn,Tn){(yt!==ce||jt!==dn||ye!==Tn)&&(s.stencilOp(ce,dn,Tn),yt=ce,jt=dn,ye=Tn)},setLocked:function(ce){G=ce},setClear:function(ce){ke!==ce&&(s.clearStencil(ce),ke=ce)},reset:function(){G=!1,_t=null,j=null,et=null,Mt=null,yt=null,jt=null,ye=null,ke=null}}}const o=new e,a=new n,r=new i,l=new WeakMap,h=new WeakMap;let c={},d={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,M=null,S=null,x=null,y=null,E=null,P=new Bt(0,0,0),A=0,b=!1,v=null,T=null,D=null,O=null,V=null;const U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,z=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=z>=2);let K=null,Q={};const pt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Ht=new fe().fromArray(pt),q=new fe().fromArray(Lt);function at(G,_t,j,et){const Mt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(G,yt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<j;jt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(_t,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(_t+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return yt}const vt={};vt[s.TEXTURE_2D]=at(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=at(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=at(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=at(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),ot(s.DEPTH_TEST),a.setFunc(es),mt(!1),gt(xl),ot(s.CULL_FACE),L(jn);function ot(G){c[G]!==!0&&(s.enable(G),c[G]=!0)}function It(G){c[G]!==!1&&(s.disable(G),c[G]=!1)}function it(G,_t){return d[G]!==_t?(s.bindFramebuffer(G,_t),d[G]=_t,G===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=_t),G===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=_t),!0):!1}function rt(G,_t){let j=u,et=!1;if(G){j=p.get(_t),j===void 0&&(j=[],p.set(_t,j));const Mt=G.textures;if(j.length!==Mt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,jt=Mt.length;yt<jt;yt++)j[yt]=s.COLOR_ATTACHMENT0+yt;j.length=Mt.length,et=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,et=!0);et&&s.drawBuffers(j)}function St(G){return g!==G?(s.useProgram(G),g=G,!0):!1}const Rt={[pi]:s.FUNC_ADD,[wd]:s.FUNC_SUBTRACT,[Ed]:s.FUNC_REVERSE_SUBTRACT};Rt[Td]=s.MIN,Rt[Ad]=s.MAX;const Tt={[Cd]:s.ZERO,[Pd]:s.ONE,[Rd]:s.SRC_COLOR,[Wa]:s.SRC_ALPHA,[Nd]:s.SRC_ALPHA_SATURATE,[Dd]:s.DST_COLOR,[Id]:s.DST_ALPHA,[Ld]:s.ONE_MINUS_SRC_COLOR,[Xa]:s.ONE_MINUS_SRC_ALPHA,[kd]:s.ONE_MINUS_DST_COLOR,[Fd]:s.ONE_MINUS_DST_ALPHA,[Ud]:s.CONSTANT_COLOR,[Od]:s.ONE_MINUS_CONSTANT_COLOR,[Bd]:s.CONSTANT_ALPHA,[zd]:s.ONE_MINUS_CONSTANT_ALPHA};function L(G,_t,j,et,Mt,yt,jt,ye,ke,ce){if(G===jn){_===!0&&(It(s.BLEND),_=!1);return}if(_===!1&&(ot(s.BLEND),_=!0),G!==bd){if(G!==m||ce!==b){if((f!==pi||x!==pi)&&(s.blendEquation(s.FUNC_ADD),f=pi,x=pi),ce)switch(G){case qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vl:s.blendFunc(s.ONE,s.ONE);break;case yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ml:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}M=null,S=null,y=null,E=null,P.set(0,0,0),A=0,m=G,b=ce}return}Mt=Mt||_t,yt=yt||j,jt=jt||et,(_t!==f||Mt!==x)&&(s.blendEquationSeparate(Rt[_t],Rt[Mt]),f=_t,x=Mt),(j!==M||et!==S||yt!==y||jt!==E)&&(s.blendFuncSeparate(Tt[j],Tt[et],Tt[yt],Tt[jt]),M=j,S=et,y=yt,E=jt),(ye.equals(P)===!1||ke!==A)&&(s.blendColor(ye.r,ye.g,ye.b,ke),P.copy(ye),A=ke),m=G,b=!1}function ut(G,_t){G.side===Ke?It(s.CULL_FACE):ot(s.CULL_FACE);let j=G.side===Ze;_t&&(j=!j),mt(j),G.blending===qi&&G.transparent===!1?L(jn):L(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),o.setMask(G.colorWrite);const et=G.stencilWrite;r.setTest(et),et&&(r.setMask(G.stencilWriteMask),r.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),r.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(G){v!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),v=G)}function gt(G){G!==Md?(ot(s.CULL_FACE),G!==T&&(G===xl?s.cullFace(s.BACK):G===Sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),T=G}function ct(G){G!==D&&(k&&s.lineWidth(G),D=G)}function zt(G,_t,j){G?(ot(s.POLYGON_OFFSET_FILL),(O!==_t||V!==j)&&(s.polygonOffset(_t,j),O=_t,V=j)):It(s.POLYGON_OFFSET_FILL)}function bt(G){G?ot(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function I(G){G===void 0&&(G=s.TEXTURE0+U-1),K!==G&&(s.activeTexture(G),K=G)}function w(G,_t,j){j===void 0&&(K===null?j=s.TEXTURE0+U-1:j=K);let et=Q[j];et===void 0&&(et={type:void 0,texture:void 0},Q[j]=et),(et.type!==G||et.texture!==_t)&&(K!==j&&(s.activeTexture(j),K=j),s.bindTexture(G,_t||vt[G]),et.type=G,et.texture=_t)}function X(){const G=Q[K];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function lt(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(G){Ht.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),Ht.copy(G))}function Ct(G){q.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),q.copy(G))}function ie(G,_t){let j=h.get(_t);j===void 0&&(j=new WeakMap,h.set(_t,j));let et=j.get(G);et===void 0&&(et=s.getUniformBlockIndex(_t,G.name),j.set(G,et))}function Zt(G,_t){const et=h.get(_t).get(G);l.get(_t)!==et&&(s.uniformBlockBinding(_t,et,G.__bindingPointIndex),l.set(_t,et))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},K=null,Q={},d={},p=new WeakMap,u=[],g=null,_=!1,m=null,f=null,M=null,S=null,x=null,y=null,E=null,P=new Bt(0,0,0),A=0,b=!1,v=null,T=null,D=null,O=null,V=null,Ht.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:ot,disable:It,bindFramebuffer:it,drawBuffers:rt,useProgram:St,setBlending:L,setMaterial:ut,setFlipSided:mt,setCullFace:gt,setLineWidth:ct,setPolygonOffset:zt,setScissorTest:bt,activeTexture:I,bindTexture:w,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:At,texImage3D:Vt,updateUBOMapping:ie,uniformBlockBinding:Zt,texStorage2D:ee,texStorage3D:lt,texSubImage2D:Z,texSubImage3D:Dt,compressedTexSubImage2D:dt,compressedTexSubImage3D:wt,scissor:Xt,viewport:Ct,reset:ge}}function Ig(s,t,e,n,i,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ft,c=new WeakMap;let d;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return u?new OffscreenCanvas(I,w):Ps("canvas")}function _(I,w,X){let tt=1;const nt=bt(I);if((nt.width>X||nt.height>X)&&(tt=X/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Z=Math.floor(tt*nt.width),Dt=Math.floor(tt*nt.height);d===void 0&&(d=g(Z,Dt));const dt=w?g(Z,Dt):d;return dt.width=Z,dt.height=Dt,dt.getContext("2d").drawImage(I,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+Dt+")."),dt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function f(I){s.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,w,X,tt,nt=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=w;if(w===s.RED&&(X===s.FLOAT&&(Z=s.R32F),X===s.HALF_FLOAT&&(Z=s.R16F),X===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.R8UI),X===s.UNSIGNED_SHORT&&(Z=s.R16UI),X===s.UNSIGNED_INT&&(Z=s.R32UI),X===s.BYTE&&(Z=s.R8I),X===s.SHORT&&(Z=s.R16I),X===s.INT&&(Z=s.R32I)),w===s.RG&&(X===s.FLOAT&&(Z=s.RG32F),X===s.HALF_FLOAT&&(Z=s.RG16F),X===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RG8UI),X===s.UNSIGNED_SHORT&&(Z=s.RG16UI),X===s.UNSIGNED_INT&&(Z=s.RG32UI),X===s.BYTE&&(Z=s.RG8I),X===s.SHORT&&(Z=s.RG16I),X===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),X===s.UNSIGNED_INT&&(Z=s.RGB32UI),X===s.BYTE&&(Z=s.RGB8I),X===s.SHORT&&(Z=s.RGB16I),X===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),X===s.UNSIGNED_INT&&(Z=s.RGBA32UI),X===s.BYTE&&(Z=s.RGBA8I),X===s.SHORT&&(Z=s.RGBA16I),X===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const Dt=nt?Ro:ae.getTransfer(tt);X===s.FLOAT&&(Z=s.RGBA32F),X===s.HALF_FLOAT&&(Z=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Z=Dt===he?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(I,w){let X;return I?w===null||w===_i||w===ss?X=s.DEPTH24_STENCIL8:w===Dn?X=s.DEPTH32F_STENCIL8:w===Cs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_i||w===ss?X=s.DEPTH_COMPONENT24:w===Dn?X=s.DEPTH_COMPONENT32F:w===Cs&&(X=s.DEPTH_COMPONENT16),X}function y(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==sn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){const w=I.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&c.delete(w)}function P(I){const w=I.target;w.removeEventListener("dispose",P),v(w)}function A(I){const w=n.get(I);if(w.__webglInit===void 0)return;const X=I.source,tt=p.get(X);if(tt){const nt=tt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(I),Object.keys(tt).length===0&&p.delete(X)}n.remove(I)}function b(I){const w=n.get(I);s.deleteTexture(w.__webglTexture);const X=I.source,tt=p.get(X);delete tt[w.__cacheKey],a.memory.textures--}function v(I){const w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let nt=0;nt<w.__webglFramebuffer[tt].length;nt++)s.deleteFramebuffer(w.__webglFramebuffer[tt][nt]);else s.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[tt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const X=I.textures;for(let tt=0,nt=X.length;tt<nt;tt++){const Z=n.get(X[tt]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(X[tt])}n.remove(I)}let T=0;function D(){T=0}function O(){const I=T;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),T+=1,I}function V(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function U(I,w){const X=n.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){const tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(X,I,w);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function k(I,w){const X=n.get(I);if(I.version>0&&X.__version!==I.version){q(X,I,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function z(I,w){const X=n.get(I);if(I.version>0&&X.__version!==I.version){q(X,I,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function B(I,w){const X=n.get(I);if(I.version>0&&X.__version!==I.version){at(X,I,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const K={[er]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[nr]:s.MIRRORED_REPEAT},Q={[xn]:s.NEAREST,[jd]:s.NEAREST_MIPMAP_NEAREST,[Vs]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Ko]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},pt={[Qd]:s.NEVER,[ou]:s.ALWAYS,[tu]:s.LESS,[Sh]:s.LEQUAL,[eu]:s.EQUAL,[su]:s.GEQUAL,[nu]:s.GREATER,[iu]:s.NOTEQUAL};function Lt(I,w){if(w.type===Dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===sn||w.magFilter===Ko||w.magFilter===Vs||w.magFilter===gi||w.minFilter===sn||w.minFilter===Ko||w.minFilter===Vs||w.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,K[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,K[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,K[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Q[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Q[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==Vs&&w.minFilter!==gi||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ht(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",E));const tt=w.source;let nt=p.get(tt);nt===void 0&&(nt={},p.set(tt,nt));const Z=V(w);if(Z!==I.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),nt[Z].usedTimes++;const Dt=nt[I.__cacheKey];Dt!==void 0&&(nt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(w)),I.__cacheKey=Z,I.__webglTexture=nt[Z].texture}return X}function q(I,w,X){let tt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=s.TEXTURE_3D);const nt=Ht(I,w),Z=w.source;e.bindTexture(tt,I.__webglTexture,s.TEXTURE0+X);const Dt=n.get(Z);if(Z.version!==Dt.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);const dt=ae.getPrimaries(ae.workingColorSpace),wt=w.colorSpace===qn?null:ae.getPrimaries(w.colorSpace),ee=w.colorSpace===qn||dt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let lt=_(w.image,!1,i.maxTextureSize);lt=zt(w,lt);const At=o.convert(w.format,w.colorSpace),Vt=o.convert(w.type);let Xt=S(w.internalFormat,At,Vt,w.colorSpace,w.isVideoTexture);Lt(tt,w);let Ct;const ie=w.mipmaps,Zt=w.isVideoTexture!==!0,ge=Dt.__version===void 0||nt===!0,G=Z.dataReady,_t=y(w,lt);if(w.isDepthTexture)Xt=x(w.format===os,w.type),ge&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,Xt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Xt,lt.width,lt.height,0,At,Vt,null));else if(w.isDataTexture)if(ie.length>0){Zt&&ge&&e.texStorage2D(s.TEXTURE_2D,_t,Xt,ie[0].width,ie[0].height);for(let j=0,et=ie.length;j<et;j++)Ct=ie[j],Zt?G&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Ct.width,Ct.height,At,Vt,Ct.data):e.texImage2D(s.TEXTURE_2D,j,Xt,Ct.width,Ct.height,0,At,Vt,Ct.data);w.generateMipmaps=!1}else Zt?(ge&&e.texStorage2D(s.TEXTURE_2D,_t,Xt,lt.width,lt.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,At,Vt,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Xt,lt.width,lt.height,0,At,Vt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Xt,ie[0].width,ie[0].height,lt.depth);for(let j=0,et=ie.length;j<et;j++)if(Ct=ie[j],w.format!==_n)if(At!==null)if(Zt){if(G)if(w.layerUpdates.size>0){const Mt=ic(Ct.width,Ct.height,w.format,w.type);for(const yt of w.layerUpdates){const jt=Ct.data.subarray(yt*Mt/Ct.data.BYTES_PER_ELEMENT,(yt+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,yt,Ct.width,Ct.height,1,At,jt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Ct.width,Ct.height,lt.depth,At,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Xt,Ct.width,Ct.height,lt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Ct.width,Ct.height,lt.depth,At,Vt,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Xt,Ct.width,Ct.height,lt.depth,0,At,Vt,Ct.data)}else{Zt&&ge&&e.texStorage2D(s.TEXTURE_2D,_t,Xt,ie[0].width,ie[0].height);for(let j=0,et=ie.length;j<et;j++)Ct=ie[j],w.format!==_n?At!==null?Zt?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Xt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?G&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,Ct.width,Ct.height,At,Vt,Ct.data):e.texImage2D(s.TEXTURE_2D,j,Xt,Ct.width,Ct.height,0,At,Vt,Ct.data)}else if(w.isDataArrayTexture)if(Zt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Xt,lt.width,lt.height,lt.depth),G)if(w.layerUpdates.size>0){const j=ic(lt.width,lt.height,w.format,w.type);for(const et of w.layerUpdates){const Mt=lt.data.subarray(et*j/lt.data.BYTES_PER_ELEMENT,(et+1)*j/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,At,Vt,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Vt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Xt,lt.width,lt.height,lt.depth,0,At,Vt,lt.data);else if(w.isData3DTexture)Zt?(ge&&e.texStorage3D(s.TEXTURE_3D,_t,Xt,lt.width,lt.height,lt.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Vt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Xt,lt.width,lt.height,lt.depth,0,At,Vt,lt.data);else if(w.isFramebufferTexture){if(ge)if(Zt)e.texStorage2D(s.TEXTURE_2D,_t,Xt,lt.width,lt.height);else{let j=lt.width,et=lt.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,Xt,j,et,0,At,Vt,null),j>>=1,et>>=1}}else if(ie.length>0){if(Zt&&ge){const j=bt(ie[0]);e.texStorage2D(s.TEXTURE_2D,_t,Xt,j.width,j.height)}for(let j=0,et=ie.length;j<et;j++)Ct=ie[j],Zt?G&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,At,Vt,Ct):e.texImage2D(s.TEXTURE_2D,j,Xt,At,Vt,Ct);w.generateMipmaps=!1}else if(Zt){if(ge){const j=bt(lt);e.texStorage2D(s.TEXTURE_2D,_t,Xt,j.width,j.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Vt,lt)}else e.texImage2D(s.TEXTURE_2D,0,Xt,At,Vt,lt);m(w)&&f(tt),Dt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function at(I,w,X){if(w.image.length!==6)return;const tt=Ht(I,w),nt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);const Z=n.get(nt);if(nt.version!==Z.__version||tt===!0){e.activeTexture(s.TEXTURE0+X);const Dt=ae.getPrimaries(ae.workingColorSpace),dt=w.colorSpace===qn?null:ae.getPrimaries(w.colorSpace),wt=w.colorSpace===qn||Dt===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ee=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!ee&&!lt?At[et]=_(w.image[et],!0,i.maxCubemapSize):At[et]=lt?w.image[et].image:w.image[et],At[et]=zt(w,At[et]);const Vt=At[0],Xt=o.convert(w.format,w.colorSpace),Ct=o.convert(w.type),ie=S(w.internalFormat,Xt,Ct,w.colorSpace),Zt=w.isVideoTexture!==!0,ge=Z.__version===void 0||tt===!0,G=nt.dataReady;let _t=y(w,Vt);Lt(s.TEXTURE_CUBE_MAP,w);let j;if(ee){Zt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,ie,Vt.width,Vt.height);for(let et=0;et<6;et++){j=At[et].mipmaps;for(let Mt=0;Mt<j.length;Mt++){const yt=j[Mt];w.format!==_n?Xt!==null?Zt?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,yt.width,yt.height,Xt,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,ie,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,0,0,yt.width,yt.height,Xt,Ct,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt,ie,yt.width,yt.height,0,Xt,Ct,yt.data)}}}else{if(j=w.mipmaps,Zt&&ge){j.length>0&&_t++;const et=bt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,ie,et.width,et.height)}for(let et=0;et<6;et++)if(lt){Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,Xt,Ct,At[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,At[et].width,At[et].height,0,Xt,Ct,At[et].data);for(let Mt=0;Mt<j.length;Mt++){const jt=j[Mt].image[et].image;Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,jt.width,jt.height,Xt,Ct,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,ie,jt.width,jt.height,0,Xt,Ct,jt.data)}}else{Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Xt,Ct,At[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,Xt,Ct,At[et]);for(let Mt=0;Mt<j.length;Mt++){const yt=j[Mt];Zt?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,0,0,Xt,Ct,yt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Mt+1,ie,Xt,Ct,yt.image[et])}}}m(w)&&f(s.TEXTURE_CUBE_MAP),Z.__version=nt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function vt(I,w,X,tt,nt,Z){const Dt=o.convert(X.format,X.colorSpace),dt=o.convert(X.type),wt=S(X.internalFormat,Dt,dt,X.colorSpace),ee=n.get(w),lt=n.get(X);if(lt.__renderTarget=w,!ee.__hasExternalTextures){const At=Math.max(1,w.width>>Z),Vt=Math.max(1,w.height>>Z);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,wt,At,Vt,w.depth,0,Dt,dt,null):e.texImage2D(nt,Z,wt,At,Vt,0,Dt,dt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),gt(w)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,nt,lt.__webglTexture,0,mt(w)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,nt,lt.__webglTexture,Z),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(I,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){const tt=w.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,Z=x(w.stencilBuffer,nt),Dt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=mt(w);gt(w)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Z,w.width,w.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,I)}else{const tt=w.textures;for(let nt=0;nt<tt.length;nt++){const Z=tt[nt],Dt=o.convert(Z.format,Z.colorSpace),dt=o.convert(Z.type),wt=S(Z.internalFormat,Dt,dt,Z.colorSpace),ee=mt(w);X&&gt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,wt,w.width,w.height):gt(w)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,wt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,wt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(w.depthTexture);tt.__renderTarget=w,(!tt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);const nt=tt.__webglTexture,Z=mt(w);if(w.depthTexture.format===ji)gt(w)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(w.depthTexture.format===os)gt(w)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function it(I){const w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const tt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=tt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");It(w.__webglFramebuffer,I)}else if(X){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=s.createRenderbuffer(),ot(w.__webglDepthbuffer[tt],I,!1);else{const nt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ot(w.__webglDepthbuffer,I,!1);else{const tt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(I,w,X){const tt=n.get(I);w!==void 0&&vt(tt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&it(I)}function St(I){const w=I.texture,X=n.get(I),tt=n.get(w);I.addEventListener("dispose",P);const nt=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=w.version,a.memory.textures++),Z){X.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[dt]=[];for(let wt=0;wt<w.mipmaps.length;wt++)X.__webglFramebuffer[dt][wt]=s.createFramebuffer()}else X.__webglFramebuffer[dt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)X.__webglFramebuffer[dt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let dt=0,wt=nt.length;dt<wt;dt++){const ee=n.get(nt[dt]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&gt(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let dt=0;dt<nt.length;dt++){const wt=nt[dt];X.__webglColorRenderbuffer[dt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[dt]);const ee=o.convert(wt.format,wt.colorSpace),lt=o.convert(wt.type),At=S(wt.internalFormat,ee,lt,wt.colorSpace,I.isXRRenderTarget===!0),Vt=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,At,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,X.__webglColorRenderbuffer[dt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)vt(X.__webglFramebuffer[dt][wt],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,wt);else vt(X.__webglFramebuffer[dt],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let dt=0,wt=nt.length;dt<wt;dt++){const ee=nt[dt],lt=n.get(ee);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),Lt(s.TEXTURE_2D,ee),vt(X.__webglFramebuffer,I,ee,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,0),m(ee)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let dt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(dt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,tt.__webglTexture),Lt(dt,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)vt(X.__webglFramebuffer[wt],I,w,s.COLOR_ATTACHMENT0,dt,wt);else vt(X.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,dt,0);m(w)&&f(dt),e.unbindTexture()}I.depthBuffer&&it(I)}function Rt(I){const w=I.textures;for(let X=0,tt=w.length;X<tt;X++){const nt=w[X];if(m(nt)){const Z=M(I),Dt=n.get(nt).__webglTexture;e.bindTexture(Z,Dt),f(Z),e.unbindTexture()}}}const Tt=[],L=[];function ut(I){if(I.samples>0){if(gt(I)===!1){const w=I.textures,X=I.width,tt=I.height;let nt=s.COLOR_BUFFER_BIT;const Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(I),dt=w.length>1;if(dt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),dt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const ee=n.get(w[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,X,tt,0,0,X,tt,nt,s.NEAREST),l===!0&&(Tt.length=0,L.length=0,Tt.push(s.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Tt.push(Z),L.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),dt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const ee=n.get(w[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function mt(I){return Math.min(i.maxSamples,I.samples)}function gt(I){const w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ct(I){const w=a.render.frame;c.get(I)!==w&&(c.set(I,w),I.update())}function zt(I,w){const X=I.colorSpace,tt=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==as&&X!==qn&&(ae.getTransfer(X)===he?(tt!==_n||nt!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=rt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=gt}function Fg(s,t){function e(n,i=qn){let o;const a=ae.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Gr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return s.BYTE;if(n===uh)return s.SHORT;if(n===Cs)return s.UNSIGNED_SHORT;if(n===zr)return s.INT;if(n===_i)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Ds)return s.HALF_FLOAT;if(n===fh)return s.ALPHA;if(n===mh)return s.RGB;if(n===_n)return s.RGBA;if(n===gh)return s.LUMINANCE;if(n===_h)return s.LUMINANCE_ALPHA;if(n===ji)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===xh)return s.RED;if(n===Vr)return s.RED_INTEGER;if(n===vh)return s.RG;if(n===Wr)return s.RG_INTEGER;if(n===Xr)return s.RGBA_INTEGER;if(n===bo||n===wo||n===Eo||n===To)if(a===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===bo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===bo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ir||n===sr||n===or||n===ar)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ir)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===or)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ar)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rr||n===lr||n===cr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===rr||n===lr)return a===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===cr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hr||n===dr||n===ur||n===pr||n===fr||n===mr||n===gr||n===_r||n===xr||n===vr||n===yr||n===Mr||n===Sr||n===br)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===hr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ur)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_r)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===br)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===wr||n===Er)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ao)return a===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Er)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yh||n===Tr||n===Ar||n===Cr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ao)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Tr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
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

}`;class Ng{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Oe,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:Dg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends Mi{constructor(t,e){super();const n=this;let i=null,o=1,a=null,r="local-floor",l=1,h=null,c=null,d=null,p=null,u=null,g=null;const _=new Ng,m=e.getContextAttributes();let f=null,M=null;const S=[],x=[],y=new Ft;let E=null;const P=new nn;P.viewport=new fe;const A=new nn;A.viewport=new fe;const b=[P,A],v=new tp;let T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=S[q];return at===void 0&&(at=new _a,S[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=S[q];return at===void 0&&(at=new _a,S[q]=at),at.getGripSpace()},this.getHand=function(q){let at=S[q];return at===void 0&&(at=new _a,S[q]=at),at.getHandSpace()};function O(q){const at=x.indexOf(q.inputSource);if(at===-1)return;const vt=S[at];vt!==void 0&&(vt.update(q.inputSource,q.frame,h||a),vt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",U);for(let q=0;q<S.length;q++){const at=x[q];at!==null&&(x[q]=null,S[q].disconnect(at))}T=null,D=null,_.reset(),t.setRenderTarget(f),u=null,p=null,d=null,i=null,M=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",V),i.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,ot=null,It=null;m.depth&&(It=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?os:ji,ot=m.stencil?ss:_i);const it={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:o};d=new XRWebGLBinding(i,e),p=d.createProjectionLayer(it),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new xi(p.textureWidth,p.textureHeight,{format:_n,type:Un,depthTexture:new Nh(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new xi(u.framebufferWidth,u.framebufferHeight,{format:_n,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(r),Ht.setContext(i),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(q){for(let at=0;at<q.removed.length;at++){const vt=q.removed[at],ot=x.indexOf(vt);ot>=0&&(x[ot]=null,S[ot].disconnect(vt))}for(let at=0;at<q.added.length;at++){const vt=q.added[at];let ot=x.indexOf(vt);if(ot===-1){for(let it=0;it<S.length;it++)if(it>=x.length){x.push(vt),ot=it;break}else if(x[it]===null){x[it]=vt,ot=it;break}if(ot===-1)break}const It=S[ot];It&&It.connect(vt)}}const k=new R,z=new R;function B(q,at,vt){k.setFromMatrixPosition(at.matrixWorld),z.setFromMatrixPosition(vt.matrixWorld);const ot=k.distanceTo(z),It=at.projectionMatrix.elements,it=vt.projectionMatrix.elements,rt=It[14]/(It[10]-1),St=It[14]/(It[10]+1),Rt=(It[9]+1)/It[5],Tt=(It[9]-1)/It[5],L=(It[8]-1)/It[0],ut=(it[8]+1)/it[0],mt=rt*L,gt=rt*ut,ct=ot/(-L+ut),zt=ct*-L;if(at.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(zt),q.translateZ(ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),It[10]===-1)q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const bt=rt+ct,I=St+ct,w=mt-zt,X=gt+(ot-zt),tt=Rt*St/I*bt,nt=Tt*St/I*bt;q.projectionMatrix.makePerspective(w,X,tt,nt,bt,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let at=q.near,vt=q.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),v.near=A.near=P.near=at,v.far=A.far=P.far=vt,(T!==v.near||D!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,D=v.far),P.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,v.layers.mask=P.layers.mask|A.layers.mask;const ot=q.parent,It=v.cameras;K(v,ot);for(let it=0;it<It.length;it++)K(It[it],ot);It.length===2?B(v,P,A):v.projectionMatrix.copy(P.projectionMatrix),Q(q,v,ot)};function Q(q,at,vt){vt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(vt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Rr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let pt=null;function Lt(q,at){if(c=at.getViewerPose(h||a),g=at,c!==null){const vt=c.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ot=!1;vt.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let rt=0;rt<vt.length;rt++){const St=vt[rt];let Rt=null;if(u!==null)Rt=u.getViewport(St);else{const L=d.getViewSubImage(p,St);Rt=L.viewport,rt===0&&(t.setRenderTargetTextures(M,L.colorTexture,p.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(M))}let Tt=b[rt];Tt===void 0&&(Tt=new nn,Tt.layers.enable(rt),Tt.viewport=new fe,b[rt]=Tt),Tt.matrix.fromArray(St.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(St.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),rt===0&&(v.matrix.copy(Tt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push(Tt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const rt=d.getDepthInformation(vt[0]);rt&&rt.isValid&&rt.texture&&_.init(t,rt,i.renderState)}}for(let vt=0;vt<S.length;vt++){const ot=x[vt],It=S[vt];ot!==null&&It!==void 0&&It.update(ot,at,h||a)}pt&&pt(q,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const Ht=new zh;Ht.setAnimationLoop(Lt),this.setAnimationLoop=function(q){pt=q},this.dispose=function(){}}}const hi=new yn,Og=new me;function Bg(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ch(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),c(m,f)):f.isMeshStandardMaterial?(o(m,f),p(m,f),f.isMeshPhysicalMaterial&&u(m,f,x)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),_(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?h(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ze&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ze&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),S=M.envMap,x=M.envMapRotation;S&&(m.envMap.value=S,hi.copy(x),hi.x*=-1,hi.y*=-1,hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(hi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zg(s,t,e,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const x=S.program;n.uniformBlockBinding(M,x)}function h(M,S){let x=i[M.id];x===void 0&&(g(M),x=c(M),i[M.id]=x,M.addEventListener("dispose",m));const y=S.program;n.updateUBOMapping(M,y);const E=t.render.frame;o[M.id]!==E&&(p(M),o[M.id]=E)}function c(M){const S=d();M.__bindingPointIndex=S;const x=s.createBuffer(),y=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function d(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const S=i[M.id],x=M.uniforms,y=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,P=x.length;E<P;E++){const A=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,v=A.length;b<v;b++){const T=A[b];if(u(T,E,b,y)===!0){const D=T.__offset,O=Array.isArray(T.value)?T.value:[T.value];let V=0;for(let U=0;U<O.length;U++){const k=O[U],z=_(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,D+V,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,V),V+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,S,x,y){const E=M.value,P=S+"_"+x;if(y[P]===void 0)return typeof E=="number"||typeof E=="boolean"?y[P]=E:y[P]=E.clone(),!0;{const A=y[P];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return y[P]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(M){const S=M.uniforms;let x=0;const y=16;for(let P=0,A=S.length;P<A;P++){const b=Array.isArray(S[P])?S[P]:[S[P]];for(let v=0,T=b.length;v<T;v++){const D=b[v],O=Array.isArray(D.value)?D.value:[D.value];for(let V=0,U=O.length;V<U;V++){const k=O[V],z=_(k),B=x%y,K=B%z.boundary,Q=B+K;x+=K,Q!==0&&y-Q<z.storage&&(x+=y-Q),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=z.storage}}}const E=x%y;return E>0&&(x+=y-E),M.__size=x,M.__cache={},this}function _(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete o[S.id]}function f(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},o={}}return{bind:l,update:h,dispose:f}}class Gg{constructor(t={}){const{canvas:e=lu(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=Kn,this.toneMappingExposure=1;const x=this;let y=!1,E=0,P=0,A=null,b=-1,v=null;const T=new fe,D=new fe;let O=null;const V=new Bt(0);let U=0,k=e.width,z=e.height,B=1,K=null,Q=null;const pt=new fe(0,0,k,z),Lt=new fe(0,0,k,z);let Ht=!1;const q=new Kr;let at=!1,vt=!1;this.transmissionResolutionScale=1;const ot=new me,It=new me,it=new R,rt=new fe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Tt(){return A===null?B:1}let L=n;function ut(C,H){return e.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Br}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){const H="webgl2";if(L=ut(H,C),L===null)throw ut(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let mt,gt,ct,zt,bt,I,w,X,tt,nt,Z,Dt,dt,wt,ee,lt,At,Vt,Xt,Ct,ie,Zt,ge,G;function _t(){mt=new Z0(L),mt.init(),Zt=new Fg(L,mt),gt=new W0(L,mt,t,Zt),ct=new Lg(L,mt),gt.reverseDepthBuffer&&p&&ct.buffers.depth.setReversed(!0),zt=new tm(L),bt=new xg,I=new Ig(L,mt,ct,bt,gt,Zt,zt),w=new $0(x),X=new K0(x),tt=new op(L),ge=new H0(L,tt),nt=new J0(L,tt,zt,ge),Z=new nm(L,nt,tt,zt),Xt=new em(L,gt,I),lt=new X0(bt),Dt=new _g(x,w,X,mt,gt,ge,lt),dt=new Bg(x,bt),wt=new yg,ee=new Tg(mt),Vt=new G0(x,w,X,ct,Z,u,l),At=new Pg(x,Z,gt),G=new zg(L,zt,gt,ct),Ct=new V0(L,mt,zt),ie=new Q0(L,mt,zt),zt.programs=Dt.programs,x.capabilities=gt,x.extensions=mt,x.properties=bt,x.renderLists=wt,x.shadowMap=At,x.state=ct,x.info=zt}_t();const j=new Ug(x,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(k,z,!1))},this.getSize=function(C){return C.set(k,z)},this.setSize=function(C,H,$=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,z=H,e.width=Math.floor(C*B),e.height=Math.floor(H*B),$===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(k*B,z*B).floor()},this.setDrawingBufferSize=function(C,H,$){k=C,z=H,B=$,e.width=Math.floor(C*$),e.height=Math.floor(H*$),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(pt)},this.setViewport=function(C,H,$,Y){C.isVector4?pt.set(C.x,C.y,C.z,C.w):pt.set(C,H,$,Y),ct.viewport(T.copy(pt).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(Lt)},this.setScissor=function(C,H,$,Y){C.isVector4?Lt.set(C.x,C.y,C.z,C.w):Lt.set(C,H,$,Y),ct.scissor(D.copy(Lt).multiplyScalar(B).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(C){ct.setScissorTest(Ht=C)},this.setOpaqueSort=function(C){K=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,$=!0){let Y=0;if(C){let W=!1;if(A!==null){const st=A.texture.format;W=st===Xr||st===Wr||st===Vr}if(W){const st=A.texture.type,xt=st===Un||st===_i||st===Cs||st===ss||st===Gr||st===Hr,Et=Vt.getClearColor(),Pt=Vt.getClearAlpha(),$t=Et.r,Yt=Et.g,Nt=Et.b;xt?(g[0]=$t,g[1]=Yt,g[2]=Nt,g[3]=Pt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=$t,_[1]=Yt,_[2]=Nt,_[3]=Pt,L.clearBufferiv(L.COLOR,0,_))}else Y|=L.COLOR_BUFFER_BIT}H&&(Y|=L.DEPTH_BUFFER_BIT),$&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Vt.dispose(),wt.dispose(),ee.dispose(),bt.dispose(),w.dispose(),X.dispose(),Z.dispose(),ge.dispose(),G.dispose(),Dt.dispose(),j.dispose(),j.removeEventListener("sessionstart",dl),j.removeEventListener("sessionend",ul),ii.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=zt.autoReset,H=At.enabled,$=At.autoUpdate,Y=At.needsUpdate,W=At.type;_t(),zt.autoReset=C,At.enabled=H,At.autoUpdate=$,At.needsUpdate=Y,At.type=W}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function jt(C){const H=C.target;H.removeEventListener("dispose",jt),ye(H)}function ye(C){ke(C),bt.remove(C)}function ke(C){const H=bt.get(C).programs;H!==void 0&&(H.forEach(function($){Dt.releaseProgram($)}),C.isShaderMaterial&&Dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,$,Y,W,st){H===null&&(H=St);const xt=W.isMesh&&W.matrixWorld.determinant()<0,Et=md(C,H,$,Y,W);ct.setMaterial(Y,xt);let Pt=$.index,$t=1;if(Y.wireframe===!0){if(Pt=nt.getWireframeAttribute($),Pt===void 0)return;$t=2}const Yt=$.drawRange,Nt=$.attributes.position;let se=Yt.start*$t,re=(Yt.start+Yt.count)*$t;st!==null&&(se=Math.max(se,st.start*$t),re=Math.min(re,(st.start+st.count)*$t)),Pt!==null?(se=Math.max(se,0),re=Math.min(re,Pt.count)):Nt!=null&&(se=Math.max(se,0),re=Math.min(re,Nt.count));const Ee=re-se;if(Ee<0||Ee===1/0)return;ge.setup(W,Y,Et,$,Pt);let Me,oe=Ct;if(Pt!==null&&(Me=tt.get(Pt),oe=ie,oe.setIndex(Me)),W.isMesh)Y.wireframe===!0?(ct.setLineWidth(Y.wireframeLinewidth*Tt()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(W.isLine){let Ot=Y.linewidth;Ot===void 0&&(Ot=1),ct.setLineWidth(Ot*Tt()),W.isLineSegments?oe.setMode(L.LINES):W.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else W.isPoints?oe.setMode(L.POINTS):W.isSprite&&oe.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)di("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ot=W._multiDrawStarts,Fe=W._multiDrawCounts,le=W._multiDrawCount,un=Pt?tt.get(Pt).bytesPerElement:1,bi=bt.get(Y).currentProgram.getUniforms();for(let Je=0;Je<le;Je++)bi.setValue(L,"_gl_DrawID",Je),oe.render(Ot[Je]/un,Fe[Je])}else if(W.isInstancedMesh)oe.renderInstances(se,Ee,W.count);else if($.isInstancedBufferGeometry){const Ot=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Fe=Math.min($.instanceCount,Ot);oe.renderInstances(se,Ee,Fe)}else oe.render(se,Ee)};function ce(C,H,$){C.transparent===!0&&C.side===Ke&&C.forceSinglePass===!1?(C.side=Ze,C.needsUpdate=!0,Hs(C,H,$),C.side=Jn,C.needsUpdate=!0,Hs(C,H,$),C.side=Ke):Hs(C,H,$)}this.compile=function(C,H,$=null){$===null&&($=C),f=ee.get($),f.init(H),S.push(f),$.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();const Y=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const st=W.material;if(st)if(Array.isArray(st))for(let xt=0;xt<st.length;xt++){const Et=st[xt];ce(Et,$,W),Y.add(Et)}else ce(st,$,W),Y.add(st)}),f=S.pop(),Y},this.compileAsync=function(C,H,$=null){const Y=this.compile(C,H,$);return new Promise(W=>{function st(){if(Y.forEach(function(xt){bt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){W(C);return}setTimeout(st,10)}mt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let dn=null;function Tn(C){dn&&dn(C)}function dl(){ii.stop()}function ul(){ii.start()}const ii=new zh;ii.setAnimationLoop(Tn),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(C){dn=C,j.setAnimationLoop(C),C===null?ii.stop():ii.start()},j.addEventListener("sessionstart",dl),j.addEventListener("sessionend",ul),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,A),f=ee.get(C,S.length),f.init(H),S.push(f),It.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),q.setFromProjectionMatrix(It),vt=this.localClippingEnabled,at=lt.init(this.clippingPlanes,vt),m=wt.get(C,M.length),m.init(),M.push(m),j.enabled===!0&&j.isPresenting===!0){const st=x.xr.getDepthSensingMesh();st!==null&&qo(st,H,-1/0,x.sortObjects)}qo(C,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(K,Q),Rt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Rt&&Vt.addToRenderList(m,C),this.info.render.frame++,at===!0&&lt.beginShadows();const $=f.state.shadowsArray;At.render($,C,H),at===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,W=m.transmissive;if(f.setupLights(),H.isArrayCamera){const st=H.cameras;if(W.length>0)for(let xt=0,Et=st.length;xt<Et;xt++){const Pt=st[xt];fl(Y,W,C,Pt)}Rt&&Vt.render(C);for(let xt=0,Et=st.length;xt<Et;xt++){const Pt=st[xt];pl(m,C,Pt,Pt.viewport)}}else W.length>0&&fl(Y,W,C,H),Rt&&Vt.render(C),pl(m,C,H);A!==null&&P===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,H),ge.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(f=S[S.length-1],at===!0&&lt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function qo(C,H,$,Y){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||q.intersectsSprite(C)){Y&&rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);const xt=Z.update(C),Et=C.material;Et.visible&&m.push(C,xt,Et,$,rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||q.intersectsObject(C))){const xt=Z.update(C),Et=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),rt.copy(C.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),rt.copy(xt.boundingSphere.center)),rt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(Et)){const Pt=xt.groups;for(let $t=0,Yt=Pt.length;$t<Yt;$t++){const Nt=Pt[$t],se=Et[Nt.materialIndex];se&&se.visible&&m.push(C,xt,se,$,rt.z,Nt)}}else Et.visible&&m.push(C,xt,Et,$,rt.z,null)}}const st=C.children;for(let xt=0,Et=st.length;xt<Et;xt++)qo(st[xt],H,$,Y)}function pl(C,H,$,Y){const W=C.opaque,st=C.transmissive,xt=C.transparent;f.setupLightsView($),at===!0&&lt.setGlobalState(x.clippingPlanes,$),Y&&ct.viewport(T.copy(Y)),W.length>0&&Gs(W,H,$),st.length>0&&Gs(st,H,$),xt.length>0&&Gs(xt,H,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function fl(C,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new xi(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Ds:Un,minFilter:gi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const st=f.state.transmissionRenderTarget[Y.id],xt=Y.viewport||T;st.setSize(xt.z*x.transmissionResolutionScale,xt.w*x.transmissionResolutionScale);const Et=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(V),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),Rt&&Vt.render($);const Pt=x.toneMapping;x.toneMapping=Kn;const $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),at===!0&&lt.setGlobalState(x.clippingPlanes,Y),Gs(C,$,Y),I.updateMultisampleRenderTarget(st),I.updateRenderTargetMipmap(st),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Nt=0,se=H.length;Nt<se;Nt++){const re=H[Nt],Ee=re.object,Me=re.geometry,oe=re.material,Ot=re.group;if(oe.side===Ke&&Ee.layers.test(Y.layers)){const Fe=oe.side;oe.side=Ze,oe.needsUpdate=!0,ml(Ee,$,Y,Me,oe,Ot),oe.side=Fe,oe.needsUpdate=!0,Yt=!0}}Yt===!0&&(I.updateMultisampleRenderTarget(st),I.updateRenderTargetMipmap(st))}x.setRenderTarget(Et),x.setClearColor(V,U),$t!==void 0&&(Y.viewport=$t),x.toneMapping=Pt}function Gs(C,H,$){const Y=H.isScene===!0?H.overrideMaterial:null;for(let W=0,st=C.length;W<st;W++){const xt=C[W],Et=xt.object,Pt=xt.geometry,$t=Y===null?xt.material:Y,Yt=xt.group;Et.layers.test($.layers)&&ml(Et,H,$,Pt,$t,Yt)}}function ml(C,H,$,Y,W,st){C.onBeforeRender(x,H,$,Y,W,st),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(x,H,$,Y,C,st),W.transparent===!0&&W.side===Ke&&W.forceSinglePass===!1?(W.side=Ze,W.needsUpdate=!0,x.renderBufferDirect($,H,Y,W,C,st),W.side=Jn,W.needsUpdate=!0,x.renderBufferDirect($,H,Y,W,C,st),W.side=Ke):x.renderBufferDirect($,H,Y,W,C,st),C.onAfterRender(x,H,$,Y,W,st)}function Hs(C,H,$){H.isScene!==!0&&(H=St);const Y=bt.get(C),W=f.state.lights,st=f.state.shadowsArray,xt=W.state.version,Et=Dt.getParameters(C,W.state,st,H,$),Pt=Dt.getProgramCacheKey(Et);let $t=Y.programs;Y.environment=C.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(C.isMeshStandardMaterial?X:w).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",jt),$t=new Map,Y.programs=$t);let Yt=$t.get(Pt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===xt)return _l(C,Et),Yt}else Et.uniforms=Dt.getUniforms(C),C.onBeforeCompile(Et,x),Yt=Dt.acquireProgram(Et,Pt),$t.set(Pt,Yt),Y.uniforms=Et.uniforms;const Nt=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),_l(C,Et),Y.needsLights=_d(C),Y.lightsStateVersion=xt,Y.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.lightProbe.value=W.state.probe,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.directionalShadowMap.value=W.state.directionalShadowMap,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotShadowMap.value=W.state.spotShadowMap,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMap.value=W.state.pointShadowMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Yt,Y.uniformsList=null,Yt}function gl(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Po.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function _l(C,H){const $=bt.get(C);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function md(C,H,$,Y,W){H.isScene!==!0&&(H=St),I.resetTextureUnits();const st=H.fog,xt=Y.isMeshStandardMaterial?H.environment:null,Et=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:as,Pt=(Y.isMeshStandardMaterial?X:w).get(Y.envMap||xt),$t=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,re=!!$.morphAttributes.color;let Ee=Kn;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=x.toneMapping);const Me=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=Me!==void 0?Me.length:0,Ot=bt.get(Y),Fe=f.state.lights;if(at===!0&&(vt===!0||C!==v)){const Be=C===v&&Y.id===b;lt.setState(Y,C,Be)}let le=!1;Y.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Fe.state.version||Ot.outputColorSpace!==Et||W.isBatchedMesh&&Ot.batching===!1||!W.isBatchedMesh&&Ot.batching===!0||W.isBatchedMesh&&Ot.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ot.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ot.instancing===!1||!W.isInstancedMesh&&Ot.instancing===!0||W.isSkinnedMesh&&Ot.skinning===!1||!W.isSkinnedMesh&&Ot.skinning===!0||W.isInstancedMesh&&Ot.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ot.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ot.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ot.instancingMorph===!1&&W.morphTexture!==null||Ot.envMap!==Pt||Y.fog===!0&&Ot.fog!==st||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==lt.numPlanes||Ot.numIntersection!==lt.numIntersection)||Ot.vertexAlphas!==$t||Ot.vertexTangents!==Yt||Ot.morphTargets!==Nt||Ot.morphNormals!==se||Ot.morphColors!==re||Ot.toneMapping!==Ee||Ot.morphTargetsCount!==oe)&&(le=!0):(le=!0,Ot.__version=Y.version);let un=Ot.currentProgram;le===!0&&(un=Hs(Y,H,W));let bi=!1,Je=!1,ds=!1;const xe=un.getUniforms(),on=Ot.uniforms;if(ct.useProgram(un.program)&&(bi=!0,Je=!0,ds=!0),Y.id!==b&&(b=Y.id,Je=!0),bi||v!==C){ct.buffers.depth.getReversed()?(ot.copy(C.projectionMatrix),hu(ot),du(ot),xe.setValue(L,"projectionMatrix",ot)):xe.setValue(L,"projectionMatrix",C.projectionMatrix),xe.setValue(L,"viewMatrix",C.matrixWorldInverse);const We=xe.map.cameraPosition;We!==void 0&&We.setValue(L,it.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Je=!0,ds=!0)}if(W.isSkinnedMesh){xe.setOptional(L,W,"bindMatrix"),xe.setOptional(L,W,"bindMatrixInverse");const Be=W.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),xe.setValue(L,"boneTexture",Be.boneTexture,I))}W.isBatchedMesh&&(xe.setOptional(L,W,"batchingTexture"),xe.setValue(L,"batchingTexture",W._matricesTexture,I),xe.setOptional(L,W,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",W._indirectTexture,I),xe.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",W._colorsTexture,I));const an=$.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Xt.update(W,$,un),(Je||Ot.receiveShadow!==W.receiveShadow)&&(Ot.receiveShadow=W.receiveShadow,xe.setValue(L,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(on.envMap.value=Pt,on.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(on.envMapIntensity.value=H.environmentIntensity),Je&&(xe.setValue(L,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&gd(on,ds),st&&Y.fog===!0&&dt.refreshFogUniforms(on,st),dt.refreshMaterialUniforms(on,Y,B,z,f.state.transmissionRenderTarget[C.id]),Po.upload(L,gl(Ot),on,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Po.upload(L,gl(Ot),on,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(L,"center",W.center),xe.setValue(L,"modelViewMatrix",W.modelViewMatrix),xe.setValue(L,"normalMatrix",W.normalMatrix),xe.setValue(L,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Be=Y.uniformsGroups;for(let We=0,jo=Be.length;We<jo;We++){const si=Be[We];G.update(si,un),G.bind(si,un)}}return un}function gd(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function _d(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,H,$){bt.get(C.texture).__webglTexture=H,bt.get(C.depthTexture).__webglTexture=$;const Y=bt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=$===void 0,Y.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const $=bt.get(C);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const xd=L.createFramebuffer();this.setRenderTarget=function(C,H=0,$=0){A=C,E=H,P=$;let Y=!0,W=null,st=!1,xt=!1;if(C){const Pt=bt.get(C);if(Pt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(Pt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Pt.__hasExternalTextures)I.rebindTextures(C,bt.get(C.texture).__webglTexture,bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Nt=C.depthTexture;if(Pt.__boundDepthTexture!==Nt){if(Nt!==null&&bt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(xt=!0);const Yt=bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?W=Yt[H][$]:W=Yt[H],st=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?W=bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?W=Yt[$]:W=Yt,T.copy(C.viewport),D.copy(C.scissor),O=C.scissorTest}else T.copy(pt).multiplyScalar(B).floor(),D.copy(Lt).multiplyScalar(B).floor(),O=Ht;if($!==0&&(W=xd),ct.bindFramebuffer(L.FRAMEBUFFER,W)&&Y&&ct.drawBuffers(C,W),ct.viewport(T),ct.scissor(D),ct.setScissorTest(O),st){const Pt=bt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pt.__webglTexture,$)}else if(xt){const Pt=bt.get(C.texture),$t=H;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,$,$t)}else if(C!==null&&$!==0){const Pt=bt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pt.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(C,H,$,Y,W,st,xt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){ct.bindFramebuffer(L.FRAMEBUFFER,Et);try{const Pt=C.texture,$t=Pt.format,Yt=Pt.type;if(!gt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Y&&$>=0&&$<=C.height-W&&L.readPixels(H,$,Y,W,Zt.convert($t),Zt.convert(Yt),st)}finally{const Pt=A!==null?bt.get(A).__webglFramebuffer:null;ct.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,H,$,Y,W,st,xt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&xt!==void 0&&(Et=Et[xt]),Et){const Pt=C.texture,$t=Pt.format,Yt=Pt.type;if(!gt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-Y&&$>=0&&$<=C.height-W){ct.bindFramebuffer(L.FRAMEBUFFER,Et);const Nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.bufferData(L.PIXEL_PACK_BUFFER,st.byteLength,L.STREAM_READ),L.readPixels(H,$,Y,W,Zt.convert($t),Zt.convert(Yt),0);const se=A!==null?bt.get(A).__webglFramebuffer:null;ct.bindFramebuffer(L.FRAMEBUFFER,se);const re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cu(L,re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,st),L.deleteBuffer(Nt),L.deleteSync(re),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,$=0){C.isTexture!==!0&&(di("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const Y=Math.pow(2,-$),W=Math.floor(C.image.width*Y),st=Math.floor(C.image.height*Y),xt=H!==null?H.x:0,Et=H!==null?H.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,xt,Et,W,st),ct.unbindTexture()};const vd=L.createFramebuffer(),yd=L.createFramebuffer();this.copyTextureToTexture=function(C,H,$=null,Y=null,W=0,st=null){C.isTexture!==!0&&(di("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],H=arguments[2],st=arguments[3]||0,$=null),st===null&&(W!==0?(di("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=W,W=0):st=0);let xt,Et,Pt,$t,Yt,Nt,se,re,Ee;const Me=C.isCompressedTexture?C.mipmaps[st]:C.image;if($!==null)xt=$.max.x-$.min.x,Et=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,$t=$.min.x,Yt=$.min.y,Nt=$.isBox3?$.min.z:0;else{const an=Math.pow(2,-W);xt=Math.floor(Me.width*an),Et=Math.floor(Me.height*an),C.isDataArrayTexture?Pt=Me.depth:C.isData3DTexture?Pt=Math.floor(Me.depth*an):Pt=1,$t=0,Yt=0,Nt=0}Y!==null?(se=Y.x,re=Y.y,Ee=Y.z):(se=0,re=0,Ee=0);const oe=Zt.convert(H.format),Ot=Zt.convert(H.type);let Fe;H.isData3DTexture?(I.setTexture3D(H,0),Fe=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Fe=L.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Fe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);const le=L.getParameter(L.UNPACK_ROW_LENGTH),un=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bi=L.getParameter(L.UNPACK_SKIP_PIXELS),Je=L.getParameter(L.UNPACK_SKIP_ROWS),ds=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Nt);const xe=C.isDataArrayTexture||C.isData3DTexture,on=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){const an=bt.get(C),Be=bt.get(H),We=bt.get(an.__renderTarget),jo=bt.get(Be.__renderTarget);ct.bindFramebuffer(L.READ_FRAMEBUFFER,We.__webglFramebuffer),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,jo.__webglFramebuffer);for(let si=0;si<Pt;si++)xe&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(C).__webglTexture,W,Nt+si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(H).__webglTexture,st,Ee+si)),L.blitFramebuffer($t,Yt,xt,Et,se,re,xt,Et,L.DEPTH_BUFFER_BIT,L.NEAREST);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||bt.has(C)){const an=bt.get(C),Be=bt.get(H);ct.bindFramebuffer(L.READ_FRAMEBUFFER,vd),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,yd);for(let We=0;We<Pt;We++)xe?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,W,Nt+We):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,W),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,st,Ee+We):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,st),W!==0?L.blitFramebuffer($t,Yt,xt,Et,se,re,xt,Et,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(Fe,st,se,re,Ee+We,$t,Yt,xt,Et):L.copyTexSubImage2D(Fe,st,se,re,$t,Yt,xt,Et);ct.bindFramebuffer(L.READ_FRAMEBUFFER,null),ct.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(Fe,st,se,re,Ee,xt,Et,Pt,oe,Ot,Me.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,st,se,re,Ee,xt,Et,Pt,oe,Me.data):L.texSubImage3D(Fe,st,se,re,Ee,xt,Et,Pt,oe,Ot,Me):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,st,se,re,xt,Et,oe,Ot,Me.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,st,se,re,Me.width,Me.height,oe,Me.data):L.texSubImage2D(L.TEXTURE_2D,st,se,re,xt,Et,oe,Ot,Me);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,un),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ds),st===0&&H.generateMipmaps&&L.generateMipmap(Fe),ct.unbindTexture()},this.copyTextureToTexture3D=function(C,H,$=null,Y=null,W=0){return C.isTexture!==!0&&(di("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],H=arguments[3],W=arguments[4]||0),di('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,$,Y,W)},this.initRenderTarget=function(C){bt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),ct.unbindTexture()},this.resetState=function(){E=0,P=0,A=null,ct.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const vi=Object.freeze({0:{code:0,name:"Cyan",hex:"#00FFFF",role:"Idle / Neutral"},1:{code:1,name:"Red",hex:"#FF0000",role:"Active / Alert / Mutation"},2:{code:2,name:"Blue",hex:"#0000FF",role:"Spatial / Structural"},3:{code:3,name:"Yellow",hex:"#FFFF00",role:"Attention / Highlight"},4:{code:4,name:"Green",hex:"#00FF00",role:"Validated / Stable"},5:{code:5,name:"Orange",hex:"#FF8000",role:"Maintenance / Stewardship"},6:{code:6,name:"Purple",hex:"#8000FF",role:"Emergent / Matrix Coupling"},7:{code:7,name:"Pink",hex:"#FF69B4",role:"Character / Persona Token"},8:{code:8,name:"White",hex:"#FFFFFF",role:"Canon / Locked"},9:{code:9,name:"Black",hex:"#000000",role:"Void / Boundary"}}),$e=[{id:"gallery-1",shortName:"Gallery 1",title:"Gallery 1 — Geometry & Foundations",centerX:-18,pedestalCount:5,description:"Procedural quadtree lattices, Z-order Morton curves, and structural wireframe artifacts."},{id:"gallery-2",shortName:"Gallery 2",title:"Gallery 2 — Character Tokens",centerX:0,pedestalCount:5,description:"Dedicated pedestals and lighting rigs for swappable character persona tokens."},{id:"gallery-3",shortName:"Gallery 3",title:"Gallery 3 — The Emergent Matrix",centerX:18,pedestalCount:5,description:"Live bounded all-to-all weighted state matrix projection wall and resonance pedestals."}],Cc=Object.freeze([{id:"quadtree-lattice",name:"Quadtree Lattice",galleryId:"gallery-1",pedestalIndex:0,stateCode:8,baseStateCode:2,locked:!0,kind:"quadtree",assetRef:null,notes:"Canonical recursive spatial subdivision artifact. Protected under Canon Lock."},{id:"z-order-morton",name:"Z-Order Morton Relic",galleryId:"gallery-1",pedestalIndex:1,stateCode:2,baseStateCode:2,locked:!1,kind:"zorder",assetRef:null,notes:"3D space-filling Lebesgue curve mapping multi-dimensional locality into linear order."},{id:"poly-wireframe",name:"Tessellated Polyhedron",galleryId:"gallery-1",pedestalIndex:2,stateCode:4,baseStateCode:4,locked:!1,kind:"wireframe",assetRef:null,notes:"Validated geodesic boundary study calibrated to Gallery 1 acoustics."},{id:"tv-girl",name:"TV Girl",galleryId:"gallery-2",pedestalIndex:1,stateCode:7,baseStateCode:7,locked:!1,kind:"character-token",tokenStyle:"tv-girl",assetRef:null,notes:"Signal-bearing CRT character token broadcasting nostalgic harmonic frequencies."},{id:"otis-red-whiskers",name:"Otis Red Whiskers",galleryId:"gallery-2",pedestalIndex:2,stateCode:7,baseStateCode:7,locked:!1,kind:"character-token",tokenStyle:"otis",assetRef:null,notes:"Feline archivist token with crimson whisker antennas. Eligible for Canon Lock."},{id:"kip",name:"Kip",galleryId:"gallery-2",pedestalIndex:3,stateCode:5,baseStateCode:5,locked:!1,kind:"character-token",tokenStyle:"kip",assetRef:null,notes:"Faulty Tolerance · Bench Light token. Carries the lantern core & hinged workshop deck."},{id:"lo",name:"Lo",galleryId:"gallery-2",pedestalIndex:4,stateCode:2,baseStateCode:2,locked:!1,kind:"character-token",tokenStyle:"lo",assetRef:null,notes:"Faulty Tolerance · Waymarks token. Carries the brass compass ring & waymarker staff."},{id:"matrix-resonance",name:"Matrix Resonance Node",galleryId:"gallery-3",pedestalIndex:0,stateCode:6,baseStateCode:6,locked:!1,kind:"matrix-node",assetRef:null,notes:"Coupled harmonic anchor linking the 3D gallery space to the N×N state matrix."}]),Pc="mook_museum_v01_state",Ia=60;function Se(s){const t=Number.isInteger(s)&&s>=0&&s<=9?s:0;return vi[t]}class Hg{constructor(){this.listeners=new Set,this.state=this._loadState(),this._stewardshipCursor=0}_createDefaultState(){return{version:"0.1.0",mookStateCode:0,activeGalleryId:"gallery-2",selectedExhibitId:null,stewardshipCycle:0,exhibits:Cc.map(t=>({...t})),telemetry:[{id:`t-${Date.now()}`,timestamp:new Date().toISOString(),stateCode:0,message:"Museum v0.1 initialized. Mook assumed curatorial stewardship across 3 galleries."}]}}_loadState(){try{const t=localStorage.getItem(Pc);if(!t)return this._createDefaultState();const e=JSON.parse(t);if(!e||!Array.isArray(e.exhibits)||e.exhibits.length===0)return this._createDefaultState();const n=e.exhibits.filter(i=>i.id!=="mush").map(i=>({baseStateCode:i.baseStateCode??(i.locked?2:i.stateCode??0),assetRef:null,...i}));for(const i of Cc)if(!n.some(o=>o.id===i.id)){const o=new Set(n.filter(r=>r.galleryId===i.galleryId).map(r=>r.pedestalIndex));let a=i.pedestalIndex;o.has(a)&&(a=[0,1,2,3,4].find(r=>!o.has(r))??a),n.push({...i,pedestalIndex:a})}return{...this._createDefaultState(),...e,exhibits:n,telemetry:Array.isArray(e.telemetry)?e.telemetry.slice(-Ia):[]}}catch{return this._createDefaultState()}}_save(){try{localStorage.setItem(Pc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(t="state",e=null){this._save();for(const n of this.listeners)n(this.state,t,e)}getState(){return this.state}getExhibits(){return this.state.exhibits}getGalleries(){return $e}registerGallery(t){!t||!t.id||$e.some(e=>e.id===t.id)||($e.push({...t}),this._emit("gallery-expanded",t))}getGallery(t){if(!t)return null;const e=String(t).trim().toLowerCase();return $e.find((n,i)=>n.id===e||n.shortName.toLowerCase()===e||String(i+1)===e||n.title.toLowerCase().includes(e))||null}findExhibit(t){if(!t)return null;const e=String(t).trim().toLowerCase();let n=this.state.exhibits.find(i=>i.id.toLowerCase()===e||i.name.toLowerCase()===e);return n||(n=this.state.exhibits.find(i=>{const o=i.name.toLowerCase(),a=o.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),r=new RegExp(`\\b${a}\\b`,"i");return e.length>=3&&(o.includes(e)||i.id.includes(e))||r.test(e)}),n||null)}log(t,e=this.state.mookStateCode){const n={id:`t-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toISOString(),stateCode:e,message:t};return this.state.telemetry.push(n),this.state.telemetry.length>Ia&&(this.state.telemetry=this.state.telemetry.slice(-Ia)),this._emit("telemetry",n),n}setMookState(t){const e=Number.isInteger(t)&&t>=0&&t<=9?t:0;this.state.mookStateCode=e,this._emit("mook-state",e)}selectExhibit(t){const e=this.findExhibit(t);return this.state.selectedExhibitId=e?e.id:null,this._emit("select",e),e}_findFreePedestal(t,e=null){const n=this.getGallery(t),i=n?n.pedestalCount:3,o=new Set(this.state.exhibits.filter(a=>a.galleryId===t&&a.id!==e).map(a=>a.pedestalIndex));for(let a=0;a<i;a++)if(!o.has(a))return a;return-1}moveExhibit(t,e,n=null){var c;const i=this.findExhibit(t);if(!i)return{ok:!1,message:`No exhibit matching "${t}" exists in the manifest.`};if(i.locked){this.setMookState(8);const d=`Curatorial boundary enforced: 🎬 ${i.name} is Canon-Locked and cannot be moved.`;return this.log(d,8),{ok:!1,locked:!0,exhibit:i,message:d}}const o=this.getGallery(e);if(!o)return{ok:!1,exhibit:i,message:`Unknown gallery "${e}". Use Gallery 1, 2, or 3.`};let a=n;if((a==null||Number.isNaN(a))&&(a=this._findFreePedestal(o.id,i.id),a<0)){const d=this.state.exhibits.find(p=>p.galleryId===o.id&&p.id!==i.id&&!p.locked);d&&(a=d.pedestalIndex)}if(a<0||a>=o.pedestalCount)return{ok:!1,exhibit:i,message:`${o.shortName} has no vacant or unlocked pedestals available.`};const r=this.state.exhibits.find(d=>d.galleryId===o.id&&d.pedestalIndex===a&&d.id!==i.id);if(r){if(r.locked){this.setMookState(8);const d=`Cannot swap with pedestal ${a+1} in ${o.shortName}: 🎬 ${r.name} is Canon-Locked.`;return this.log(d,8),{ok:!1,locked:!0,exhibit:i,message:d}}r.galleryId=i.galleryId,r.pedestalIndex=i.pedestalIndex}const l=((c=this.getGallery(i.galleryId))==null?void 0:c.shortName)||i.galleryId;i.galleryId=o.id,i.pedestalIndex=a,i.stateCode=1,this.setMookState(2);const h=r?`Relocated ${i.name} from ${l} to ${o.shortName} (Pedestal ${a+1}), swapping with ${r.name}.`:`Relocated ${i.name} from ${l} to ${o.shortName} (Pedestal ${a+1}).`;return this.log(h,2),this._emit("exhibit-moved",{exhibit:i,targetGallery:o}),{ok:!0,exhibit:i,targetGallery:o,message:h}}setLock(t,e){const n=this.findExhibit(t);if(!n)return{ok:!1,message:`No exhibit matching "${t}" found.`};const i=!!e;if(i&&!n.locked){n.baseStateCode=n.stateCode===8?n.baseStateCode??4:n.stateCode,n.locked=!0,n.stateCode=8,this.setMookState(8);const o=`Canon Lock 🎬 engaged on ${n.name}. Protected against autonomous drift and relocation.`;return this.log(o,8),this._emit("exhibit-locked",n),{ok:!0,exhibit:n,message:o}}if(!i&&n.locked){n.locked=!1,n.stateCode=n.baseStateCode??4,this.setMookState(4);const o=`Canon Lock released on ${n.name}. Exhibit returned to active stewardship.`;return this.log(o,4),this._emit("exhibit-unlocked",n),{ok:!0,exhibit:n,message:o}}return{ok:!0,exhibit:n,message:`${n.name} is already ${i?"Canon-Locked 🎬":"unlocked"}.`}}setExhibitState(t,e){const n=this.findExhibit(t);if(!n)return{ok:!1,message:`No exhibit matching "${t}" found.`};if(n.locked){this.setMookState(8);const r=`Refused state mutation on 🎬 ${n.name}: exhibit is Canon-Locked.`;return this.log(r,8),{ok:!1,locked:!0,exhibit:n,message:r}}const i=Number(e);if(!Number.isInteger(i)||i<0||i>9)return{ok:!1,exhibit:n,message:"State code must be an integer between 0 and 9."};n.stateCode=i,n.baseStateCode=i;const o=Se(i),a=`Set ${n.name} to state [${i}] ${o.name} (${o.role}).`;return this.log(a,i),this._emit("exhibit-state",n),{ok:!0,exhibit:n,message:a}}runStewardshipPass(t){var c;this.state.stewardshipCycle+=1,this.setMookState(5);const e=this.state.exhibits.filter(d=>d.locked),n=this.state.exhibits.filter(d=>!d.locked);if(e.length>0){const d=e.map(p=>`🎬 ${p.name}`).join(", ");this.log(`Cycle #${this.state.stewardshipCycle}: Verified canon integrity for ${d}.`,8)}if(n.length===0){const d=`Cycle #${this.state.stewardshipCycle}: All exhibits are Canon-Locked. Holding perimeter.`;return this.log(d,5),{targetExhibit:e[0]||null,message:d}}const i=n[this._stewardshipCursor%n.length];this._stewardshipCursor+=1;const o=i.kind==="character-token"?[7,4,6,3]:[4,2,6,5],a=o[this.state.stewardshipCycle%o.length];if(i.stateCode=a,t){const d=new Set(e.map(p=>p.id));t.pulseNode(i.id,.35,a,d),t.coupleNodeToGallery(i.id,i.galleryId,.25,d)}const r=Se(a),l=((c=this.getGallery(i.galleryId))==null?void 0:c.shortName)||i.galleryId,h=`Cycle #${this.state.stewardshipCycle}: Inspected ${i.name} in ${l}; calibrated to [${a}] ${r.name} and balanced matrix coupling.`;return this.log(h,5),this._emit("stewardship",{targetExhibit:i,cycle:this.state.stewardshipCycle}),{targetExhibit:i,message:h}}addExhibit(t,e=null){const n=$e.filter(h=>h.id.startsWith("wing-"));let i=this.getGallery(t.galleryId)||(n.length?n[n.length-1]:$e[0]),o=this._findFreePedestal(i.id);if(o<0){const h=[...n.slice().reverse(),...$e];for(const c of h){const d=this._findFreePedestal(c.id);if(d>=0){i=c,o=d;break}}}let a=null;if(o<0){const h=this.state.exhibits.findIndex(d=>d.builtByMook&&!d.locked);if(h<0)return{ok:!1,message:"All 15 museum pedestals are occupied by protected or canonical exhibits. Unlock or remove one first."};const c=this.state.exhibits[h];a=c.name,i=this.getGallery(c.galleryId)||$e[0],o=c.pedestalIndex,this.state.exhibits.splice(h,1)}const r={...t,galleryId:i.id,pedestalIndex:o,locked:!1};this.state.exhibits.push(r),e&&typeof e.addNode=="function"&&e.addNode(r),this.setMookState(1);const l=a?`Built ${r.name} in ${i.shortName} (Pedestal ${o+1}), recycling unlocked sketch "${a}".`:`Built ${r.name} in ${i.shortName} (Pedestal ${o+1}).`;return this.log(l,6),this._emit("exhibit-built",{exhibit:r,targetGallery:i}),{ok:!0,exhibit:r,targetGallery:i,message:l}}exportJSON(){return JSON.stringify(this.state,null,2)}reset(){return this.state=this._createDefaultState(),this._stewardshipCursor=0,this._emit("reset",null),this.state}}function en(s,t,e){return Math.max(t,Math.min(e,s))}class Vg{constructor(t,e){this.nodes=[],this.indexById=new Map,this.weights=[],this.nodeStates=[],this.nodeEnergy=[],this.time=0,this.history=[],this._initNodes(t,e),this.canvas=document.createElement("canvas"),this.canvas.width=640,this.canvas.height=512,this.ctx=this.canvas.getContext("2d"),this._lastDraw=0,this.renderCanvas()}_initNodes(t,e){this.nodes=[...t.map((i,o)=>({id:i.id,label:`G${o+1}`,fullName:i.shortName,kind:"gallery"})),...e.map(i=>({id:i.id,label:i.name.slice(0,6).toUpperCase(),fullName:i.name,kind:"exhibit"}))],this.indexById.clear(),this.nodes.forEach((i,o)=>this.indexById.set(i.id,o));const n=this.nodes.length;this.weights=Array.from({length:n},(i,o)=>Array.from({length:n},(a,r)=>{if(o===r)return .75;const l=Math.sin((o+1)*1.7+(r+1)*2.3)*.35;return en(l,-.8,.8)})),this.nodeStates=this.nodes.map((i,o)=>{if(i.kind==="gallery")return o===0?2:o===1?7:6;const a=e.find(r=>r.id===i.id);return a?a.stateCode:0}),this.nodeEnergy=this.nodes.map(()=>.35),e.forEach(i=>{this.coupleNodeToGallery(i.id,i.galleryId,.55)})}syncExhibits(t){for(const e of t){const n=this.indexById.get(e.id);n!==void 0&&(this.nodeStates[n]=e.stateCode)}}addNode(t){if(!t||this.indexById.has(t.id))return;const e=this.nodes.length;this.nodes.push({id:t.id,label:t.name.slice(0,6).toUpperCase(),fullName:t.name,kind:"exhibit"}),this.indexById.set(t.id,e),this.nodeStates.push(t.stateCode??6),this.nodeEnergy.push(.75);for(let i=0;i<e;i++){const o=en(Math.sin((i+1)*1.9+e)*.3,-.8,.8);this.weights[i].push(o)}const n=[];for(let i=0;i<e;i++)n.push(this.weights[i][e]);n.push(.8),this.weights.push(n),this.coupleNodeToGallery(t.id,t.galleryId,.6),this.pulseNode(t.id,.45,t.stateCode??6)}coupleNodeToGallery(t,e,n=.3,i=new Set){const o=this.indexById.get(t),a=this.indexById.get(e);o===void 0||a===void 0||i.has(t)||(this.weights[o][a]=en(this.weights[o][a]+n,-1,1),this.weights[a][o]=en(this.weights[a][o]+n,-1,1),this.nodeEnergy[o]=en(this.nodeEnergy[o]+Math.abs(n)*.5,0,1),this.nodeEnergy[a]=en(this.nodeEnergy[a]+Math.abs(n)*.4,0,1))}pulseNode(t,e=.4,n=null,i=new Set){const o=this.indexById.get(t);if(o===void 0)return!1;const a=this.nodes.length;n!==null&&!i.has(t)&&(this.nodeStates[o]=n),this.nodeEnergy[o]=en(this.nodeEnergy[o]+Math.abs(e),0,1);for(let r=0;r<a;r++){if(r===o){this.weights[o][o]=en(this.weights[o][o]+e*.25,.1,1);continue}const l=this.nodes[r].id,h=i.has(l)?.08:.42,c=e*h*Math.cos((o-r)*.65);this.weights[o][r]=Math.tanh(this.weights[o][r]+c),this.weights[r][o]=Math.tanh(this.weights[r][o]+c*.85),this.nodeEnergy[r]=en(this.nodeEnergy[r]+Math.abs(c)*.35,0,1)}return!0}step(t,e=[]){this.time+=t;const n=new Set(e.filter(r=>r.locked).map(r=>r.id));this.syncExhibits(e);const i=this.nodes.length;let o=0;for(let r=0;r<i;r++){const l=n.has(this.nodes[r].id),h=l?.5:.28;this.nodeEnergy[r]+=(h-this.nodeEnergy[r])*Math.min(1,t*.45),o+=this.nodeEnergy[r];for(let c=r+1;c<i;c++){const d=n.has(this.nodes[c].id),p=l||d?.004:.022,u=Math.sin(this.time*.6+r*.9+c*1.1)*p*t,g=en(this.weights[r][c]*(1-.03*t)+u,-1,1);this.weights[r][c]=g,this.weights[c][r]=g}}const a=o/Math.max(1,i);return this.history.length===0||this.time-this._lastDraw>.08?(this.history.push(a),this.history.length>72&&this.history.shift(),this.renderCanvas(n),this._lastDraw=this.time,!0):!1}getGalleryModulation(t){const e=this.indexById.get(t);if(e===void 0)return{energy:.3,hex:"#00FFFF",stateCode:0};const n=this.weights[e];let i=e,o=0,a=0;for(let h=0;h<n.length;h++){if(h===e)continue;const c=Math.abs(n[h]);a+=c,c>o&&(o=c,i=h)}const r=en(this.nodeEnergy[e]*.65+a/Math.max(1,n.length-1)*.5,.15,1),l=this.nodeStates[i]??6;return{energy:r,stateCode:l,hex:Se(l).hex}}getCanvas(){return this.canvas}renderCanvas(t=new Set){const e=this.ctx,n=this.canvas.width,i=this.canvas.height,o=this.nodes.length;e.fillStyle="#06080f",e.fillRect(0,0,n,i),e.fillStyle="#00FFFF",e.font="bold 16px monospace",e.fillText("EMERGENT TEMPORAL WEIGHT MATRIX  [N×N BOUNDED]",20,28),e.fillStyle="#8b9bb4",e.font="12px monospace",e.fillText(`NODES: ${o}   T=${this.time.toFixed(1)}s   COUPLING: [-1.0, +1.0]`,20,46);const a=76,r=76,l=330,h=l/o;for(let m=0;m<o;m++){const f=this.nodes[m],M=r+m*h,S=this.nodeStates[m]??0;e.fillStyle=Se(S).hex,e.font="bold 11px monospace",e.textAlign="right";const x=t.has(f.id)?"🎬 ":"";e.fillText(`${x}${f.label}`,a-8,M+h*.65),e.save(),e.translate(a+m*h+h*.5,r-8),e.rotate(-Math.PI/5),e.textAlign="left",e.fillText(f.label,0,0),e.restore();for(let y=0;y<o;y++){const E=a+y*h,P=this.weights[m][y],A=Math.abs(P),b=Se(this.nodeStates[y]??0).hex;e.fillStyle="#0d1220",e.fillRect(E+1,M+1,h-2,h-2),e.globalAlpha=.14+A*.78,e.fillStyle=P>=0?b:"#FF0000",e.fillRect(E+2,M+2,h-4,h-4),e.globalAlpha=1,e.fillStyle=A>.55?"#04060a":"#dbe7ff",e.font="10px monospace",e.textAlign="center",e.fillText(P.toFixed(1),E+h*.5,M+h*.62)}}const c=a+l+24,d=n-c-24;e.textAlign="left",e.fillStyle="#9db2ce",e.font="bold 12px monospace",e.fillText("NODE RESONANCE",c,r-6);for(let m=0;m<o;m++){const f=r+m*h+4,M=Math.max(8,h-10),S=this.nodeEnergy[m],x=Se(this.nodeStates[m]??0).hex;e.fillStyle="#111827",e.fillRect(c,f,d,M),e.fillStyle=x,e.fillRect(c,f,d*en(S,0,1),M),e.fillStyle="#e2e8f0",e.font="10px monospace",e.fillText(`${this.nodes[m].label} [${this.nodeStates[m]}]`,c+4,f+M-3)}const p=20,u=428,g=n-40,_=66;e.fillStyle="#0a0f1d",e.fillRect(p,u,g,_),e.strokeStyle="#1e293b",e.strokeRect(p,u,g,_),this.history.length>1&&(e.beginPath(),e.strokeStyle=vi[6].hex,e.lineWidth=2,this.history.forEach((m,f)=>{const M=p+f/(this.history.length-1)*g,S=u+_-8-en(m,0,1)*(_-16);f===0?e.moveTo(M,S):e.lineTo(M,S)}),e.stroke()),e.fillStyle="#8b9bb4",e.font="10px monospace",e.fillText("TEMPORAL COHERENCE TRACE",p+8,u+14)}}const Rc={type:"change"},sl={type:"start"},Xh={type:"end"},yo=new Us,Lc=new Yn,Wg=Math.cos(70*ru.DEG2RAD),Pe=new R,Xe=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fa=1e-6;class Xg extends ip{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Qn,this._lastTargetPosition=new R,this._quat=new Qn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nc,this._sphericalDelta=new nc,this._scale=1,this._panOffset=new R,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new R,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yg.bind(this),this._onPointerDown=$g.bind(this),this._onPointerUp=qg.bind(this),this._onContextMenu=e_.bind(this),this._onMouseWheel=Zg.bind(this),this._onKeyDown=Jg.bind(this),this._onTouchStart=Qg.bind(this),this._onTouchMove=t_.bind(this),this._onMouseDown=jg.bind(this),this._onMouseMove=Kg.bind(this),this._interceptControlDown=n_.bind(this),this._interceptControlUp=i_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rc),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Xe:n>Math.PI&&(n-=Xe),i<-Math.PI?i+=Xe:i>Math.PI&&(i-=Xe),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=Pe.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new R(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const h=new R(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(r),this.object.updateMatrixWorld(),a=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(yo.origin.copy(this.object.position),yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yo.direction))<Wg?this.object.lookAt(this.target):(Lc.setFromNormalAndCoplanarPoint(this.object.up,this.target),yo.intersectPlane(Lc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Fa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fa||this._lastTargetPosition.distanceToSquared(this.target)>Fa?(this.dispatchEvent(Rc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Xe/60*this.autoRotateSpeed*t:Xe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Pe.copy(i).sub(this.target);let o=Pe.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,o=e-n.top,a=n.width,r=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Xe*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Xe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Xe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function $g(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Yg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function qg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xh),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function jg(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ue.DOLLY;break;case Yi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}break;case Yi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(sl)}function Kg(s){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Zg(s){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(s.preventDefault(),this.dispatchEvent(sl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Xh))}function Jg(s){this.enabled!==!1&&this._handleKeyDown(s)}function Qg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ue.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ue.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(sl)}function t_(s){switch(this._trackPointer(s),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ue.NONE}}function e_(s){this.enabled!==!1&&s.preventDefault()}function n_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function i_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const F=Object.freeze({BALL:0,BOX:1,CYL:2,BELL:3,DISH:4,RING:5,PEAR:6}),ko=2.4,s_=.82;function kt(s,t,e,n=1.85){return[s*n,e*n,-t*n]}function ws(s,t){const e=s[0][0],n=s[s.length-1][0],i=e+(n-e)*t;for(let a=0;a<s.length-1;a++){const[r,l,h]=s[a],[c,d,p]=s[a+1];if(i>=r&&i<=c){let u=(i-r)/Math.max(1e-5,c-r);return a>=s.length-4&&(u=u*u*(3-2*u)),[i,l+(d-l)*u,h+(p-h)*u]}}const o=s[s.length-1];return[o[0],o[1],o[2]]}function o_(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function a_(s,t,e,n){const i=t*e,o=t*n,a=e*n,r=i+o+a,l=Math.sqrt(Math.max(1e-6,i)),h=4*Math.PI*l*n,c=2*Math.PI*i;switch(s){case F.BALL:return 4*Math.PI/3*r;case F.BOX:return 8*r;case F.CYL:return h+c;case F.BELL:return h*.925;case F.DISH:return 2*Math.PI/3*r;case F.RING:return Math.PI*i*(ko*ko-1);default:return 4*Math.PI/3*r}}function r_(s,t,e,n,i){const o=i()*2-1,a=i()*2-1,r=i()*2-1,l=i(),h=i(),c=i(),d=o<0?-1:1,p=a<0?-1:1,u=r<0?-1:1,g=h*Math.PI*2,_=Math.cos(g),m=Math.sin(g);let f=0,M=0,S=0,x=0,y=1,E=0;if(s===F.BALL||s===F.DISH){const P=Math.hypot(o,a,r)||1;f=o/P,M=a/P,S=r/P,s===F.DISH&&(M=-Math.abs(M));const A=Math.hypot(f/Math.max(1e-4,t),M/Math.max(1e-4,e),S/Math.max(1e-4,n))||1;x=f/Math.max(1e-4,t)/A,y=M/Math.max(1e-4,e)/A,E=S/Math.max(1e-4,n)/A,s===F.DISH&&(x=-x,y=-y,E=-E)}else if(s===F.BOX){const P=e*n,A=t*n,b=t*e,v=l*(P+A+b);v<P?(f=d,M=a,S=r,x=d,y=0,E=0):v<P+A?(f=o,M=p,S=r,x=0,y=p,E=0):(f=o,M=a,S=u,x=0,y=0,E=u)}else if(s===F.CYL)if(l<e*2/(e*2+Math.sqrt(Math.max(1e-6,t*n))))f=_,M=a,S=m,x=_,y=0,E=m;else{const A=Math.sqrt(c);f=A*_,M=p,S=A*m,x=0,y=p,E=0}else if(s===F.BELL){const P=1+(a+1)*(s_-1)*.5;f=P*_,M=a,S=P*m,x=_,y=.15,E=m;const A=Math.hypot(x,y,E)||1;x/=A,y/=A,E/=A}else if(s===F.RING){const P=Math.sqrt(c*(ko*ko-1)+1);f=P*_,M=0,S=P*m,x=0,y=1,E=0}return{ux:f,uy:M,uz:S,nx:x,ny:y,nz:E}}function l_(s){return new On({uniforms:{uSplatSize:{value:s.splatSize},uFuzz:{value:s.fuzz},uInkEdge:{value:s.inkEdge},uInkColor:{value:new Bt("#1c1a21")},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uPulse:{value:0},uTintColor:{value:new Bt("#ffffff")},uTintStrength:{value:0}},vertexShader:`
      attribute vec3 aNormal;
      attribute vec3 aColor;
      attribute float aJitter;
      attribute float aFuzzSeed;
      attribute float aNoInk;

      uniform float uSplatSize;
      uniform float uFuzz;
      uniform float uInkEdge;
      uniform vec3 uInkColor;
      uniform float uPixelRatio;
      uniform float uTime;
      uniform float uPulse;
      uniform vec3 uTintColor;
      uniform float uTintStrength;

      varying vec3 vColor;
      varying float vIsInk;

      void main() {
        vec3 nrm = normalize(aNormal);

        // Optional breathing / audio-reactive pulse + surface fuzz along normal
        float breath = uPulse > 0.001
          ? sin(uTime * 5.0 + position.x * 6.0 + position.y * 7.0) * uPulse * 0.045
          : 0.0;
        vec3 displaced = position + nrm * (aFuzzSeed * uFuzz + breath);

        vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
        vec3 worldNormal = normalize(mat3(modelMatrix) * nrm);
        vec3 viewDir = normalize(cameraPosition - worldPos.xyz);

        // splat_lib.py ink_rim(): splats on the turning silhouette edge become dark marker ink
        float facing = abs(dot(worldNormal, viewDir));
        float isInk = (aNoInk < 0.5 && facing < uInkEdge) ? 1.0 : 0.0;
        vIsInk = isInk;

        vec3 baseCol = mix(aColor, uTintColor, uTintStrength);

        // Tactile handle_solve matte-paint / felt shading: warm key + soft sky fill + micro stipple grain
        vec3 keyDir = normalize(vec3(0.45, 0.72, 0.52));
        float keyDiff = clamp(dot(worldNormal, keyDir), 0.0, 1.0);
        float hemi = clamp(worldNormal.y * 0.5 + 0.5, 0.0, 1.0);
        float shade = 0.68 + 0.24 * keyDiff + 0.14 * hemi;
        // Subtle per-splat tonal stipple (matches handle_solve Cycles painterly nap)
        float grain = 1.0 + aFuzzSeed * 0.055;
        vec3 litCol = min(baseCol * shade * grain, vec3(1.0));

        vColor = mix(litCol, uInkColor, isInk);

        vec4 mvPosition = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPosition;

        float dist = max(0.7, -mvPosition.z);
        float inkBoost = isInk > 0.5 ? 1.18 : 1.0;
        gl_PointSize = clamp((uSplatSize * aJitter * inkBoost * uPixelRatio * 560.0) / dist, 1.8, 28.0);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vIsInk;

      void main() {
        vec2 cxy = 2.0 * gl_PointCoord - 1.0;
        float r2 = dot(cxy, cxy);
        if (r2 > 1.0) discard;
        // Subtle tactile shading across each splat disc so overlapping splats feel like felt/clay dabbing
        float dab = vIsInk > 0.5 ? 1.0 : (1.0 - r2 * 0.06);
        gl_FragColor = vec4(vColor * dab, 1.0);
      }
    `,transparent:!1,depthWrite:!0})}function ti(s,t){const e=o_(s.seed||1337),n=t.density??1600,i=t.sizeJitter??.25,o=[],a=[],r=[],l=[],h=[],c=[],d=new Bt,p=new Bt,u=new Qn,g=new yn,_=new R,m=new R,f=new R(0,0,1),M=new R,S=s.solids||[];for(const U of S){const[k,z,B]=U.pos||[0,0,0],[K,Q,pt]=U.size||[.25,.25,.25];if(U.dir)M.set(U.dir[0],U.dir[1],U.dir[2]).normalize(),u.setFromUnitVectors(f,M);else{const[St,Rt,Tt]=U.rot||[0,0,0];g.set(St,Rt,Tt),u.setFromEuler(g)}const Lt=U.shape??F.BALL,Ht=U.fine??1,q=U.splatScale??1,at=U.noink?1:0,vt=U.denim?1:0;if(d.set(U.col||"#00FFFF"),p.set(U.col2||U.col||"#00FFFF"),Lt===F.PEAR&&U.profile){const St=U.profile,Rt=St[0][0],Tt=St[St.length-1][0],L=Math.max(.05,Tt-Rt),ut=St.reduce((ct,zt)=>Math.max(ct,zt[1],zt[2]),.1),mt=Math.PI*2*ut*.72*L,gt=Math.max(120,Math.min(6e3,Math.round(mt*n*Ht)));for(let ct=0;ct<gt;ct++){const zt=e(),[bt,I,w]=ws(St,zt);if(I<.005)continue;const X=e()*Math.PI*2,tt=Math.cos(X),nt=Math.sin(X),Z=I*tt,Dt=w*nt,[,dt]=ws(St,Math.min(1,zt+.02)),wt=(I-dt)/Math.max(.005,L*.02);m.set(tt/Math.max(.01,I),wt,nt/Math.max(.01,w)).normalize().applyQuaternion(u),_.set(Z,bt,Dt).applyQuaternion(u),o.push(k+_.x,z+_.y,B+_.z),a.push(m.x,m.y,m.z);const ee=Z<0?d:p;r.push(ee.r,ee.g,ee.b),l.push((1-i+e()*i)/Math.sqrt(Math.max(.3,Ht))*q),h.push(e()*2-1),c.push(at)}continue}const ot=a_(Lt,K,Q,pt),It=Math.max(48,Math.min(5500,Math.round(ot*n*Ht))),it=U.cutout||null;let rt=null;it&&(rt=new R(it.dir[0],it.dir[1],it.dir[2]).normalize());for(let St=0;St<It;St++){const{ux:Rt,uy:Tt,uz:L,nx:ut,ny:mt,nz:gt}=r_(Lt,K,Q,pt,e);if(it&&(Rt*rt.x+Tt*rt.y+L*rt.z>it.cosAngle||it.minY!==void 0&&Tt<it.minY))continue;_.set(Rt*K,Tt*Q,L*pt).applyQuaternion(u),m.set(ut,mt,gt).applyQuaternion(u).normalize(),o.push(k+_.x,z+_.y,B+_.z),a.push(m.x,m.y,m.z);const ct=Rt<0?d:p;let zt=ct.r,bt=ct.g,I=ct.b;if(vt>.5){const w=e()<.35?.22:.04;zt=zt*(1-w)+w,bt=bt*(1-w)+w,I=I*(1-w)+w}r.push(zt,bt,I),l.push((1-i+e()*i)/Math.sqrt(Math.max(.3,Ht))*q),h.push(e()*2-1),c.push(at)}}const x=s.limbs||[],y=1/Math.sqrt(Math.max(120,n*1.5)),E=new R(0,1,0),P=new R(1,0,0);for(const U of x){const k=(U.points||[U.from,U.mid,U.to].filter(Boolean)).map(ot=>new R(ot[0],ot[1],ot[2]));if(k.length<2)continue;const z=!!U.closed,B=k.length>=3?new Gu(k,z):new Hu(k[0],k[1]),K=B.getLength(),Q=Math.max(8,Math.min(110,Math.ceil(K/Math.max(.012,y)))),pt=U.rad??.045,Lt=Array.isArray(U.rads)&&U.rads.length>=2?U.rads:null,Ht=U.fine??1,q=U.splatScale??1;d.set(U.col||"#00FFFF"),p.set(U.col2||U.col||"#00FFFF");const at=U.noink?1:0,vt=U.denim?1:0;for(let ot=0;ot<=Q;ot++){const It=ot/Q;let it=pt;if(Lt){const mt=It*(Lt.length-1),gt=Math.min(Lt.length-2,Math.floor(mt)),ct=mt-gt;it=Lt[gt]+(Lt[gt+1]-Lt[gt])*ct}const rt=Math.max(6,Math.min(36,Math.round(2*Math.PI*it*y*n*Ht*2.1))),St=B.getPoint(It),Rt=B.getTangent(It).normalize(),Tt=Math.abs(Rt.dot(E))>.92?P:E,L=new R().crossVectors(Rt,Tt).normalize(),ut=new R().crossVectors(Rt,L).normalize();for(let mt=0;mt<rt;mt++){const gt=e()*Math.PI*2,ct=(e()-.5)*y,zt=Math.cos(gt),bt=Math.sin(gt),I=L.x*zt+ut.x*bt,w=L.y*zt+ut.y*bt,X=L.z*zt+ut.z*bt;o.push(St.x+I*it+Rt.x*ct,St.y+w*it+Rt.y*ct,St.z+X*it+Rt.z*ct),a.push(I,w,X);let tt=d.r,nt=d.g,Z=d.b;if(vt>.5){const dt=Math.sin(gt*24+It*K*120)<0?.25:.05;tt=tt*(1-dt)+dt,nt=nt*(1-dt)+dt,Z=Z*(1-dt)+dt}r.push(tt,nt,Z),l.push((1-i+e()*i)*q),h.push(e()*2-1),c.push(at)}}}const A=new Ce;A.setAttribute("position",new ne(o,3)),A.setAttribute("aNormal",new ne(a,3)),A.setAttribute("aColor",new ne(r,3)),A.setAttribute("aJitter",new ne(l,1)),A.setAttribute("aFuzzSeed",new ne(h,1)),A.setAttribute("aNoInk",new ne(c,1)),A.computeBoundingSphere();const b=l_(t),v=new kh(A,b);v.name=`GeoSplat_${s.id}`;const T=new Wt;T.name=`GeoHandle_${s.id}`,T.visible=t.renderMode!=="splats";const D=new tl(.045,0),O=new Qt({color:65535,wireframe:!0});for(const U of S){const[k,z,B]=U.pos||[0,0,0],K=new N(D,O);K.position.set(k,z,B),T.add(K)}const V=new Zr({color:16776960});for(const U of x){const k=(U.points||[U.from,U.mid,U.to].filter(Boolean)).map(z=>new R(z[0],z[1],z[2]));if(k.length>=2){const z=new Ce().setFromPoints(k);T.add(new Fh(z,V))}}return{pointsMesh:v,material:b,geometry:A,handleOverlay:T,splatCount:o.length/3,handleCount:S.length+x.length}}function c_(){const t="#c93c45",e="#2f9fbc",n="#df8e96",i="#8ccad9",o="#1c1a21",a="#fdfcf5",r="#e8c531",l="#8d9ba0",h="#6e472b",c=(b,v,T,D)=>kt(b-D[0],v-D[1],T-D[2],1.85),d={torso:[0,0,.43],head:[0,0,.8],armR:[-.152,0,.742],armL:[.152,0,.742],legR:[-.05,0,.43],legL:[.05,0,.43]},p=[],u=[],g=[0,0,.945],_=.142;p.push({pos:c(0,0,.945,d.head),size:[_*1.85,_*1.85,_*1.85],shape:F.BALL,col:t,col2:e,fine:1.8});const m=_/.15*1.12;for(const b of[-1,1]){const v=b*.06,T=.024,D=-Math.sqrt(Math.max(1e-6,_*_-v*v-T*T)),O=v/_,V=D/_,U=T/_,k=[O,U,-V],z=B=>c(g[0]+O*(_+B),g[1]+V*(_+B),g[2]+U*(_+B),d.head);p.push({pos:z(.0025),size:[.047*m*1.85,.047*m*1.85,.007],dir:k,shape:F.BALL,col:o,col2:o,noink:!0,fine:2.2},{pos:z(.005),size:[.04*m*1.85,.04*m*1.85,.018],dir:k,shape:F.BALL,col:a,col2:a,noink:!0,fine:2.4},{pos:z(.015),size:[.013*m*1.85,.013*m*1.85,.01],dir:k,shape:F.BALL,col:o,col2:o,noink:!0,fine:2.4})}u.push({points:[c(-.004,-_+.014,g[2]-.008,d.head),c(-.005,-_-.014,g[2]-.02,d.head),c(-.006,-_-.036,g[2]-.036,d.head)],rads:[.02*1.85,.0115*1.85,.0042*1.85],col:t,fine:1.8});const f=Math.hypot(-.07,-.86,-.5),M=-.07/f,S=-.86/f,x=-.5/f;p.push({pos:c(g[0]+M*(_+.002),g[1]+S*(_+.002),g[2]+x*(_+.002),d.head),size:[.015*1.85,.009*1.85,.009],dir:[M,x,-S],shape:F.BALL,col:o,col2:o,noink:!0,fine:2.2});for(let b=0;b<3;b++){const v=b*.02;u.push({points:[c(v,-.02,g[2]+_-.008,d.head),c(v+.006,-.02,g[2]+_+.028,d.head),c(v+.02,-.02,g[2]+_+.052,d.head)],rads:[.0048*1.85,.0045*1.85,.0038*1.85],col:o,noink:!0,fine:1.6})}const y=[{pos:c(0,.018,.795,d.torso),size:[.148*1.85,.048*1.85,.118*1.85],shape:F.BALL,col:i,col2:n,fine:1.4},{pos:c(0,.125,.775,d.torso),size:[.125*1.85,.092*1.85,.105*1.85],shape:F.BALL,col:i,col2:n,fine:1.4},{pos:c(0,-.075,.725,d.torso),size:[.046*1.85,.062*1.85,.026*1.85],shape:F.BALL,col:a,col2:a,noink:!0,fine:1.8},{pos:c(0,0,.6,d.torso),size:[.132*1.85,.19*1.85,.092*1.85],shape:F.BELL,col:n,col2:i,fine:1.7},{pos:c(-.046,-.091,.515,d.torso),size:[.044*1.85,.056*1.85,.014*1.85],shape:F.BOX,col:i,col2:i,fine:1.5},{pos:c(.046,-.091,.515,d.torso),size:[.044*1.85,.056*1.85,.014*1.85],shape:F.BOX,col:n,col2:n,fine:1.5},{pos:c(-.044,-.098,.658,d.torso),size:[.012*1.85,.012*1.85,.012*1.85],shape:F.BALL,col:r,col2:r,noink:!0,fine:2},{pos:c(.044,-.098,.658,d.torso),size:[.012*1.85,.012*1.85,.012*1.85],shape:F.BALL,col:r,col2:r,noink:!0,fine:2},{pos:c(0,0,.43,d.torso),size:[.085*1.85,.04*1.85,.068*1.85],shape:F.BALL,col:l,col2:l,denim:1,fine:1.3}],E=[{points:[c(0,-.088,.7,d.torso),c(0,-.098,.425,d.torso)],rad:.0045*1.85,col:h,noink:!0,fine:1.5},{points:[c(-.04,-.082,.775,d.torso),c(-.044,-.094,.675,d.torso)],rad:.0038*1.85,col:o,noink:!0,fine:1.4},{points:[c(.04,-.082,.775,d.torso),c(.044,-.094,.675,d.torso)],rad:.0038*1.85,col:o,noink:!0,fine:1.4}],P=(b,v)=>{const T=b<0?e:t,D=b<0?t:e,O=[b*.152,0,.742],V=[b*.172,.022,.562],U=[b*.166,-.005,.397],k=[{pos:c(U[0],U[1],U[2]-.036,v),size:[.016*1.85,.034*1.85,.031*1.85],shape:F.BALL,col:D,col2:D,fine:1.8}],z=[{points:[c(...O,v),c(...V,v),c(U[0],U[1],U[2]+.012,v)],rads:[.041*1.85,.036*1.85,.029*1.85],col:T,fine:1.5},{points:[c(U[0],U[1],U[2]+.015,v),c(U[0],U[1],U[2]-.012,v)],rad:.032*1.85,col:t,fine:1.6}],B=.0215,K=.0108*1.85;for(let Q=-1;Q<=1;Q++){const pt=U[1]+Q*B;z.push({points:[c(U[0],pt,U[2]-.062,v),c(U[0]-b*.008,pt+Q*B*.25,U[2]-.105,v),c(U[0]-b*.024,pt+Q*B*.5,U[2]-.14,v)],rads:[K,K,K*.88],col:D,fine:1.6})}return z.push({points:[c(U[0],U[1]-.03,U[2]-.024,v),c(U[0]-b*.006,U[1]-.052,U[2]-.052,v),c(U[0]-b*.016,U[1]-.068,U[2]-.072,v)],rads:[K*1.05,K,K*.88],col:D,fine:1.6}),{id:b<0?"mook-armR":"mook-armL",seed:b<0?103:104,solids:k,limbs:z}},A=(b,v)=>{const T=b<0?e:t,D=[{pos:c(b*.05,0,.068,v),size:[.027*1.85,.022*1.85,.027*1.85],shape:F.CYL,col:l,col2:l,denim:1,fine:1.5},{pos:c(b*.05,-.034,.022,v),size:[.036*1.85,.022*1.85,.078*1.85],shape:F.BALL,col:T,col2:T,fine:1.7}],O=[{points:[c(b*.05,0,.43,v),c(b*.05,-.01,.235,v),c(b*.05,0,.045,v)],rads:[.021*1.85,.019*1.85,.018*1.85],col:l,denim:1,fine:1.6}];return{id:b<0?"mook-legR":"mook-legL",seed:b<0?105:106,solids:D,limbs:O}};return{pivots:{torso:kt(...d.torso,1.85),head:kt(...d.head,1.85),armR:kt(...d.armR,1.85),armL:kt(...d.armL,1.85),legR:kt(...d.legR,1.85),legL:kt(...d.legL,1.85)},parts:{head:{id:"mook-head",seed:101,solids:p,limbs:u},torso:{id:"mook-torso",seed:102,solids:y,limbs:E},armR:P(-1,d.armR),armL:P(1,d.armL),legR:A(-1,d.legR),legL:A(1,d.legL)}}}function h_(){const t="#c93c45",e="#2f9fbc",n="#df8e96",i="#8ccad9",o="#1c1a21",a="#fdfcf5",r="#e8c531",l="#8d9ba0",h="#6e472b",c=[],d=[],p=[0,0,.945],u=.142;c.push({pos:kt(0,0,.945,1.85),size:[u*1.85,u*1.85,u*1.85],shape:F.BALL,col:t,col2:e,fine:1.8});const g=u/.15*1.12;for(const S of[-1,1]){const x=S*.06,y=.024,E=-Math.sqrt(Math.max(1e-6,u*u-x*x-y*y)),P=x/u,A=E/u,b=y/u,v=[P,b,-A],T=D=>kt(p[0]+P*(u+D),p[1]+A*(u+D),p[2]+b*(u+D),1.85);c.push({pos:T(.0025),size:[.047*g*1.85,.047*g*1.85,.007],dir:v,shape:F.BALL,col:o,col2:o,noink:!0,fine:2.2}),c.push({pos:T(.005),size:[.04*g*1.85,.04*g*1.85,.018],dir:v,shape:F.BALL,col:a,col2:a,noink:!0,fine:2.4}),c.push({pos:T(.015),size:[.013*g*1.85,.013*g*1.85,.01],dir:v,shape:F.BALL,col:o,col2:o,noink:!0,fine:2.4})}d.push({points:[kt(-.004,-u+.014,p[2]-.008,1.85),kt(-.005,-u-.014,p[2]-.02,1.85),kt(-.006,-u-.036,p[2]-.036,1.85)],rads:[.02*1.85,.0115*1.85,.0042*1.85],col:t,fine:1.8});const _=Math.hypot(-.07,-.86,-.5),m=-.07/_,f=-.86/_,M=-.5/_;c.push({pos:kt(p[0]+m*(u+.002),p[1]+f*(u+.002),p[2]+M*(u+.002),1.85),size:[.015*1.85,.009*1.85,.009],dir:[m,M,-f],shape:F.BALL,col:o,col2:o,noink:!0,fine:2.2});for(let S=0;S<3;S++){const x=S*.02;d.push({points:[kt(x,-.02,p[2]+u-.008,1.85),kt(x+.006,-.02,p[2]+u+.028,1.85),kt(x+.02,-.02,p[2]+u+.052,1.85)],rads:[.0048*1.85,.0045*1.85,.0038*1.85],col:o,noink:!0,fine:1.6})}c.push({pos:kt(0,.018,.795,1.85),size:[.148*1.85,.048*1.85,.118*1.85],shape:F.BALL,col:i,col2:n,fine:1.4}),c.push({pos:kt(0,.125,.775,1.85),size:[.125*1.85,.092*1.85,.105*1.85],shape:F.BALL,col:i,col2:n,fine:1.4}),c.push({pos:kt(0,-.075,.725,1.85),size:[.046*1.85,.062*1.85,.026*1.85],shape:F.BALL,col:a,col2:a,noink:!0,fine:1.8}),c.push({pos:kt(0,0,.6,1.85),size:[.132*1.85,.19*1.85,.092*1.85],shape:F.BELL,col:n,col2:i,fine:1.7}),c.push({pos:kt(-.046,-.091,.515,1.85),size:[.044*1.85,.056*1.85,.014*1.85],shape:F.BOX,col:i,col2:i,fine:1.5}),c.push({pos:kt(.046,-.091,.515,1.85),size:[.044*1.85,.056*1.85,.014*1.85],shape:F.BOX,col:n,col2:n,fine:1.5}),d.push({points:[kt(0,-.088,.7,1.85),kt(0,-.098,.425,1.85)],rad:.0045*1.85,col:h,noink:!0,fine:1.5});for(const S of[-1,1])d.push({points:[kt(S*.04,-.082,.775,1.85),kt(S*.044,-.094,.675,1.85)],rad:.0038*1.85,col:o,noink:!0,fine:1.4}),c.push({pos:kt(S*.044,-.098,.658,1.85),size:[.012*1.85,.012*1.85,.012*1.85],shape:F.BALL,col:r,col2:r,noink:!0,fine:2});c.push({pos:kt(0,0,.43,1.85),size:[.085*1.85,.04*1.85,.068*1.85],shape:F.BALL,col:l,col2:l,denim:1,fine:1.3});for(const S of[-1,1]){const x=S<0?e:t,y=S<0?t:e,E=[S*.152,0,.742],P=[S*.172,.022,.562],A=[S*.166,-.005,.397];d.push({points:[kt(...E,1.85),kt(...P,1.85),kt(A[0],A[1],A[2]+.012,1.85)],rads:[.041*1.85,.036*1.85,.029*1.85],col:x,fine:1.5}),d.push({points:[kt(A[0],A[1],A[2]+.015,1.85),kt(A[0],A[1],A[2]-.012,1.85)],rad:.032*1.85,col:t,fine:1.6}),c.push({pos:kt(A[0],A[1],A[2]-.036,1.85),size:[.016*1.85,.034*1.85,.031*1.85],shape:F.BALL,col:y,col2:y,fine:1.8});const b=.0215,v=.0108*1.85;for(let T=-1;T<=1;T++){const D=A[1]+T*b,O=[A[0],D,A[2]-.062],V=[A[0]-S*.008,D+T*b*.25,A[2]-.105],U=[A[0]-S*.024,D+T*b*.5,A[2]-.14];d.push({points:[kt(...O,1.85),kt(...V,1.85),kt(...U,1.85)],rads:[v,v,v*.88],col:y,fine:1.6})}d.push({points:[kt(A[0],A[1]-.03,A[2]-.024,1.85),kt(A[0]-S*.006,A[1]-.052,A[2]-.052,1.85),kt(A[0]-S*.016,A[1]-.068,A[2]-.072,1.85)],rads:[v*1.05,v,v*.88],col:y,fine:1.6})}for(const S of[-1,1]){const x=S<0?e:t;d.push({points:[kt(S*.05,0,.43,1.85),kt(S*.05,-.01,.235,1.85),kt(S*.05,0,.045,1.85)],rads:[.021*1.85,.019*1.85,.018*1.85],col:l,denim:1,fine:1.6}),c.push({pos:kt(S*.05,0,.068,1.85),size:[.027*1.85,.022*1.85,.027*1.85],shape:F.CYL,col:l,col2:l,denim:1,fine:1.5}),c.push({pos:kt(S*.05,-.034,.022,1.85),size:[.036*1.85,.022*1.85,.078*1.85],shape:F.BALL,col:x,col2:x,fine:1.7})}return{id:"mook",seed:101,solids:c,limbs:d}}function d_(){const t="#3b79e0",e="#e8506a",n="#f6ebcb",i="#d8be82",o="#fafafa",a="#f2c230",r="#f7c2cb",l="#bad0f4",h="#1c1a21",c=[],d=[],u=[0,0,.46399999999999997],g=.135;c.push({pos:kt(u[0],u[1],u[2],1.85),size:[g*1.85,g*1.85,g*1.85],shape:F.BALL,col:n,col2:n,fine:2});const _=(it,rt,St=.002)=>{const Rt=-Math.sqrt(Math.max(1e-6,g*g-it*it-rt*rt)),Tt=it/g,L=Rt/g,ut=rt/g;return{pos:kt(u[0]+it+Tt*St,u[1]+Rt+L*St,u[2]+rt+ut*St,1.85),dir:[Tt,ut,-L]}},m=[[-.07,.07,.017],[0,.09,.015],[.065,.065,.018],[.09,-.01,.014],[-.095,0,.012],[-.075,-.06,.016],[-.015,-.085,.015],[.05,-.08,.013],[.02,.055,.011]];for(const[it,rt,St]of m){const{pos:Rt,dir:Tt}=_(it,rt,.0025);c.push({pos:Rt,size:[St*1.85,St*1.85,.006],dir:Tt,shape:F.BALL,col:i,col2:i,noink:!0,fine:1.8})}const f=[{ex:-.047,ez:.013,er:.043,fill:r},{ex:.04,ez:.027,er:.024,fill:l}];for(const{ex:it,ez:rt,er:St,fill:Rt}of f){const Tt=-Math.sqrt(Math.max(1e-6,g*g-it*it-rt*rt)),L=it/g,ut=Tt/g,mt=rt/g,gt=[L,mt,-ut],ct=bt=>kt(u[0]+L*(g+bt),u[1]+ut*(g+bt),u[2]+mt*(g+bt),1.85),zt=St/.046;c.push({pos:ct(.003),size:[St*1.85,St*1.85,.006],dir:gt,shape:F.BALL,col:h,col2:h,noink:!0,fine:2.3}),c.push({pos:ct(.005),size:[St*.85*1.85,St*.85*1.85,.014*zt],dir:gt,shape:F.BALL,col:Rt,col2:Rt,noink:!0,fine:2.4}),c.push({pos:ct(.006+.012*zt),size:[.0065*1.85,.0065*1.85,.008],dir:gt,shape:F.BALL,col:h,col2:h,noink:!0,fine:2.5})}d.push({points:[_(-.004,.006,.004).pos,_(-.014,-.006,.004).pos,_(-.004,-.018,.004).pos],rad:.0038*1.85,col:h,noink:!0,fine:1.8});const M=Math.hypot(.25,-.85,-.45),S=.25/M,x=-.85/M,y=-.45/M;c.push({pos:kt(u[0]+S*(g+.002),u[1]+x*(g+.002),u[2]+y*(g+.002),1.85),size:[.017*1.85,.0045*1.85,.007],dir:[S,y,-x],shape:F.BALL,col:h,col2:h,noink:!0,fine:2});const E=.16,A=[u[0],u[1]+.02,u[2]],b=10*Math.PI/180,v=56*Math.PI/180,T=[0,Math.sin(b),Math.cos(b)],D=Math.cos(v);c.push({pos:kt(A[0],A[1],A[2],1.85),size:[E*1.85,E*1.85,E*1.85],shape:F.BALL,col:o,col2:o,cutout:{dir:T,cosAngle:D-.02,minY:-.78},fine:2.1});const O=(E+.007)*1.85,V=new R(...kt(A[0],A[1],A[2],1.85)).addScaledVector(new R(...T),O*D),U=O*Math.sin(v),k=new R(...T).normalize(),z=new R(1,0,0),B=new R().crossVectors(k,z).normalize(),K=[],Q=28;for(let it=0;it<Q;it++){const rt=it/Q*Math.PI*2,St=V.clone().addScaledVector(z,Math.cos(rt)*U).addScaledVector(B,Math.sin(rt)*U);K.push([St.x,St.y,St.z])}d.push({points:K,closed:!0,rad:.0125*1.85,col:o,fine:1.8});const pt=41*Math.PI/180,Lt=[-Math.sin(pt),0,Math.cos(pt)],Ht=.956*.16,q=it=>kt(A[0]+Lt[0]*it*Ht,A[1]+Lt[1]*it*Ht,A[2]+Lt[2]*it*Ht,1.85);d.push({points:[q(.93),q(1.07)],rad:.017*1.85,col:e,fine:1.8}),d.push({points:[q(1.07),q(1.26)],rad:.0045*1.85,col:h,noink:!0,fine:1.6}),c.push({pos:q(1.37),size:[.145*Ht*1.85,.145*Ht*1.85,.145*Ht*1.85],shape:F.BALL,col:t,col2:t,fine:2});const vt=[[.012,.194],[.05,.205],[.1,.202],[.16,.188],[.22,.163],[.27,.137],[.31,.111],[.345,.079],[.365,.047],[.374,0]].map(([it,rt])=>[it*1.85,rt*1.85,rt*.8*1.85]);c.push({pos:[0,0,0],size:[.205*1.85,.374*1.85,.164*1.85],shape:F.PEAR,profile:vt,col:t,col2:e,fine:2.2});const ot=(it,rt,St=.007)=>{const[,Rt,Tt]=ws(vt,(rt-.012)/.362),L=Rt/1.85,ut=Tt/1.85,mt=L*Math.sin(it),gt=-ut*Math.cos(it),ct=Math.sin(it),zt=-Math.cos(it);return{pos:kt(mt+ct*St,gt+zt*St,rt,1.85),dir:[ct,.15,-zt]}},It=[[.262,.0185],[.196,.0165],[.128,.0155]];for(const[it,rt]of It){const[,St]=ws(vt,(it-.012)/.362),Rt=Math.max(.05,St/1.85),Tt=Math.asin(Math.max(-.92,-.068/Rt)),{pos:L,dir:ut}=ot(Tt,it,.008);c.push({pos:L,size:[rt*1.85,rt*1.85,.009],dir:ut,shape:F.BALL,col:a,col2:a,fine:2.2})}for(let it=0;it<5;it++){const rt=it/4,St=.025*(1-rt)+.003,Rt=.292+rt*.026,{pos:Tt}=ot(-St/.12,Rt,.009),{pos:L}=ot(St/.12,Rt,.009);d.push({points:[Tt,L],rad:.0045*1.85,col:a,noink:!0,fine:1.8})}for(const it of[.255,.205,.155,.105,.058]){const[,rt]=ws(vt,(it-.012)/.362),Rt=.016/Math.max(.05,rt/1.85),{pos:Tt}=ot(-Rt,it,.007),{pos:L}=ot(Rt,it,.007);d.push({points:[Tt,L],rad:.0032*1.85,col:h,noink:!0,fine:1.7})}for(const it of[-1,1]){const rt=it<0?t:e,St=it<0?e:t,Rt=it<0?e:t,Tt=[it*.125,0,.315],L=[it*.168,.005,.275],ut=[it*.192,-.006,.232];d.push({points:[kt(...Tt,1.85),kt(...L,1.85),kt(...ut,1.85)],rads:[.024*1.85,.03*1.85,.042*1.85],col:rt,fine:1.7}),c.push({pos:kt(ut[0]+it*.022,ut[1]-.004,ut[2]-.016,1.85),size:[.033*1.85,.032*1.85,.028*1.85],shape:F.BALL,col:St,col2:St,fine:1.8}),c.push({pos:kt(it*.088,-.052,.024,1.85),size:[.042*1.85,.028*1.85,.068*1.85],shape:F.BALL,col:Rt,col2:Rt,fine:1.8})}return{id:"mush",seed:202,solids:c,limbs:d}}const No=Object.freeze({mook:h_(),mush:d_(),"tv-girl":{id:"tv-girl",seed:303,solids:[{pos:[0,.86,0],size:[.42,.34,.3],shape:F.BOX,col:"#3B4A62",col2:"#2A3548",fine:1.2},{pos:[0,.86,.31],size:[.33,.24,.02],shape:F.BOX,col:"#FF69B4",col2:"#00FFFF",noink:!0,fine:1.5},{pos:[0,.34,0],size:[.28,.32,.24],shape:F.BELL,col:"#FF69B4",col2:"#8000FF",fine:1.1}],limbs:[{points:[[-.12,1.18,0],[-.34,1.54,0]],rad:.02,col:"#E2E8F0"},{points:[[.12,1.18,0],[.34,1.54,0]],rad:.02,col:"#E2E8F0"},{points:[[-.12,.06,0],[-.12,-.02,0]],rad:.055,col:"#2E5BE6",denim:1},{points:[[.12,.06,0],[.12,-.02,0]],rad:.055,col:"#2E5BE6",denim:1}]},"otis-red-whiskers":{id:"otis-red-whiskers",seed:404,solids:[{pos:[0,.82,0],size:[.38,.34,.34],shape:F.BALL,col:"#1F2430",col2:"#2B3140",fine:1.3},{pos:[-.24,1.16,0],size:[.12,.16,.12],rot:[0,0,.25],shape:F.BELL,col:"#FF69B4",col2:"#1F2430",fine:1.1},{pos:[.24,1.16,0],size:[.12,.16,.12],rot:[0,0,-.25],shape:F.BELL,col:"#1F2430",col2:"#FF69B4",fine:1.1},{pos:[-.13,.88,.3],size:[.065,.065,.05],shape:F.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.5},{pos:[.13,.88,.3],size:[.065,.065,.05],shape:F.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.5},{pos:[0,.34,0],size:[.26,.32,.24],shape:F.CYL,col:"#2A3142",col2:"#1F2430",fine:1}],limbs:[{points:[[-.22,.78,.24],[-.66,.84,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[-.22,.72,.24],[-.64,.66,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[.22,.78,.24],[.66,.84,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[.22,.72,.24],[.64,.66,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[0,.18,-.22],[.24,.32,-.44],[.36,.58,-.34]],rad:.045,col:"#1F2430"}]},kip:{id:"kip",seed:414,solids:[{pos:[0,.96,0],size:[.28,.28,.28],shape:F.BALL,col:"#b98e62",col2:"#e8c531",fine:1.3},{pos:[-.09,.99,.25],size:[.055,.055,.025],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[.09,.99,.25],size:[.055,.055,.025],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[-.09,.99,.272],size:[.024,.024,.015],shape:F.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[.09,.99,.272],size:[.024,.024,.015],shape:F.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[0,1.24,0],size:[.36,.12,.36],shape:F.BELL,col:"#b98e62",col2:"#ef6c00",fine:1.1},{pos:[0,.46,0],size:[.26,.32,.2],shape:F.BOX,col:"#27d3e8",col2:"#b98e62",fine:1.1}],limbs:[{points:[[-.26,.64,0],[-.42,.42,.14]],rad:.045,col:"#b98e62"},{points:[[.26,.64,0],[.42,.42,.14]],rad:.045,col:"#27d3e8"},{points:[[-.1,.22,0],[-.1,.02,0]],rad:.052,col:"#22356b",denim:1},{points:[[.1,.22,0],[.1,.02,0]],rad:.052,col:"#22356b",denim:1}]},lo:{id:"lo",seed:424,solids:[{pos:[0,.96,0],size:[.26,.27,.26],shape:F.BALL,col:"#2e5be6",col2:"#3faa4e",fine:1.3},{pos:[-.085,.99,.24],size:[.052,.052,.024],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[.085,.99,.24],size:[.052,.052,.024],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[-.085,.99,.262],size:[.024,.024,.015],shape:F.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[.085,.99,.262],size:[.024,.024,.015],shape:F.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[0,.44,0],size:[.28,.36,.24],shape:F.BELL,col:"#2e5be6",col2:"#3faa4e",fine:1.2},{pos:[0,.64,0],size:[.24,.24,.24],rot:[.45,.2,.2],shape:F.RING,col:"#b98e62",col2:"#27d3e8",fine:.9}],limbs:[{points:[[.34,.02,.1],[.34,1.36,.1]],rad:.024,col:"#b98e62"},{points:[[-.24,.66,0],[-.36,.44,.1]],rad:.044,col:"#2e5be6"},{points:[[.24,.66,0],[.34,.56,.1]],rad:.044,col:"#3faa4e"}]},"quadtree-lattice":{id:"quadtree-lattice",seed:505,solids:[{pos:[0,.72,0],size:[.48,.48,.48],shape:F.BOX,col:"#FFFFFF",col2:"#00FFFF",fine:.9},{pos:[.24,.96,.24],size:[.22,.22,.22],shape:F.BOX,col:"#0000FF",col2:"#00FFFF",fine:1},{pos:[-.24,.48,-.24],size:[.22,.22,.22],shape:F.BOX,col:"#00FFFF",col2:"#FFFFFF",fine:1}],limbs:[{points:[[-.48,.72,0],[.48,.72,0]],rad:.025,col:"#FFFFFF"},{points:[[0,.24,0],[0,1.2,0]],rad:.025,col:"#00FFFF"}]},"z-order-morton":{id:"z-order-morton",seed:606,solids:[{pos:[0,.72,0],size:[.16,.16,.16],shape:F.BALL,col:"#0000FF",col2:"#00FFFF",fine:1}],limbs:[{points:[[-.42,.32,-.32],[.42,.32,-.32],[-.42,.72,0],[.42,.72,0],[-.42,1.12,.32],[.42,1.12,.32]],rad:.048,col:"#2E5BE6",fine:1.2}]},"poly-wireframe":{id:"poly-wireframe",seed:707,solids:[{pos:[0,.74,0],size:[.46,.46,.46],shape:F.BALL,col:"#00FF00",col2:"#00FFFF",fine:.95},{pos:[0,.74,0],size:[.24,.24,.24],rot:[.7,.4,0],shape:F.RING,col:"#00FF00",col2:"#FFFF00",fine:.8}],limbs:[]},"matrix-resonance":{id:"matrix-resonance",seed:808,solids:[{pos:[0,.78,0],size:[.34,.34,.34],shape:F.BALL,col:"#8000FF",col2:"#00FFFF",fine:1.1},{pos:[0,.78,0],size:[.28,.28,.28],rot:[.4,0,.4],shape:F.RING,col:"#8000FF",col2:"#FF69B4",fine:.85},{pos:[0,.78,0],size:[.28,.28,.28],rot:[-.4,.8,0],shape:F.RING,col:"#00FFFF",col2:"#8000FF",fine:.85}],limbs:[{points:[[0,.15,0],[0,1.38,0]],rad:.03,col:"#8000FF"}]}}),In={0:"#10A6B8",1:"#D7263D",2:"#2455D3",3:"#F2C230",4:"#2FA84F",5:"#F08A2A",6:"#8A4BD6",7:"#F06AA8",8:"#F3EFE6",9:"#221C29"};function Da(s,{bg:t="#efe9e0",fg:e="#3a2b22",border:n="#b98e62",w:i=512,h:o=192}={}){const a=document.createElement("canvas");a.width=i,a.height=o;const r=a.getContext("2d");r.fillStyle=t,r.fillRect(0,0,i,o),r.strokeStyle=n,r.lineWidth=8,r.strokeRect(4,4,i-8,o-8),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle";const l=o/(s.length+1);s.forEach((c,d)=>{r.font=`bold ${s.length===1?76:36}px ui-monospace, "SF Mono", Menlo, monospace`,r.fillText(c,i/2,l*(d+1))});const h=new He(a);return h.colorSpace=pe,h}class u_{constructor(){this.group=new Wt,this.group.name="CanonMuseumGrounds",this.swayBanners=[],this.waveFlags=[],this.monolithCanvas=document.createElement("canvas"),this.monolithCanvas.width=512,this.monolithCanvas.height=512,this.monolithCtx=this.monolithCanvas.getContext("2d"),this.monolithTex=new He(this.monolithCanvas),this.monolithTex.colorSpace=pe,this._lastMonolithStep=-1,this._buildAll(),this._drawMonolith(0)}_buildAll(){const t=new ht({color:12160610,roughness:.34,metalness:.78}),e=new ht({color:14275012,roughness:.78,metalness:.08}),n=new ht({color:5660783,roughness:.45,metalness:.65}),i=new ht({color:9071192,roughness:.75});[{mask:"1000",dig:8,x:7.4},{mask:"0100",dig:4,x:10.2},{mask:"0010",dig:2,x:13},{mask:"0001",dig:1,x:15.8}].forEach((T,D)=>{const O=In[T.dig],V=T.dig===8?"#3a3040":"#fff8f0",U=Da([T.mask],{bg:O,fg:V,border:"#120c16",w:256,h:480}),k=new N(new qt(.045,.045,2.3,10),t);k.rotation.z=Math.PI/2,k.position.set(T.x,5.45,7.95),this.group.add(k);const z=new N(new Gt(2,3.8),new ht({map:U,side:Ke,roughness:.65}));z.position.set(T.x,3.55,7.98),this.group.add(z),this.swayBanners.push({mesh:z,phase:D*1.1})});for(const T of[-6.4,6.4]){const D=new N(new J(1.15,.72,1.15),e);D.position.set(T,.36,11.2),this.group.add(D);const O=new N(new wn(.72,16,12),new ht({color:6066008,roughness:.85}));O.position.set(T,1.12,11.2),this.group.add(O)}const a=new N(new J(3.3,1.45,.22),e);a.position.set(-10.5,.72,14.5),this.group.add(a);const r=Da(["PLEASE DO NOT","EAT THE RECTANGLES"],{bg:"#efe9e0",fg:"#5a4030",border:"#b98e62",w:512,h:224}),l=new N(new Gt(3.16,1.32),new Qt({map:r}));l.position.set(-10.5,.76,14.63),this.group.add(l);const h=new N(new J(3.4,.85,1.1),e);h.position.set(10.5,.425,15.5),this.group.add(h);const c=new N(new J(4.2,4.2,.35),new ht({color:1709088,roughness:.45,metalness:.25}));c.position.set(10.5,3,15.5),this.group.add(c);const d=new N(new Gt(4,4),new Qt({map:this.monolithTex}));d.position.set(10.5,3,15.7),this.group.add(d);const p=d.clone();p.rotation.y=Math.PI,p.position.set(10.5,3,15.3),this.group.add(p);const u=new N(new J(6.4,.16,3.8),e);u.position.set(10.5,.06,21.2),this.group.add(u);const g=new N(new Gt(5.8,3.2),new ht({color:7301786,emissive:3877962,emissiveIntensity:.45,roughness:.08,metalness:.65}));g.rotation.x=-Math.PI/2,g.position.set(10.5,.15,21.2),this.group.add(g);const _=new N(new Gt(5.6,1.15),new Qt({color:13209498,transparent:!0,opacity:.42}));_.rotation.x=-Math.PI/2,_.position.set(10.5,.16,20.5),this.group.add(_);const m=(T,D,O=0)=>{const V=new Wt;V.position.set(T,0,D),V.rotation.y=O;const U=new N(new J(2,.1,.56),i);U.position.y=.46,V.add(U);for(const k of[-.8,.8]){const z=new N(new J(.12,.44,.44),n);z.position.set(k,.22,0),V.add(z)}this.group.add(V)};m(6.4,21.2,Math.PI/2),m(14.6,21.2,Math.PI/2),m(-12.6,22.8,0);const f=new N(new qt(.06,.06,2.8,8),n);f.position.set(-10.5,1.4,22.6),this.group.add(f);const M=Da(["BUS"],{bg:In[2],fg:"#fff8f0",border:"#120c16",w:256,h:160}),S=new N(new J(1.1,.72,.08),new Qt({map:M}));S.position.set(-10.5,2.45,22.6),this.group.add(S);const x=[1,2,4,5,6,7,8,0,9,1,2,4,6],y=new N(new qt(5.6,5.8,.08,32),new ht({color:2498094,roughness:.88}));y.position.set(-21,.01,18.5),this.group.add(y),x.forEach((T,D)=>{const O=(D+.5)/13*Math.PI*2,V=-21+Math.cos(O)*4.7,U=18.5+Math.sin(O)*4.7,k=1.65+D*37%10*.09,z=new N(new J(.76,k,.44),e);z.position.set(V,k/2,U),z.lookAt(-21,k/2,18.5),this.group.add(z);const B=new N(new J(.78,.12,.46),new Qt({color:In[T]}));B.position.set(V,k+.05,U),B.lookAt(-21,k+.05,18.5),this.group.add(B)}),[[-17.2,11.2,8],[-17.2,15.2,2],[-17.2,19.2,4],[-17.2,23.2,1],[17.2,11.2,0],[17.2,15.2,5],[17.2,19.2,7],[17.2,23.2,6]].forEach(([T,D,O],V)=>{const U=new N(new qt(.05,.06,6.2,8),n);U.position.set(T,3.1,D),this.group.add(U);const k=new N(new Gt(1.75,1,6,1),new ht({color:In[O],side:Ke,roughness:.6}));k.position.set(T+.9,5.55,D),this.group.add(k),this.waveFlags.push({mesh:k,phase:V*.9})});const P=[[-13.5,18],[13.5,11.2]];for(const[T,D]of P){const O=new N(new J(4.8,.1,4.8),new ht({color:3889468,roughness:.9}));O.position.set(T,.04,D),this.group.add(O)}const A=[[-24,10,"cherry"],[-28,17,"maple"],[-26,25,"mush"],[24,10,"maple"],[27,18,"cherry"],[24,25,"mush"],[-12,28,"mush"],[12,28,"cherry"]],b=new ht({color:6046776,roughness:.88}),v={cherry:15243700,maple:14247992,mush:14100029};A.forEach(([T,D,O])=>{const V=new Wt;V.position.set(T,0,D);const U=new N(new qt(.24,.34,O==="mush"?2.8:3.6,10),O==="mush"?e:b);U.position.y=O==="mush"?1.4:1.8,V.add(U);const k=new N(O==="mush"?new wn(2.1,16,10,0,Math.PI*2,0,Math.PI*.52):new Os(2.2,1),new ht({color:v[O],roughness:.82}));k.position.y=O==="mush"?2.6:4.4,V.add(k),this.group.add(V)})}_drawMonolith(t){const e=this.monolithCtx,n=512,i=[8,4,2,1],o={8:In[8],4:In[4],2:In[2],1:In[1]};e.fillStyle=In[9],e.fillRect(0,0,n,n);const a=(r,l,h,c,d)=>{if(c>2)return;const p=i[(d+c)%4],u=h/2,g=[[8,0,0],[4,1,0],[2,1,1],[1,0,1]];for(const[_,m,f]of g){const M=r+m*u,S=l+f*u,x=(p&_)!==0;x&&(e.fillStyle=o[_],e.globalAlpha=c===0?.35:c===1?.65:.92,e.fillRect(M+4,S+4,u-8,u-8),e.globalAlpha=1),e.strokeStyle="#efe9e0",e.lineWidth=Math.max(1.5,4-c),e.strokeRect(M+3,S+3,u-6,u-6),x&&c<2&&a(M,S,u,c+1,d+1)}};a(12,12,n-24,0,t),this.monolithTex.needsUpdate=!0}update(t){const e=Math.floor(t*1.6);e!==this._lastMonolithStep&&(this._lastMonolithStep=e,this._drawMonolith(e));for(const n of this.swayBanners)n.mesh.rotation.x=Math.sin(t*1.2+n.phase)*.05;for(const n of this.waveFlags)n.mesh.rotation.y=Math.sin(t*2.4+n.phase)*.16}}const Rs=[{ep:1,id:"ep-01-downhill",videoId:"xen3MACcZbs",thumbnail:"./episodes/ep01.jpg",title:"DOWNHILL!",subtitle:"or; The Slowest Box Car Ever Built",runtime:"10:36",publishedAt:"2026-10-02",stateCode:5,accentHex:"#FF8000",location:"Mowerville Hill, Planet Dwarf",characters:["Mook","Mush","TV Gurl","The Mower"],synopsis:"Mook has been afraid of speed ever since he fell to Dwarf. Mush signs them up for the Mowersville Downhill anyway, so Mook engineers the slowest, safest pop-tart box car in history — with zero brakes — to face a bathtub, a wheelbarrow, and the reigning champion, The Mower.",artifactTitle:"The Pop-Tart Box Car",artifactNote:"Frosted strawberry-tan cardboard chassis, four wobbly caster wheels, steering stick, and checkered finish flag.",mookQuote:"Episode 1! I engineered that box car for maximum aerodynamic drag. Mush still signed us up for the steepest hill on Dwarf.",geoHandle:{id:"ep-01-boxcar",seed:101,solids:[{pos:[0,.36,0],size:[.34,.2,.56],shape:F.BOX,col:"#D9A76A",col2:"#C48B4C",fine:1.15},{pos:[0,.57,0],size:[.28,.04,.48],shape:F.BOX,col:"#FF69B4",col2:"#F598C5",fine:1.3},{pos:[-.1,.61,.16],size:[.04,.03,.04],shape:F.BALL,col:"#00FFFF",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[.1,.61,-.1],size:[.04,.03,.04],shape:F.BALL,col:"#FF0000",col2:"#00FF00",noink:!0,fine:1.4},{pos:[-.38,.16,.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:F.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[.38,.16,.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:F.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[-.38,.16,-.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:F.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[.38,.16,-.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:F.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[.14,1.16,-.44],size:[.18,.12,.02],shape:F.BOX,col:"#FF0000",col2:"#FFFFFF",fine:1.2}],limbs:[{points:[[0,.56,.16],[0,.84,.06]],rad:.026,col:"#B98E62"},{points:[[0,.56,-.44],[0,1.26,-.44]],rad:.022,col:"#EFE9E0"},{points:[[-.38,.16,.36],[.38,.16,.36]],rad:.03,col:"#64748B"},{points:[[-.38,.16,-.36],[.38,.16,-.36]],rad:.03,col:"#64748B"}]}},{ep:2,id:"ep-02-square-eyes",videoId:"EbJyxJTFUdo",thumbnail:"./episodes/ep02.jpg",title:"SQUARE EYES",subtitle:"or; The TV Who Sees in Squares",runtime:"10:59",publishedAt:"2026-10-03",stateCode:7,accentHex:"#FF69B4",location:"The Orphanage Steps & Neighborhood",characters:["Mook","Mush","TV Gurl"],synopsis:"A mysterious package delivers TV Gurl, a sentient television with legs who sees the world strictly through a 16×16 grid of chunky pixels and updates every five minutes and seven seconds. Mook challenges Mush to hide-and-seek while Mush camouflages as a street lamp, gumball, and balloon.",artifactTitle:"TV Gurl 16×16 Grid Monitor",artifactNote:"Retro CRT chassis with twin rabbit-ear antennas, chunky pixel-quadrant eye tiles, and a floating red decoy balloon.",mookQuote:"Episode 2: TV Gurl only updates every five minutes and seven seconds. Mush hid in plain sight as a street lamp and a balloon!",geoHandle:{id:"ep-02-square-eyes",seed:102,solids:[{pos:[0,.7,0],size:[.38,.3,.28],shape:F.BOX,col:"#E8558D",col2:"#C73872",fine:1.2},{pos:[-.14,.76,.29],size:[.11,.09,.02],shape:F.BOX,col:"#00FFFF",col2:"#00FFFF",noink:!0,fine:1.4},{pos:[.14,.76,.29],size:[.11,.09,.02],shape:F.BOX,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[-.14,.62,.29],size:[.11,.09,.02],shape:F.BOX,col:"#2E5BE6",col2:"#2E5BE6",noink:!0,fine:1.4},{pos:[.14,.62,.29],size:[.11,.09,.02],shape:F.BOX,col:"#00FF00",col2:"#00FF00",noink:!0,fine:1.4},{pos:[.46,1.24,.08],size:[.17,.21,.17],shape:F.BALL,col:"#FF3B5C",col2:"#FF85A1",fine:1.25}],limbs:[{points:[[-.16,.4,0],[-.18,.05,.04]],rad:.042,col:"#241B2C"},{points:[[.16,.4,0],[.18,.05,-.04]],rad:.042,col:"#241B2C"},{points:[[-.08,1,0],[-.28,1.38,-.06]],rad:.02,col:"#D9D1C4"},{points:[[.08,1,0],[.28,1.38,-.06]],rad:.02,col:"#D9D1C4"},{points:[[.46,1.02,.08],[.38,.66,.06],[.42,.32,.02]],rad:.014,col:"#EFE9E0"}]}},{ep:3,id:"ep-03-groove-machine",videoId:"RHTErtGOQRI",thumbnail:"./episodes/ep03.jpg",title:"THE GROOVE MACHINE",subtitle:"or; A Crash Next Door",runtime:"16:25",publishedAt:"2026-10-06",stateCode:6,accentHex:"#8000FF",location:"The Pool Clubhouse & Starfield",characters:["Mook","Mush","Finley","Barbarossa","Team Smite Force"],synopsis:"Mook and Mush arrive late to their Halo scrimmage against Team Smite Force and their ruthless purple starfish leader. Mid holographic space battle, the legendary space pirate Barbarossa literally crash-lands his psychedelic van-spaceship right into the pool.",artifactTitle:"Barbarossa’s Groove Machine",artifactNote:"Psychedelic camper-spaceship hull with glowing thruster rings and a miniature Smite Force purple starfish hull.",mookQuote:"Episode 3 — our scrimmage turned into a real space-pirate crash landing! Barbarossa parked the Groove Machine right next door.",geoHandle:{id:"ep-03-groove-machine",seed:103,solids:[{pos:[0,.62,0],size:[.34,.26,.56],shape:F.BOX,col:"#8A4BD6",col2:"#FF8000",fine:1.2},{pos:[0,.72,.44],size:[.28,.16,.16],shape:F.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.35},{pos:[0,.9,-.06],size:[.24,.06,.36],shape:F.BOX,col:"#FFFF00",col2:"#FF69B4",fine:1.15},{pos:[0,.58,-.58],size:[.16,.16,.06],rot:[Math.PI/2,0,0],shape:F.RING,col:"#00FFFF",col2:"#8000FF",noink:!0,fine:1.3},{pos:[0,.12,0],size:[.3,.05,.3],shape:F.RING,col:"#2E5BE6",col2:"#00FFFF",noink:!0,fine:1}],limbs:[{points:[[-.34,.7,-.1],[-.66,.96,-.24]],rad:.025,col:"#B98E62"},{points:[[.34,.7,-.1],[.66,.96,-.24]],rad:.025,col:"#B98E62"},{points:[[0,.96,0],[0,1.26,-.12]],rad:.022,col:"#FF69B4"}]}},{ep:4,id:"ep-04-mowing-day",videoId:"ox660uLa8II",thumbnail:"./episodes/ep04.jpg",title:"MOWING DAY",subtitle:"or; Never Bet a Tortoise at Cards",runtime:"11:00",publishedAt:"2026-10-08",stateCode:4,accentHex:"#00FF00",location:"Mount Clipping & Tortimer’s Card Bazaar",characters:["Mook","Mush","Finley","Tortimer"],synopsis:"All 412 lawns on Dwarf are mowed at the exact same time, and Mook is allergic to cut grass. To dodge mowing Mount Clipping, Mook, Mush, and Finley bet Tortimer the tortoise at a high-stakes game of Halo Aliquid Nihil in his Card Bazaar.",artifactTitle:"Mount Clipping & Tortimer’s Shell",artifactNote:"Steep emerald grass peak, push-mower deck, and Tortimer’s hexagonal card-table shell with floating Halo cards.",mookQuote:"Episode 4! All 412 lawns on Dwarf mowed simultaneously — my allergies could never survive Mount Clipping. Never bet a tortoise at cards.",geoHandle:{id:"ep-04-mowing-day",seed:104,solids:[{pos:[0,.34,0],size:[.54,.34,.54],shape:F.BELL,col:"#2FA84F",col2:"#1E7A38",fine:1.2},{pos:[0,.74,.06],size:[.24,.1,.28],shape:F.BOX,col:"#D7263D",col2:"#FF4D5A",fine:1.25},{pos:[0,.88,.06],size:[.1,.08,.1],shape:F.CYL,col:"#221C29",col2:"#B98E62",fine:1.1},{pos:[-.46,1.04,.18],size:[.12,.18,.02],rot:[.2,.5,-.2],shape:F.BOX,col:"#EFE9E0",col2:"#B98E62",fine:1.25},{pos:[.46,1.12,-.12],size:[.12,.18,.02],rot:[-.15,-.4,.2],shape:F.BOX,col:"#EFE9E0",col2:"#2E5BE6",fine:1.25}],limbs:[{points:[[-.14,.78,-.18],[-.16,1.18,-.44],[.16,1.18,-.44],[.14,.78,-.18]],rad:.022,col:"#CBD5E1"}]}},{ep:5,id:"ep-05-the-fhat",videoId:"HM1jWlas3iA",thumbnail:"./episodes/ep05.jpg",title:"THE FHAT",subtitle:"or; The Hat Plays for the Pool",runtime:"11:00",publishedAt:"2026-10-09",stateCode:2,accentHex:"#2E5BE6",location:"The Dogwoods Abandoned Swimming Pool",characters:["Mook","Mush","Finley","Puff","Fianna","The Fhat"],synopsis:"Escaping Mowing Day Part 2 into the un-mowed Dogwoods, the gang finds Fianna already in their abandoned swimming pool. She won’t play cards — but her sentient hat, The Fhat, will. Finley battles The Fhat one-on-one across a seven-ring holographic planet for ownership of the pool.",artifactTitle:"The Fhat & 7-Ring Pool Planet",artifactNote:"The sentient wide-brimmed Fhat hovering above a glowing cyan Dogwoods pool planet ringed by holographic orbits.",mookQuote:"Episode 5: Fianna wouldn’t play cards for the Dogwoods pool, so her hat did! Finley won us Tuesdays and Thursdays.",geoHandle:{id:"ep-05-the-fhat",seed:105,solids:[{pos:[0,.42,0],size:[.24,.24,.24],shape:F.BALL,col:"#00FFFF",col2:"#2E5BE6",fine:1.25},{pos:[0,.42,0],size:[.26,.03,.26],rot:[.22,0,.12],shape:F.RING,col:"#FFFF00",col2:"#00FFFF",noink:!0,fine:1.1},{pos:[0,.42,0],size:[.34,.02,.34],rot:[-.28,.3,-.14],shape:F.RING,col:"#8000FF",col2:"#FF69B4",noink:!0,fine:1},{pos:[0,.96,0],size:[.24,.04,.24],shape:F.RING,col:"#3B2848",col2:"#5B3E70",fine:1.2},{pos:[0,1.16,0],size:[.24,.22,.24],shape:F.BELL,col:"#4C335E",col2:"#2A1B38",fine:1.25},{pos:[0,1.02,0],size:[.25,.04,.25],shape:F.CYL,col:"#F2C230",col2:"#B98E62",fine:1.2},{pos:[-.08,1.14,.22],size:[.04,.04,.03],shape:F.BALL,col:"#FFFF00",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[.08,1.14,.22],size:[.04,.04,.03],shape:F.BALL,col:"#FFFF00",col2:"#FFFFFF",noink:!0,fine:1.4}],limbs:[]}},{ep:6,id:"ep-06-snooze",videoId:"fSacRPNsgis",thumbnail:"./episodes/ep06.jpg",title:"SNOOZE",subtitle:"or; The New Kid Wins in His Sleep",runtime:"11:00",publishedAt:"2026-10-13",stateCode:0,accentHex:"#00FFFF",location:"The Cloister & Floor Clock",characters:["Mook","Mush","Leo","Tortimer"],synopsis:"Before dawn, Tortimer’s bus drops off a new kid: Leo, a gentle giant of Puff’s kind who sleeps balanced on one leg with his eyes wide open. Mook gives him the grand tour of the Cloister — from the clock in the floor to the basement’s basement — before Leo gets dealt into a card game and wins fast asleep.",artifactTitle:"Sleeping Stork-Ball Leo & Floor Clock",artifactNote:"Giant round stork-ball silhouette perched serenely on one leg above the Cloister’s inlaid brass floor clock.",mookQuote:"Episode 6: I gave Leo the best tour of the Cloister in history. He slept on one leg the entire time and still won the card game!",geoHandle:{id:"ep-06-snooze",seed:106,solids:[{pos:[0,.08,0],size:[.54,.04,.54],shape:F.CYL,col:"#EFE9E0",col2:"#B98E62",fine:1.15},{pos:[0,.11,0],size:[.26,.02,.26],shape:F.RING,col:"#B98E62",col2:"#221C29",fine:1.1},{pos:[0,.88,0],size:[.38,.36,.38],shape:F.BALL,col:"#E8EDF5",col2:"#B8D4E8",fine:1.25},{pos:[-.14,.96,.34],size:[.065,.065,.04],shape:F.BALL,col:"#FFFFFF",col2:"#00FFFF",noink:!0,fine:1.4},{pos:[.14,.96,.34],size:[.065,.065,.04],shape:F.BALL,col:"#FFFFFF",col2:"#00FFFF",noink:!0,fine:1.4},{pos:[.36,1.38,.08],size:[.09,.09,.09],shape:F.BALL,col:"#00FFFF",col2:"#8000FF",noink:!0,fine:1.3}],limbs:[{points:[[0,.52,0],[0,.12,0]],rad:.036,col:"#F08A2A"},{points:[[.14,.56,.04],[.22,.42,.14],[.04,.4,.1]],rad:.03,col:"#F08A2A"},{points:[[0,.13,0],[.34,.13,.1]],rad:.02,col:"#120C16"},{points:[[0,.13,0],[-.12,.13,.28]],rad:.02,col:"#D7263D"}]}},{ep:7,id:"ep-07-sign-ups",videoId:"9B7YG-2siXw",thumbnail:"./episodes/ep07.jpg",title:"SIGN-UPS",subtitle:"or; Who Gets to Be Captain?",runtime:"11:00",publishedAt:"2026-10-16",stateCode:3,accentHex:"#FFFF00",location:"The Stadium Sign-Up Desk",characters:["Mook","Mush","Finley","Puff","Mayor McCool","Dog Stars of Sirius"],synopsis:"Tournament sign-ups close at sundown. The team needs a name, three players, and a captain — and both Mook and Finley want the armband. They duel one-on-one at cards while Mayor McCool mans the desk, the Dog Stars of Sirius roll in, and Puff makes a very small new friend.",artifactTitle:"The Captain’s Sign-Up Desk",artifactNote:"Brass tournament sign-up lectern, glowing sundown hourglass, and crossed captaincy duel cards.",mookQuote:"Episode 7: Sundown deadline at the Stadium! Finley and I dueled for captain while the Dog Stars of Sirius rolled into town.",geoHandle:{id:"ep-07-sign-ups",seed:107,solids:[{pos:[0,.44,0],size:[.54,.36,.26],shape:F.BOX,col:"#7A5230",col2:"#5A3A20",fine:1.15},{pos:[-.14,.84,.02],size:[.22,.03,.18],shape:F.BOX,col:"#EFE9E0",col2:"#D9D1C4",fine:1.2},{pos:[.2,1.12,0],size:[.16,.16,.06],shape:F.BALL,col:"#F2C230",col2:"#FF8000",noink:!0,fine:1.35},{pos:[.2,1.12,0],size:[.14,.02,.14],rot:[Math.PI/2,.4,0],shape:F.RING,col:"#FFFF00",col2:"#FF0000",noink:!0,fine:1.2},{pos:[-.26,1.12,.04],size:[.12,.18,.02],rot:[0,.2,.25],shape:F.BOX,col:"#FF0000",col2:"#EFE9E0",fine:1.25},{pos:[-.16,1.14,-.02],size:[.12,.18,.02],rot:[0,-.2,-.25],shape:F.BOX,col:"#2E5BE6",col2:"#EFE9E0",fine:1.25}],limbs:[{points:[[-.02,.86,.04],[.06,1.16,.08]],rad:.018,col:"#EFE9E0"}]}},{ep:8,id:"ep-08-the-jaguar",videoId:"TckG3eP3CfM",thumbnail:"./episodes/ep08.jpg",title:"THE JAGUAR",subtitle:"Night Watch at the Institute",runtime:"09:53",publishedAt:"2026-10-20",stateCode:4,accentHex:"#00FF00",location:"The Institute & Jaguar Observatory",characters:["Mook","Mush","Finley","Mayor McCool","Beatle"],synopsis:"That same night, the mysterious green dot in the sky jumps. Mook, Mush, and Finley cross sleeping Mowersville to the Institute, borrow the keys from Mayor McCool, and climb the winding stair with Beatle the night keeper to aim the Jaguar telescope before tomorrow’s tournament.",artifactTitle:"The Jaguar Observatory Telescope",artifactNote:"Brass refracting observatory tube aimed skyward at an eerie pulsing emerald dot suspended above the dome.",mookQuote:"Episode 8: Beatle let us up the winding stair to the Jaguar. One look through that lens and we knew the green dot was moving.",geoHandle:{id:"ep-08-the-jaguar",seed:108,solids:[{pos:[0,.24,0],size:[.46,.24,.46],shape:F.CYL,col:"#2B2233",col2:"#3B3044",fine:1.1},{pos:[0,.78,0],size:[.13,.5,.13],rot:[.85,0,0],shape:F.CYL,col:"#B98E62",col2:"#E8C23A",fine:1.25},{pos:[0,1.06,.34],size:[.16,.06,.16],rot:[.85,0,0],shape:F.CYL,col:"#F2C230",col2:"#B98E62",fine:1.3},{pos:[0,1.1,.39],size:[.13,.02,.13],rot:[.85,0,0],shape:F.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[0,1.42,.58],size:[.09,.09,.09],shape:F.BALL,col:"#00FF00",col2:"#80FF80",noink:!0,fine:1.5}],limbs:[{points:[[0,.62,0],[-.28,.42,.2]],rad:.03,col:"#64748B"},{points:[[0,.62,0],[.28,.42,.2]],rad:.03,col:"#64748B"},{points:[[0,.62,0],[0,.42,-.32]],rad:.03,col:"#64748B"}]}},{ep:9,id:"ep-09-tournament-day",videoId:"qEH2qdtnU_0",thumbnail:"./episodes/ep09.jpg",title:"TOURNAMENT DAY!",subtitle:"or; The Final Nobody Won",runtime:"09:45",publishedAt:"2026-10-23",stateCode:1,accentHex:"#FF0000",location:"Mowersville Stadium",characters:["Mook","Mush","Finley","The Big TV","Dale","Kingpin","Tortimer"],synopsis:"The whole town packs the Stadium for the first full three-on-three Halo Aliquid Nihil tournament. The orphans cheer from the stands, the Big TV presides as judge, and the Poptarts play for the cup — while every time we cut outside, the green dot is a little bigger.",artifactTitle:"The Stadium Cup & Big TV Judge",artifactNote:"Golden tournament trophy cup flanked by the Big TV judge screen and an ominously growing green dot overhead.",mookQuote:"Episode 9: The Poptarts played our hearts out under the Big TV’s gaze — and every cutaway, that green dot got bigger.",geoHandle:{id:"ep-09-tournament-day",seed:109,solids:[{pos:[0,.14,0],size:[.3,.08,.3],shape:F.RING,col:"#3B3044",col2:"#B98E62",fine:1.1},{pos:[0,.32,0],size:[.16,.16,.16],shape:F.CYL,col:"#B98E62",col2:"#7A5230",fine:1.15},{pos:[0,.68,0],size:[.24,.24,.24],shape:F.DISH,col:"#F2C230",col2:"#FF8000",fine:1.3},{pos:[0,1.06,-.26],size:[.38,.24,.1],shape:F.BOX,col:"#1E293B",col2:"#00FFFF",fine:1.2},{pos:[0,1.44,.12],size:[.13,.13,.13],shape:F.BALL,col:"#00FF00",col2:"#39FF14",noink:!0,fine:1.45}],limbs:[{points:[[-.22,.72,0],[-.36,.64,0],[-.2,.5,0]],rad:.025,col:"#F2C230"},{points:[[.22,.72,0],[.36,.64,0],[.2,.5,0]],rad:.025,col:"#F2C230"}]}},{ep:10,id:"ep-10-red-beard",videoId:"MWCHbOlu8hQ",thumbnail:"./episodes/ep10.jpg",title:"RED BEARD",subtitle:"or; Loser Sweeps the Stadium",runtime:"08:45",publishedAt:"2026-10-27",stateCode:1,accentHex:"#D7263D",location:"The Stadium & Landing Field",characters:["Barbarossa","Bronconius","Finley","Puff","Dog Stars"],synopsis:"The morning after Tournament Day, the Stadium is ankle-deep in popcorn. Bronconius demands a rematch on Tortimer’s new board: loser sweeps the whole bowl alone. Out on the landing field, Finley discovers her backpack empty — Puff has sneaked aboard the Dog Stars’ ship.",artifactTitle:"The Pirate Broom & Poptart Portal",artifactNote:"Barbarossa’s crimson-bearded pirate crest, the stadium sweeping broom, and a humming Poptart-sized dimensional portal.",mookQuote:"Episode 10: A stupid bet, a stadium full of popcorn, a broom for the loser — and Puff stowing away on the Dog Stars’ ship!",geoHandle:{id:"ep-10-red-beard",seed:110,solids:[{pos:[0,.78,-.1],size:[.34,.44,.04],shape:F.BOX,col:"#8000FF",col2:"#00FFFF",noink:!0,fine:1.35},{pos:[0,1.24,-.06],size:[.26,.14,.16],shape:F.BELL,col:"#D7263D",col2:"#8B0000",fine:1.2},{pos:[.26,.22,.22],size:[.18,.18,.12],shape:F.BELL,col:"#E8B93A",col2:"#C48B4C",fine:1.2},{pos:[-.26,.12,.24],size:[.08,.08,.08],shape:F.BALL,col:"#FFF8DC",col2:"#F2C230",fine:1.2},{pos:[-.12,.1,.34],size:[.07,.07,.07],shape:F.BALL,col:"#FFF8DC",col2:"#F2C230",fine:1.2}],limbs:[{points:[[.26,.36,.22],[-.18,1.32,.16]],rad:.028,col:"#8A6A58"}]}},{ep:11,id:"ep-11-the-big-one",videoId:"7BPL2zKEzFQ",thumbnail:"./episodes/ep11.jpg",title:"THE BIG ONE",subtitle:"or; The Library Has No Bottom",runtime:"10:38",publishedAt:"2026-10-30",stateCode:2,accentHex:"#2E5BE6",location:"The Lake & The Infinite Library",characters:["Bronconius","Leo","Rose","Gil","Finley","Fianna","The Fhat","Puff"],synopsis:"Smite Force take Leo to the lake because Bronconius read stork balls are Dwarf’s greatest fishers — Leo sleeps through the entire trip and catches everything. Meanwhile under the Cloister, Finley and Fianna pry open a floor hatch and descend floor after endless floor searching for the grav-drive cards.",artifactTitle:"The Giant Koi & Bottomless Library Hatch",artifactNote:"A leaping golden-orange koi arching above an illuminated spiral library hatch descending into infinite bookshelves.",mookQuote:"Episode 11: Leo caught the biggest koi in his sleep while Finley and Fianna found out the Cloister library has no bottom.",geoHandle:{id:"ep-11-the-big-one",seed:111,solids:[{pos:[0,.12,0],size:[.28,.04,.28],shape:F.RING,col:"#B98E62",col2:"#221C29",fine:1.1},{pos:[0,.28,0],size:[.22,.04,.22],shape:F.RING,col:"#8000FF",col2:"#2E5BE6",noink:!0,fine:1.1},{pos:[0,.84,0],size:[.2,.22,.46],rot:[-.35,.2,0],shape:F.BALL,col:"#FF8000",col2:"#FFFFFF",fine:1.3},{pos:[-.06,.64,-.44],size:[.06,.22,.18],rot:[-.35,.2,0],shape:F.BELL,col:"#FF4500",col2:"#FFFF00",fine:1.2},{pos:[.04,1.06,-.02],size:[.04,.12,.22],rot:[-.35,.2,0],shape:F.BOX,col:"#FFFFFF",col2:"#FF8000",fine:1.2}],limbs:[{points:[[-.44,.14,.2],[-.32,1.32,.12]],rad:.022,col:"#8A6A58"},{points:[[-.32,1.32,.12],[.04,.96,.34]],rad:.012,col:"#00FFFF"}]}},{ep:12,id:"ep-12-matchstick-house",videoId:"AhLTRJh8SJ4",thumbnail:"./episodes/ep12.jpg",title:"THE MATCHSTICK HOUSE",subtitle:"or; It's Not a Bunker",runtime:"09:34",publishedAt:"2026-11-03",stateCode:5,accentHex:"#FF8000",location:"Next Door & Barbarossa’s Camper",characters:["Mook","Barbarossa","Finley","Otis","Mayor McCool"],synopsis:"For community service, Barbarossa has to rebuild the matchstick house he flattened. Mook uncharacteristically volunteers and drafts the blueprints: meter-thick walls, a hatch, zero windows — definitely not a bunker while the green dot parks overhead. Meanwhile Finley bribes Otis and fires up the Groove Machine’s solar sails.",artifactTitle:"The Meter-Thick Matchstick Bunker",artifactNote:"Windowless timber-and-matchstick fortress with top blast hatch and twin golden solar sails unfurling behind it.",mookQuote:"Episode 12: Meter-thick walls, a top hatch, and no windows is just good thermal insulation! It is NOT a bunker.",geoHandle:{id:"ep-12-matchstick-house",seed:112,solids:[{pos:[0,.42,0],size:[.42,.36,.42],shape:F.BOX,col:"#C48B4C",col2:"#9A6832",fine:1.2},{pos:[0,.8,0],size:[.22,.06,.22],shape:F.CYL,col:"#475569",col2:"#B98E62",fine:1.2},{pos:[-.36,.8,.36],size:[.07,.08,.07],shape:F.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[.36,.8,.36],size:[.07,.08,.07],shape:F.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[-.36,.8,-.36],size:[.07,.08,.07],shape:F.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[.36,.8,-.36],size:[.07,.08,.07],shape:F.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[0,1.18,-.34],size:[.56,.26,.02],rot:[.2,0,0],shape:F.BOX,col:"#F2C230",col2:"#FF8000",noink:!0,fine:1.25}],limbs:[{points:[[0,.82,-.34],[0,1.44,-.34]],rad:.024,col:"#B98E62"}]}},{ep:13,id:"ep-13-lights-out",videoId:"IJMqT9mvvkk",thumbnail:"./episodes/ep13.jpg",title:"LIGHTS OUT",subtitle:"or; Mook Is in Charge",runtime:"10:04",publishedAt:"2026-11-06",stateCode:9,accentHex:"#F2C230",location:"The Cloister & Night Sky Power Lines",characters:["Mook","Dale","Nova","Shelby","Kingpin","Finley","Barbarossa"],synopsis:"Tortimer is away for the night and leaves Mook in charge of the orphans. Bedtime spirals, Dale tells a ghost story about the Lantern Man, and every light in the Cloister dies — because across town, Finley’s first midnight flying lesson in the Groove Machine just hooked the town’s power line.",artifactTitle:"The Lantern Man’s Beacon",artifactNote:"Glowing amber-gold Cloister lantern suspended from an iron crook, crackling with cyan power-line sparks.",mookQuote:"Episode 13: I had bedtime completely under control until Dale started the Lantern Man story and Finley snagged the town power line!",geoHandle:{id:"ep-13-lights-out",seed:113,solids:[{pos:[0,.42,0],size:[.2,.06,.2],shape:F.CYL,col:"#221C29",col2:"#B98E62",fine:1.15},{pos:[0,.94,0],size:[.22,.08,.22],shape:F.BELL,col:"#221C29",col2:"#B98E62",fine:1.15},{pos:[0,.68,0],size:[.16,.2,.16],shape:F.CYL,col:"#FFFF00",col2:"#FF8000",noink:!0,fine:1.45},{pos:[-.36,1.18,.08],size:[.06,.06,.06],shape:F.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[.34,1.06,-.06],size:[.055,.055,.055],shape:F.BALL,col:"#00FFFF",col2:"#8000FF",noink:!0,fine:1.4}],limbs:[{points:[[-.36,.05,0],[-.36,1.24,0],[-.18,1.38,0],[0,1.26,0],[0,1.02,0]],rad:.028,col:"#3B4252"},{points:[[.44,1.3,-.12],[.28,1.04,-.04],[.46,.78,.1]],rad:.016,col:"#00FFFF"}]}},{ep:14,id:"ep-14-draft-night",videoId:"Ua-E4a9w9eI",thumbnail:"./episodes/ep14.jpg",title:"DRAFT NIGHT",subtitle:"or; Never Play the Polite One",runtime:"10:15",publishedAt:"2026-11-10",stateCode:3,accentHex:"#E8B93A",location:"Tortimer’s Card Bazaar & Mowersville",characters:["Mook","Mush","Dale","Tortimer","Rose","Finley","Fianna","The Fhat"],synopsis:"Three booster packs each, no trades. Mook pulls absolute junk while first-timer Dale apologizes before every move and plays like a ruthless card shark. Meanwhile Tortimer hands Fianna an overdue slip for the grav-drive cards the Fhat borrowed, sparking a town-wide chase.",artifactTitle:"Three-Pack Booster Fan & Maple Jar",artifactNote:"Fanned metallic Halo booster packs, an overdue library slip, and a glowing amber jar of maple syrup.",mookQuote:'Episode 14: Dale said "sorry" before every single move and completely demolished my draft deck. Never play the polite one!',geoHandle:{id:"ep-14-draft-night",seed:114,solids:[{pos:[-.26,.82,0],size:[.16,.28,.03],rot:[0,0,.34],shape:F.BOX,col:"#FF69B4",col2:"#8000FF",fine:1.25},{pos:[0,.9,.04],size:[.16,.28,.03],rot:[0,0,0],shape:F.BOX,col:"#F2C230",col2:"#FF8000",fine:1.3},{pos:[.26,.82,0],size:[.16,.28,.03],rot:[0,0,-.34],shape:F.BOX,col:"#00FFFF",col2:"#2E5BE6",fine:1.25},{pos:[0,.26,.22],size:[.15,.2,.15],shape:F.CYL,col:"#C86D1F",col2:"#F2C230",fine:1.2},{pos:[0,.48,.22],size:[.11,.05,.11],shape:F.CYL,col:"#D7263D",col2:"#EFE9E0",fine:1.15}],limbs:[{points:[[-.42,1.18,0],[0,1.36,.04],[.42,1.18,0]],rad:.018,col:"#FFFF00"}]}},{ep:15,id:"ep-15-the-bowl",videoId:"ibtiBrn1qFM",thumbnail:"./episodes/ep15.jpg",title:"THE BOWL",subtitle:"or; Somebody Pulled the Plug",runtime:"11:38",publishedAt:"2026-11-13",stateCode:0,accentHex:"#00FFFF",location:"The Drained Lake Basin",characters:["Finley","Puff","Mook","Bronconius","Rose","Gil","Fianna","Barbarossa","Tortimer"],synopsis:"Overnight, the only lake on Dwarf vanishes, leaving a colossal dry skate-bowl with a warm, humming hatch at the bottom. Tortimer forbids anyone from going down — so Finley drops in immediately and the whole town follows. Mook just wants to know where the water went before it comes back tonight.",artifactTitle:"The Drained Lake Skate-Bowl",artifactNote:"Concave stone lake-basin dish with a warm glowing bottom drain hatch and Finley’s skateboard mid-carve on the rim.",mookQuote:"Episode 15: The entire lake disappeared overnight and left a humming hatch at the bottom. Everybody skated in it while I worried about the return tide!",geoHandle:{id:"ep-15-the-bowl",seed:115,solids:[{pos:[0,.62,0],size:[.58,.42,.58],shape:F.DISH,col:"#5C6F82",col2:"#3A4A5A",fine:1.25},{pos:[0,.24,0],size:[.18,.05,.18],shape:F.CYL,col:"#FF8000",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[0,.64,0],size:[.27,.03,.27],shape:F.RING,col:"#00FFFF",col2:"#2E5BE6",noink:!0,fine:1.1},{pos:[.42,.82,.12],size:[.12,.03,.34],rot:[.25,.4,-.55],shape:F.BOX,col:"#FF69B4",col2:"#FFFF00",fine:1.3}],limbs:[{points:[[0,.3,0],[-.06,.66,.04],[.05,1.04,-.02]],rad:.02,col:"#FF8000"}]}},{ep:16,id:"ep-16-grwm",videoId:"TXBdDmkvKaw",thumbnail:"./episodes/ep16.jpg",title:"GET READY WITH ME",subtitle:"or; #GRWM #StrutDay",runtime:"08:46",publishedAt:"2026-11-17",stateCode:7,accentHex:"#FF69B4",location:"The Playhouse Theatre",characters:["Finley","Puff","Leo","TV Gurl","Rose","Fianna","The Fhat","Big TV"],synopsis:"It’s Strut Day — opening night at the Playhouse, Mowersville’s first theatre! Finley, Puff, and Leo style TV Gurl for the runway, Rose helps the boys (badly), Fianna preps the orphans under the Fhat’s ruthless critique, and the Big TV hosts. Puff was not invited onto the runway.",artifactTitle:"The Playhouse Runway Arch",artifactNote:"Velvet-pink Strut Day catwalk, marquee spotlight arch, and a glittering runway crown for TV Gurl’s big debut.",mookQuote:"Episode 16: Opening night at the Playhouse! Strut Day was pure chaos — and Puff definitely crashed the runway anyway.",geoHandle:{id:"ep-16-grwm",seed:116,solids:[{pos:[0,.14,.06],size:[.28,.08,.56],shape:F.BOX,col:"#FF69B4",col2:"#D7263D",fine:1.2},{pos:[0,.78,-.26],size:[.24,.05,.24],rot:[Math.PI/2,0,0],shape:F.RING,col:"#F2C230",col2:"#FF69B4",noink:!0,fine:1.3},{pos:[0,.78,.08],size:[.2,.16,.16],shape:F.BALL,col:"#FF85C0",col2:"#FFFFFF",fine:1.3},{pos:[-.38,1.18,-.22],size:[.08,.08,.08],shape:F.BALL,col:"#FFFF00",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[.38,1.18,-.22],size:[.08,.08,.08],shape:F.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.4}],limbs:[{points:[[-.44,.14,-.26],[-.44,1.14,-.26]],rad:.032,col:"#B98E62"},{points:[[.44,.14,-.26],[.44,1.14,-.26]],rad:.032,col:"#B98E62"}]}},{ep:17,id:"ep-17-cloud-sheep",videoId:"K-tYYCfPAAk",thumbnail:"./episodes/ep17.jpg",title:"THE CLOUD SHEEP",subtitle:"or; Somebody Followed Me Here",runtime:"11:24",publishedAt:"2026-11-21",stateCode:8,accentHex:"#FFFFFF",location:"Main Street, Mushroom Meadow & The Stars",characters:["Mook","Mush","Finley","Puff","TV Gurl","Barbarossa","Tortimer","Otis","The Forager"],synopsis:"The cloud sheep from Strut Day followed someone home and stood under the lamp outside the Cloister all night staring at TV Gurl’s window. Mook, Mush, and Finley trail it up the long stair — Mush ties a scarf around its leg, Barbarossa throws a net, and then it stands on two legs, shakes off the wool, and reveals the Forager. Everyone piles into the Groove Machine for a dogfight straight into the stars.",artifactTitle:"The Cloud Sheep / Forager Reveal",artifactNote:"Billowing white wool-cloud fleece parting around the tall dark bipedal Forager silhouette, tied with Mush’s crimson scarf.",mookQuote:"Episode 17 — our Season Finale! That cloud sheep stood outside TV Gurl’s window all night... then shook off its wool and revealed the Forager!",geoHandle:{id:"ep-17-cloud-sheep",seed:117,solids:[{pos:[0,.72,0],size:[.16,.42,.16],shape:F.CYL,col:"#1C1526",col2:"#4C1D95",fine:1.25},{pos:[-.07,1.06,.15],size:[.04,.04,.03],shape:F.BALL,col:"#00FF00",col2:"#FFFFFF",noink:!0,fine:1.5},{pos:[.07,1.06,.15],size:[.04,.04,.03],shape:F.BALL,col:"#00FF00",col2:"#FFFFFF",noink:!0,fine:1.5},{pos:[-.3,.8,.1],size:[.22,.2,.22],shape:F.BALL,col:"#FFFFFF",col2:"#E2E8F0",fine:1.3},{pos:[.3,.82,-.08],size:[.22,.2,.22],shape:F.BALL,col:"#FFFFFF",col2:"#E2E8F0",fine:1.3},{pos:[0,.62,-.26],size:[.24,.2,.2],shape:F.BALL,col:"#FFFFFF",col2:"#CBD5E1",fine:1.25},{pos:[0,1.28,-.06],size:[.2,.16,.2],shape:F.BALL,col:"#FFFFFF",col2:"#F8FAFC",fine:1.25},{pos:[0,1.38,0],size:[.24,.03,.24],rot:[.2,0,-.15],shape:F.RING,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.2}],limbs:[{points:[[-.1,.34,0],[-.12,.04,.04]],rad:.042,col:"#1C1526"},{points:[[.1,.34,0],[.12,.04,-.04]],rad:.042,col:"#1C1526"},{points:[[.12,.16,0],[.32,.18,.18],[.46,.1,.3]],rad:.032,col:"#D7263D"}]}}];function Dr(s){return Rs.find(t=>t.ep===Number(s))||null}function p_(s,t,e,n,i,o,a=4){const r=t.split(/\s+/);let l="",h=0;for(let c=0;c<r.length;c++){const d=l?`${l} ${r[c]}`:r[c];if(s.measureText(d).width>i&&l){if(h++,h>=a){s.fillText(`${l.slice(0,-1)}…`,e,n);return}s.fillText(l,e,n),l=r[c],n+=o}else l=d}l&&h<a&&s.fillText(l,e,n)}function f_(s,t,e="#b98e62",n=1024,i=192){const o=document.createElement("canvas");o.width=n,o.height=i;const a=o.getContext("2d");a.fillStyle="#efe9e0",a.fillRect(0,0,n,i),a.fillStyle=e,a.fillRect(0,0,18,i),a.fillRect(n-18,0,18,i),a.strokeStyle="rgba(18, 12, 22, 0.24)",a.lineWidth=4,a.strokeRect(4,4,n-8,i-8),a.fillStyle="#120c16",a.textAlign="center",a.font='bold 46px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.fillText(s,n/2,i*.48),a.fillStyle="rgba(18, 12, 22, 0.72)",a.font='600 22px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.fillText(t,n/2,i*.78);const r=new He(o);return r.colorSpace=pe,r}function m_(s){const n=document.createElement("canvas");n.width=1024,n.height=300;const i=n.getContext("2d");i.fillStyle="#efe9e0",i.fillRect(0,0,1024,300),i.fillStyle=s.accentHex||"#b98e62",i.fillRect(0,0,20,300),i.strokeStyle="rgba(18, 12, 22, 0.22)",i.lineWidth=4,i.strokeRect(3,3,1018,294);const o=`EPISODE ${String(s.ep).padStart(2,"0")} · ${s.runtime} · ${s.location.toUpperCase()}`;i.fillStyle="#7a5230",i.font='700 20px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.textAlign="left",i.fillText(o.slice(0,68),40,44),i.fillStyle="#120c16",i.font='bold 38px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText(`${s.title}  —  ${s.subtitle}`.slice(0,46),40,92),i.fillStyle="rgba(185, 142, 98, 0.55)",i.fillRect(40,108,944,2),i.fillStyle="#261d2e",i.font="500 22px system-ui, -apple-system, Segoe UI, sans-serif",p_(i,s.synopsis,40,142,944,30,3),i.fillStyle="rgba(18, 12, 22, 0.68)",i.font='600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace';const a=`ARTIFACT: ${s.artifactTitle.toUpperCase()}  ·  CAST: ${s.characters.slice(0,5).join(", ")}`;i.fillText(a.slice(0,86),40,272);const r=new He(n);return r.colorSpace=pe,r}function g_(s,t){const i=document.createElement("canvas");i.width=512,i.height=136;const o=i.getContext("2d");o.fillStyle="#efe9e0",o.fillRect(0,0,512,136),o.fillStyle=s.accentHex||"#b98e62",o.fillRect(0,0,14,136),o.strokeStyle="rgba(18, 12, 22, 0.25)",o.lineWidth=3,o.strokeRect(2,2,508,132),o.fillStyle="#120c16",o.font='bold 28px ui-monospace, "SF Mono", Menlo, Consolas, monospace',o.textAlign="left",o.fillText(`EP.${String(s.ep).padStart(2,"0")} · ${s.title}`.slice(0,26),26,56),o.fillStyle="rgba(18, 12, 22, 0.72)",o.font='600 17px ui-monospace, "SF Mono", Menlo, Consolas, monospace',o.fillText(`${s.artifactTitle.slice(0,26).toUpperCase()} · ${t} PTS`,26,102);const a=new He(i);return a.colorSpace=pe,a}class __{constructor(t){this.group=new Wt,this.group.name="Season1EpisodeWing",this.splatParams={...t,density:Math.min(t.density||1100,800)},this.bays=new Map,this.clickableMeshes=[],this.textureLoader=new qu,this._buildArchitecture(),this._buildAllBays()}_buildArchitecture(){const t=new ht({color:2103336,roughness:.74,metalness:.14}),e=new ht({color:3484223,roughness:.65,metalness:.16}),n=new ht({color:12160610,roughness:.32,metalness:.78}),i=new ht({color:2610152,emissive:1452858,emissiveIntensity:.4,roughness:.15,metalness:.35,transparent:!0,opacity:.35}),o=57.2,a=-36.1,r=30,l=new N(new Gt(r,o),new ht({color:1577503,roughness:.48,metalness:.24}));l.rotation.x=-Math.PI/2,l.position.set(0,.002,a),l.receiveShadow=!0,this.group.add(l);const h=new N(new Gt(5.6,o-3.5),new ht({color:2889515,roughness:.85,metalness:.05}));h.rotation.x=-Math.PI/2,h.position.set(0,.012,a-.4),this.group.add(h);for(const E of[-2.85,2.85]){const P=new N(new J(.1,.02,o-3.5),n);P.position.set(E,.015,a-.4),this.group.add(P)}const c=new N(new Gt(r,o),new ht({color:1182742,roughness:.9,metalness:.1}));c.rotation.x=Math.PI/2,c.position.set(0,7.3,a),this.group.add(c);const d=new N(new J(5.4,.4,o-6),i);d.position.set(0,7.45,a),this.group.add(d);const p=new N(new J(.45,7.3,o),t);p.position.set(-15,3.65,a),this.group.add(p);const u=new N(new J(.45,7.3,o),t);u.position.set(15,3.65,a),this.group.add(u);const g=new N(new J(r+.5,7.3,.5),t);g.position.set(0,3.65,-64.7),this.group.add(g);const _=new N(new J(.12,.08,o-.5),n);_.position.set(-14.74,1.12,a),this.group.add(_);const m=new N(new J(.12,.08,o-.5),n);m.position.set(14.74,1.12,a),this.group.add(m);const f=new N(new J(r-.5,.08,.12),n);f.position.set(0,1.12,-64.4),this.group.add(f);for(let E=0;E<=8;E++){const P=-9.7-E*6.2,A=new N(new J(r-.4,.34,.38),e);A.position.set(0,7.12,P),this.group.add(A);for(const b of[-14.72,14.72]){const v=new N(new J(.35,7.3,.42),e);v.position.set(b,3.65,P),this.group.add(v)}}const M=f_("SEASON 1 EXHIBITION · EPISODES 1–17","THE MISADVENTURES OF MOOK & MUSH · CLICK ANY BAY TO INSPECT OR WATCH","#b98e62",1152,192),S=new N(new Gt(11,1.8),new Qt({map:M}));S.position.set(0,5.9,-8.05),S.rotation.y=Math.PI,this.group.add(S);const x=new N(new Gt(9.6,1.6),new Qt({map:M}));x.position.set(0,5.85,-10.2),this.group.add(x);const y=[-14,-26,-38,-50,-60];y.forEach((E,P)=>{const A=P===y.length-1,b=new gn(A?14742270:16246996,A?28:22,28,1.45);b.position.set(0,6.2,E),this.group.add(b)})}_buildAllBays(){const t=new qt(.72,.85,1.15,24),e=new ht({color:1976635,roughness:.35,metalness:.62}),n=new ht({color:12160610,roughness:.32,metalness:.78}),i=new qe(.86,.045,10,36);Rs.forEach(o=>{const a=o.ep===17,r=o.ep<=8,l=r?o.ep-1:o.ep-9,h=a?-59.6:-12.8-l*6.2,c=new Wt;c.name=`EpisodeBay_${o.ep}`;const d=a?0:r?-9.8:9.8,p=h,u=new Wt;if(u.position.set(d,0,p),a){const Ht=new N(new qt(2.3,2.5,.24,36),new ht({color:2826803,roughness:.5,metalness:.3}));Ht.position.y=.12,u.add(Ht);const q=new N(new qe(2.35,.045,10,48),n);q.rotation.x=Math.PI/2,q.position.y=.24,u.add(q)}const g=new N(t,e);g.position.y=a?.82:.575,g.castShadow=!0,g.receiveShadow=!0,g.userData={episodeNumber:o.ep,episodeAction:"inspect"},u.add(g),this.clickableMeshes.push(g);const _=Se(o.stateCode),m=new Bt(o.accentHex||_.hex),f=new ht({color:m,emissive:m,emissiveIntensity:a?1.15:.78,roughness:.2}),M=new N(i,f);M.rotation.x=Math.PI/2,M.position.y=a?.3:.06,u.add(M);const S=new N(new qe(.73,.025,8,32),n);S.rotation.x=Math.PI/2,S.position.y=a?1.39:1.15,u.add(S);const x=new Wt,y=a?1.48:1.24;x.position.set(0,y,0),a&&x.scale.setScalar(1.25);const E=ti(o.geoHandle,this.splatParams);E.pointsMesh.visible=this.splatParams.renderMode!=="handles",E.handleOverlay.visible=this.splatParams.renderMode!=="splats",x.add(E.pointsMesh),x.add(E.handleOverlay),u.add(x);const P=new Ih(new jr({map:g_(o,E.splatCount),transparent:!0}));P.scale.set(a?2.2:1.85,a?.58:.49,1),P.position.set(0,y+(a?2.15:1.82),0),u.add(P),c.add(u);const A=new Wt;a?(A.position.set(0,0,-64.32),A.rotation.y=0):r?(A.position.set(-14.68,0,h),A.rotation.y=Math.PI/2):(A.position.set(14.68,0,h),A.rotation.y=-Math.PI/2);const b=a?5.2:3.36,v=b*(9/16),T=a?4.4:4.2,D=new N(new J(b+.18,v+.18,.08),n);D.position.set(0,T,0),A.add(D);const O=this.textureLoader.load(o.thumbnail);O.colorSpace=pe;const V=new N(new Gt(b,v),new Qt({map:O}));V.position.set(0,T,.055),V.userData={episodeNumber:o.ep,episodeAction:"watch"},A.add(V),this.clickableMeshes.push(V);const U=a?5.2:3.45,k=U*(300/1024),z=T-v/2-k/2-.28,B=m_(o),K=new N(new Gt(U,k),new Qt({map:B}));K.position.set(0,z,.045),K.userData={episodeNumber:o.ep,episodeAction:"watch"},A.add(K),this.clickableMeshes.push(K),c.add(A),this.group.add(c);let Q,pt,Lt;a?(Q=new R(0,3.6,-52.8),pt=new R(0,2.7,-61.8),Lt=new R(-2.6,2.35,-56.5)):r?(Q=new R(-4.2,3.1,h+.6),pt=new R(-12.5,2.6,h),Lt=new R(-7,2.35,h+1.1)):(Q=new R(4.2,3.1,h+.6),pt=new R(12.5,2.6,h),Lt=new R(7,2.35,h+1.1)),this.bays.set(o.ep,{ep:o,bayGroup:c,pedGroup:u,bodyGroup:x,splatObj:E,ringMat:f,camPos:Q,camTarget:pt,mookPos:Lt,lookAt:new R(d,y+.55,p)})})}getBay(t){return this.bays.get(Number(t))||null}setSplatParams(t,e=!1){this.splatParams={...t,density:Math.min(t.density||1100,800)};for(const n of this.bays.values()){e&&(n.bodyGroup.remove(n.splatObj.pointsMesh),n.bodyGroup.remove(n.splatObj.handleOverlay),n.splatObj.geometry.dispose(),n.splatObj.material.dispose(),n.splatObj=ti(n.ep.geoHandle,this.splatParams),n.bodyGroup.add(n.splatObj.pointsMesh),n.bodyGroup.add(n.splatObj.handleOverlay));const i=n.splatObj.material.uniforms;i.uSplatSize.value=this.splatParams.splatSize,i.uFuzz.value=this.splatParams.fuzz,i.uInkEdge.value=this.splatParams.inkEdge,n.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",n.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}}getSplatStats(){let t=0,e=0;for(const n of this.bays.values())t+=n.splatObj.handleCount,e+=n.splatObj.splatCount;return{handles:t,splats:e}}update(t){for(const e of this.bays.values())e.bodyGroup.rotation.y=t*.38+e.ep.ep*.4,e.splatObj.material.uniforms.uTime.value=t}}function x_(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function v_(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ln(s,t,e){return s.map(([n,i])=>[n+(t()-.5)*e,i+(t()-.5)*e])}function De(s,t,e,n,i,o,a=.14){const r=[];for(let l=0;l<=i;l++){const h=l/i*Math.PI*2,c=1+(o()-.5)*2*a;r.push([s+Math.cos(h)*e*c,t+Math.sin(h)*n*c])}return r}function ka(s,t,e,n,i,o,a,r,l=2){const h=[];for(let c=0;c<=a;c++){const d=i+(o-i)*(c/a);h.push([s+Math.cos(d)*e+(r()-.5)*l,t+Math.sin(d)*n+(r()-.5)*l])}return h}function Ic(s,t="",e=null,n=512,i=384){var V,U;const o=(e==null?void 0:e.paintLevel)??1,a=(e==null?void 0:e.techId)??"flat-marker",r=(e==null?void 0:e.compId)??"centered-icon",l=(s+" "+t).toLowerCase(),h=x_(s+"|"+t+"|"+o+"|"+a+"|"+r),c=v_(h),d=Math.max(1.6,5.8-o*.48),p=(U=(V=e==null?void 0:e.palette)==null?void 0:V.colors)!=null&&U.length?e.palette.colors:["#c93c45","#2f9fbc","#3b79e0","#e8506a","#f2c230","#629b58","#ef6c00","#8f63c9"],u=()=>p[Math.floor(c()*p.length)],g=[],_=(k,z,B=3.5,K=1,Q="ink")=>{k.length>=2&&g.push({kind:Q,pts:k,color:z,width:B,alpha:K,closed:!1})},m=(k,z,B="#1c1a21",K=3.6,Q=1)=>{k.length>=3&&g.push({kind:"fill",pts:k,color:z,strokeCol:B,width:K,alpha:Q,closed:!0})},f=/night|space|star|moon|cosmic|galaxy|midnight/.test(l)||(e==null?void 0:e.paletteId)==="midnight-gold",M=/sunset|sun|warm|fire|orange|gold|ochre/.test(l)||(e==null?void 0:e.paletteId)==="sunset-ochre",S=r==="water-reflection"||/water|lake|river|pond|ocean|reflect/.test(l),x=S?i*.56:i*.64,y=r==="rule-of-thirds"?n*(c()<.5?.36:.64):n*.5,E=y>n*.5?n*.28:n*.72,P=i*(.22+c()*.12);_(ln([[24,x],[n*.5,x+(c()-.5)*10],[n-24,x]],c,2),"rgba(70,62,82,0.22)",1.4,1,"pencil"),_(De(y,x-40,62,54,12,c,.08),"rgba(70,62,82,0.18)",1.2,1,"pencil");const A=f?["#223882","#3f62bf","#7c9be0"]:M?["#e36b2c","#f0af4c","#f7dfb0"]:["#9ad4ed","#c8e9f5","#eef6f8"];for(let k=0;k<6;k++){const z=34+k*34,B=A[Math.min(A.length-1,Math.floor(k/2))];_(ln([[22,z+6],[n*.35,z-4],[n*.7,z+5],[n-22,z-3]],c,6),B,44,.52,"wash")}const b=o>=4?3:o>=2?2:1;for(let k=0;k<b;k++){const z=x-(b-1-k)*28,B=[[16,i-16],[16,z]];for(let Q=1;Q<=5;Q++)B.push([16+Q/6*(n-32),z+Math.sin(Q*1.3+k*2.4+h)*22]);B.push([n-16,z-6],[n-16,i-16]);const K=k===b-1?"#72b35a":p[(k+1)%p.length];m(ln(B,c,d*.7),K,"#1c1a21",k===b-1?3.5:2.2,.72+k*.14)}if(S){const k=i*.67;m([[16,k],[n-16,k],[n-16,i-16],[16,i-16]],M?"#d69254":"#4f9aa8","#1c1a21",3,.85);for(let z=0;z<10;z++){const B=k+10+z*9,K=30+c()*74,Q=E-K/2+(c()-.5)*44;_(ln([[Q,B],[Q+K*.5,B+2],[Q+K,B]],c,2),"#fdfcf5",2.4,.62,"wash")}}if(m(De(E,P,24,24,12,c,.08),f?"#fdf7d6":"#f2c230","#1c1a21",3.2),o>=5&&!f)for(let k=0;k<8;k++){const z=k/8*Math.PI*2;_([[E+Math.cos(z)*32,P+Math.sin(z)*32],[E+Math.cos(z)*48,P+Math.sin(z)*48]],"#f2c230",2.8,.75,"ink")}if(o>=2)if(f)for(let k=0;k<14;k++){const z=36+c()*(n-72),B=32+c()*(i*.36);_([[z-4,B],[z+4,B]],"#fdfcf5",2,.9,"ink"),_([[z,B-4],[z,B+4]],"#fdfcf5",2,.9,"ink")}else for(let k=0;k<2;k++){const z=80+c()*(n-160),B=54+c()*52;m(De(z,B,40,15,10,c,.22),"#fdfcf5","#1c1a21",2,.88)}const v=(k,z,B=1)=>{const K=76*B,Q=(c()-.5)*16*B;_(ln([[k,z],[k+Q*.4,z-K*.5],[k+Q,z-K]],c,2.5),"#6f4e32",9*B,1,"wash"),_(ln([[k,z],[k+Q*.4,z-K*.5],[k+Q,z-K]],c,2.5),"#1c1a21",2.4,1,"ink");for(const pt of[-1,1])_([[k+Q*.55,z-K*.58],[k+Q+pt*24*B,z-K*.88]],"#6f4e32",4*B,1,"ink");m(De(k+Q-14*B,z-K-6*B,26*B,20*B,10,c,.2),"#467e46","#1c1a21",2.4),m(De(k+Q+14*B,z-K-4*B,24*B,19*B,10,c,.2),"#5c9c52","#1c1a21",2.4),m(De(k+Q,z-K-20*B,28*B,21*B,10,c,.2),"#78bd64","#1c1a21",2.4)},T=x+14;if(/cabin|house|home|museum|atelier|village/.test(l))m(ln([[y-54,T+8],[y-54,T-56],[y+54,T-56],[y+54,T+8]],c,d),"#b68152","#1c1a21",3.8),m([[y+20,T-56],[y+20,T-100],[y+38,T-100],[y+38,T-56]],"#9c9288","#1c1a21",3),_([[y+29,T-106],[y+22,T-124],[y+38,T-142],[y+28,T-160]],"#fdfcf5",4.5,.82,"wash"),m(ln([[y-68,T-54],[y,T-112],[y+68,T-54]],c,d),"#c93c45","#1c1a21",4),m(ln([[y-18,T-42],[y+18,T-42],[y+18,T-14],[y-18,T-14]],c,2),"#f9e076","#1c1a21",3),_([[y,T-42],[y,T-14]],"#1c1a21",2.2),_([[y-18,T-28],[y+18,T-28]],"#1c1a21",2.2),v(y-118,T+6,.9);else if(/owl|bird|cat|fox|dog|creature|animal|dragon/.test(l)){_(ln([[y-88,T+8],[y,T+2],[y+88,T+10]],c,3),"#6f4e32",7,1,"ink"),m(De(y,T-46,40,52,12,c,.1),u(),"#1c1a21",3.8),_(ka(y-38,T-44,24,34,1.4,4.4,8,c,2),"#1c1a21",3.4),_(ka(y+38,T-44,24,34,-1.2,1.8,8,c,2),"#1c1a21",3.4);for(const k of[-16,16])m(De(y+k,T-68,14,14,10,c,.08),"#fdfcf5","#1c1a21",3),m(De(y+k,T-68,5,5,8,c,.05),"#1c1a21","#1c1a21",1);m([[y-6,T-56],[y+6,T-56],[y,T-42]],"#f2c230","#1c1a21",2.8),o>=2&&v(y+118,T+12,.82)}else if(/mush|mushroom|garden|forest|tree/.test(l)){m(ln([[y-24,T+10],[y-26,T-70],[y+26,T-70],[y+24,T+10]],c,d),"#f6ebcb","#1c1a21",3.8),m(De(y,T-84,74,42,14,c,.12),"#e8506a","#1c1a21",4);for(const[k,z]of[[-28,-90],[6,-100],[34,-84]])m(De(y+k,T+z,10,8,8,c,.1),"#fdfcf5","#1c1a21",2);v(y-118,T+8,.85),o>=3&&v(y+120,T+10,.78)}else if(/portrait|mook|face|person|friend|character|self/.test(l)){const k=i*.46;m(De(y,k,68,70,14,c,.06),"#2f9fbc","#1c1a21",4.2),m(ka(y,k,68,70,Math.PI*.5,Math.PI*1.5,12,c,2),"#c93c45","#1c1a21",3.6);for(let z=0;z<3;z++)_([[y-6+z*11,k-68],[y-2+z*13,k-92],[y+8+z*14,k-102]],"#1c1a21",3.5);for(const z of[-24,24])m(De(y+z,k-8,18,18,10,c,.08),"#fdfcf5","#1c1a21",3.2),m(De(y+z,k-8,5.5,5.5,8,c,.05),"#1c1a21","#1c1a21",1);m([[y-6,k+4],[y+6,k+4],[y,k+24]],"#c93c45","#1c1a21",3)}else{v(n*.24,T+6,.85);const k=3+Math.min(5,o);for(let B=0;B<k;B++){const K=120+c()*(n-220),Q=96+c()*(i-190),pt=20+c()*32;m(De(K,Q,pt,pt*(.7+c()*.4),10,c,.18),u(),"#1c1a21",3.4,.92)}const z=[];for(let B=0;B<=8;B++)z.push([50+B/8*(n-100),i*.48+Math.sin(B*1.1+h)*58]);_(z,u(),5,.85,"ink")}if(o>=2&&!S)for(let k=0;k<12+o*2;k++){const z=32+c()*(n-64),B=i-22-c()*28;_([[z,B],[z+(c()-.5)*10,B-14-c()*10]],"#2e5d34",2.2,.85,"ink")}if(a==="cross-hatch"||o>=4)for(let k=0;k<18;k++){const z=34+c()*(n-68),B=i*.64+c()*(i*.26);_([[z,B],[z+16,B-14]],"rgba(28,26,33,0.22)",1.5,1,"hatch")}_(ln([[16,16],[n-16,16],[n-16,i-16],[16,i-16],[16,16]],c,2.5),"#1c1a21",5,1,"ink");const D=n-98,O=i-26;return _([[D,O],[D,O-14],[D+7,O-6],[D+14,O-14],[D+14,O]],"#1c1a21",2.4),_(De(D+26,O-7,6,7,8,c,.06),"#1c1a21",2.4),_(De(D+44,O-7,6,7,8,c,.06),"#1c1a21",2.4),_([[D+56,O-14],[D+56,O]],"#1c1a21",2.4),_([[D+66,O-14],[D+56,O-7],[D+66,O]],"#1c1a21",2.4),g}function Fc(s,t,e){const n=t.pts,i=Math.min(n.length,Math.max(2,e));s.save(),s.globalAlpha=t.alpha??1,s.lineJoin="round",s.lineCap="round",s.beginPath(),s.moveTo(n[0][0],n[0][1]);for(let o=1;o<i;o++)s.lineTo(n[o][0],n[o][1]);t.kind==="fill"&&i>=n.length?(s.closePath(),s.fillStyle=t.color,s.fill(),t.strokeCol&&t.width&&(s.strokeStyle=t.strokeCol,s.lineWidth=t.width,s.stroke())):(s.strokeStyle=t.kind==="fill"&&t.strokeCol||t.color,s.lineWidth=t.width||3,s.stroke()),s.restore()}class Na{constructor(t,e,n=null){this.canvas=t,this.ctx=t.getContext("2d"),this.strokes=e,this.onComplete=n,this.strokeIdx=0,this.ptCursor=0,this.done=!1,this.cursor={u:.5,v:.5,isDrawing:!0,strokeColor:"#1c1a21"},this._clearPaper()}_clearPaper(){const{ctx:t,canvas:e}=this;t.fillStyle="#f6f1e5",t.fillRect(0,0,e.width,e.height)}step(t){if(this.done)return this.cursor.isDrawing=!1,!1;const e=Math.max(12,this.strokes.length/3.4);let n=Math.max(1,Math.round(e*t*4)),i=!1;for(;n>0&&this.strokeIdx<this.strokes.length;){const o=this.strokes[this.strokeIdx];this.ptCursor+=2,Fc(this.ctx,o,this.ptCursor);const a=o.pts[Math.min(o.pts.length-1,this.ptCursor-1)];this.cursor={u:a[0]/this.canvas.width,v:a[1]/this.canvas.height,isDrawing:!0,strokeColor:o.color},i=!0,this.ptCursor>=o.pts.length&&(this.strokeIdx+=1,this.ptCursor=0),n-=1}if(this.strokeIdx>=this.strokes.length&&(this.done=!0,this.cursor.isDrawing=!1,this.onComplete)){const o=this.onComplete;this.onComplete=null,o(this.canvas)}return i}static renderInstant(t,e){const n=t.getContext("2d");n.fillStyle="#f6f1e5",n.fillRect(0,0,t.width,t.height);for(const i of e)Fc(n,i,i.pts.length)}}const Dc="mook_museum_v01_studio_v1",Ms=25,Mo=15,Ss=80,Vi=[{id:"wing-1",kind:"rotunda",shortName:"East Rotunda",title:"East Rotunda — Domed Sculpture Hall",centerX:36,centerZ:0,pedestalCount:4,description:"Domed glass-and-brass octagonal sculpture rotunda branching east of Gallery 3."},{id:"wing-2",kind:"conservatory",shortName:"N. Conservatory",title:"North Conservatory — Botanical Glasshouse",centerX:36,centerZ:-15.5,pedestalCount:4,description:"Sunlit glasshouse conservatory with indoor planters & sculpture plinths branching north of the Rotunda."},{id:"wing-3",kind:"atelier",shortName:"West Atelier",title:"West Atelier — Timber-Truss Loft",centerX:-36,centerZ:0,pedestalCount:4,description:"Warm oak-trussed artist loft and painting gallery branching west of Gallery 1."},{id:"wing-4",kind:"pavilion",shortName:"S. Pavilion",title:"South Pavilion — Open-Air Colonnade",centerX:36,centerZ:15.5,pedestalCount:4,description:"Classical sunlit colonnade and oak pergola sculpture courtyard branching south of the Rotunda."}];function y_(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function M_(){const s=document.createElement("canvas");s.width=512,s.height=140;const t=s.getContext("2d");t.fillStyle="#f6f1e5",t.fillRect(0,0,s.width,s.height);const e=["#00bcd4","#e53935","#1565c0","#f9a825","#2e7d32","#ef6c00","#6a1b9a","#c2185b"],n=s.width/e.length;e.forEach((o,a)=>{t.fillStyle=o,t.fillRect(a*n,0,n+1,16)}),t.strokeStyle="#1c1a21",t.lineWidth=4,t.strokeRect(4,4,s.width-8,s.height-8),t.fillStyle="#1c1a21",t.font='bold 34px ui-monospace, "SF Mono", Menlo, Consolas, monospace',t.fillText("MOOK'S WORKSHOP",26,68),t.fillStyle="#5a4a3a",t.font='600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace',t.fillText("SCULPTING TURNTABLE · PAINTING EASEL",26,108);const i=new He(s);return i.colorSpace=pe,i}function S_(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");t.fillStyle="#efe7d6",t.fillRect(0,0,512,512),t.strokeStyle="#c8b496",t.lineWidth=14,t.strokeRect(18,18,476,476);const e=y_(4242),n=["#c93c45","#2f9fbc","#f2c230","#3b79e0","#e8506a","#2e7d32","#ef6c00","#8f63c9"];for(let o=0;o<65;o++){t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.25+e()*.45;const a=48+e()*416,r=48+e()*416,l=4+e()*18;t.beginPath(),t.arc(a,r,l,0,Math.PI*2),t.fill()}t.globalAlpha=1;const i=new He(s);return i.colorSpace=pe,i}class b_{constructor(){this.group=new Wt,this.group.name="MookWorkshop",this.origin=new R(-5.1,0,4.9),this.group.position.copy(this.origin),this.group.rotation.y=.52,this.listeners=new Set,this.state=this._loadState(),this.turntable=null,this.activeSculpture=null,this.sculptAnim=0,this.easelCanvas=document.createElement("canvas"),this.easelCanvas.width=512,this.easelCanvas.height=384,this.easelTexture=new He(this.easelCanvas),this.easelTexture.colorSpace=pe,this.paintAnim=0,this.activeDrawSession=null,this.clickableMeshes=[],this._buildStudioFurniture();const t=Ic("Morning Mushroom Study","mushroom garden sunny",null);Na.renderInstant(this.easelCanvas,t),this.easelTexture.needsUpdate=!0}_loadState(){try{const t=localStorage.getItem(Dc);if(t){const e=JSON.parse(t);if(typeof e.points=="number")return{points:e.points,totalEarned:e.totalEarned||e.points,sculptCount:e.sculptCount||0,paintCount:e.paintCount||0,expansionCount:Math.max(0,Math.min(Vi.length,e.expansionCount||0))}}}catch{}return{points:60,totalEarned:60,sculptCount:0,paintCount:0,expansionCount:0}}_saveState(){try{localStorage.setItem(Dc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){const t=this.getState();for(const e of this.listeners)e(t)}getState(){return{...this.state}}awardPoints(t,e="visitor message"){const n=Math.max(1,Math.round(t));return this.state.points+=n,this.state.totalEarned+=n,this._saveState(),this._emit(),{delta:n,points:this.state.points,reason:e}}spendPoints(t){return this.state.points<t?{ok:!1,needed:t-this.state.points,points:this.state.points}:(this.state.points-=t,this._saveState(),this._emit(),{ok:!0,points:this.state.points})}getNextExpansionSpec(){return this.state.expansionCount>=Vi.length?null:Vi[this.state.expansionCount]}recordExpansionBuilt(){return this.state.expansionCount=Math.min(Vi.length,(this.state.expansionCount||0)+1),this._saveState(),this._emit(),Vi[this.state.expansionCount-1]}getMookWorkPositions(){const t=new R(.1,0,1.35).applyAxisAngle(new R(0,1,0),this.group.rotation.y).add(this.origin),e=new R(0,1.3,0).applyAxisAngle(new R(0,1,0),this.group.rotation.y).add(this.origin),n=new R(1.55,0,1.15).applyAxisAngle(new R(0,1,0),this.group.rotation.y).add(this.origin),i=new R(1.65,1.45,-.2).applyAxisAngle(new R(0,1,0),this.group.rotation.y).add(this.origin);return{sculptStand:t,sculptLook:e,easelStand:n,easelLook:i}}_buildStudioFurniture(){const t=new ht({color:12949350,roughness:.65,metalness:.05}),e=new ht({color:9397822,roughness:.72,metalness:.05}),n=new ht({color:12752227,roughness:.3,metalness:.75}),i=new ht({color:14271913,roughness:.85}),o=new N(new Gt(4.8,3.2),new ht({map:S_(),roughness:.92}));o.rotation.x=-Math.PI/2,o.position.set(.3,.02,.1),o.receiveShadow=!0,this.group.add(o);const a=new Wt;a.position.set(0,0,-.15);const r=new N(new qt(.46,.56,.86,20),t);r.position.y=.43,r.castShadow=!0,r.receiveShadow=!0,r.userData={workshopAction:"sculpt"},a.add(r),this.clickableMeshes.push(r),this.turntable=new Wt,this.turntable.position.y=.88;const l=new N(new qt(.56,.56,.06,28),i),h=new N(new qe(.56,.026,8,32),n);h.rotation.x=Math.PI/2,this.turntable.add(l,h),a.add(this.turntable),this.group.add(a);const c=new Wt;c.position.set(-1.55,0,-.35);const d=new N(new J(1.45,.09,.72),t);d.position.y=.86,d.castShadow=!0,d.receiveShadow=!0,c.add(d);for(const[P,A]of[[-.62,-.26],[.62,-.26],[-.62,.26],[.62,.26]]){const b=new N(new J(.08,.84,.08),e);b.position.set(P,.42,A),c.add(b)}for(let P=0;P<8;P++){const A=vi[P],b=new N(new qt(.045,.045,.11,12),new ht({color:A.hex,roughness:.35}));if(b.position.set(-.52+P*.14,.96,-.14+P%2*.12),c.add(b),P%2===0){const v=new N(new qt(.008,.008,.22,6),e);v.position.set(b.position.x,1.07,b.position.z),v.rotation.z=.22,c.add(v)}}const p=new N(new qt(.02,.025,.52,8),n);p.position.set(-.55,1.15,-.2),c.add(p);const u=new N(new Go(.16,.14,16,1,!0),n);u.position.set(-.46,1.42,-.15),u.rotation.z=-.45,c.add(u),this.studioLight=new gn(16771524,8,9,1.5),this.studioLight.position.set(.2,2.6,.4),this.group.add(this.studioLight),this.group.add(c);const g=new Wt;g.position.set(1.65,0,-.22),g.rotation.y=-.28;const _=new J(.06,1.95,.06),m=new N(_,e);m.position.set(-.42,.95,.12),m.rotation.z=-.14,m.rotation.x=-.12,g.add(m);const f=new N(_,e);f.position.set(.42,.95,.12),f.rotation.z=.14,f.rotation.x=-.12,g.add(f);const M=new N(_,e);M.position.set(0,.92,-.35),M.rotation.x=.28,g.add(M);const S=new N(new J(1.38,.06,.12),t);S.position.set(0,.98,.16),g.add(S);const x=new N(new J(1.36,1.04,.05),t);x.position.set(0,1.52,.1),x.rotation.x=-.12,x.userData={workshopAction:"paint"},g.add(x),this.clickableMeshes.push(x),this.easelMesh=new N(new Gt(1.28,.96),new Qt({map:this.easelTexture})),this.easelMesh.position.set(0,1.52,.132),this.easelMesh.rotation.x=-.12,this.easelMesh.userData={workshopAction:"paint"},g.add(this.easelMesh),this.clickableMeshes.push(this.easelMesh),this.group.add(g);const y=new N(new qt(.03,.03,1.55,8),n);y.position.set(-1.55,.78,.55),this.group.add(y);const E=new N(new Gt(1.32,.36),new Qt({map:M_()}));E.position.set(-1.55,1.62,.58),this.group.add(E)}showSculptureOnTurntable(t,e){this.activeSculpture&&(this.turntable.remove(this.activeSculpture.pointsMesh),this.turntable.remove(this.activeSculpture.handleOverlay),this.activeSculpture.geometry.dispose(),this.activeSculpture.material.dispose());const n=ti(t,{...e,density:Math.max(1500,e.density||1500)});n.pointsMesh.scale.setScalar(.72),n.pointsMesh.position.y=.05,n.handleOverlay.visible=!1,this.turntable.add(n.pointsMesh),this.turntable.add(n.handleOverlay),this.activeSculpture=n,this.sculptAnim=.05,this.state.sculptCount+=1,this._saveState(),this._emit()}paintOnEasel(t,e,n=3,i=null){const o=Ic(t,e,i,this.easelCanvas.width,this.easelCanvas.height);this.activeDrawSession=new Na(this.easelCanvas,o),this.easelTexture.needsUpdate=!0,this.paintAnim=.05;const a=document.createElement("canvas");a.width=this.easelCanvas.width,a.height=this.easelCanvas.height,Na.renderInstant(a,o);const r=new He(a);r.colorSpace=pe;let l=null;try{const h=document.createElement("canvas");h.width=160,h.height=120,h.getContext("2d").drawImage(a,0,0,160,120),l=h.toDataURL("image/jpeg",.68)}catch{}return this.state.paintCount+=1,this._saveState(),this._emit(),{title:t,texture:r,aspect:a.width/a.height,thumb:l,strokeCount:o.length}}getDrawCursor(){return this.activeDrawSession&&!this.activeDrawSession.done?this.activeDrawSession.cursor:null}update(t,e){if(this.activeDrawSession&&!this.activeDrawSession.done&&this.activeDrawSession.step(t)&&(this.easelTexture.needsUpdate=!0),this.turntable&&(this.turntable.rotation.y+=t*(this.sculptAnim>0&&this.sculptAnim<1?2.4:.45)),this.activeSculpture){if(this.sculptAnim<1){this.sculptAnim=Math.min(1,this.sculptAnim+t*.75);const n=1-Math.pow(1-this.sculptAnim,3);this.activeSculpture.pointsMesh.scale.setScalar(.72*Math.max(.08,n))}this.activeSculpture.material.uniforms.uTime.value=e,this.activeSculpture.material.uniforms.uPulse.value=this.sculptAnim<1?(1-this.sculptAnim)*.8:.02}if(this.paintAnim>0&&this.paintAnim<1){this.paintAnim=Math.min(1,this.paintAnim+t*.9);const n=1-Math.pow(1-this.paintAnim,3);this.easelMesh.scale.set(.92+.08*n,.92+.08*n,1)}}}function kr(s,t,e="#2e5be6"){const n=document.createElement("canvas");n.width=512,n.height=140;const i=n.getContext("2d");i.fillStyle="#f6f1e5",i.fillRect(0,0,n.width,n.height),i.fillStyle=e,i.fillRect(0,0,n.width,16),i.strokeStyle="#1c1a21",i.lineWidth=4,i.strokeRect(4,4,n.width-8,n.height-8),i.fillStyle="#1c1a21",i.font='bold 32px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText(s,24,68),i.fillStyle="#5a4a3a",i.font='600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText(t,24,108);const o=new He(n);return o.colorSpace=pe,o}function So(s,t,e,n){const i=document.createElement("canvas");i.width=256,i.height=358;const o=i.getContext("2d");o.fillStyle="#f6f1e5",o.fillRect(0,0,256,358),o.fillStyle=n,o.fillRect(14,14,228,175),o.strokeStyle="#1c1a21",o.lineWidth=8,o.strokeRect(10,10,236,338),o.fillStyle="#fdfcf5",o.beginPath(),o.arc(128,100,44,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#1c1a21",o.font="bold 24px ui-monospace, monospace",o.fillText(s.slice(0,16),22,234),o.font="bold 26px ui-monospace, monospace",o.fillStyle="#c93c45",o.fillText(`A:${t}`,24,298),o.fillStyle="#2e5be6",o.fillText(`D:${e}`,144,298);const a=new He(i);return a.colorSpace=pe,a}class w_{constructor(){this.group=new Wt,this.group.name="HaloGameStation",this.origin=new R(5.1,0,4.9),this.group.position.copy(this.origin),this.group.rotation.y=-.52,this.clickableMeshes=[],this.cardAnim=0,this._buildStation()}_buildStation(){const t=new ht({color:12949350,roughness:.62,metalness:.05}),e=new ht({color:9397822,roughness:.7}),n=new ht({color:3897943,roughness:.92}),i=new ht({color:12752227,roughness:.3,metalness:.72}),o=new N(new Qr(2.1,32),new ht({color:15129800,roughness:.95}));o.rotation.x=-Math.PI/2,o.position.y=.02,o.receiveShadow=!0,this.group.add(o);const a=new N(new qt(.16,.38,.82,16),e);a.position.y=.41,a.castShadow=!0,this.group.add(a);const r=new N(new qt(1.02,1.02,.08,32),t);r.position.y=.84,r.castShadow=!0,r.receiveShadow=!0,r.userData={stationAction:"play-halo"},this.group.add(r),this.clickableMeshes.push(r);const l=new N(new qt(.9,.9,.02,32),n);l.position.y=.89,l.userData={stationAction:"play-halo"},this.group.add(l),this.clickableMeshes.push(l);const h=new N(new qe(.96,.024,8,36),i);h.rotation.x=Math.PI/2,h.position.y=.88,this.group.add(h);for(const[p,u]of[[-1.35,13188165],[1.35,3897824]]){const g=new N(new qt(.06,.16,.48,12),e);g.position.set(p,.24,0),this.group.add(g);const _=new N(new qt(.28,.26,.1,18),new ht({color:u,roughness:.78}));_.position.set(p,.52,0),this.group.add(_)}const c=new N(new J(.22,.1,.3),new ht({color:2244501,roughness:.5}));c.position.set(0,.95,-.35),c.userData={stationAction:"play-halo"},this.group.add(c),this.clickableMeshes.push(c),this.mookCardMesh=new N(new Gt(.38,.52),new Qt({map:So("MOOK SPARK",5,4,"#c93c45"),side:Ke})),this.mookCardMesh.rotation.x=-Math.PI/2,this.mookCardMesh.rotation.z=.12,this.mookCardMesh.position.set(-.34,.915,.16),this.mookCardMesh.userData={stationAction:"play-halo"},this.group.add(this.mookCardMesh),this.clickableMeshes.push(this.mookCardMesh),this.mushCardMesh=new N(new Gt(.38,.52),new Qt({map:So("MUSH SPORE",4,5,"#3b79e0"),side:Ke})),this.mushCardMesh.rotation.x=-Math.PI/2,this.mushCardMesh.rotation.z=-.12,this.mushCardMesh.position.set(.34,.915,.16),this.mushCardMesh.userData={stationAction:"play-halo"},this.group.add(this.mushCardMesh),this.clickableMeshes.push(this.mushCardMesh);const d=new N(new qt(.03,.03,1.55,8),i);d.position.set(1.3,.78,-.95),this.group.add(d),this.scoreSign=new N(new Gt(1.36,.38),new Qt({map:kr("HALO GAME STATION","CLICK TO PLAY A ROUND","#2e5be6")})),this.scoreSign.position.set(1.3,1.62,-.92),this.scoreSign.userData={stationAction:"play-halo"},this.group.add(this.scoreSign),this.clickableMeshes.push(this.scoreSign)}getPlayerPositions(){const t=this.group.rotation.y,e=new R(0,1,0),n=new R(-1.1,0,1.05).applyAxisAngle(e,t).add(this.origin),i=new R(1.1,0,1.05).applyAxisAngle(e,t).add(this.origin),o=new R(0,.95,0).applyAxisAngle(e,t).add(this.origin);return{mookStand:n,mushStand:i,tableCenter:o}}playRound(t,e){let n={name:"Kip Bench Light",A:4+Math.floor(Math.random()*5),D:3+Math.floor(Math.random()*5)},i={name:"Lo Waymarker",A:4+Math.floor(Math.random()*5),D:3+Math.floor(Math.random()*5)},o=null,a=null;if(t&&t.ready&&t.cards.length>=2){const c=t.cards,d=Math.floor(Math.random()*c.length);let p=Math.floor(Math.random()*c.length);p===d&&(p=(d+1)%c.length),n=c[d],i=c[p],o=t.renderCardTexture(n,256),a=t.renderCardTexture(i,256)}else o=So(n.name,n.A,n.D,"#c93c45"),a=So(i.name,i.A,i.D,"#3b79e0");o&&(this.mookCardMesh.material.map=o,this.mookCardMesh.material.needsUpdate=!0),a&&(this.mushCardMesh.material.map=a,this.mushCardMesh.material.needsUpdate=!0),this.cardAnim=.05;const r=(Number(n.A)||3)+(Number(n.D)||3)+Math.floor(Math.random()*3),l=(Number(i.A)||3)+(Number(i.D)||3)+Math.floor(Math.random()*3),h=r>=l?"mook":"mush";if(e){e.recordHaloWin(h),e.adjustMood("both",16,"Playing HALO");const c=e.getState();this.scoreSign.material.map=kr("HALO GAME STATION",`MOOK ${c.haloWinsMook} · MUSH ${c.haloWinsMush}`,h==="mook"?"#c93c45":"#3b79e0"),this.scoreSign.material.needsUpdate=!0}return{winner:h,mookCardName:n.name,mushCardName:i.name,mookPower:r,mushPower:l}}update(t){if(this.cardAnim>0&&this.cardAnim<1){this.cardAnim=Math.min(1,this.cardAnim+t*1.6);const e=Math.sin(this.cardAnim*Math.PI)*.16;this.mookCardMesh.position.y=.915+e,this.mushCardMesh.position.y=.915+e}else this.mookCardMesh.position.y=.915,this.mushCardMesh.position.y=.915}}class E_{constructor(){this.group=new Wt,this.group.name="CozyLivingCabin",this.origin=new R(-21.5,0,-15.5),this.group.position.copy(this.origin),this.fireLight=null,this.emberMesh=null,this._buildCabin()}_buildCabin(){const t=new ht({color:11960658,roughness:.78}),e=new ht({color:8147762,roughness:.82}),n=new ht({color:14136970,roughness:.72}),i=new ht({color:10985107,roughness:.88}),o=new ht({color:16183781,roughness:.86}),a=new ht({color:12752227,roughness:.32,metalness:.72});for(let V=0;V<6;V++){const U=new N(new qt(.55,.62,.08,12),i);U.position.set(V%2===0?-.18:.18,.02,7.2-V*.72),U.receiveShadow=!0,this.group.add(U)}const r=new N(new J(7.8,.18,6.6),n);r.position.set(0,.09,0),r.receiveShadow=!0,this.group.add(r);const l=new N(new J(7.8,.14,1.4),e);l.position.set(0,.07,3.85),l.receiveShadow=!0,this.group.add(l);const h=new N(new Gt(4.4,3),new ht({color:15127733,roughness:.94}));h.rotation.x=-Math.PI/2,h.position.set(0,.19,.3),this.group.add(h);const c=new N(new J(7.8,4.6,.28),t);c.position.set(0,2.35,-3.16),c.castShadow=!0,c.receiveShadow=!0,this.group.add(c);const d=new N(new J(.28,3.4,6.4),t);d.position.set(-3.76,1.8,0),d.castShadow=!0,this.group.add(d);const p=new N(new J(.28,3.4,6.4),t);p.position.set(3.76,1.8,0),p.castShadow=!0,this.group.add(p);for(const V of[-3.65,-1.65,1.65,3.65]){const U=new N(new qt(.11,.13,3.4,10),e);U.position.set(V,1.8,3.25),this.group.add(U)}const u=new N(new J(7.9,.32,.34),e);u.position.set(0,3.55,3.25),this.group.add(u);const g=new N(new J(4.6,.22,8.2),e);g.position.set(-2.05,4.35,.4),g.rotation.z=.34,this.group.add(g);const _=new N(new J(4.6,.22,8.2),e);_.position.set(2.05,4.35,.4),_.rotation.z=-.34,this.group.add(_);const m=new N(new Gt(2.6,.68),new Qt({map:kr("MOOK & MUSH'S CABIN","HOME BEHIND THE MUSEUM","#c93c45")}));m.position.set(0,3.12,3.44),this.group.add(m);const f=new N(new J(1.7,2.8,.65),i);f.position.set(0,1.5,-2.72),this.group.add(f);const M=new N(new J(.95,.85,.45),new ht({color:2760476,roughness:.95}));M.position.set(0,.65,-2.52),this.group.add(M),this.emberMesh=new N(new Os(.24,0),new Qt({color:16747563})),this.emberMesh.position.set(0,.48,-2.48),this.group.add(this.emberMesh),this.fireLight=new gn(16755285,10,12,1.4),this.fireLight.position.set(0,1.2,-1.8),this.group.add(this.fireLight);const S=new N(new J(1.5,.36,2.2),e);S.position.set(-2.55,.36,-1.2),this.group.add(S);const x=new N(new J(.74,.24,1.95),new ht({color:13188165,roughness:.85}));x.position.set(-2.92,.64,-1.08),this.group.add(x);const y=new N(new J(.74,.24,1.95),new ht({color:3121084,roughness:.85}));y.position.set(-2.18,.64,-1.08),this.group.add(y);const E=new N(new J(1.15,.18,.42),o);E.position.set(-2.55,.72,-1.96),this.group.add(E);const P=new N(new qt(.95,1.05,.26,24),new ht({color:3897824,roughness:.88}));P.position.set(2.45,.31,-1.35),this.group.add(P);const A=new N(new qt(.78,.82,.14,24),new ht({color:15224938,roughness:.88}));A.position.set(2.45,.48,-1.35),this.group.add(A);const b=new N(new qt(.58,.58,.07,20),t);b.position.set(0,.72,.75),this.group.add(b);const v=new N(new qt(.08,.22,.54,12),e);v.position.set(0,.44,.75),this.group.add(v);const T=new N(new qt(.055,.05,.11,10),new ht({color:13188165,roughness:.3}));T.position.set(-.2,.81,.72),this.group.add(T);const D=new N(new qt(.055,.05,.11,10),new ht({color:3897824,roughness:.3}));D.position.set(.2,.81,.78),this.group.add(D);const O=new gn(16773590,9,14,1.4);O.position.set(0,3.1,.8),this.group.add(O);for(const V of[-1.65,1.65]){const U=new N(new wn(.12,10,10),a);U.position.set(V,2.75,3.32),this.group.add(U)}}getCabinSpots(){return{mookHome:new R(this.origin.x-1,.04,this.origin.z+1),mushHome:new R(this.origin.x+1.4,.02,this.origin.z+.4),hearthLook:new R(this.origin.x,1.1,this.origin.z-2.4),doorEntry:new R(this.origin.x,.04,-7.5)}}update(t){if(this.fireLight&&this.emberMesh){const e=.85+Math.sin(t*7.3)*.12+Math.sin(t*13.1)*.06;this.fireLight.intensity=10.5*e,this.emberMesh.scale.setScalar(.92+e*.1)}}}function cn(s,t="",e="#b98e62",n=512,i=160){const o=document.createElement("canvas");o.width=n,o.height=i;const a=o.getContext("2d");a.fillStyle="#efe9e0",a.fillRect(0,0,n,i),a.fillStyle=e,a.fillRect(0,0,14,i),a.strokeStyle="rgba(18, 12, 22, 0.22)",a.lineWidth=3,a.strokeRect(2,2,n-4,i-4),a.fillStyle="#120c16",a.font='bold 28px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.textAlign="left",a.fillText(s,28,t?i*.48:i*.58),t&&(a.fillStyle="rgba(18, 12, 22, 0.72)",a.font='600 17px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.fillText(t,28,i*.78));const r=new He(o);return r.colorSpace=pe,r}class T_{constructor(t,e){this.container=t,this.matrix=e,this.scene=new Nu,this.scene.background=new Bt("#d7e9f4"),this.scene.fog=new qr("#e8e2d7",.0042),this.camera=new nn(55,t.clientWidth/Math.max(1,t.clientHeight),.1,220),this.camera.position.set(0,4,6.2),this.renderer=new Gg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=rh,this.renderer.toneMapping=ch,this.renderer.toneMappingExposure=1.18,t.appendChild(this.renderer.domElement),this.controls=new Xg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=2.5,this.controls.maxDistance=58,this.controls.target.set(0,1.8,-1.5),this.pedestals=new Map,this.exhibitMeshes=new Map,this.galleryLights=new Map,this.clickableMeshes=[],this.splatParams={density:1100,splatSize:.065,sizeJitter:.25,fuzz:.008,inkEdge:.3,renderMode:"splats"},this.activePreset="gallery-2",this.firstPerson=!1,this.fpYaw=Math.PI,this.fpPitch=0,this._fpDrag=null,this.cameraTransition=null,this.keys=new Set,this.matrixTexture=new He(e.getCanvas()),this.matrixTexture.colorSpace=pe,this.matrixTexture.minFilter=sn,this._buildLighting(),this._buildArchitecture(),this.canonGrounds=new u_,this.scene.add(this.canonGrounds.group),this.episodeWing=new __(this.splatParams),this.scene.add(this.episodeWing.group),this.workshop=new b_,this.scene.add(this.workshop.group),this.haloStation=new w_,this.scene.add(this.haloStation.group),this.cabin=new E_,this.scene.add(this.cabin.group),this.expansionGroup=new Wt,this.expansionGroup.name="MuseumExpansionWings",this.scene.add(this.expansionGroup),this.eastBoundX=27,this.expandedWingIds=new Set,this._targetWallColor=null,this._mookPaintingSlotCursor=0,this._mookHungBySlot=new Map,this._buildPedestals(),this._buildMatrixProjectionWall(),this._bindKeyboard(),this._bindFirstPersonLook()}_bindFirstPersonLook(){const t=this.renderer.domElement;t.addEventListener("pointerdown",n=>{this.firstPerson&&(this._fpDrag={id:n.pointerId,x:n.clientX,y:n.clientY},t.setPointerCapture(n.pointerId))}),t.addEventListener("pointermove",n=>{if(!this.firstPerson||!this._fpDrag||n.pointerId!==this._fpDrag.id)return;const i=n.clientX-this._fpDrag.x,o=n.clientY-this._fpDrag.y;this._fpDrag.x=n.clientX,this._fpDrag.y=n.clientY,this.fpYaw-=i*.0048,this.fpPitch=Math.max(-.85,Math.min(.75,this.fpPitch-o*.0036))});const e=n=>{this._fpDrag&&n.pointerId===this._fpDrag.id&&(this._fpDrag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}_isWalkable(t,e){if(e<=-7.8&&t>-14.2&&t<14.2)return e>-63.8;if(e<=-7.8&&t>-25.2&&t<-17.8&&e>-18.5||this.expandedWingIds.has("wing-2")&&t>27.5&&t<44.5&&e<=-7.2&&e>-22.6||this.expandedWingIds.has("wing-4")&&t>27.5&&t<44.5&&e>=7.2&&e<22.6)return!0;const n=this.expandedWingIds.has("wing-3")?-44.6:-27.4,i=this.expandedWingIds.has("wing-1")?44.6:27.4;if(t<Math.min(-38,n-6)||t>Math.max(38,i+6)||e<-24||e>32)return!1;const o=t>n&&t<i,a=e>-7.9&&e<7.9,r=t>-8.45&&t<-6.25||t>6.25&&t<8.45||t>-22.75&&t<-20.25||this.expandedWingIds.has("wing-2")&&t>33.4&&t<38.6,l=Math.abs(t)<=3||this.expandedWingIds.has("wing-4")&&t>33.4&&t<38.6;if(o&&Math.abs(e- -7.5)<.7&&!r||o&&Math.abs(e-7.5)<.7&&!l||a&&(Math.abs(t-n)<.7||Math.abs(t-i)<.7))return!1;if(a){const h=[-9,9];this.expandedWingIds.has("wing-1")&&h.push(27),this.expandedWingIds.has("wing-3")&&h.push(-27);for(const c of h)if(Math.abs(t-c)<.72&&(e<-2||e>3))return!1}return!0}getObstacles(){const t=[{x:-6.45,z:4.15,r:.85},{x:-5.1,z:4.75,r:.72},{x:-3.65,z:5.05,r:.72},{x:5.1,z:4.9,r:1.15},{x:-24.05,z:-16.7,r:1.05},{x:-19.05,z:-16.85,r:1},{x:-21.5,z:-18.2,r:.92},{x:-21.5,z:-14.75,r:.68}];for(const e of this.pedestals.values())t.push({x:e.topPosition.x,z:e.topPosition.z,r:1});return t}resolveCharacterMove(t,e,n,i,o=.44,a=null){let r=n,l=i;const h=this.getObstacles();for(let c=0;c<2;c++){for(const d of h){const p=r-d.x,u=l-d.z,g=Math.hypot(p,u),_=d.r+o;if(g<_){const m=g>1e-4?p/g:1,f=g>1e-4?u/g:0;r=d.x+m*_,l=d.z+f*_}}if(a){const d=r-a.x,p=l-a.z,u=Math.hypot(d,p),g=o+.44;if(u>1e-4&&u<g){const _=(g-u)*.55;r+=d/u*_,l+=p/u*_}}}return this._isWalkable(r,l)?{x:r,z:l}:this._isWalkable(r,e)?{x:r,z:e}:this._isWalkable(t,l)?{x:t,z:l}:{x:t,z:e}}_buildLighting(){const t=new Qu(16775406,1.15);this.scene.add(t);const e=new ju(16776696,14207412,.95);this.scene.add(e);const n=new Ju(16774368,1.15);n.position.set(16,26,18),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=2,n.shadow.camera.far=80,n.shadow.camera.left=-32,n.shadow.camera.right=32,n.shadow.camera.top=20,n.shadow.camera.bottom=-20,this.scene.add(n);const i={"gallery-1":16774628,"gallery-2":16774110,"gallery-3":15986687};for(const o of $e){const a=new gn(i[o.id]||16774110,22,26,1.35);a.position.set(o.centerX,6.2,0),a.castShadow=!1,this.scene.add(a);const r=new gn(16775922,16,22,1.35);r.position.set(o.centerX,5.5,3.6),this.scene.add(r),this.galleryLights.set(o.id,{main:a,fill:r})}}_buildArchitecture(){var Tt;const t=new Wt;t.name="MuseumArchitecture";const e=new Gt(54,15),n=new ht({color:14866115,roughness:.62,metalness:.05}),i=new N(e,n);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,t.add(i);const o=new np(54,54,13087899,14207670);o.position.y=.01,t.add(o);const a=new ht({color:16249835,roughness:.9,metalness:.02}),r=new N(new Gt(54,15),a);r.rotation.x=Math.PI/2,r.position.y=7.2,t.add(r);const l=new Qt({color:16776437});for(const L of[-18,0,18]){const ut=new N(new Gt(11.5,6.5),l);ut.rotation.x=Math.PI/2,ut.position.set(L,7.16,.2),t.add(ut)}const h=new ht({color:14213327,roughness:.86,metalness:.02});this.wallMat=h;const c=new ht({color:12752227,roughness:.32,metalness:.72}),d=new N(new J(4.4,7.2,.4),h);d.position.set(-25,3.6,-7.5),d.receiveShadow=!0,t.add(d);const p=new N(new J(11.65,7.2,.4),h);p.position.set(-14.375,3.6,-7.5),p.receiveShadow=!0,t.add(p);const u=new N(new J(2.6,2.5,.46),h);u.position.set(-21.5,5.95,-7.5),t.add(u);const g=new N(new J(2.7,.14,.54),c);g.position.set(-21.5,4.72,-7.5),t.add(g);for(const L of[-1.28,1.28]){const ut=new N(new J(.14,4.75,.52),c);ut.position.set(-21.5+L,2.375,-7.5),t.add(ut)}const _=new N(new Gt(2.4,.65),new Qt({map:cn("↑ MOOK & MUSH'S CABIN","COZY HOME BEHIND THE MUSEUM","#c93c45",512,140)}));_.position.set(-21.5,5.45,-7.24),t.add(_);const m=new N(new J(12.3,7.2,.4),h);m.position.set(0,3.6,-7.5),m.receiveShadow=!0,t.add(m);const f=new N(new J(18.65,7.2,.4),h);f.position.set(17.875,3.6,-7.5),f.receiveShadow=!0,t.add(f);const M=cn("↑ EPISODES 1–17","SEASON 1 EXHIBITION WING","#b98e62",512,140);for(const L of[-7.35,7.35]){const ut=new N(new J(2.5,2.2,.46),h);ut.position.set(L,6.1,-7.5),t.add(ut);const mt=new N(new J(2.56,.12,.52),c);mt.position.set(L,5.02,-7.5),t.add(mt);for(const ct of[-1.22,1.22]){const zt=new N(new J(.12,5.05,.5),c);zt.position.set(L+ct,2.525,-7.5),t.add(zt)}const gt=new N(new Gt(2.25,.62),new Qt({map:M}));gt.position.set(L,5.65,-7.24),t.add(gt)}const S=new N(new J(18.5,.08,.12),c);S.position.set(-17.875,1.15,-7.26),t.add(S);const x=new N(new J(12.2,.08,.12),c);x.position.set(0,1.15,-7.26),t.add(x);const y=new N(new J(18.5,.08,.12),c);y.position.set(17.875,1.15,-7.26),t.add(y),this.westEndWall=new N(new J(.4,7.2,15),h),this.westEndWall.position.set(-27,3.6,0),t.add(this.westEndWall),this.eastEndWall=new N(new J(.4,7.2,15),h),this.eastEndWall.position.set(27,3.6,0),t.add(this.eastEndWall),this._archGroup=t,this._brassMat=c,this._floorMat=n,this._ceilingMat=a;const E=new ht({color:15130064,roughness:.78,metalness:.05}),P=new ht({color:14273980,roughness:.68,metalness:.08}),A=new ht({color:10476784,emissive:14677244,emissiveIntensity:.35,roughness:.1,metalness:.2,transparent:!0,opacity:.42});this._trimStoneMat=P,this._glassMat=A;const b=new ht({color:6070604,roughness:.88,metalness:.02}),v=new N(new Gt(160,140),new ht({color:8569958,roughness:.92,metalness:.02}));v.rotation.x=-Math.PI/2,v.position.set(0,-.04,8),v.receiveShadow=!0,t.add(v);const T=new N(new J(9.2,.08,24),E);T.position.set(0,-.01,19.5),T.receiveShadow=!0,t.add(T);for(const L of[-4.65,4.65]){const ut=new N(new J(.14,.14,24),c);ut.position.set(L,.03,19.5),t.add(ut)}const D=new N(new J(56.4,.24,17.4),P);D.position.set(0,-.1,0),t.add(D);const O=new N(new J(23.8,7.2,.55),E);O.position.set(-15.1,3.6,7.5),t.add(O);const V=new N(new J(23.8,7.2,.55),E);V.position.set(15.1,3.6,7.5),t.add(V);const U=new N(new J(6.8,2.1,.65),P);U.position.set(0,6.15,7.5),t.add(U);const k=new N(new J(6.8,.14,.72),c);k.position.set(0,5.1,7.5),t.add(k);const z=new N(new J(11.6,.65,4.2),P);z.position.set(0,7.55,9.5),t.add(z);const B=new N(new J(11.8,.14,4.35),c);B.position.set(0,7.9,9.5),t.add(B);const K=cn("THE MUSEUM","ON THE COUNCIL'S PLANET · GEO_SPLAT & GEOV","#b98e62",820,150),Q=new N(new Gt(8.4,1.55),new Qt({map:K}));Q.position.set(0,6.45,11.64),t.add(Q);const pt=new qt(.32,.38,7.2,18);for(const L of[-5.1,-3.5,3.5,5.1]){const ut=new N(pt,P);ut.position.set(L,3.6,11.1),ut.castShadow=!0,t.add(ut);const mt=new N(new J(.9,.24,.9),c);mt.position.set(L,7.12,11.1),t.add(mt);const gt=new N(new J(.95,.26,.95),P);gt.position.set(L,.13,11.1),t.add(gt)}for(const L of[-18,18]){const ut=new N(new J(3.6,3.8,.65),c);ut.position.set(L,3.7,7.5),t.add(ut);const mt=new N(new J(3.3,3.5,.7),A);mt.position.set(L,3.7,7.5),t.add(mt)}const Lt=new N(new J(55.2,.55,.9),P);Lt.position.set(0,7.45,7.6),t.add(Lt);const Ht=new N(new J(55.2,.55,.9),P);Ht.position.set(0,7.45,-7.6),t.add(Ht);const q=new N(new J(55.4,.12,15.6),c);q.position.set(0,7.75,0),t.add(q);const at=new N(new qt(5.6,5.8,1.3,32,1,!0),P);at.position.set(0,8.3,0),t.add(at);const vt=new N(new wn(5.55,32,16,0,Math.PI*2,0,Math.PI*.5),A);vt.position.set(0,8.9,0),t.add(vt);const ot=new N(new wn(5.62,16,8,0,Math.PI*2,0,Math.PI*.5),new Qt({color:12160610,wireframe:!0}));ot.position.set(0,8.9,0),t.add(ot);for(const L of[-18,18]){const ut=new N(new J(11.4,1.1,6.2),P);ut.position.set(L,8.2,0),t.add(ut);const mt=new N(new J(10.6,.65,6.35),A);mt.position.set(L,8.25,0),t.add(mt)}for(const L of[-15,15]){const ut=new N(new J(14,1.25,1.8),b);ut.position.set(L,.62,12.2),t.add(ut)}for(const L of[13.5,19.5,25.5])for(const ut of[-5.2,5.2]){const mt=new N(new qt(.1,.13,1.35,10),c);mt.position.set(ut,.67,L),t.add(mt);const gt=new N(new wn(.18,10,10),new Qt({color:15722976}));gt.position.set(ut,1.42,L),t.add(gt)}const It=new gn(15984080,42,48,1.3);It.position.set(0,12.5,21),t.add(It);for(const L of[-22,-14,-4.5,4.5,14,22]){const ut=new N(new J(.38,.32,14.8),P);ut.position.set(L,7.06,0),t.add(ut)}for(const L of[-26.6,-9.4,-8.6,8.6,9.4,26.6]){const ut=new N(new J(.36,7.2,.28),P);ut.position.set(L,3.6,-7.24),t.add(ut)}const it=[];for(let L=0;L<420;L++){const ut=L*73.13%360*(Math.PI/180),mt=Math.acos(.15+L*.6180339887%.85),gt=95;it.push(gt*Math.sin(mt)*Math.cos(ut),gt*Math.cos(mt),gt*Math.sin(mt)*Math.sin(ut))}const rt=new Ce;rt.setAttribute("position",new ne(it,3));const St=new kh(rt,new Dh({color:15722976,size:.45,transparent:!0,opacity:.72}));t.add(St);for(const L of[-9,9]){const ut=new N(new J(.5,7.2,5.2),h);ut.position.set(L,3.6,-4.9),t.add(ut);const mt=new N(new J(.5,7.2,4.2),h);mt.position.set(L,3.6,5.4),t.add(mt);const gt=new N(new J(.5,2,5.6),h);gt.position.set(L,6.2,.5),t.add(gt);const ct=new N(new J(.56,.1,5.6),c);ct.position.set(L,5.18,.5),t.add(ct)}const Rt={"gallery-1":{mask:"1000",accent:"#f3f0ea"},"gallery-2":{mask:"0100",accent:"#3faa4e"},"gallery-3":{mask:"0010",accent:"#2e5be6"}};for(const L of $e){const ut=Rt[L.id]||{mask:"0001",accent:"#b98e62"},mt=cn(`${ut.mask} · ${L.shortName.toUpperCase()}`,((Tt=L.title.split("—")[1])==null?void 0:Tt.trim().toUpperCase())||"",ut.accent,680,140),gt=new N(new Gt(6.8,1.4),new Qt({map:mt}));gt.position.set(L.centerX,5.85,-7.24),t.add(gt);const ct=new N(new J(10,.08,.2),c);ct.position.set(L.centerX,7.12,-1.5),t.add(ct)}this.wallPaintingsGroup=new Wt,this.wallPaintingsGroup.name="RealGeoVPaintings",this.scene.add(this.wallPaintingsGroup),this.haloCardsGroup=new Wt,this.haloCardsGroup.name="HaloCardShowcase",this.scene.add(this.haloCardsGroup),this.wallPaintingSlots=[{x:-4.4,y:3.2,z:-7.22,rotY:0},{x:0,y:3.2,z:-7.22,rotY:0},{x:4.4,y:3.2,z:-7.22,rotY:0},{x:-17.6,y:3.2,z:-7.22,rotY:0},{x:-14.2,y:3.2,z:-7.22,rotY:0},{x:-11,y:3.2,z:-7.22,rotY:0},{x:-26.74,y:3.2,z:-4.2,rotY:Math.PI/2},{x:-26.74,y:3.2,z:0,rotY:Math.PI/2},{x:-26.74,y:3.2,z:4.2,rotY:Math.PI/2},{x:26.74,y:3.2,z:-4.2,rotY:-Math.PI/2},{x:26.74,y:3.2,z:0,rotY:-Math.PI/2},{x:26.74,y:3.2,z:4.2,rotY:-Math.PI/2},{x:-8.7,y:3.2,z:-4.8,rotY:Math.PI/2},{x:8.7,y:3.2,z:-4.8,rotY:-Math.PI/2},{x:-9.3,y:3.2,z:-4.8,rotY:-Math.PI/2},{x:9.3,y:3.2,z:-4.8,rotY:Math.PI/2}],this.mookPaintingSlots=[{x:-8.7,y:3.2,z:5.2,rotY:Math.PI/2},{x:8.7,y:3.2,z:5.2,rotY:-Math.PI/2},{x:-5.8,y:3.2,z:7.16,rotY:Math.PI},{x:5.8,y:3.2,z:7.16,rotY:Math.PI},{x:-12.8,y:3.2,z:7.16,rotY:Math.PI},{x:12.8,y:3.2,z:7.16,rotY:Math.PI},{x:-23.2,y:3.2,z:7.16,rotY:Math.PI},{x:23.2,y:3.2,z:7.16,rotY:Math.PI}],this.scene.add(t)}hangRealGeoVPainting({id:t,title:e,by:n,kind:i,texture:o,aspect:a,index:r}){const l=this.wallPaintingSlots[r];if(!l)return;const h=new Wt;h.position.set(l.x,l.y,l.z),h.rotation.y=l.rotY;const c=2.75,d=2.15,p=Math.max(.5,Math.min(2.2,a||1.33));let u=c,g=u/p;g>d&&(g=d,u=g*p);const _=new ht({color:12160610,roughness:.34,metalness:.76}),m=new N(new J(u+.16,g+.16,.08),_);h.add(m);const f=new N(new Gt(u,g),new Qt({map:o}));f.position.z=.05,h.add(f);const M=[n,i].filter(Boolean).join(" · ").toUpperCase(),S=cn(e.slice(0,32),M.slice(0,42),"#b98e62",512,112),x=new N(new Gt(Math.min(2.4,u),.42),new Qt({map:S}));x.position.set(0,-(g/2)-.34,.05),h.add(x),this.wallPaintingsGroup.add(h)}mountHaloCardShowcase(t){for(;this.haloCardsGroup.children.length>0;){const i=this.haloCardsGroup.children[0];this.haloCardsGroup.remove(i)}const e=new ht({color:12160610,roughness:.34,metalness:.78}),n=[{x:11.4,y:4.1,z:-7.18},{x:12.7,y:4.1,z:-7.18},{x:11.4,y:2.2,z:-7.18},{x:12.7,y:2.2,z:-7.18},{x:23.3,y:4.1,z:-7.18},{x:24.6,y:4.1,z:-7.18},{x:23.3,y:2.2,z:-7.18},{x:24.6,y:2.2,z:-7.18}];t.slice(0,n.length).forEach(({card:i,texture:o},a)=>{if(!o)return;const r=n[a],l=new Wt;l.position.set(r.x,r.y,r.z);const h=1.05,c=h*1.4,d=new N(new J(h+.08,c+.08,.06),e);l.add(d);const p=new N(new Gt(h,c),new Qt({map:o}));p.position.z=.04,p.userData={haloCardId:i.id},l.add(p),this.haloCardsGroup.add(l)})}_buildPedestals(){const t=new qt(.72,.85,1.15,24),e=new ht({color:16052198,roughness:.58,metalness:.06}),n=new ht({color:12752227,roughness:.32,metalness:.72}),i=new qe(.86,.045,10,36);for(const o of $e)(o.id==="gallery-3"?[{x:o.centerX-4.8,z:-1.4},{x:o.centerX,z:.4},{x:o.centerX+4.8,z:-1.4},{x:o.centerX-4.6,z:3.1},{x:o.centerX+4.6,z:3.1}]:[{x:o.centerX-4.6,z:-3.4},{x:o.centerX,z:-4.2},{x:o.centerX+4.6,z:-3.4},{x:o.centerX-(o.id==="gallery-2"?5.6:4.6),z:o.id==="gallery-2"?.6:2.8},{x:o.centerX+(o.id==="gallery-2"?5.6:4.6),z:o.id==="gallery-2"?.6:2.8}]).forEach((r,l)=>{const h=`${o.id}:${l}`,c=new Wt;c.position.set(r.x,0,r.z);const d=new N(t,e);d.position.y=.575,d.castShadow=!0,d.receiveShadow=!0,d.userData={pedestalKey:h,galleryId:o.id,pedestalIndex:l},c.add(d),this.clickableMeshes.push(d);const p=new N(new qe(.73,.024,8,32),n);p.rotation.x=Math.PI/2,p.position.y=1.15,c.add(p);const u=new ht({color:65535,emissive:65535,emissiveIntensity:.7,roughness:.2}),g=new N(i,u);g.rotation.x=Math.PI/2,g.position.y=.06,c.add(g);const _=new N(new qe(.78,.03,8,36),new Qt({color:16777215}));_.rotation.x=Math.PI/2,_.position.y=1.18,_.visible=!1,c.add(_),this.scene.add(c),this.pedestals.set(h,{key:h,galleryId:o.id,pedestalIndex:l,group:c,ringMat:u,lockHalo:_,topPosition:new R(r.x,1.25,r.z),inspectPosition:new R(r.x,2.35,r.z+2.3)})})}_buildMatrixProjectionWall(){const t=$e.find(o=>o.id==="gallery-3"),e=new Wt;e.position.set(t.centerX,3.05,-7.18);const n=new N(new J(9.4,4.8,.16),new ht({color:1976635,metalness:.8,roughness:.25}));e.add(n);const i=new N(new Gt(9,4.4),new Qt({map:this.matrixTexture}));i.position.z=.1,e.add(i),this.scene.add(e)}_createExhibitMesh(t){const e=new Wt;e.userData={exhibitId:t.id};const n=new Wt,i=t.geoHandle||No[t.id]||No["matrix-resonance"],o=ti(i,this.splatParams);o.pointsMesh.visible=this.splatParams.renderMode!=="handles",o.handleOverlay.visible=this.splatParams.renderMode!=="splats",n.add(o.pointsMesh),n.add(o.handleOverlay),e.add(n);const a=new Ih(new jr({map:cn(t.locked?`🎬 ${t.name}`:t.name,`[${t.stateCode}] ${Se(t.stateCode).name.toUpperCase()} · ${o.splatCount} PTS`,Se(t.stateCode).hex,512,144),transparent:!0}));return a.scale.set(1.85,.52,1),a.position.set(0,1.88,0),e.add(a),{root:e,bodyGroup:n,splatObj:o,handleDoc:i,labelSprite:a,lastLabelSig:`${t.name}|${t.locked}|${t.stateCode}|${o.splatCount}`}}setSplatParams(t,e=null,n=null){const i=this.splatParams.density,o=this.splatParams.sizeJitter;this.splatParams={...this.splatParams,...t};const a=this.splatParams.density!==i||this.splatParams.sizeJitter!==o;for(const r of this.exhibitMeshes.values()){a&&(r.bodyGroup.remove(r.splatObj.pointsMesh),r.bodyGroup.remove(r.splatObj.handleOverlay),r.splatObj.geometry.dispose(),r.splatObj.material.dispose(),r.splatObj=ti(r.handleDoc,this.splatParams),r.bodyGroup.add(r.splatObj.pointsMesh),r.bodyGroup.add(r.splatObj.handleOverlay));const l=r.splatObj.material.uniforms;l.uSplatSize.value=this.splatParams.splatSize,l.uFuzz.value=this.splatParams.fuzz,l.uInkEdge.value=this.splatParams.inkEdge,r.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",r.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}e&&typeof e.setSplatParams=="function"&&e.setSplatParams(this.splatParams,a),n&&typeof n.setSplatParams=="function"&&n.setSplatParams(this.splatParams,a),this.episodeWing&&this.episodeWing.setSplatParams(this.splatParams,a)}getSplatStats(t=null){let e=0,n=0;for(const i of this.exhibitMeshes.values())e+=i.splatObj.handleCount,n+=i.splatObj.splatCount;if(this.episodeWing){const i=this.episodeWing.getSplatStats();e+=i.handles,n+=i.splats}return t&&t.splatObj&&(e+=t.splatObj.handleCount,n+=t.splatObj.splatCount),{totalHandles:e,totalSplats:n,params:{...this.splatParams}}}syncExhibits(t){const e=new Set(t.map(n=>n.id));for(const[n,i]of this.exhibitMeshes.entries())e.has(n)||(this.scene.remove(i.root),i.splatObj.geometry.dispose(),i.splatObj.material.dispose(),this.exhibitMeshes.delete(n));for(const n of this.pedestals.values())n.ringMat.color.set("#1e293b"),n.ringMat.emissive.set("#1e293b"),n.ringMat.emissiveIntensity=.2,n.lockHalo.visible=!1,n.exhibitId=null;for(const n of t){let i=this.exhibitMeshes.get(n.id);i||(i=this._createExhibitMesh(n),this.exhibitMeshes.set(n.id,i),this.scene.add(i.root));const o=`${n.galleryId}:${n.pedestalIndex}`,a=this.pedestals.get(o);if(a){i.root.position.copy(a.topPosition);const l=Se(n.stateCode);a.ringMat.color.set(l.hex),a.ringMat.emissive.set(l.hex),a.ringMat.emissiveIntensity=n.locked?1.1:.75,a.lockHalo.visible=!!n.locked,a.exhibitId=n.id}const r=`${n.name}|${n.locked}|${n.stateCode}|${i.splatObj.splatCount}`;if(i.lastLabelSig!==r){const l=Se(n.stateCode),h=i.labelSprite.material.map;i.labelSprite.material.map=cn(n.locked?`🎬 ${n.name}`:n.name,`[${n.stateCode}] ${l.name.toUpperCase()} · ${i.splatObj.splatCount} PTS`,l.hex,512,144),i.labelSprite.material.needsUpdate=!0,h&&h.dispose(),i.lastLabelSig=r}}}getExhibitInspectPositions(t){const e=`${t.galleryId}:${t.pedestalIndex}`,n=this.pedestals.get(e);return n?{mookPos:n.inspectPosition.clone(),lookAt:n.topPosition.clone().add(new R(0,.6,0))}:{mookPos:new R(0,2.35,1.5),lookAt:new R(0,1.8,-2)}}getGalleryCenterPosition(t){const e=$e.find(i=>i.id===t),n=e?e.centerX:0;return{mookPos:new R(n,2.35,1.2),lookAt:new R(n,2,-5)}}setFirstPerson(t,e=null){this.firstPerson=!!t,this.controls.enabled=!this.firstPerson,this.firstPerson?(this.activePreset="first-person",this.cameraTransition=null,e&&(e.waypoints=[],this.fpYaw=e.currentYaw??Math.PI,this.fpPitch=-.04)):(e&&(e.avatarPivot.visible=!0),this.activePreset==="first-person"&&this.setCameraPreset("gallery-2"))}setCameraPreset(t){if(this.firstPerson=!1,this.controls.enabled=!0,this.activePreset=t,t==="follow-mook"){this.cameraTransition=null;return}const e={exterior:{pos:new R(0,8.8,31.5),target:new R(0,4.4,4.5)},"gallery-1":{pos:new R(-18,4,5.8),target:new R(-18,2,-3.6)},"gallery-2":{pos:new R(0,4,6.2),target:new R(0,2,-3.6)},"gallery-3":{pos:new R(18,3.8,5.8),target:new R(18,2.4,-5.2)},workshop:{pos:new R(-1.3,2.8,1.8),target:new R(-5.1,1.25,4.9)},halo:{pos:new R(1.3,2.8,1.8),target:new R(5.1,1.15,4.9)},cabin:{pos:new R(-21.5,2.35,-7.8),target:new R(-21.5,1.45,-15.6)},episodes:{pos:new R(0,4.3,-8.8),target:new R(0,2.7,-30)}};if(!e[t]&&t.startsWith("wing-")){const i=$e.find(o=>o.id===t);if(i){const o=i.centerZ||0;e[t]={pos:new R(i.centerX,4.1,o+6),target:new R(i.centerX,2,o-3.2)}}}const n=e[t];n&&(this.cameraTransition={targetPos:n.pos.clone(),targetLook:n.target.clone()})}focusEpisode(t){if(!this.episodeWing)return null;const e=this.episodeWing.getBay(t);return e?(this.firstPerson=!1,this.controls.enabled=!0,this.activePreset="episodes",this.cameraTransition={targetPos:e.camPos.clone(),targetLook:e.camTarget.clone()},e):null}pickEpisodeBay(t,e){if(!this.episodeWing)return null;const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new go;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.episodeWing.clickableMeshes,!1);if(a.length===0)return null;const{episodeNumber:r,episodeAction:l}=a[0].object.userData,h=this.episodeWing.getBay(r);return h?{bay:h,action:l}:null}setWallColor(t,e=!1){this.wallMat&&(e?(this.wallMat.color.set(t),this._targetWallColor=null):this._targetWallColor=new Bt(t))}pickHaloStation(t,e){if(!this.haloStation)return null;const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new go;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.haloStation.clickableMeshes,!1);return a.length===0?null:a[0].object.userData.stationAction||null}pickWorkshopAction(t,e){if(!this.workshop)return null;const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new go;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.workshop.clickableMeshes,!1);return a.length===0?null:a[0].object.userData.workshopAction||null}hangMookPainting({title:t,texture:e,aspect:n}){const i=this.mookPaintingSlots||[];if(i.length===0)return;const o=this._mookPaintingSlotCursor%i.length;this._mookPaintingSlotCursor+=1;const a=i[o],r=this._mookHungBySlot.get(o);r&&this.wallPaintingsGroup.remove(r);const l=new Wt;l.position.set(a.x,a.y,a.z),l.rotation.y=a.rotY;const h=2.2,c=h/Math.max(.6,Math.min(2,n||1.33)),d=new N(new J(h+.16,c+.16,.08),new ht({color:12752227,roughness:.34,metalness:.74}));l.add(d);const p=new N(new Gt(h,c),new Qt({map:e}));p.position.z=.05,l.add(p);const u=cn(t.slice(0,28),"MOOK'S WORKSHOP · ORIGINAL","#c29563",512,112),g=new N(new Gt(2,.4),new Qt({map:u}));g.position.set(0,-(c/2)-.32,.05),l.add(g),this.wallPaintingsGroup.add(l),this._mookHungBySlot.set(o,l)}buildExpansionWing(t){var g,_,m,f;if(!t||this.expandedWingIds.has(t.id))return!1;this.expandedWingIds.add(t.id);const e=t.centerX,n=t.centerZ||0,i=t.kind||"rotunda",o=this.wallMat,a=this._brassMat,r=this._trimStoneMat||new ht({color:14273980,roughness:.68}),l=this._glassMat||new ht({color:10476784,transparent:!0,opacity:.38}),h=new ht({color:11960658,roughness:.72}),c=M=>{const S=new N(new J(.5,7.2,5.2),o);S.position.set(M,3.6,-4.9),this.expansionGroup.add(S);const x=new N(new J(.5,7.2,4.2),o);x.position.set(M,3.6,5.4),this.expansionGroup.add(x);const y=new N(new J(.5,2,5.6),o);y.position.set(M,6.2,.5),this.expansionGroup.add(y);const E=new N(new J(.56,.12,5.6),a);E.position.set(M,5.18,.5),this.expansionGroup.add(E)},d=(M,S)=>{const x=new N(new J(6.4,7.2,.5),o);x.position.set(S-5.8,3.6,M),this.expansionGroup.add(x);const y=new N(new J(6.4,7.2,.5),o);y.position.set(S+5.8,3.6,M),this.expansionGroup.add(y);const E=new N(new J(5.2,2,.5),o);E.position.set(S,6.2,M),this.expansionGroup.add(E);const P=new N(new J(5.3,.12,.58),a);P.position.set(S,5.18,M),this.expansionGroup.add(P)},p=M=>{const S=new qt(.72,.85,1.15,24),x=new ht({color:16052198,roughness:.58,metalness:.06}),y=new qe(.86,.045,10,36);M.forEach((E,P)=>{const A=`${t.id}:${P}`,b=new Wt;b.position.set(E.x,0,E.z);const v=new N(S,x);v.position.y=.575,v.castShadow=!0,v.receiveShadow=!0,v.userData={pedestalKey:A,galleryId:t.id,pedestalIndex:P},b.add(v),this.clickableMeshes.push(v);const T=new N(new qe(.73,.024,8,32),a);T.rotation.x=Math.PI/2,T.position.y=1.15,b.add(T);const D=new ht({color:65535,emissive:65535,emissiveIntensity:.7,roughness:.2}),O=new N(y,D);O.rotation.x=Math.PI/2,O.position.y=.06,b.add(O);const V=new N(new qe(.78,.03,8,36),new Qt({color:16777215}));V.rotation.x=Math.PI/2,V.position.y=1.18,V.visible=!1,b.add(V),this.scene.add(b),this.pedestals.set(A,{key:A,galleryId:t.id,pedestalIndex:P,group:b,ringMat:D,lockHalo:V,topPosition:new R(E.x,1.25,E.z),inspectPosition:new R(E.x,2.35,E.z+2.3)})})},u=(M,S)=>{const x=new N(new qt(.42,.32,.62,12),new ht({color:13205091,roughness:.8}));x.position.set(M,.31,S),this.expansionGroup.add(x);const y=new N(new qt(.08,.11,1.6,8),h);y.position.set(M,1.3,S),this.expansionGroup.add(y);const E=new N(new Os(.85,1),new ht({color:6462296,roughness:.85}));E.position.set(M,2.35,S),this.expansionGroup.add(E)};if(i==="rotunda"){(g=this.eastEndWall)!=null&&g.parent&&this.eastEndWall.parent.remove(this.eastEndWall),c(27);const M=new N(new Gt(18,15),this._floorMat);M.rotation.x=-Math.PI/2,M.position.set(e,0,0),M.receiveShadow=!0,this.expansionGroup.add(M);const S=new N(new el(2.6,2.85,40),new Qt({color:12752227,side:Ke}));S.rotation.x=-Math.PI/2,S.position.set(e,.02,0),this.expansionGroup.add(S);const x=new N(new Gt(18,15),this._ceilingMat);x.rotation.x=Math.PI/2,x.position.set(e,7.2,0),this.expansionGroup.add(x);const y=new N(new wn(5.2,28,14,0,Math.PI*2,0,Math.PI*.5),l);y.position.set(e,7.2,0),this.expansionGroup.add(y);const E=new N(new wn(5.26,14,7,0,Math.PI*2,0,Math.PI*.5),new Qt({color:12752227,wireframe:!0}));E.position.set(e,7.2,0),this.expansionGroup.add(E),this._rotundaNorthWall=new N(new J(18,7.2,.4),o),this._rotundaNorthWall.position.set(e,3.6,-7.5),this.expansionGroup.add(this._rotundaNorthWall),this._rotundaSouthWall=new N(new J(18,7.2,.5),o),this._rotundaSouthWall.position.set(e,3.6,7.5),this.expansionGroup.add(this._rotundaSouthWall);const P=new N(new J(.4,7.2,15),o);P.position.set(e+9,3.6,0),this.expansionGroup.add(P);for(const[v,T,D]of[[e+7.6,-6.1,-Math.PI/4],[e+7.6,6.1,Math.PI/4]]){const O=new N(new J(3.6,7.2,.35),o);O.position.set(v,3.6,T),O.rotation.y=D,this.expansionGroup.add(O)}const A=new N(new Gt(6,1.25),new Qt({map:cn("✦ EAST ROTUNDA","DOMED SCULPTURE HALL","#c29563",640,134)}));A.position.set(e+8.74,5.85,0),A.rotation.y=-Math.PI/2,this.expansionGroup.add(A);const b=new gn(16774628,22,28,1.3);b.position.set(e,6.4,0),this.expansionGroup.add(b),p([{x:e,z:0},{x:e-4.4,z:-3.8},{x:e+4.4,z:-3.4},{x:e+4.4,z:3.4}]),this.mookPaintingSlots.push({x:e+8.72,y:3.2,z:-2.4,rotY:-Math.PI/2},{x:e+8.72,y:3.2,z:2.4,rotY:-Math.PI/2},{x:e-4.4,y:3.2,z:-7.22,rotY:0},{x:e+4.4,y:3.2,z:7.18,rotY:Math.PI}),this.eastBoundX=Math.max(this.eastBoundX,45)}else if(i==="conservatory"){(_=this._rotundaNorthWall)!=null&&_.parent&&this._rotundaNorthWall.parent.remove(this._rotundaNorthWall),d(-7.5,e);const M=new N(new Gt(18,15.6),new ht({color:14537922,roughness:.72}));M.rotation.x=-Math.PI/2,M.position.set(e,0,n),M.receiveShadow=!0,this.expansionGroup.add(M);const S=new N(new qt(7.6,7.6,17.6,18,1,!0,0,Math.PI),l);S.rotation.z=Math.PI/2,S.position.set(e,5.2,n),this.expansionGroup.add(S);for(const v of[e-6,e,e+6]){const T=new N(new qe(7.62,.08,8,24,Math.PI),a);T.rotation.y=Math.PI/2,T.position.set(v,5.2,n),this.expansionGroup.add(T)}const x=new N(new J(18,5.4,.4),o);x.position.set(e,2.7,n-7.6),this.expansionGroup.add(x);const y=new N(new J(.4,5.4,15.6),o);y.position.set(e-8.8,2.7,n),this.expansionGroup.add(y);const E=new N(new J(.4,5.4,15.6),o);E.position.set(e+8.8,2.7,n),this.expansionGroup.add(E),u(e-7.2,n-6),u(e+7.2,n-6),u(e-7.2,n+5.6),u(e+7.2,n+5.6);const P=new N(new J(2.6,.52,.72),h);P.position.set(e,.26,n),this.expansionGroup.add(P);const A=new N(new Gt(6,1.25),new Qt({map:cn("🌿 N. CONSERVATORY","BOTANICAL GLASSHOUSE","#629b58",640,134)}));A.position.set(e,4.6,n-7.34),this.expansionGroup.add(A);const b=new gn(16775658,22,28,1.3);b.position.set(e,6,n),this.expansionGroup.add(b),p([{x:e-4.2,z:n-3.6},{x:e+4.2,z:n-3.6},{x:e-4.2,z:n+3.2},{x:e+4.2,z:n+3.2}]),this.mookPaintingSlots.push({x:e-3.4,y:2.8,z:n-7.32,rotY:0},{x:e+3.4,y:2.8,z:n-7.32,rotY:0},{x:e-8.52,y:2.8,z:n,rotY:Math.PI/2},{x:e+8.52,y:2.8,z:n,rotY:-Math.PI/2})}else if(i==="atelier"){(m=this.westEndWall)!=null&&m.parent&&this.westEndWall.parent.remove(this.westEndWall),c(-27);const M=new N(new Gt(18,15),new ht({color:14271139,roughness:.65}));M.rotation.x=-Math.PI/2,M.position.set(e,0,0),M.receiveShadow=!0,this.expansionGroup.add(M);const S=new N(new Gt(18,15),this._ceilingMat);S.rotation.x=Math.PI/2,S.position.set(e,7.2,0),this.expansionGroup.add(S);for(const b of[e-5.5,e,e+5.5]){const v=new N(new J(.32,.36,14.8),h);v.position.set(b,6.7,0),this.expansionGroup.add(v)}const x=new N(new J(18,7.2,.4),o);x.position.set(e,3.6,-7.5),this.expansionGroup.add(x);const y=new N(new J(18,7.2,.5),o);y.position.set(e,3.6,7.5),this.expansionGroup.add(y);const E=new N(new J(.4,7.2,15),o);E.position.set(e-9,3.6,0),this.expansionGroup.add(E);const P=new N(new Gt(6,1.25),new Qt({map:cn("🎨 WEST ATELIER","TIMBER-TRUSS ART LOFT","#b68152",640,134)}));P.position.set(e,5.85,-7.24),this.expansionGroup.add(P);const A=new gn(16774368,22,28,1.3);A.position.set(e,6.2,0),this.expansionGroup.add(A),p([{x:e-4.2,z:-3.2},{x:e+4.2,z:-3.2},{x:e-4.2,z:2.6},{x:e+4.2,z:2.6}]),this.mookPaintingSlots.push({x:e-4.2,y:3.2,z:-7.22,rotY:0},{x:e+4.2,y:3.2,z:-7.22,rotY:0},{x:e-8.72,y:3.2,z:-2.4,rotY:Math.PI/2},{x:e-8.72,y:3.2,z:2.4,rotY:Math.PI/2},{x:e-4.2,y:3.2,z:7.18,rotY:Math.PI},{x:e+4.2,y:3.2,z:7.18,rotY:Math.PI})}else{(f=this._rotundaSouthWall)!=null&&f.parent&&this._rotundaSouthWall.parent.remove(this._rotundaSouthWall),d(7.5,e);const M=new N(new J(18,.2,15.6),r);M.position.set(e,-.08,n),M.receiveShadow=!0,this.expansionGroup.add(M);const S=new qt(.28,.34,5.2,14);for(const y of[e-8.2,e+8.2])for(const E of[n-5.2,n,n+5.2]){const P=new N(S,r);P.position.set(y,2.6,E),this.expansionGroup.add(P)}for(let y=n-6.2;y<=n+6.2;y+=1.8){const E=new N(new J(17.2,.22,.28),h);E.position.set(e,5.35,y),this.expansionGroup.add(E)}u(e-7,n+6),u(e+7,n+6);const x=new N(new Gt(6,1.25),new Qt({map:cn("☀ SOUTH PAVILION","OPEN-AIR SCULPTURE COLONNADE","#d9ae5b",640,134)}));x.position.set(e,5.4,n+6.5),x.rotation.y=Math.PI,this.expansionGroup.add(x),p([{x:e,z:n},{x:e-4.4,z:n-2.6},{x:e+4.4,z:n-2.6},{x:e,z:n+4.2}])}return!0}getObstacles(){const t=[{x:-6.45,z:4.15,r:.85},{x:-5.1,z:4.75,r:.72},{x:-3.65,z:5.05,r:.72},{x:5.1,z:4.9,r:1.15},{x:-24.05,z:-16.7,r:1.05},{x:-19.05,z:-16.85,r:1},{x:-21.5,z:-18.2,r:.92},{x:-21.5,z:-14.75,r:.68}];for(const e of this.pedestals.values())t.push({x:e.topPosition.x,z:e.topPosition.z,r:1});return t}resolveCharacterMove(t,e,n,i,o=.44,a=null){let r=n,l=i;const h=this.getObstacles();for(let c=0;c<2;c++){for(const d of h){const p=r-d.x,u=l-d.z,g=Math.hypot(p,u),_=d.r+o;if(g<_){const m=g>1e-4?p/g:1,f=g>1e-4?u/g:0;r=d.x+m*_,l=d.z+f*_}}if(a){const d=r-a.x,p=l-a.z,u=Math.hypot(d,p),g=o+.44;if(u>1e-4&&u<g){const _=(g-u)*.55;r+=d/u*_,l+=p/u*_}}}return this._isWalkable(r,l)?{x:r,z:l}:this._isWalkable(r,e)?{x:r,z:e}:this._isWalkable(t,l)?{x:t,z:l}:{x:t,z:e}}_bindKeyboard(){window.addEventListener("keydown",t=>{var n;const e=(n=document.activeElement)==null?void 0:n.tagName;e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)})}pickPedestal(t,e){const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new go;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.clickableMeshes,!1);if(a.length===0)return null;const{pedestalKey:r}=a[0].object.userData;return this.pedestals.get(r)||null}handleResize(){const t=this.container.clientWidth,e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}update(t,e,n,i){i&&(this.matrixTexture.needsUpdate=!0),this.canonGrounds&&this.canonGrounds.update(e),this.episodeWing&&this.episodeWing.update(e);for(const c of this.exhibitMeshes.values())c.bodyGroup.rotation.y=e*.42,c.splatObj.material.uniforms.uTime.value=e;for(const[c,d]of this.galleryLights.entries()){const p=this.matrix.getGalleryModulation(c),u=new Bt(p.hex);d.main.color.lerp(u,Math.min(1,t*1.5)),d.main.intensity=12+p.energy*12}if(this.firstPerson&&n){n.avatarPivot.visible=!1,this.keys.has("ArrowLeft")&&(this.fpYaw+=1.9*t),this.keys.has("ArrowRight")&&(this.fpYaw-=1.9*t);const c=Math.sin(this.fpYaw),d=Math.cos(this.fpYaw),p=-d,u=c;let g=0,_=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(g+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(g-=1),this.keys.has("KeyD")&&(_+=1),this.keys.has("KeyA")&&(_-=1);const f=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?8.2:5.2)*t;if(g!==0||_!==0){const b=Math.hypot(g,_)||1,v=(c*g+p*_)/b*f,T=(d*g+u*_)/b*f,D=n.group.position.x+v,O=n.group.position.z+T,V=this.resolveCharacterMove(n.group.position.x,n.group.position.z,D,O,.48);n.group.position.x=V.x,n.group.position.z=V.z}n.currentYaw=this.fpYaw,n.avatarPivot.rotation.y=this.fpYaw;const M=n.group.position,S=g!==0||_!==0?Math.abs(Math.sin(e*10))*.06:0,x=M.y+1.8+S;this.camera.position.set(M.x,x,M.z);const y=Math.cos(this.fpPitch),E=M.x+c*y*5,P=x+Math.sin(this.fpPitch)*5,A=M.z+d*y*5;this.camera.lookAt(E,P,A),this.controls.target.set(E,P,A),this.renderer.render(this.scene,this.camera);return}n&&(n.avatarPivot.visible=!0);const o=8.5*t,a=new R;this.camera.getWorldDirection(a),a.y=0,a.normalize();const r=new R().crossVectors(a,new R(0,1,0)).normalize();let l=!1;const h=new R;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(h.addScaledVector(a,o),l=!0),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(h.addScaledVector(a,-o),l=!0),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(h.addScaledVector(r,-o),l=!0),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(h.addScaledVector(r,o),l=!0),l&&(this.cameraTransition=null,this.activePreset==="follow-mook"&&(this.activePreset="free"),this.camera.position.add(h),this.controls.target.add(h)),this.activePreset==="follow-mook"&&n){const c=n.getPosition(),d=new R(c.x,c.y+1.45,c.z+4.8);this.camera.position.lerp(d,Math.min(1,t*3.5)),this.controls.target.lerp(c,Math.min(1,t*5))}else if(this.cameraTransition){const c=Math.min(1,t*4.2);this.camera.position.lerp(this.cameraTransition.targetPos,c),this.controls.target.lerp(this.cameraTransition.targetLook,c),this.camera.position.distanceTo(this.cameraTransition.targetPos)<.08&&this.controls.target.distanceTo(this.cameraTransition.targetLook)<.08&&(this.cameraTransition=null)}this.workshop&&this.workshop.update(t,e),this.haloStation&&this.haloStation.update(t),this.cabin&&this.cabin.update(e),this._targetWallColor&&this.wallMat&&this.wallMat.color.lerp(this._targetWallColor,Math.min(1,t*3.2)),this.controls.update(),this.renderer.render(this.scene,this.camera)}}class A_{constructor(){this.group=new Wt,this.group.name="MookCurator",this.group.position.set(0,.05,2.2),this.stateCode=0,this.targetColor=new Bt(Se(0).hex),this.currentColor=new Bt(Se(0).hex),this.speechPulse=0,this.speechTargetPulse=0,this.isSpeaking=!1,this.waypoints=[],this.lookTarget=new R(0,1.5,6),this.onArriveCallback=null,this.moveSpeed=5.4,this.baseY=.04,this.currentYaw=0,this.paintingTimer=0,this.easelBrushTimer=0,this.sculptTimer=0,this.celebrateTimer=0,this.rollerGroup=null,this.rollerHeadMat=null,this.brushGroup=null,this.brushTipMat=null,this.malletGroup=null,this.walkPhase=0,this._buildAvatar()}_buildAvatar(){this.splatParams={density:1850,splatSize:.068,sizeJitter:.22,fuzz:.005,inkEdge:.34,renderMode:"splats"},this.avatarPivot=new Wt,this.rigDef=c_(),this.partSplats={};const t=this.rigDef.pivots;this.hipsPivot=new Wt,this.hipsPivot.position.set(t.torso[0],t.torso[1],t.torso[2]),this.avatarPivot.add(this.hipsPivot),this.torsoPivot=new Wt,this.hipsPivot.add(this.torsoPivot),this.headPivot=new Wt,this.headPivot.position.set(t.head[0]-t.torso[0],t.head[1]-t.torso[1],t.head[2]-t.torso[2]),this.torsoPivot.add(this.headPivot),this.armRPivot=new Wt,this.armRPivot.position.set(t.armR[0]-t.torso[0],t.armR[1]-t.torso[1],t.armR[2]-t.torso[2]),this.torsoPivot.add(this.armRPivot),this.armLPivot=new Wt,this.armLPivot.position.set(t.armL[0]-t.torso[0],t.armL[1]-t.torso[1],t.armL[2]-t.torso[2]),this.torsoPivot.add(this.armLPivot),this.legRPivot=new Wt,this.legRPivot.position.set(t.legR[0]-t.torso[0],t.legR[1]-t.torso[1],t.legR[2]-t.torso[2]),this.hipsPivot.add(this.legRPivot),this.legLPivot=new Wt,this.legLPivot.position.set(t.legL[0]-t.torso[0],t.legL[1]-t.torso[1],t.legL[2]-t.torso[2]),this.hipsPivot.add(this.legLPivot),this._mountRigSplats(),this.group.add(this.avatarPivot),this.light=new gn(this.currentColor.getHex(),2.2,10,1.6),this.light.position.set(0,1.6,.5),this.group.add(this.light),this.handSocketR=new Wt,this.handSocketR.position.set(-.02,-.66,.04),this.armRPivot.add(this.handSocketR),this.rollerGroup=new Wt;const e=new N(new qt(.02,.02,.54,8),new ht({color:9397822,roughness:.7}));e.rotation.x=Math.PI*.45,e.position.set(0,0,.22),this.rollerGroup.add(e),this.rollerHeadMat=new ht({color:9414792,roughness:.55});const n=new N(new qt(.06,.06,.3,12),this.rollerHeadMat);n.rotation.z=Math.PI/2,n.position.set(0,.06,.48),this.rollerGroup.add(n),this.rollerGroup.visible=!1,this.handSocketR.add(this.rollerGroup),this.brushGroup=new Wt;const i=new N(new qt(.014,.018,.44,8),new ht({color:11960658,roughness:.65}));i.rotation.x=Math.PI*.48,i.position.set(0,-.02,.18),this.brushGroup.add(i),this.brushTipMat=new ht({color:15909424,roughness:.4});const o=new N(new Go(.032,.1,8),this.brushTipMat);o.rotation.x=Math.PI*.48,o.position.set(0,-.03,.42),this.brushGroup.add(o),this.brushGroup.visible=!1,this.handSocketR.add(this.brushGroup),this.malletGroup=new Wt;const a=new N(new qt(.016,.018,.36,8),new ht({color:9397822,roughness:.72}));a.rotation.x=Math.PI*.45,a.position.set(0,0,.15),this.malletGroup.add(a);const r=new N(new qt(.055,.055,.14,10),new ht({color:12949350,roughness:.68}));r.rotation.z=Math.PI/2,r.position.set(0,.02,.32),this.malletGroup.add(r),this.malletGroup.visible=!1,this.handSocketR.add(this.malletGroup)}_mountRigSplats(){const t={head:this.headPivot,torso:this.torsoPivot,armR:this.armRPivot,armL:this.armLPivot,legR:this.legRPivot,legL:this.legLPivot};let e=0,n=0;for(const[i,o]of Object.entries(t)){this.partSplats[i]&&(o.remove(this.partSplats[i].pointsMesh),o.remove(this.partSplats[i].handleOverlay),this.partSplats[i].geometry.dispose(),this.partSplats[i].material.dispose());const a=ti(this.rigDef.parts[i],this.splatParams);a.material.uniforms.uTintStrength.value=0,o.add(a.pointsMesh),o.add(a.handleOverlay),this.partSplats[i]=a,e+=a.handleCount,n+=a.splatCount}this.splatObj={handleCount:e,splatCount:n}}startWallPainting(t,e=2.8){this.rollerHeadMat&&this.rollerHeadMat.color.set(t),this.paintingTimer=e,this.easelBrushTimer=0,this.sculptTimer=0,this.rollerGroup&&(this.rollerGroup.visible=!0)}startEaselPainting(t="#f2c230",e=2.4){this.brushTipMat&&this.brushTipMat.color.set(t),this.easelBrushTimer=e,this.paintingTimer=0,this.sculptTimer=0,this.brushGroup&&(this.brushGroup.visible=!0)}startSculpting(t=2.4){this.sculptTimer=t,this.paintingTimer=0,this.easelBrushTimer=0,this.malletGroup&&(this.malletGroup.visible=!0)}celebrate(t=1.2){this.celebrateTimer=t}setSplatParams(t,e=!1){this.splatParams={...this.splatParams,...t},e&&this._mountRigSplats();for(const n of Object.values(this.partSplats)){const i=n.material.uniforms;i.uSplatSize.value=this.splatParams.splatSize,i.uFuzz.value=this.splatParams.fuzz,i.uInkEdge.value=this.splatParams.inkEdge,n.pointsMesh.visible=this.splatParams.renderMode!=="handles",n.handleOverlay.visible=this.splatParams.renderMode!=="splats"}}setState(t){const e=Se(t);this.stateCode=e.code,this.targetColor.set(e.hex)}setSpeechPulse(t,e=null){this.speechTargetPulse=Math.max(0,Math.min(1.5,t)),e!==null&&(this.isSpeaking=e)}moveTo(t,e=null,n=null){const i=t.clone();i.y=this.baseY;const o=this.group.position.x,r=this.group.position.z<-7.6,l=i.z<-7.6;this.waypoints=[],r&&!l?(this.waypoints.push(new R(-21.5,this.baseY,-7.5)),this.waypoints.push(new R(-18,this.baseY,1.2)),Math.abs(-18-i.x)>=8.5&&this.waypoints.push(new R(i.x,this.baseY,1.2))):!r&&l?(o>-9.2&&(this.waypoints.push(new R(o,this.baseY,1.2)),this.waypoints.push(new R(-18,this.baseY,1.2))),this.waypoints.push(new R(-21.5,this.baseY,-4.5)),this.waypoints.push(new R(-21.5,this.baseY,-9.2))):!r&&!l&&(Math.abs(o-i.x)<8.5||(this.waypoints.push(new R(o,this.baseY,1.2)),this.waypoints.push(new R(i.x,this.baseY,1.2)))),this.waypoints.push(i),e&&this.lookTarget.copy(e),this.onArriveCallback=n}lookAt(t){t&&this.lookTarget.copy(t)}getPosition(){return new R(this.group.position.x,this.group.position.y+1.35,this.group.position.z)}update(t,e,n=null,i=null,o=null,a=null){const r=Math.min(1,t*4.5);this.currentColor.lerp(this.targetColor,r);const l=this.stateCode===9?new Bt("#221133"):this.currentColor;this.light.color.copy(l),this.speechPulse+=(this.speechTargetPulse-this.speechPulse)*Math.min(1,t*14),this.isSpeaking||(this.speechTargetPulse*=Math.max(0,1-t*6)),this.light.intensity=2+this.speechPulse*1.6;let h=!1;if(this.waypoints.length>0){const D=this.waypoints[0],O=D.x-this.group.position.x,V=D.z-this.group.position.z,U=Math.hypot(O,V);if(U<.24){if(this.waypoints.shift(),this.waypoints.length===0&&this.onArriveCallback){const k=this.onArriveCallback;this.onArriveCallback=null,k()}}else{h=!0;const k=Math.min(U,this.moveSpeed*t),z=this.group.position.x+O/U*k,B=this.group.position.z+V/U*k;if(i){const K=i(this.group.position.x,this.group.position.z,z,B,.46,o);this.group.position.x=K.x,this.group.position.z=K.z}else this.group.position.x=z,this.group.position.z=B}}const c=this.waypoints.length>0?this.waypoints[0]:this.lookTarget||n;let d=0;if(c){for(d=Math.atan2(c.x-this.group.position.x,c.z-this.group.position.z)-this.currentYaw;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.currentYaw+=d*Math.min(1,t*6.5)}let p=0,u=0,g=0,_=0,m=0,f=0,M=0,S=0,x=0,y=0,E=0,P=0,A=0;const b=!!(a!=null&&a.isDrawing&&!h);if(this.celebrateTimer>0){this.celebrateTimer=Math.max(0,this.celebrateTimer-t);const D=1-this.celebrateTimer/1.2;u=Math.sin(D*Math.PI)*.42,p=D*Math.PI*2,S=-2.55+Math.sin(e*18)*.25,y=-2.55-Math.sin(e*18)*.25,x=-.35,E=.35,P=Math.sin(D*Math.PI*2)*.45,A=-P,m=-.18}else if(this.paintingTimer>0){this.paintingTimer=Math.max(0,this.paintingTimer-t);const D=Math.sin(e*8.5);S=-1.75+D*.55,x=-.15,y=-.35,E=.18,g=.08,m=-.12+D*.12,u=Math.abs(D)*.04,this.rollerGroup&&(this.rollerGroup.visible=this.paintingTimer>0)}else if(this.easelBrushTimer>0||b){this.easelBrushTimer>0&&(this.easelBrushTimer=Math.max(0,this.easelBrushTimer-t));const D=a!=null&&a.isDrawing?(a.u-.5)*2:Math.sin(e*9)*.6,O=a!=null&&a.isDrawing?(.5-a.v)*2:Math.cos(e*7)*.5;a!=null&&a.strokeColor&&this.brushTipMat&&this.brushTipMat.color.set(a.strokeColor),S=-1.38-O*.48,x=-.12+D*.45,y=-.52,E=.22,g=.08,f=-D*.28,m=-O*.18,M=Math.sin(e*2.5)*.07,this.brushGroup&&(this.brushGroup.visible=this.easelBrushTimer>0||b)}else if(this.sculptTimer>0)this.sculptTimer=Math.max(0,this.sculptTimer-t),S=-1.15-Math.abs(Math.sin(e*12))*.48,x=-.15,y=-.95,E=.25,g=.1,m=.16,this.malletGroup&&(this.malletGroup.visible=this.sculptTimer>0);else if(h){this.walkPhase+=t*10.5;const D=Math.sin(this.walkPhase);P=D*.62,A=-D*.62,S=-D*.48,y=D*.48,x=-.08,E=.08,u=Math.abs(D)*.075,g=.06,_=D*.04,f=-D*.06}else{const D=Math.sin(e*2.2);u=D*.015,S=Math.sin(e*1.4)*.06,y=-Math.sin(e*1.4)*.06,x=-.06-D*.02,E=.06+D*.02,f=Math.sin(e*.75)*.22,M=Math.sin(e*1.1)*.06,this.isSpeaking&&(S=-.55+Math.sin(e*8)*.18,y=-.35-Math.sin(e*7)*.14)}this.paintingTimer<=0&&this.rollerGroup&&(this.rollerGroup.visible=!1),this.easelBrushTimer<=0&&!b&&this.brushGroup&&(this.brushGroup.visible=!1),this.sculptTimer<=0&&this.malletGroup&&(this.malletGroup.visible=!1);const v=Math.min(1,t*12),T=(D,O)=>D+(O-D)*v;this.torsoPivot.rotation.x=T(this.torsoPivot.rotation.x,g),this.torsoPivot.rotation.z=T(this.torsoPivot.rotation.z,_),this.headPivot.rotation.x=T(this.headPivot.rotation.x,m),this.headPivot.rotation.y=T(this.headPivot.rotation.y,f),this.headPivot.rotation.z=T(this.headPivot.rotation.z,M),this.armRPivot.rotation.x=T(this.armRPivot.rotation.x,S),this.armRPivot.rotation.z=T(this.armRPivot.rotation.z,x),this.armLPivot.rotation.x=T(this.armLPivot.rotation.x,y),this.armLPivot.rotation.z=T(this.armLPivot.rotation.z,E),this.legRPivot.rotation.x=T(this.legRPivot.rotation.x,P),this.legLPivot.rotation.x=T(this.legLPivot.rotation.x,A),this.avatarPivot.position.y=u,this.avatarPivot.rotation.set(0,this.currentYaw+p,0);for(const D of Object.values(this.partSplats)){const O=D.material.uniforms;O.uTime.value=e,O.uPulse.value=.04+this.speechPulse*.55,O.uTintColor.value.copy(l)}}}class C_{constructor(){this.group=new Wt,this.group.name="MushCompanion",this.group.position.set(-1.15,.02,2.55),this.mode="idle",this.modeTimer=0,this.wanderTarget=null,this.activityWaypoints=[],this.activityLook=null,this.currentYaw=0,this.hopPhase=0,this.celebrateTimer=0,this.speed=4.6,this.splatParams={density:1850,splatSize:.068,sizeJitter:.22,fuzz:.005,inkEdge:.34,renderMode:"splats"},this.avatarPivot=new Wt,this.avatarPivot.scale.setScalar(1),this.splatObj=ti(No.mush,this.splatParams),this.avatarPivot.add(this.splatObj.pointsMesh),this.avatarPivot.add(this.splatObj.handleOverlay),this.group.add(this.avatarPivot)}setSplatParams(t,e=!1){this.splatParams={...this.splatParams,...t},e&&(this.avatarPivot.remove(this.splatObj.pointsMesh),this.avatarPivot.remove(this.splatObj.handleOverlay),this.splatObj.geometry.dispose(),this.splatObj.material.dispose(),this.splatObj=ti(No.mush,this.splatParams),this.avatarPivot.add(this.splatObj.pointsMesh),this.avatarPivot.add(this.splatObj.handleOverlay));const n=this.splatObj.material.uniforms;n.uSplatSize.value=this.splatParams.splatSize,n.uFuzz.value=this.splatParams.fuzz,n.uInkEdge.value=this.splatParams.inkEdge,this.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",this.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}_setMode(t){this.mode=t,this.modeTimer=0}goTo(t,e=null,n="activity"){const i=this.group.position,o=i.z<-7.6,a=t.z<-7.6;this.activityWaypoints=[],o&&!a?(this.activityWaypoints.push({x:-21.5,z:-7.5}),this.activityWaypoints.push({x:-18,z:1.2}),Math.abs(-18-t.x)>=8.5&&this.activityWaypoints.push({x:t.x,z:1.2})):!o&&a?(i.x>-9.2&&(this.activityWaypoints.push({x:i.x,z:1.2}),this.activityWaypoints.push({x:-18,z:1.2})),this.activityWaypoints.push({x:-21.5,z:-4.5}),this.activityWaypoints.push({x:-21.5,z:-9.2})):!o&&!a&&Math.abs(i.x-t.x)>=8.5&&(this.activityWaypoints.push({x:i.x,z:1.2}),this.activityWaypoints.push({x:t.x,z:1.2})),this.activityWaypoints.push({x:t.x,z:t.z}),this.activityLook=e?e.clone():null,this._setMode(n)}celebrate(t=1.2){this.celebrateTimer=t}_stepToward(t,e,n,i=null,o=null){const a=this.group.position,r=Math.abs(a.x-t)<8.5;let l=t,h=e;!r&&Math.abs(a.z-1.2)>.6?(l=a.x,h=1.2):r||(h=1.2);const c=l-a.x,d=h-a.z,p=Math.hypot(c,d);if(p<.16)return!1;const u=Math.min(p,this.speed*n),g=a.x+c/p*u,_=a.z+d/p*u;if(i){const M=i(a.x,a.z,g,_,.42,o);a.x=M.x,a.z=M.z}else a.x=g,a.z=_;let f=Math.atan2(c,d)-this.currentYaw;for(;f>Math.PI;)f-=Math.PI*2;for(;f<-Math.PI;)f+=Math.PI*2;return this.currentYaw+=f*Math.min(1,n*7),!0}update(t,e,n,i=null){this.modeTimer+=t;const o=n.group.position,a=this.group.position,r=Math.hypot(o.x-a.x,o.z-a.z);let l=!1;if(this.mode==="activity")if(this.activityWaypoints.length>0){const c=this.activityWaypoints[0],d=c.x-a.x,p=c.z-a.z,u=Math.hypot(d,p);if(u<.24)this.activityWaypoints.shift();else{l=!0;const g=Math.min(u,this.speed*t),_=a.x+d/u*g,m=a.z+p/u*g;if(i){const S=i(a.x,a.z,_,m,.42,o);a.x=S.x,a.z=S.z}else a.x=_,a.z=m;let M=Math.atan2(d,p)-this.currentYaw;for(;M>Math.PI;)M-=Math.PI*2;for(;M<-Math.PI;)M+=Math.PI*2;this.currentYaw+=M*Math.min(1,t*7)}}else{if(this.activityLook){let d=Math.atan2(this.activityLook.x-a.x,this.activityLook.z-a.z)-this.currentYaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.currentYaw+=d*Math.min(1,t*5)}this.modeTimer>14&&this._setMode("idle")}else if(r>7.5&&this.mode!=="follow"&&a.z>-7.2&&o.z>-7.2&&this._setMode("follow"),this.mode==="follow"){const c=o.x-1.15,d=o.z+.55;l=this._stepToward(c,d,t,i,o),r<1.95&&this.modeTimer>.8&&this._setMode("idle")}else if(this.mode==="idle"){if(r>4.6&&a.z>-7.2&&o.z>-7.2)this._setMode("follow");else if(this.modeTimer>4){const p=e*1.9%(Math.PI*2),u=Math.max(-34,Math.min(40,a.x+Math.cos(p)*3.4)),g=a.z<-7.6?Math.max(-17.8,Math.min(-13.2,a.z+Math.sin(p)*1.4)):Math.max(-5.2,Math.min(5.2,a.z+Math.sin(p)*2.6));this.wanderTarget={x:u,z:g},this._setMode("wander")}let d=Math.atan2(o.x-a.x,o.z-a.z)-this.currentYaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.currentYaw+=d*Math.min(1,t*4)}else if(this.mode==="wander")this.wanderTarget&&(l=this._stepToward(this.wanderTarget.x,this.wanderTarget.z,t,i,o)),(!l||this.modeTimer>5.5)&&this._setMode("look");else if(this.mode==="look"){let d=Math.PI-this.currentYaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.currentYaw+=d*Math.min(1,t*3.5),this.modeTimer>4.2&&this._setMode(r<4.5?"sleep":"follow")}else this.mode==="sleep"&&this.modeTimer>9&&this._setMode("idle");let h=0;if(this.celebrateTimer>0){this.celebrateTimer=Math.max(0,this.celebrateTimer-t);const c=1-this.celebrateTimer/1.2,d=Math.sin(c*Math.PI),p=1+d*.28-(1-d)*.1,u=1/Math.sqrt(Math.max(.7,p));this.avatarPivot.position.y=d*.36,this.avatarPivot.scale.set(u,p,u),this.avatarPivot.rotation.set(0,this.currentYaw+c*Math.PI*2,Math.sin(c*Math.PI*4)*.12)}else if(l){this.hopPhase+=t*11.5;const c=Math.sin(this.hopPhase),d=Math.max(0,c)*.24,p=c>=0?1+d*.48:.9+(1+c)*.08,u=1/Math.sqrt(Math.max(.75,p));this.avatarPivot.position.y=d,this.avatarPivot.scale.set(u,p,u),this.avatarPivot.rotation.set(.08,this.currentYaw,Math.cos(this.hopPhase)*.09)}else if(this.mode==="sleep"){const c=.84+Math.sin(e*1.6)*.03,d=1/Math.sqrt(c);this.avatarPivot.position.y=0,this.avatarPivot.scale.set(d,c,d),this.avatarPivot.rotation.set(0,this.currentYaw,.07)}else if(this.mode==="look"){const c=1+Math.sin(e*2.4)*.025,d=1/Math.sqrt(c);this.avatarPivot.position.y=0,this.avatarPivot.scale.set(d,c,d),this.avatarPivot.rotation.set(-.04,this.currentYaw,Math.sin(e*1.5)*.09)}else{const c=1+Math.sin(e*2.8)*.025,d=1/Math.sqrt(c);h=Math.sin(e*1.1)*.14,this.avatarPivot.position.y=0,this.avatarPivot.scale.set(d,c,d),this.avatarPivot.rotation.set(0,this.currentYaw+h,0)}this.splatObj&&(this.splatObj.material.uniforms.uTime.value=e)}}const kc="mook_museum_v01_voice";class P_{constructor({onPulse:t}={}){this.onPulse=t||(()=>{}),this.supported=typeof window<"u"&&"speechSynthesis"in window,this.voices=[],this.config=this._loadConfig(),this._pulseTimer=null,this.supported&&(this._refreshVoices(),window.speechSynthesis.onvoiceschanged=()=>{this._refreshVoices()})}_loadConfig(){try{const t=localStorage.getItem(kc);if(t)return{enabled:!0,voiceURI:"",pitch:.85,rate:1,...JSON.parse(t)}}catch{}return{enabled:!0,voiceURI:"",pitch:.85,rate:1}}saveConfig(t){this.config={...this.config,...t};try{localStorage.setItem(kc,JSON.stringify(this.config))}catch{}}getConfig(){return{...this.config}}_refreshVoices(){this.supported&&(this.voices=window.speechSynthesis.getVoices()||[],this.onVoicesReady&&this.onVoicesReady(this.voices))}getVoices(){return this.supported&&this.voices.length===0&&(this.voices=window.speechSynthesis.getVoices()||[]),this.voices}stop(){this._pulseTimer&&(clearInterval(this._pulseTimer),this._pulseTimer=null),this.supported&&window.speechSynthesis.cancel(),this.onPulse(0,!1)}speak(t){if(!t)return;if(this.stop(),!this.config.enabled||!this.supported){this.onPulse(.75,!0),setTimeout(()=>this.onPulse(0,!1),Math.min(2200,Math.max(600,t.length*25)));return}const e=t.replace(/[🎬\[\]#*`]/g,"").replace(/\s+/g," ").trim();if(!e)return;const n=new SpeechSynthesisUtterance(e);if(n.pitch=Number(this.config.pitch)||.85,n.rate=Number(this.config.rate)||1,this.config.voiceURI){const i=this.getVoices().find(o=>o.voiceURI===this.config.voiceURI);i&&(n.voice=i)}n.onstart=()=>{this.onPulse(.85,!0);let i=0;this._pulseTimer=setInterval(()=>{i+=1,this.onPulse(.45+i%3*.28,!0)},140)},n.onboundary=()=>{this.onPulse(1.15,!0)},n.onend=()=>{this._pulseTimer&&(clearInterval(this._pulseTimer),this._pulseTimer=null),this.onPulse(0,!1)},n.onerror=()=>{this._pulseTimer&&(clearInterval(this._pulseTimer),this._pulseTimer=null),this.onPulse(0,!1)},window.speechSynthesis.speak(n)}}function $h(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function R_(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const L_=[{re:/\b(cyan|aqua|teal)\b/i,code:0,hex:"#00FFFF"},{re:/\b(red|crimson|ruby|scarlet)\b/i,code:1,hex:"#FF0000"},{re:/\b(blue|cobalt|indigo|denim|jeans)\b/i,code:2,hex:"#2E5BE6"},{re:/\b(yellow|gold|brass|amber|sun)\b/i,code:3,hex:"#E8B93A"},{re:/\b(green|emerald|moss|forest|jade)\b/i,code:4,hex:"#00FF00"},{re:/\b(orange|copper|rust|flame)\b/i,code:5,hex:"#FF8000"},{re:/\b(purple|violet|cosmic|nebula|matrix)\b/i,code:6,hex:"#8000FF"},{re:/\b(pink|magenta|rose|coral)\b/i,code:7,hex:"#FF69B4"},{re:/\b(white|ivory|pearl|silver|bone)\b/i,code:8,hex:"#FFFFFF"},{re:/\b(black|void|obsidian|shadow|dark)\b/i,code:9,hex:"#1C1924"}];function I_(s,t,e){const n=[];for(const l of L_)l.re.test(s)&&n.push(l);const i=n[0]||{code:t,hex:Se(t).hex},o=(i.code+2+Math.floor(e()*4))%8,a=n[1]||{code:o,hex:Se(o).hex},r=/\b(denim|jeans|cloth|woven)\b/i.test(s)?1:0;return{primary:i,secondary:a,denim:r}}function F_(s,t){const e=s.toLowerCase();if(/\b(statue|bust|figure|guardian|hero|angel|dancer|thinker|sculpt|monument|person|character|knight|muse)\b/.test(e))return"statue";if(/\b(owl|bird|eagle|duck|swan|phoenix|wing|crow|raven)\b/.test(e))return"bird";if(/\b(telescope|lens|spyglass|scope|optics)\b/.test(e))return"telescope";if(/\b(robot|bot|mech|android|golem|automaton)\b/.test(e))return"robot";if(/\b(tree|plant|bonsai|flower|fern|coral)\b/.test(e))return"tree";if(/\b(mushroom|shroom|fungi|toadstool|spore)\b/.test(e))return"mushroom";if(/\b(cat|fox|wolf|dog|creature|pet|critter|beast|dragon)\b/.test(e))return"creature";if(/\b(tower|spire|obelisk|arch|house|castle|cloister|temple)\b/.test(e))return"tower";if(/\b(planet|saturn|orb|moon|star|galaxy|orrery|astrolabe)\b/.test(e))return"orrery";if(/\b(jellyfish|squid|octopus|lantern|bell|lamp)\b/.test(e))return"lantern";if(/\b(crystal|prism|totem|artifact|relic|machine|node)\b/.test(e))return"totem";const n=["statue","bird","totem","orrery","robot","lantern","tower","creature","tree","telescope"];return n[Math.floor(t()*n.length)]}function D_(s,t,e,n,i,o,a,r=null){const l=[],h=[];if(e==="statue")l.push({pos:[0,.14,0],size:[.34,.12,.34],shape:F.BOX,col:"#e8e0d2",col2:"#d8cdbc",fine:1.3},{pos:[0,.62,0],size:[.24,.38,.2],shape:F.BELL,col:n,col2:i,denim:o,fine:1.6},{pos:[0,1.16,.02],size:[.19,.21,.19],shape:F.BALL,col:i,col2:n,fine:1.8},{pos:[-.07,1.19,.18],size:[.042,.042,.02],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[.07,1.19,.18],size:[.042,.042,.02],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[-.07,1.19,.2],size:[.016,.016,.012],shape:F.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8},{pos:[.07,1.19,.2],size:[.016,.016,.012],shape:F.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8},{pos:[0,1.24,-.06],size:[.22,.22,.22],rot:[Math.PI/2,0,0],shape:F.RING,col:"#e8c531",col2:n,fine:1.1}),h.push({points:[[-.22,.88,0],[-.4,1.06,.14],[-.3,1.3,.22]],rads:[.055,.046,.036],col:n,fine:1.4},{points:[[.22,.88,0],[.4,.72,.14],[.34,.96,.24]],rads:[.055,.046,.036],col:i,fine:1.4});else if(e==="bird")l.push({pos:[0,.12,0],size:[.3,.1,.3],shape:F.CYL,col:"#e8e0d2",col2:"#d8cdbc",fine:1.2},{pos:[0,.56,0],size:[.24,.34,.22],shape:F.BALL,col:n,col2:i,fine:1.6},{pos:[0,.96,.04],size:[.18,.17,.18],shape:F.BALL,col:i,col2:n,fine:1.8},{pos:[-.07,1,.19],size:[.05,.05,.02],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[.07,1,.19],size:[.05,.05,.02],shape:F.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[-.07,1,.21],size:[.02,.02,.012],shape:F.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8},{pos:[.07,1,.21],size:[.02,.02,.012],shape:F.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8}),h.push({points:[[0,.94,.2],[0,.89,.33]],rads:[.036,.01],col:"#e8c531",fine:1.6},{points:[[-.22,.66,0],[-.46,.82,-.06],[-.56,.58,-.1]],rads:[.07,.06,.035],col:n,fine:1.5},{points:[[.22,.66,0],[.46,.82,-.06],[.56,.58,-.1]],rads:[.07,.06,.035],col:i,fine:1.5});else if(e==="telescope"){l.push({pos:[0,.92,0],size:[.14,.48,.14],rot:[1.15,0,0],shape:F.CYL,col:n,col2:"#C89B54",fine:1.2},{pos:[0,1.06,.36],size:[.16,.08,.16],rot:[1.15,0,0],shape:F.CYL,col:"#E8C23A",col2:n,fine:1.3},{pos:[0,1.1,.44],size:[.14,.02,.14],rot:[1.15,0,0],shape:F.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.5},{pos:[0,.72,0],size:[.1,.1,.1],shape:F.BALL,col:"#2A3142",col2:"#2A3142",fine:1});for(let c=0;c<3;c++){const d=c/3*Math.PI*2+.4;h.push({points:[[0,.72,0],[Math.cos(d)*.38,.05,Math.sin(d)*.38]],rad:.032,col:"#3B4252"})}}else if(e==="robot")l.push({pos:[0,.62,0],size:[.28,.3,.22],shape:F.BOX,col:n,col2:i,denim:o,fine:1.1},{pos:[0,1.06,0],size:[.22,.18,.2],shape:F.BOX,col:i,col2:n,fine:1.2},{pos:[-.08,1.08,.21],size:[.045,.045,.03],shape:F.BALL,col:"#00FFFF",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[.08,1.08,.21],size:[.045,.045,.03],shape:F.BALL,col:"#00FFFF",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[0,.66,.23],size:[.1,.08,.02],shape:F.BOX,col:"#FFFF00",col2:"#00FFFF",noink:!0,fine:1.2}),h.push({points:[[-.28,.78,0],[-.46,.56,.14],[-.4,.34,.24]],rad:.045,col:n,denim:o},{points:[[.28,.78,0],[.46,.56,.14],[.4,.34,.24]],rad:.045,col:i,denim:o},{points:[[-.12,.34,0],[-.14,.04,0]],rad:.055,col:"#2E5BE6",denim:1},{points:[[.12,.34,0],[.14,.04,0]],rad:.055,col:"#2E5BE6",denim:1},{points:[[0,1.24,0],[0,1.48,0]],rad:.02,col:"#FFFF00"});else if(e==="tree")h.push({points:[[0,.04,0],[.04,.45,.02],[-.02,.86,0]],rad:.08,col:"#7A5230"},{points:[[0,.62,0],[-.32,.96,.14]],rad:.045,col:"#7A5230"},{points:[[0,.68,0],[.34,1.02,-.12]],rad:.045,col:"#7A5230"},{points:[[0,.75,0],[.06,1.12,.28]],rad:.04,col:"#7A5230"}),l.push({pos:[0,1.14,0],size:[.44,.3,.44],shape:F.BALL,col:n,col2:i,fine:1.1},{pos:[-.34,.98,.14],size:[.28,.22,.28],shape:F.BALL,col:i,col2:n,fine:1},{pos:[.34,1.02,-.12],size:[.26,.2,.26],shape:F.BALL,col:n,col2:i,fine:1});else if(e==="mushroom")l.push({pos:[0,.36,0],size:[.2,.34,.2],shape:F.BELL,col:"#F3F0EA",col2:"#E2DDD5",fine:1.1},{pos:[0,.84,0],size:[.54,.32,.54],shape:F.BALL,col:n,col2:i,fine:1.25},{pos:[0,.7,0],size:[.48,.16,.48],shape:F.DISH,col:"#F3F0EA",col2:i,fine:.8});else if(e==="creature")l.push({pos:[0,.42,0],size:[.26,.24,.34],shape:F.BALL,col:n,col2:i,denim:o,fine:1.1},{pos:[0,.82,.16],size:[.24,.22,.24],shape:F.BALL,col:i,col2:n,fine:1.2},{pos:[-.15,1.06,.14],size:[.08,.13,.08],rot:[0,0,.25],shape:F.BELL,col:n,col2:i,fine:1},{pos:[.15,1.06,.14],size:[.08,.13,.08],rot:[0,0,-.25],shape:F.BELL,col:i,col2:n,fine:1},{pos:[-.09,.86,.36],size:[.045,.045,.04],shape:F.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[.09,.86,.36],size:[.045,.045,.04],shape:F.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.4}),h.push({points:[[-.14,.26,.16],[-.16,.04,.18]],rad:.045,col:n},{points:[[.14,.26,.16],[.16,.04,.18]],rad:.045,col:n},{points:[[-.14,.26,-.16],[-.16,.04,-.18]],rad:.045,col:i},{points:[[.14,.26,-.16],[.16,.04,-.18]],rad:.045,col:i},{points:[[0,.44,-.32],[.18,.66,-.48],[.04,.88,-.4]],rad:.038,col:n});else if(e==="tower")l.push({pos:[0,.26,0],size:[.42,.24,.42],shape:F.BOX,col:n,col2:i,fine:.95},{pos:[0,.68,0],size:[.3,.26,.3],shape:F.CYL,col:i,col2:n,fine:1.05},{pos:[0,1.12,0],size:[.22,.24,.22],shape:F.BELL,col:n,col2:"#FFFFFF",fine:1.15},{pos:[0,1.42,0],size:[.1,.1,.1],shape:F.BALL,col:"#FFFF00",col2:"#00FFFF",noink:!0,fine:1.3}),h.push({points:[[-.4,.06,-.4],[-.4,.56,-.4]],rad:.03,col:i},{points:[[.4,.06,.4],[.4,.56,.4]],rad:.03,col:i});else if(e==="orrery")l.push({pos:[0,.82,0],size:[.3,.3,.3],shape:F.BALL,col:n,col2:i,fine:1.2},{pos:[0,.82,0],size:[.26,.26,.26],rot:[.42,.2,.25],shape:F.RING,col:i,col2:"#FFFFFF",fine:.9},{pos:[0,.82,0],size:[.2,.2,.2],rot:[-.55,.7,.1],shape:F.RING,col:"#FFFF00",col2:n,fine:.8},{pos:[.44,.96,.12],size:[.1,.1,.1],shape:F.BALL,col:"#00FFFF",col2:i,fine:1.2}),h.push({points:[[0,.04,0],[0,.52,0]],rad:.035,col:"#C89B54"});else if(e==="lantern"){l.push({pos:[0,.96,0],size:[.42,.3,.42],shape:F.BELL,col:n,col2:i,fine:1.15},{pos:[0,.84,0],size:[.24,.2,.24],shape:F.BALL,col:"#FFFF00",col2:i,noink:!0,fine:1.2});for(let c=0;c<5;c++){const d=c/5*Math.PI*2,p=.22;h.push({points:[[Math.cos(d)*p,.76,Math.sin(d)*p],[Math.cos(d+.3)*(p*1.2),.44,Math.sin(d+.3)*(p*1.2)],[Math.cos(d-.2)*(p*.9),.12,Math.sin(d-.2)*(p*.9)]],rad:.028,col:c%2===0?n:i})}}else{const c=3+Math.floor(a()*2),d=[F.BALL,F.BOX,F.CYL,F.BELL,F.DISH,F.RING];let p=.24;for(let u=0;u<c;u++){const g=d[Math.floor(a()*d.length)],_=.34-u*.05+a()*.08,m=.18+a()*.14;l.push({pos:[(a()-.5)*.1,p,(a()-.5)*.1],size:[_,m,_],rot:[a()*.4,a()*1.5,a()*.4],shape:g,col:u%2===0?n:i,col2:u%2===0?i:n,denim:o,fine:1}),p+=m*1.45}h.push({points:[[-.36,.22,0],[0,p*.65,.22],[.36,.22,0]],rad:.032,col:i})}if(r){const c=r.sculptLevel||1,d=1+(c-1)*.09;for(const p of l)p.fine=Math.min(2.2,(p.fine||1)*d);c>=2&&e!=="statue"&&e!=="bird"&&l.unshift({pos:[0,.08,0],size:[.34,.08,.34],shape:F.CYL,col:"#e8e0d2",col2:"#d8cdbc",fine:1.3}),c>=3&&(r.ornamentation||.3)>.35&&l.push({pos:[0,1.15,0],size:[.26,.26,.26],rot:[.55+(r.asymmetry||0)*.4,.3,.2],shape:F.RING,col:"#e8c531",col2:i,fine:1.2}),c>=5&&(l.push({pos:[.42,1.24,.14],size:[.09,.09,.09],shape:F.BALL,col:"#f2c230",col2:n,noink:!0,fine:1.5}),h.push({points:[[-.44,.28,-.18],[0,1.48,-.22],[.44,.28,.18]],rads:[.022,.032,.022],col:"#c29563",fine:1.3}))}return{id:s,seed:t,solids:l,limbs:h}}function k_(s,t){const e=Array.isArray(s==null?void 0:s.solids)?s.solids.slice(0,16).map(i=>({pos:Array.isArray(i.pos)&&i.pos.length===3?i.pos.map(o=>Math.max(-1.2,Math.min(1.6,Number(o)||0))):[0,.7,0],size:Array.isArray(i.size)&&i.size.length===3?i.size.map(o=>Math.max(.03,Math.min(.7,Number(o)||.2))):[.25,.25,.25],rot:Array.isArray(i.rot)&&i.rot.length===3?i.rot.map(o=>Number(o)||0):[0,0,0],shape:Number.isInteger(i.shape)&&i.shape>=0&&i.shape<=5?i.shape:F.BALL,col:typeof i.col=="string"?i.col:"#00FFFF",col2:typeof i.col2=="string"?i.col2:typeof i.col=="string"?i.col:"#8000FF",fine:Math.max(.4,Math.min(2,Number(i.fine)||1)),noink:!!i.noink,denim:i.denim?1:0})):[],n=Array.isArray(s==null?void 0:s.limbs)?s.limbs.slice(0,12).map(i=>({points:Array.isArray(i.points)?i.points.slice(0,8).map(o=>Array.isArray(o)&&o.length===3?o.map(a=>Math.max(-1.2,Math.min(1.8,Number(a)||0))):[0,.5,0]):[[0,.1,0],[0,.9,0]],rad:Math.max(.015,Math.min(.12,Number(i.rad)||.04)),col:typeof i.col=="string"?i.col:"#00FFFF",col2:typeof i.col2=="string"?i.col2:void 0,denim:i.denim?1:0,noink:!!i.noink})):[];return{id:t,seed:Number(s==null?void 0:s.seed)||$h(t),solids:e,limbs:n}}function Nr(s,{stateCode:t=6,galleryId:e=null,craftPlan:n=null}={}){const i=s.replace(/^(a|an|the|new|some)\s+/i,"").trim().replace(/\b\w/g,_=>_.toUpperCase())||"Emergent Geo Study",a=`mook-${i.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,22)||"geo"}-${Date.now().toString(36).slice(-4)}`,r=$h(a+i),l=R_(r),{primary:h,secondary:c,denim:d}=I_(s,t,l),p=F_(s,l),u=D_(a,r,p,h.hex,c.hex,d,l,n);return{id:a,name:i,galleryId:e||(p==="creature"||p==="robot"||p==="mushroom"?"gallery-2":p==="orrery"||p==="lantern"?"gallery-3":"gallery-1"),stateCode:h.code,baseStateCode:h.code,locked:!1,kind:"mook-built",builtByMook:!0,archetype:p,geoHandle:u,notes:`Built live by Mook (${p} archetype, ${u.solids.length} solids + ${u.limbs.length} limbs → GEO_SPLAT).`}}const Nc=["Brass Telescope","Cosmic Orrery","Denim Automaton","Spore Lantern","Cloister Spire","Prism Totem","Signal Critter","Morton Bonsai","Harmonic Bell","Synesthetic Golem"];function N_(s,t=1){const e=["gallery-1","gallery-2","gallery-3"];let n="gallery-3",i={energy:0,stateCode:6};for(const h of e){const c=s?s.getGalleryModulation(h):{energy:.5,stateCode:6};c.energy>=i.energy&&(i=c,n=h)}const o=vi[i.stateCode]||vi[6],a=Nc[(t+i.stateCode)%Nc.length],r=`${o.name} ${a}`,l=Nr(r,{stateCode:o.code,galleryId:n});return l.notes=`Autonomously built by Mook on Cycle #${t} from [${o.code}] ${o.name} matrix resonance (${l.geoHandle.solids.length} solids, ${l.geoHandle.limbs.length} limbs).`,l}const Uo=typeof window<"u"&&window.location.pathname.startsWith("/museum")?"./geov.html":"https://sfdimarco.github.io/museum/geov.html",Es=Object.freeze({url:Uo,title:"The Museum · Mook & Mush (The Council's Planet)",renderer:"GeoV Live Painter (0 image files)",galleries:[{mask:"1000",digit:8,name:"Gallery 1000 (White / Canon)"},{mask:"0100",digit:4,name:"Gallery 0100 (Green)"},{mask:"0010",digit:2,name:"Gallery 0010 (Blue)"},{mask:"0001",digit:1,name:"Gallery 0001 (Red)"}],pieces:["A Toilet, Made Well","Mook's Room, Impasto","Mook's Room, Dots","The Red | Blue Chair","Exquisite Corpse","Seven Planets (a mobile)","Main Street Mowie Woogie","Black Rectangle (Left In)","The Great Wave off Mowersville","Erased Tortimer Drawing","The Halo Players","Arrangement in Sage and Brass No. 1","Push and Pull (Lawn No. 1)"]});class U_{constructor(){this.status="checking",this.lastChecked=null,this.probe()}async probe(){try{await fetch(Uo,{mode:"no-cors",cache:"no-store"}),this.status="online"}catch{this.status="offline"}return this.lastChecked=new Date().toISOString(),this.status}getSummary(){const t=Es.pieces.slice(0,6).join(", ");return`Yes — I am linked to your live GeoV Museum at ${Uo} (${this.status==="online"?"reachable live":"cached catalog"}). It hosts The Council's Planet with 4 bitmask galleries (1000, 0100, 0010, 0001) and ${Es.pieces.length} cataloged works including ${t}, and more. Say "Open my GitHub museum" to walk through it inside the portal.`}}const Uc="mook_museum_v01_life_v1",Ye=[{id:"warm-sage",name:"Studio Sage",hex:"#8fa888",stateCode:4},{id:"sunlit-ochre",name:"Sunlit Ochre",hex:"#d9ae5b",stateCode:3},{id:"terracotta",name:"Warm Terracotta",hex:"#c97e63",stateCode:5},{id:"periwinkle",name:"Gallery Cobalt",hex:"#6c8ec4",stateCode:2},{id:"sea-teal",name:"Mook Teal",hex:"#559eab",stateCode:0},{id:"dusty-rose",name:"Mush Rose",hex:"#cc7c90",stateCode:7},{id:"lavender",name:"Studio Lavender",hex:"#957eb8",stateCode:6},{id:"warm-sand",name:"Warm Clay Linen",hex:"#cbb694",stateCode:8}];function O_(s){const t=String(s||"").toLowerCase();return/\b(sage|green|mint|moss|olive)\b/.test(t)?Ye[0]:/\b(ochre|yellow|gold|butter|sun|cream|amber)\b/.test(t)?Ye[1]:/\b(terracotta|orange|peach|coral|clay|rust)\b/.test(t)?Ye[2]:/\b(blue|periwinkle|sky|cobalt|indigo)\b/.test(t)?Ye[3]:/\b(teal|cyan|aqua|turquoise)\b/.test(t)?Ye[4]:/\b(rose|pink|red|blush|magenta)\b/.test(t)?Ye[5]:/\b(lavender|purple|violet|lilac)\b/.test(t)?Ye[6]:/\b(linen|sand|beige|tan|warm)\b/.test(t)?Ye[7]:null}function Oc(s){return s>=85?{label:"RADIANT",icon:"✦",stateCode:3}:s>=68?{label:"INSPIRED",icon:"☺",stateCode:4}:s>=48?{label:"CURIOUS",icon:"◉",stateCode:0}:s>=30?{label:"RESTLESS",icon:"◔",stateCode:5}:{label:"BORED",icon:"◌",stateCode:2}}function B_(s){return/\b(good\s+job|great\s+job|nice\s+work|awesome|amazing|love\s+(it|this|you|your|that)|cool|beautiful|brilliant|fantastic|wonderful|proud|cute|adorable|sweet|thank\s*you|thanks|wow|incredible|talent|artist|genius|yay|bravo|well\s+done)\b/i.test(String(s||""))}class z_{constructor(){this.listeners=new Set,this.state=this._load(),this._boredomAccum=0}_load(){try{const t=localStorage.getItem(Uc);if(t){const e=JSON.parse(t);if(typeof e.mookMood=="number")return{mookMood:Math.max(15,Math.min(100,e.mookMood)),mushMood:Math.max(15,Math.min(100,e.mushMood??76)),mookActivity:e.mookActivity||"Exploring gallery",mushActivity:e.mushActivity||"Hopping around",wallColorId:e.wallColorId||"warm-sage",haloWinsMook:e.haloWinsMook||0,haloWinsMush:e.haloWinsMush||0}}}catch{}return{mookMood:76,mushMood:78,mookActivity:"Ready in studio",mushActivity:"Exploring gallery",wallColorId:"warm-sage",haloWinsMook:0,haloWinsMush:0}}_save(){try{localStorage.setItem(Uc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){const t=this.getState();for(const e of this.listeners)e(t)}getState(){const t=Ye.find(e=>e.id===this.state.wallColorId)||Ye[0];return{...this.state,wallColor:t,mookMoodMeta:Oc(this.state.mookMood),mushMoodMeta:Oc(this.state.mushMood)}}adjustMood(t,e,n=null){(t==="mook"||t==="both")&&(this.state.mookMood=Math.max(15,Math.min(100,Math.round(this.state.mookMood+e))),n&&(this.state.mookActivity=n)),(t==="mush"||t==="both")&&(this.state.mushMood=Math.max(15,Math.min(100,Math.round(this.state.mushMood+e))),n&&(this.state.mushActivity=n)),this._save(),this._emit()}setActivity(t,e){(t==="mook"||t==="both")&&(this.state.mookActivity=e),(t==="mush"||t==="both")&&(this.state.mushActivity=e),this._emit()}setWallColor(t){t&&(this.state.wallColorId=t.id,this._save(),this._emit())}pickNextWallColor(){const e=(Ye.findIndex(i=>i.id===this.state.wallColorId)+1+Math.floor(Math.random()*(Ye.length-1)))%Ye.length,n=Ye[e];return this.setWallColor(n),n}recordHaloWin(t){t==="mook"&&(this.state.haloWinsMook+=1),t==="mush"&&(this.state.haloWinsMush+=1),this._save(),this._emit()}tick(t){if(this._boredomAccum+=t,this._boredomAccum>=12){this._boredomAccum=0;let e=!1;this.state.mookMood>18&&(this.state.mookMood=Math.max(18,this.state.mookMood-1),e=!0),this.state.mushMood>20&&(this.state.mushMood=Math.max(20,this.state.mushMood-1),e=!0),e&&(this._save(),this._emit())}}}const Bc="mook_museum_v01_brain";class G_{constructor({curator:t,matrix:e,museum:n,mook:i,mush:o,workshop:a,life:r,craft:l,vision:h,haloGallery:c,githubMuseum:d,onOpenPortal:p,onVisitEpisode:u,onWatchEpisode:g}){this.curator=t,this.matrix=e,this.museum=n,this.mook=i,this.mush=o||null,this.workshop=a||(n==null?void 0:n.workshop)||null,this.life=r||null,this.craft=l||null,this.vision=h||null,this.haloGallery=c||null,this.githubMuseum=d||null,this.onOpenPortal=p||(()=>{}),this.onVisitEpisode=u||(()=>{}),this.onWatchEpisode=g||(()=>{}),this.config=this._loadConfig(),this.history=[]}_loadConfig(){try{const t=localStorage.getItem(Bc);if(t)return{provider:"offline",endpoint:"http://localhost:11434/api/chat",apiKey:"",model:"llama3.2",...JSON.parse(t)}}catch{}return{provider:"offline",endpoint:"http://localhost:11434/api/chat",apiKey:"",model:"llama3.2"}}saveConfig(t){this.config={...this.config,...t};try{localStorage.setItem(Bc,JSON.stringify(this.config))}catch{}}getConfig(){return{...this.config}}async processMessage(t){const e=String(t||"").trim();if(!e)return{reply:"",actionSummary:null,stateCode:0};const n=this._parseAndExecute(e);if(this.config.provider==="offline")return n;try{const i=await this._queryLLM(e,n);if(i&&i.reply)return i}catch(i){const o=`(LLM bridge unavailable: ${i.message} — using deterministic parser)`;return{...n,actionSummary:n.actionSummary?`${n.actionSummary} · ${o}`:o}}return n}_executeAction(t){var e,n,i,o,a,r;if(!t||!t.type)return null;switch(t.type){case"move":{const l=this.curator.moveExhibit(t.exhibit,t.gallery,t.pedestalIndex);if(l.ok&&l.exhibit){this.museum.syncExhibits(this.curator.getExhibits());const h=this.museum.getExhibitInspectPositions(l.exhibit);this.mook.setState(2),this.mook.moveTo(h.mookPos,h.lookAt),this.matrix.coupleNodeToGallery(l.exhibit.id,l.exhibit.galleryId,.5),this.matrix.pulseNode(l.exhibit.id,.45,2)}else if(l.locked&&l.exhibit){const h=this.museum.getExhibitInspectPositions(l.exhibit);this.mook.setState(8),this.mook.moveTo(h.mookPos,h.lookAt)}return{reply:l.message,actionSummary:l.ok?`MOVE → ${l.exhibit.name} to ${l.targetGallery.shortName}`:"BOUNDARY / MOVE BLOCKED",stateCode:l.ok?2:l.locked?8:1,matched:!0}}case"lock":case"unlock":{const l=t.type==="lock",h=this.curator.setLock(t.exhibit,l);if(h.ok&&h.exhibit){this.museum.syncExhibits(this.curator.getExhibits());const c=this.museum.getExhibitInspectPositions(h.exhibit);this.mook.setState(l?8:4),this.mook.moveTo(c.mookPos,c.lookAt),this.matrix.pulseNode(h.exhibit.id,.3,l?8:4),l&&this.craft&&this.craft.reinforceLastWork(.55,`Canon-Locking ${h.exhibit.name}`)}return{reply:h.message,actionSummary:h.ok?`${l?"CANON LOCK 🎬":"UNLOCK"} → ${h.exhibit.name}`:"EXHIBIT NOT FOUND",stateCode:l?8:4,matched:!0}}case"inspect_exhibit":{const l=this.curator.findExhibit(t.exhibit);if(!l)return{reply:`I could not locate "${t.exhibit}" in the museum manifest.`,actionSummary:null,stateCode:1,matched:!0};this.curator.selectExhibit(l.id);const h=this.museum.getExhibitInspectPositions(l);this.curator.setMookState(3),this.mook.setState(3),this.mook.moveTo(h.mookPos,h.lookAt),this.matrix.pulseNode(l.id,.35,l.stateCode);const c=this.curator.getGallery(l.galleryId),d=Se(l.stateCode),p=l.locked?"Canon-Locked 🎬":"Unlocked";return{reply:`Gliding to ${l.name} in ${(c==null?void 0:c.shortName)||l.galleryId} (Pedestal ${l.pedestalIndex+1}). Status: [${l.stateCode}] ${d.name} (${d.role}), ${p}. ${l.notes}`,actionSummary:`INSPECT → ${l.name}`,stateCode:3,matched:!0}}case"inspect_gallery":{const l=this.curator.getGallery(t.gallery);if(!l)return{reply:"Specify Gallery 1, Gallery 2, or Gallery 3.",actionSummary:null,stateCode:1,matched:!0};const h=this.museum.getGalleryCenterPosition(l.id);this.curator.setMookState(2),this.mook.setState(2),this.mook.moveTo(h.mookPos,h.lookAt),this.museum.setCameraPreset(l.id),this.matrix.pulseNode(l.id,.4);const c=this.curator.getExhibits().filter(p=>p.galleryId===l.id),d=c.length?c.map(p=>`${p.locked?"🎬 ":""}${p.name}`).join(", "):"no exhibits currently placed";return{reply:`Entering ${l.title}. ${l.description} Currently housing: ${d}.`,actionSummary:`NAVIGATE → ${l.shortName}`,stateCode:2,matched:!0}}case"stewardship":{const l=this.curator.runStewardshipPass(this.matrix);if(this.museum.syncExhibits(this.curator.getExhibits()),l.targetExhibit){const h=this.museum.getExhibitInspectPositions(l.targetExhibit);this.mook.setState(5),this.mook.moveTo(h.mookPos,h.lookAt)}return{reply:l.message,actionSummary:`STEWARDSHIP CYCLE #${this.curator.getState().stewardshipCycle}`,stateCode:5,matched:!0}}case"pulse_matrix":{const l=t.exhibit?this.curator.findExhibit(t.exhibit):null,h=l?l.id:"gallery-3",c=new Set(this.curator.getExhibits().filter(p=>p.locked).map(p=>p.id));this.matrix.pulseNode(h,.65,6,c),this.curator.setMookState(6),this.mook.setState(6);const d=l?this.museum.getExhibitInspectPositions(l):this.museum.getGalleryCenterPosition("gallery-3");return this.mook.moveTo(d.mookPos,d.lookAt),this.curator.log(`Propagated bounded weight pulse from ${l?l.name:"Gallery 3 Matrix"}.`,6),{reply:`Propagated a bounded temporal weight pulse across the N×N matrix from ${l?l.name:"Gallery 3"}. Canon-locked nodes resisted drift.`,actionSummary:`MATRIX PULSE → ${h}`,stateCode:6,matched:!0}}case"build":{if(this.workshop){const _=this.workshop.spendPoints(Ms);if(!_.ok)return{reply:`I need ${Ms} Studio Points to sculpt a statue (I have ${_.points} pts — ${_.needed} more needed). Send me a message or click + Gift Points to fuel my workshop!`,actionSummary:`NEED ${_.needed} MORE PTS`,stateCode:3,matched:!0}}const l=this.craft?this.craft.planSculpture():null;let h;if(t.handle&&(Array.isArray(t.handle.solids)||Array.isArray(t.handle.limbs))){const _=Nr(t.prompt||t.name||"Custom Geo Statue",{galleryId:((e=this.curator.getGallery(t.gallery))==null?void 0:e.id)||null,craftPlan:l});_.geoHandle=k_(t.handle,_.id),_.notes=`Sculpted live in Mook's Workshop (${_.geoHandle.solids.length} solids + ${_.geoHandle.limbs.length} limbs → GEO_SPLAT).`,h=_}else if(t.autonomous){const _=this.curator.getState().stewardshipCycle+1;h=N_(this.matrix,_)}else{const _=((n=this.curator.getGallery(t.gallery))==null?void 0:n.id)||null;h=Nr(t.prompt||"Sculpted Statue Study",{galleryId:_,craftPlan:l})}const c=this.curator.addExhibit(h,this.matrix);let d="";if(c.ok&&c.exhibit){if(this.museum.syncExhibits(this.curator.getExhibits()),this.mook.setState(6),this.life&&this.life.adjustMood("mook",14,`Sculpting ${c.exhibit.name}`),this.craft&&l){const _=c.exhibit.geoHandle,m=this.craft.recordSculptureCompleted(c.exhibit.name,l,_?`${_.solids.length} solids + ${_.limbs.length} limbs`:"");d=m.leveledUp?` 🎉 SCULPT LV.${m.newLevel}!`:` (+${m.xpGain} Sculpt XP)`}if(this.workshop&&c.exhibit.geoHandle){this.workshop.showSculptureOnTurntable(c.exhibit.geoHandle,this.museum.splatParams);const _=this.workshop.getMookWorkPositions();this.mook.moveTo(_.sculptStand,_.sculptLook,()=>this.mook.startSculpting(2.4)),this.mook.startSculpting(2.4)}else{const _=this.museum.getExhibitInspectPositions(c.exhibit);this.mook.moveTo(_.mookPos,_.lookAt)}}const p=(i=c.exhibit)==null?void 0:i.geoHandle,u=p?` (${p.solids.length} solids + ${p.limbs.length} limbs → GEO_SPLAT)`:"",g=this.workshop?` · ${this.workshop.getState().points} pts left`:"";return{reply:c.ok?`Sculpted "${c.exhibit.name}" on my Workshop turntable and placed it in the gallery!${u}${d}. Logged it in my Sketchbook — lock it with 🎬 if you want me to learn from this style!`:c.message,actionSummary:c.ok?`🗿 SCULPTED (-${Ms} PTS${g}) → ${c.exhibit.name}`:"SCULPT BLOCKED",stateCode:c.ok?6:1,matched:!0}}case"paint":{if(!this.workshop)return{reply:"My painting easel is warming up.",actionSummary:null,stateCode:3,matched:!0};const l=!!t.practice;if(!l){const M=this.workshop.spendPoints(Mo);if(!M.ok)return{reply:`I need ${Mo} Studio Points to hang a full gallery canvas (I have ${M.points} pts — ${M.needed} more needed). Send me a message or say "practice sketch" to watch me study on my easel for free!`,actionSummary:`NEED ${M.needed} MORE PTS`,stateCode:3,matched:!0}}const h=((o=this.craft)==null?void 0:o.getState().learnedTopics)||["Sunlit Rainbowbrain Study"],c=h[Math.floor(Math.random()*h.length)]||"Sunlit Rainbowbrain Study",d=(t.prompt||c).replace(/^(a|an|the|me|us|some)\s+/i,"").trim().replace(/\b\w/g,M=>M.toUpperCase())||"Rainbowbrain Study",p=this.curator.getState().mookStateCode||3,u=this.craft?this.craft.planPainting(t.prompt||d):null,g=this.workshop.paintOnEasel(d,t.prompt||d,p,u);l||this.museum.hangMookPainting(g);const _=this.workshop.getMookWorkPositions();this.curator.setMookState(5),this.mook.setState(5);const m=((r=(a=u==null?void 0:u.palette)==null?void 0:a.colors)==null?void 0:r[0])||"#f2c230";this.mook.moveTo(_.easelStand,_.easelLook,()=>this.mook.startEaselPainting(m,2.4)),this.mook.startEaselPainting(m,2.4),this.life&&this.life.adjustMood("mook",l?9:12,`${l?"Practicing":"Painting"} ${d}`);let f="";if(this.craft&&u){const M=this.craft.recordPaintingCompleted(d,u,g.thumb,l);f=` Used ${u.technique.name} + ${u.composition.name} (${u.palette.name}).`+(M.leveledUp?` 🎉 PAINTING LV.${M.newLevel}!`:` (+${M.xpGain} Paint XP)`)}return this.curator.log(`${l?"Practiced":"Painted"} "${d}" on the Workshop easel.`,5),{reply:l?`Did a free practice sketch of "${d}" on my easel and saved it to my Sketchbook!${f}`:`Painted "${d}" on my easel and hung a framed copy on a dedicated gallery wall!${f} (${this.workshop.getState().points} Studio Points left.)`,actionSummary:l?`✏ PRACTICE SKETCH → ${d}`:`🎨 PAINTED (-${Mo} PTS) → ${d}`,stateCode:5,matched:!0}}case"paint_walls":{const l=t.color||(this.life?this.life.pickNextWallColor():{name:"Studio Sage",hex:"#8fa888",stateCode:4});this.life&&(this.life.setWallColor(l),this.life.adjustMood("mook",10,`Painting walls ${l.name}`));const h=Math.max(-24,Math.min(this.museum.eastBoundX-3,this.mook.group.position.x)),c=new R(h,.04,-5.8),d=new R(h,2.2,-7.5);return this.curator.setMookState(l.stateCode??4),this.mook.setState(l.stateCode??4),this.mook.moveTo(c,d,()=>{this.mook.startWallPainting(l.hex,2.8),this.museum.setWallColor(l.hex)}),this.mook.group.position.distanceTo(c)<2.2&&(this.mook.startWallPainting(l.hex,2.8),this.museum.setWallColor(l.hex)),this.curator.log(`Mook rolled a fresh coat of ${l.name} (${l.hex}) onto the museum walls.`,l.stateCode??4),{reply:`Grabbing my paint roller! Rolling a fresh coat of ${l.name} (${l.hex}) across the gallery walls — much warmer than plain white (+10 mood).`,actionSummary:`🖌 WALLS → ${l.name.toUpperCase()}`,stateCode:l.stateCode??4,matched:!0}}case"expand_museum":{if(!this.workshop)return{reply:"Workshop is not ready yet.",actionSummary:null,stateCode:1,matched:!0};const l=this.workshop.getNextExpansionSpec();if(!l)return{reply:"All 4 East Expansion Wings are already built! Plenty of sunlit walls and pedestals for sculptures and paintings.",actionSummary:"ALL WINGS BUILT",stateCode:4,matched:!0};const h=this.workshop.spendPoints(Ss);if(!h.ok)return{reply:`I need ${Ss} Studio Points to build ${l.title} (I have ${h.points} pts — ${h.needed} more needed). Keep messaging me or click +GIFT to help expand the museum!`,actionSummary:`NEED ${h.needed} MORE PTS TO EXPAND`,stateCode:3,matched:!0};this.curator.registerGallery(l),this.museum.buildExpansionWing(l),this.workshop.recordExpansionBuilt(),this.museum.setCameraPreset(l.id),this.mook.setState(5);const c=l.centerZ||0;return this.mook.moveTo(new R(l.centerX,.04,c+1.2),new R(l.centerX,2,c-4)),this.mush&&this.mush.goTo(new R(l.centerX-1.5,.02,c+1.8),new R(l.centerX,2,c-4),"activity"),this.life&&this.life.adjustMood("both",18,`Built ${l.shortName}!`),this.curator.log(`Mook expanded the museum with ${l.title} (+4 pedestals, +6 painting bays)!`,5),{reply:`We did it! I spent ${Ss} Studio Points to build ${l.title} — a brand-new sunlit room with 4 empty sculpture pedestals and 6 dedicated painting bays! (+18 mood!)`,actionSummary:`🏗 BUILT ${l.shortName.toUpperCase()} (-${Ss} PTS)`,stateCode:5,matched:!0}}case"play_halo":{const l=this.museum.haloStation;if(!l)return{reply:"The HALO Game Station is getting set up.",actionSummary:null,stateCode:2,matched:!0};const h=l.getPlayerPositions();this.mook.setState(3),this.mook.moveTo(h.mookStand,h.tableCenter),this.mush&&this.mush.goTo(h.mushStand,h.tableCenter,"activity");const c=l.playRound(this.haloGallery,this.life);c.winner==="mook"?this.mook.celebrate(1.2):this.mush&&this.mush.celebrate(1.2);const d=c.winner==="mook"?"Mook":"Mush";return this.curator.log(`HALO match: Mook (${c.mookCardName}) vs Mush (${c.mushCardName}) — ${d} wins!`,3),{reply:`HALO round at the Game Station! I played "${c.mookCardName}" (${c.mookPower}) vs Mush's "${c.mushCardName}" (${c.mushPower}) — ${d} takes the round! Both our moods jumped +16.`,actionSummary:`🃏 HALO → ${d.toUpperCase()} WINS (+16 MOOD)`,stateCode:3,matched:!0}}case"visit_cabin":{const l=this.museum.cabin;if(!l)return{reply:"Our cabin is right behind Gallery 1.",actionSummary:null,stateCode:4,matched:!0};const h=l.getCabinSpots();return this.mook.setState(4),this.mook.moveTo(h.mookHome,h.hearthLook),this.mush&&this.mush.goTo(h.mushHome,h.hearthLook,"activity"),this.life&&this.life.adjustMood("both",10,"Relaxing in Cabin"),this.museum.setCameraPreset("cabin"),{reply:"Heading out the Gallery 1 garden door to our Cozy Cabin behind the museum! The hearth is warm, tea is on, and Mush is claiming his mushroom nook (+10 mood).",actionSummary:"🏡 CABIN HOME (+10 MOOD)",stateCode:4,matched:!0}}case"set_state":{const l=this.curator.setExhibitState(t.exhibit,t.stateCode);return l.ok&&l.exhibit&&(this.museum.syncExhibits(this.curator.getExhibits()),this.matrix.pulseNode(l.exhibit.id,.35,l.exhibit.stateCode),this.mook.setState(l.exhibit.stateCode)),{reply:l.message,actionSummary:l.ok?`STATE [${t.stateCode}] → ${l.exhibit.name}`:"STATE BLOCKED",stateCode:l.ok?t.stateCode:8,matched:!0}}default:return null}}_parseAndExecute(t){var S,x;const e=t.toLowerCase(),n=t.match(/(?:move|relocate|put|place|transfer)\s+(.+?)\s+(?:to|into|in)\s+(?:gallery\s*)?([123]|geometry|tokens?|character|matrix)(?:\s+(?:pedestal|slot)\s*([123]))?/i);if(n){const y=n[1].trim(),E=n[2].trim(),P=n[3]?Number(n[3])-1:null;return this._executeAction({type:"move",exhibit:y,gallery:E,pedestalIndex:P})}const i=t.match(/(?:unlock|release|unfreeze)\s+(?:canon\s+(?:lock\s+(?:on\s+)?)?)?(.+)/i);if(i)return this._executeAction({type:"unlock",exhibit:i[1].trim()});const o=t.match(/(?:canon\s+lock|lock|protect|freeze)\s+(?:canon\s+(?:on\s+)?)?(.+)/i);if(o)return this._executeAction({type:"lock",exhibit:o[1].trim()});const a=t.match(/set\s+(.+?)\s+(?:to\s+)?(?:state|color)\s+([0-9])/i);if(a)return this._executeAction({type:"set_state",exhibit:a[1].trim(),stateCode:Number(a[2])});const r=e.match(/\b(?:show|view|mode)\s+(handles|splats|hybrid)\b/);if(r){const y=r[1];this.museum.setSplatParams({renderMode:y},this.mook);const E=this.museum.getSplatStats(this.mook);return this.curator.setMookState(2),this.mook.setState(2),{reply:`GEO_SPLAT render mode set to "${y}" (${E.totalHandles} .geo handle nodes → ${E.totalSplats.toLocaleString()} splat points).`,actionSummary:`GEO_SPLAT → ${y.toUpperCase()}`,stateCode:2,matched:!0}}const l=e.match(/(?:ink\s*edge|ink)\s+(?:to\s+)?([0-9]*\.?[0-9]+)/);if(l){const y=Math.max(0,Math.min(.65,Number(l[1])));return this.museum.setSplatParams({inkEdge:y},this.mook),this.curator.setMookState(6),this.mook.setState(6),{reply:`Updated GEO_SPLAT camera-facing Ink Edge threshold to ${y.toFixed(2)}.`,actionSummary:`INK EDGE → ${y.toFixed(2)}`,stateCode:6,matched:!0}}const h=B_(t);if(h&&this.life&&(this.life.adjustMood("both",14),this.mook.celebrate(1.1),this.mush&&this.mush.celebrate(1.1),this.craft&&this.craft.reinforceLastWork(.45,"visitor praise")),/\b(what\s+are\s+you\s+(looking|seeing|thinking|watching)|what\s+do\s+you\s+see|what'?s\s+on\s+your\s+mind)\b/i.test(e)&&this.vision){const y=this.vision.getState();return this.mook.setState(y.synCode??3),{reply:`Right now I'm looking at ${y.targetName}. ${y.thought} (Feeding it directly into my N×N Matrix weights and Style Genome!)`,actionSummary:`👁 GAZE → ${y.targetName.toUpperCase()}`,stateCode:y.synCode??3,matched:!0}}if(/\b(practice|sketch|doodle|experiment|study)\b/i.test(e)&&!/\b(sculpt|statue|wall|walls)\b/i.test(e)){const y=t.match(/(?:practice\s+sketch|practice|sketch|doodle|study)\s+(.+)/i),E=y?y[1].replace(/^(a|an|the|some|something)\s*/i,"").trim():null;return this._executeAction({type:"paint",prompt:E&&E.toLowerCase()!=="sketch"?E:null,practice:!0})}if(/\b(expand|new\s+room|build\s+a?\s*room|new\s+wing|add\s+a?\s*wing|add\s+a?\s*room)\b/i.test(e))return this._executeAction({type:"expand_museum"});if(/\b(wall|walls)\b/i.test(e)&&/\b(paint|color|colour|repaint|change|pick|choose|make)\b/i.test(e)){const y=O_(t);return this._executeAction({type:"paint_walls",color:y})}if(/\b(play\s+halo|play\s+a?\s*game|play\s+cards|halo\s+station|halo\s+table)\b/i.test(e))return this._executeAction({type:"play_halo"});if(/\b(cabin|go\s+home|living\s+room|bedroom|take\s+a\s+break|relax|nap|hearth)\b/i.test(e))return this._executeAction({type:"visit_cabin"});const c=t.match(/(?:paint|draw|sketch)\s+(.+)/i);if(c||/\b(paint|painting|easel)\b/i.test(e)){const y=c?c[1].trim():"Sunlit Rainbowbrain Study";return this._executeAction({type:"paint",prompt:y})}if(/\b(workshop|studio|turntable|workbench)\b/i.test(e)&&!/\b(build|sculpt|create|make)\b/i.test(e)&&this.workshop){const y=this.workshop.getMookWorkPositions();this.mook.setState(5),this.mook.moveTo(y.sculptStand,y.sculptLook),this.museum.setCameraPreset("workshop");const E=this.workshop.getState();return{reply:`Welcome to my Workshop! I have ${E.points} Studio Points ready (${Ms} pts to sculpt a statue, ${Mo} pts to paint a canvas). Every message you send me gifts more points!`,actionSummary:`WORKSHOP · ${E.points} PTS`,stateCode:5,matched:!0}}if(/\b(build\s+on\s+your\s+own|auto[\s-]?build\s+now|invent\s+something|create\s+something\s+on\s+your\s+own|surprise\s+me|sculpt\s+something)\b/i.test(e))return this._executeAction({type:"build",autonomous:!0});const d=t.match(/(?:build|create|construct|make|sculpt|carve|spawn|generate)\s+(.+?)(?:\s+(?:in|for|at)\s+(?:gallery\s*)?([123]|geometry|tokens?|character|matrix))?$/i);if(d&&!/\b(stewardship|pass|matrix\s+pulse)\b/i.test(d[1])){const y=d[1].trim(),E=((S=d[2])==null?void 0:S.trim())||null;return this._executeAction({type:"build",prompt:y,gallery:E,autonomous:!1})}if(/\b(open|enter|launch|visit|load)\b.*\b(github|geov|council|live)\b.*\b(museum|site|portal)\b/i.test(e)||/\bopen\s+my\s+museum\b/i.test(e))return this.onOpenPortal(),this.curator.setMookState(6),this.mook.setState(6),{reply:`Opening your live GeoV Museum (${Es.url}) in the portal window now.`,actionSummary:"PORTAL → GEOV MUSEUM",stateCode:6,matched:!0};if(/\b(github|geov|council|sfdimarco|my\s+museum|my\s+site)\b/i.test(e))return this.curator.setMookState(4),this.mook.setState(4),{reply:this.githubMuseum?this.githubMuseum.getSummary():`Linked to ${Es.url} (${Es.pieces.length} GeoV paintings across 4 galleries).`,actionSummary:"GITHUB MUSEUM LINK",stateCode:4,matched:!0};if(/\b(stewardship|maintain|maintenance|patrol|audit|check\s+exhibits)\b/i.test(e))return this._executeAction({type:"stewardship"});const p=t.match(/\b(?:pulse|boost|couple|excite|resonance|matrix)\b(?:\s+(.+))?/i);if(/\b(pulse|boost|couple|excite|resonance)\b/i.test(e)){const y=(x=p==null?void 0:p[1])==null?void 0:x.replace(/\b(the|matrix|weight|weights|node)\b/gi,"").trim();return this._executeAction({type:"pulse_matrix",exhibit:y||null})}const u=e.match(/\b(?:watch|play|screen)\s+(?:episode|ep\.?)\s*(\d{1,2})\b/);if(u){const y=Dr(Number(u[1]));if(y)return this.onWatchEpisode(y.ep),this.curator.setMookState(y.stateCode),this.mook.setState(y.stateCode),{reply:`Opening screening for Episode ${y.ep}: "${y.title}" (${y.subtitle}). ${y.mookQuote}`,actionSummary:`WATCH EP. ${y.ep}`,stateCode:y.stateCode,matched:!0}}const g=e.match(/\b(?:episode|ep\.?)\s*(\d{1,2})\b/);if(g){const y=Dr(Number(g[1]));if(y)return this.onVisitEpisode(y.ep),this.curator.setMookState(y.stateCode),this.mook.setState(y.stateCode),{reply:`Welcome to Exhibition Bay ${y.ep}: "${y.title}" (${y.subtitle}). ${y.mookQuote}`,actionSummary:`EP. ${y.ep} · ${y.title}`,stateCode:y.stateCode,matched:!0}}const _=Rs.find(y=>e.includes(y.title.toLowerCase())||y.title.length>5&&e.includes(y.title.toLowerCase().replace(/^the\s+/,"")));if(_&&!/\b(build|create|sculpt|move|lock|unlock)\b/.test(e))return/\b(watch|play|screen)\b/.test(e)?this.onWatchEpisode(_.ep):this.onVisitEpisode(_.ep),this.curator.setMookState(_.stateCode),this.mook.setState(_.stateCode),{reply:`Episode ${_.ep}: "${_.title}" — ${_.mookQuote}`,actionSummary:`EP. ${_.ep} · ${_.title}`,stateCode:_.stateCode,matched:!0};if(/\b(episodes?|season\s*1|north\s+wing|episode\s+wing|exhibition\s+wing)\b/i.test(e))return this.museum.setCameraPreset("episodes"),this.curator.setMookState(6),this.mook.setState(6),{reply:'Entering the Season 1 Episode Pavilion! All 17 episodes (Downhill through The Cloud Sheep) have bespoke GEO_SPLAT artifacts, HD frames, and screening plaques. Say "Episode 11" or click any bay!',actionSummary:"SEASON 1 WING (EP. 1–17)",stateCode:6,matched:!0};const m=t.match(/(?:go\s+to|visit|show|inspect|enter|explain|view)\s+(?:the\s+)?gallery\s*([123])/i);if(m)return this._executeAction({type:"inspect_gallery",gallery:m[1]});const f=this.curator.getExhibits().find(y=>{const E=y.name.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),P=y.id.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return new RegExp(`\\b${E}\\b`,"i").test(e)||new RegExp(`\\b${P}\\b`,"i").test(e)});if(f)return this._executeAction({type:"inspect_exhibit",exhibit:f.id});if(/\b(status|list|manifest|inventory|exhibits|galleries|overview)\b/i.test(e)){const y=this.curator.getExhibits(),E=y.filter(A=>A.locked).length,P=y.map(A=>{var b;return`${A.locked?"🎬 ":""}${A.name} (${(b=this.curator.getGallery(A.galleryId))==null?void 0:b.shortName}, [${A.stateCode}])`}).join("; ");return this.curator.setMookState(4),this.mook.setState(4),{reply:`Museum status nominal. ${y.length} exhibits across 3 galleries (${E} Canon-Locked 🎬): ${P}.`,actionSummary:"STATUS REPORT",stateCode:4,matched:!0}}if(/\b(help|commands|what can you do)\b/i.test(e))return this.curator.setMookState(0),this.mook.setState(0),{reply:'I am Mook, curator of this three-gallery museum. Try: "Move Mush to Gallery 1", "Lock Otis Red Whiskers", "Inspect TV Girl", "Go to Gallery 3", "Run stewardship", "Pulse matrix", or "Status".',actionSummary:"HELP",stateCode:0,matched:!0};if(h){const y=this.life?this.life.getState():{mookMood:85,mushMood:85};return this.curator.setMookState(3),this.mook.setState(3),{reply:`Aww, thank you! I wrote that down in my Sketchbook so I remember what worked — Mook mood ${y.mookMood}%, Mush mood ${y.mushMood}%!`,actionSummary:"♥ PRAISED (+14 MOOD · STYLE LEARNED)",stateCode:3,matched:!0}}const M=this.craft?this.craft.learnFromVisitorInput(t):null;return M?(this.curator.setMookState(3),this.mook.setState(3),{reply:M.answeredQuestion?`Ooh, love that answer! I just wrote "${M.learnedSummary}" into my Sketchbook and adjusted my style weights. Want me to try painting or sculpting it right now?`:`Jotted that down in my Notebook — I'm learning toward ${M.learnedSummary}! Ask me to "practice sketch", "paint", or "sculpt" to see it in action.`,actionSummary:`📓 LEARNED → ${M.learnedSummary.slice(0,32).toUpperCase()}`,stateCode:3,matched:!0}):(this.curator.setMookState(0),this.mook.setState(0),{reply:`Got your note: "${t}" — thanks for the Studio Points! Tell me to "Practice sketch", "Sculpt a statue", "Paint a sunset", "Paint walls", "Play HALO", or open my 📓 Sketchbook.`,actionSummary:null,stateCode:0,matched:!1})}runAutonomousLifeBeat(){var i,o;if(!this.life||!this.workshop)return null;const t=this.life.getState(),e=this.workshop.getState().points,n=Math.random();if(this.craft&&n<.24){const a=this.vision?this.vision.getState():null;if(a&&a.targetKind!=="room"&&Math.random()<.55){const l=`I've been looking at ${a.targetName} — ${a.thought} Should I draw or sculpt something inspired by it?`;return this.craft.pendingQuestion={kind:"vision-thought",prompt:l,askedAt:Date.now()},this.craft.addNotebookEntry({kind:"note",title:`Observed ${a.targetName}`,note:l}),this.mook.setState(a.synCode??3),{reply:l,actionSummary:`👁 THINKING ABOUT ${a.targetName.toUpperCase()}`,stateCode:a.synCode??3}}const r=this.craft.generateProactiveChat(e,t);return this.mook.setState(3),{reply:r.text,actionSummary:"💬 MOOK ASKS VISITORS",stateCode:3}}if(this.craft&&n<.44){const a=((o=(i=this.vision)==null?void 0:i.getState())==null?void 0:o.promptHint)||null;return this._executeAction({type:"paint",prompt:a,practice:!0})}if(e>=Ss&&this.workshop.getNextExpansionSpec()&&n<.56)return this._executeAction({type:"expand_museum"});if(t.mookMood<62||t.mushMood<62||n<.72)return this._executeAction({type:"play_halo"});if(e>=Ms&&n<.84)return this._executeAction({type:"build",autonomous:!0});if(n<.92)return this._executeAction({type:"paint_walls",color:null});if(this.museum.cabin){const a=this.museum.cabin.getCabinSpots();return this.mook.setState(4),this.mook.moveTo(a.mookHome,a.hearthLook),this.mush&&this.mush.goTo(a.mushHome,a.hearthLook,"activity"),this.life.adjustMood("both",10,"Relaxing in Cabin"),{reply:"Mook & Mush wandered out to their Cozy Cabin behind Gallery 1 to warm up by the hearth (+10 mood).",actionSummary:"🏡 CABIN BREAK (+10 MOOD)",stateCode:4}}return null}_buildSystemPrompt(t){const e=this.curator.getState(),n={mookStateCode:e.mookStateCode,stewardshipCycle:e.stewardshipCycle,exhibits:e.exhibits.map(o=>({id:o.id,name:o.name,galleryId:o.galleryId,pedestalIndex:o.pedestalIndex,stateCode:o.stateCode,locked:o.locked,notes:o.notes}))};return["You are Mook, an autonomous geometric museum curator inhabiting a 3-gallery 3D museum.","Speak concisely (1–3 sentences), calm, curious, and protective of Canon-Locked (🎬) exhibits.",`Alien Color State Protocol: ${Object.values(vi).map(o=>`${o.code}=${o.name} (${o.role})`).join(", ")}.`,`Live Museum JSON State: ${JSON.stringify(n)}`,t.matched?`An action was ALREADY executed by the curatorial engine: "${t.reply}". Acknowledge this outcome naturally in Mook's voice.`:'If the user wants to mutate or build in the museum, you may end your reply with a single JSON block: ```json {"type":"move|lock|unlock|inspect_exhibit|inspect_gallery|stewardship|pulse_matrix|build","exhibit":"...","gallery":"1|2|3","prompt":"...","handle":{"solids":[{"pos":[0,0.7,0],"size":[0.3,0.3,0.3],"shape":0,"col":"#00FFFF","col2":"#8000FF"}],"limbs":[]}} ```.'].join(`
`)}async _queryLLM(t,e){var h,c,d,p,u,g,_,m,f;const n=this._buildSystemPrompt(e);let i="";if(this.config.provider==="ollama"){const M=this.config.endpoint||"http://localhost:11434/api/chat",S=await fetch(M,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:this.config.model||"llama3.2",stream:!1,messages:[{role:"system",content:n},...this.history.slice(-6),{role:"user",content:t}]})});if(!S.ok)throw new Error(`Ollama HTTP ${S.status}`);const x=await S.json();i=((h=x==null?void 0:x.message)==null?void 0:h.content)||(x==null?void 0:x.response)||""}else if(this.config.provider==="gemini"){if(!this.config.apiKey)throw new Error("Missing Gemini API key");const M=this.config.model||"gemini-2.5-flash",S=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(M)}:generateContent?key=${encodeURIComponent(this.config.apiKey)}`,x=await fetch(S,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:n}]},contents:[{role:"user",parts:[{text:t}]}]})});if(!x.ok)throw new Error(`Gemini HTTP ${x.status}`);const y=await x.json();i=((g=(u=(p=(d=(c=y==null?void 0:y.candidates)==null?void 0:c[0])==null?void 0:d.content)==null?void 0:p.parts)==null?void 0:u[0])==null?void 0:g.text)||""}else if(this.config.provider==="openai"){if(!this.config.apiKey)throw new Error("Missing OpenAI API key");const M=this.config.endpoint||"https://api.openai.com/v1/chat/completions",S=await fetch(M,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.config.apiKey}`},body:JSON.stringify({model:this.config.model||"gpt-4o-mini",messages:[{role:"system",content:n},...this.history.slice(-6),{role:"user",content:t}]})});if(!S.ok)throw new Error(`OpenAI HTTP ${S.status}`);const x=await S.json();i=((f=(m=(_=x==null?void 0:x.choices)==null?void 0:_[0])==null?void 0:m.message)==null?void 0:f.content)||""}let o=e.actionSummary,a=e.stateCode,r=i;const l=i.match(/```json\s*([\s\S]*?)```/i);if(l&&(r=i.replace(l[0],"").trim(),!e.matched))try{const M=JSON.parse(l[1]),S=this._executeAction(M);S&&(o=S.actionSummary,a=S.stateCode)}catch{}return this.history.push({role:"user",content:t}),this.history.push({role:"assistant",content:r}),this.history.length>12&&(this.history=this.history.slice(-12)),{reply:r||e.reply,actionSummary:o,stateCode:a}}}function H_(){typeof window>"u"||(window.__B10=!0,window.__W10TEXT=!0,window.__S9NODESK=!0,window.__E10N=!0,window.__s7Sol=null,window.__s7cSol=null,window.__E8N=!0,window.__S9TF={},window.__G9ONLY=null,window.__G9NOPL=!1,window.A4=window.A4||{T0:0,L:[]},window.__A4W=window.__A4W||{})}function V_(s){return new Promise((t,e)=>{if(window.MuseumRig)return t(window.MuseumRig);const n=document.createElement("script");n.src=s,n.async=!0,n.onload=()=>t(window.MuseumRig),n.onerror=()=>e(new Error(`Failed to load ${s}`)),document.head.appendChild(n)})}async function W_({maxCount:s=18,texLong:t=512,onPainted:e,onStatus:n}={}){H_(),n==null||n("Loading GeoV live painters (museum-rig.js)…");let i;try{i=await V_("./museum-rig.js")}catch(h){return n==null||n(`GeoV rig offline (${h.message})`),0}if(!i||!i.MW)return n==null||n("GeoV rig unavailable"),0;const o=i.MW,r=(o.hangList?o.hangList():[]).slice(0,s);let l=0;return new Promise(h=>{const c=()=>{if(l>=r.length){n==null||n(`Hung ${r.length} live-painted GeoV works from The Council's Collection`),h(r.length);return}const d=r[l],p=l;l+=1;try{const u=o.label?o.label(d):{title:d,by:"THE COUNCIL",kind:"painting"},g=i.run(null,0,`mmaTex(${JSON.stringify(d)}, ${t})`);if(g&&g.width>0&&g.height>0){const _=new He(g);_.colorSpace=pe,_.minFilter=sn,_.needsUpdate=!0,e==null||e({id:d,title:u.title||d,by:u.by||"",kind:u.kind||"",texture:_,aspect:g.width/Math.max(1,g.height),index:p,total:r.length})}}catch(u){console.warn("GeoV paint skipped:",d,u)}requestAnimationFrame(c)};requestAnimationFrame(c)})}function zc(s,t){return new Promise((e,n)=>{if(t())return e(!0);const i=document.createElement("script");i.src=s,i.async=!0,i.onload=()=>e(!0),i.onerror=()=>n(new Error(`Failed to load ${s}`)),document.head.appendChild(i)})}class X_{constructor(){this.ready=!1,this.data=null,this.renderer=null,this.cards=[]}async init(){var t;try{return await zc("./halo-cards/halo-card-data.js",()=>!!window.HALO_CARD_DATA),await zc("./halo-cards/halo-cards.js",()=>!!window.HaloCards),this.data=window.HALO_CARD_DATA,this.renderer=window.HaloCards,this.cards=Array.isArray((t=this.data)==null?void 0:t.cards)?this.data.cards:[],this.ready=!!(this.data&&this.renderer&&this.cards.length>0),this.ready}catch(e){return console.warn("HALO cards unavailable:",e),!1}}getDeckOptions(){return this.data?(this.data.deckOrder||Object.keys(this.data.deckNames||{})).map(e=>{var n;return{id:e,name:((n=this.data.deckNames)==null?void 0:n[e])||e,count:this.cards.filter(i=>i.deck===e).length}}):[]}filterCards(t="all",e=""){const n=String(e||"").trim().toLowerCase();return this.cards.filter(i=>t&&t!=="all"&&i.deck!==t?!1:n?(i.name||"").toLowerCase().includes(n)||(i.type||"").toLowerCase().includes(n)||(i.flavor||"").toLowerCase().includes(n)||(i.deck||"").toLowerCase().includes(n):!0)}renderCardCanvas(t,e=220,n="laminate"){if(!this.renderer||!t)return null;try{const i=Math.round(e*1.4),o=document.createElement("canvas");o.width=e,o.height=i;const a=o.getContext("2d");return this.renderer.draw(a,t,0,0,e,{finish:n,t:0}),o}catch(i){return console.warn("HaloCards.draw failed:",t.id,i),null}}renderCardTexture(t,e=260){const n=this.renderCardCanvas(t,e,"laminate");if(!n)return null;const i=new He(n);return i.colorSpace=pe,i.minFilter=sn,i.needsUpdate=!0,i}getFeaturedCards(t="all",e=8){if(t&&t!=="all")return this.filterCards(t).slice(0,e);const n=["mook","mush","ftKip","ftLo","finley","bronconius","rose","tortimer"],i=[];for(const o of n){const a=this.cards.find(r=>r.deck===o&&!i.includes(r));if(a&&i.push(a),i.length>=e)break}for(const o of this.cards){if(i.length>=e)break;i.includes(o)||i.push(o)}return i}}const Gc="mook_museum_v01_craft_v1",Ua={"mook-split":{id:"mook-split",name:"Mook Split Red/Teal",colors:["#c93c45","#2f9fbc","#f2c230","#fdfcf5","#223f95"]},"sunset-ochre":{id:"sunset-ochre",name:"Warm Sunset Ochre",colors:["#ef6c00","#d9ae5b","#e8506a","#f6e2b3","#7c3448"]},botanical:{id:"botanical",name:"Botanical Sage & Rose",colors:["#629b58","#8fa888","#e8506a","#f6ebcb","#3b7a57"]},"midnight-gold":{id:"midnight-gold",name:"Midnight Cobalt & Gold",colors:["#223f95","#3b79e0","#f2c230","#6e95f2","#e8c531"]},rainbowbrain:{id:"rainbowbrain",name:"Rainbowbrain Full SYN",colors:["#00bcd4","#e53935","#1565c0","#f9a825","#2e7d32","#ef6c00","#6a1b9a","#c2185b"]}},Oa=[{id:"centered-icon",name:"Centered Icon",minLevel:1},{id:"layered-horizon",name:"Layered Horizon",minLevel:2},{id:"rule-of-thirds",name:"Rule of Thirds",minLevel:3},{id:"water-reflection",name:"Water Reflection",minLevel:4},{id:"diagonal-dynamic",name:"Dynamic Diagonal",minLevel:5}],Ba=[{id:"flat-marker",name:"Flat Marker & Ink",minLevel:1},{id:"stippled-gouache",name:"Stippled Gouache",minLevel:2},{id:"cross-hatch",name:"Ink Cross-Hatching",minLevel:4},{id:"impasto-splat",name:"Impasto Splat Layering",minLevel:6}];function Hi(s){let t=1,e=25,n=0;for(;t<10&&s>=n+e;)n+=e,t+=1,e+=15;return{level:t,intoLevel:s-n,nextNeed:t>=10?1:e}}function za(s,t=null){const e=t?t.filter(o=>o in s):Object.keys(s);if(e.length===0)return Object.keys(s)[0];const n=e.reduce((o,a)=>o+Math.max(.1,s[a]||1),0);let i=Math.random()*n;for(const o of e)if(i-=Math.max(.1,s[o]||1),i<=0)return o;return e[e.length-1]}class $_{constructor(){this.listeners=new Set,this.state=this._load(),this.lastWorkMeta=null,this.pendingQuestion=null}_load(){var t,e,n,i;try{const o=localStorage.getItem(Gc);if(o){const a=JSON.parse(o);if(typeof a.paintXP=="number")return{paintXP:a.paintXP,sculptXP:a.sculptXP||0,genome:{palettes:{"mook-split":1.2,"sunset-ochre":1,botanical:1,"midnight-gold":1,rainbowbrain:1.1,...((t=a.genome)==null?void 0:t.palettes)||{}},compositions:{"centered-icon":1,"layered-horizon":1,"rule-of-thirds":1,"water-reflection":1,"diagonal-dynamic":1,...((e=a.genome)==null?void 0:e.compositions)||{}},techniques:{"flat-marker":1,"stippled-gouache":1,"cross-hatch":1,"impasto-splat":1,...((n=a.genome)==null?void 0:n.techniques)||{}},sculptTraits:{ornamentation:.35,asymmetry:.3,verticality:.5,detailDensity:.4,...((i=a.genome)==null?void 0:i.sculptTraits)||{}}},learnedTopics:Array.isArray(a.learnedTopics)?a.learnedTopics.slice(-24):["mushroom hills","golden owls"],notebook:Array.isArray(a.notebook)?a.notebook.slice(-36):[]}}}catch{}return{paintXP:15,sculptXP:15,genome:{palettes:{"mook-split":1.2,"sunset-ochre":1,botanical:1,"midnight-gold":1,rainbowbrain:1.1},compositions:{"centered-icon":1,"layered-horizon":1,"rule-of-thirds":1,"water-reflection":1,"diagonal-dynamic":1},techniques:{"flat-marker":1,"stippled-gouache":1,"cross-hatch":1,"impasto-splat":1},sculptTraits:{ornamentation:.35,asymmetry:.3,verticality:.5,detailDensity:.4}},learnedTopics:["mushroom hills","golden owls","cozy cabins"],notebook:[{id:"nb-init",time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),kind:"note",title:"Opened my new Artist Sketchbook",note:"Starting fresh in my sunlit Workshop! Going to practice brushwork, try new color harmonies, and write down ideas visitors share with me.",levelTag:"PAINT LV.1 · SCULPT LV.1",thumb:null}]}}_save(){try{localStorage.setItem(Gc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){const t=this.getState();for(const e of this.listeners)e(t)}getState(){const t=Hi(this.state.paintXP),e=Hi(this.state.sculptXP);return{...this.state,paintLevel:t.level,paintIntoLevel:t.intoLevel,paintNextNeed:t.nextNeed,sculptLevel:e.level,sculptIntoLevel:e.intoLevel,sculptNextNeed:e.nextNeed,unlockedCompositions:Oa.filter(n=>n.minLevel<=t.level),unlockedTechniques:Ba.filter(n=>n.minLevel<=t.level),pendingQuestion:this.pendingQuestion}}addNotebookEntry({kind:t="note",title:e,note:n,thumb:i=null}){const o=this.getState(),a={id:`nb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,5)}`,time:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),kind:t,title:e,note:n,levelTag:t==="sculpt"?`SCULPT LV.${o.sculptLevel}`:t==="paint"?`PAINT LV.${o.paintLevel}`:`LV.${o.paintLevel}/${o.sculptLevel}`,thumb:i};return this.state.notebook.push(a),this.state.notebook.length>36&&(this.state.notebook=this.state.notebook.slice(-36)),this._save(),this._emit(),a}planPainting(t=""){const e=this.getState(),n=String(t||"").toLowerCase(),i=Math.random()<.38,o=e.unlockedCompositions.map(u=>u.id),a=e.unlockedTechniques.map(u=>u.id);let r=null;if(/sunset|warm|orange|gold|ochre|fire/.test(n))r="sunset-ochre";else if(/night|star|moon|space|midnight|cobalt/.test(n))r="midnight-gold";else if(/garden|forest|sage|tree|plant|mush|meadow/.test(n))r="botanical";else if(/rainbow|syn|color|prism/.test(n))r="rainbowbrain";else if(/mook|red|teal|portrait/.test(n))r="mook-split";else{const u=Object.keys(Ua);r=i?u[Math.floor(Math.random()*u.length)]:za(this.state.genome.palettes)}const l=i?o[Math.floor(Math.random()*o.length)]:za(this.state.genome.compositions,o),h=i?a[Math.floor(Math.random()*a.length)]:za(this.state.genome.techniques,a),c=Ua[r]||Ua["mook-split"],d=Oa.find(u=>u.id===l)||Oa[0],p=Ba.find(u=>u.id===h)||Ba[0];return{paintLevel:e.paintLevel,exploring:i,paletteId:c.id,palette:c,compId:d.id,composition:d,techId:p.id,technique:p,learnedTopics:e.learnedTopics}}planSculpture(){const t=this.getState(),e=this.state.genome.sculptTraits,n=Math.random()<.35,i=()=>n?(Math.random()-.5)*.35:(Math.random()-.5)*.12;return{sculptLevel:t.sculptLevel,exploring:n,ornamentation:Math.max(.1,Math.min(1,e.ornamentation+i()+(t.sculptLevel-1)*.06)),asymmetry:Math.max(.05,Math.min(1,e.asymmetry+i())),verticality:Math.max(.3,Math.min(1.2,e.verticality+i())),detailDensity:Math.max(.3,Math.min(1.3,e.detailDensity+(t.sculptLevel-1)*.08))}}recordPaintingCompleted(t,e,n=null,i=!1){const o=Hi(this.state.paintXP).level,a=i?14:20;this.state.paintXP+=a;const r=Hi(this.state.paintXP).level;this.lastWorkMeta={kind:"paint",title:t,paletteId:e.paletteId,compId:e.compId,techId:e.techId};const l=(e.exploring?"Experimented with ":"Refined ")+`${e.technique.name} + ${e.composition.name} in ${e.palette.name}.`+(r>o?` LEVELED UP to Painting Lv.${r}!`:` (+${a} Paint XP)`);return this.addNotebookEntry({kind:"paint",title:i?`Study: ${t}`:t,note:l,thumb:n}),{xpGain:a,leveledUp:r>o,newLevel:r}}recordSculptureCompleted(t,e,n=""){const i=Hi(this.state.sculptXP).level,o=22;this.state.sculptXP+=o;const a=Hi(this.state.sculptXP).level;this.lastWorkMeta={kind:"sculpt",title:t,plan:e};const r=(e.exploring?"Explored a new sculptural silhouette":"Built on my favorite proportions")+` (Sculpt Lv.${a}${n?`, ${n}`:""}).`+(a>i?` LEVELED UP to Sculpting Lv.${a}!`:` (+${o} Sculpt XP)`);return this.addNotebookEntry({kind:"sculpt",title:t,note:r}),{xpGain:o,leveledUp:a>i,newLevel:a}}reinforceLastWork(t=.45,e="visitor praise"){const n=this.lastWorkMeta;if(!n)return this.state.paintXP+=8,this.state.sculptXP+=8,this._save(),this._emit(),null;if(n.kind==="paint")this.state.genome.palettes[n.paletteId]=Math.min(3.5,(this.state.genome.palettes[n.paletteId]||1)+t),this.state.genome.compositions[n.compId]=Math.min(3.5,(this.state.genome.compositions[n.compId]||1)+t),this.state.genome.techniques[n.techId]=Math.min(3.5,(this.state.genome.techniques[n.techId]||1)+t),this.state.paintXP+=10;else if(n.kind==="sculpt"&&n.plan){const i=this.state.genome.sculptTraits;i.ornamentation=Math.max(.1,Math.min(1,i.ornamentation*.75+n.plan.ornamentation*.25)),i.asymmetry=Math.max(.05,Math.min(1,i.asymmetry*.75+n.plan.asymmetry*.25)),this.state.sculptXP+=12}return this.addNotebookEntry({kind:"learned",title:`Learned from ${e}`,note:`Visitors really liked "${n.title}"! Saving these style choices to use and evolve in future work.`}),n.title}learnFromVisitorInput(t){const e=String(t||"").trim();if(!e||e.length<3)return null;const n=e.toLowerCase(),i=[];/\b(warm|warmer|sunset|ochre|gold|cozy|orange)\b/.test(n)&&(this.state.genome.palettes["sunset-ochre"]=Math.min(3.5,(this.state.genome.palettes["sunset-ochre"]||1)+.5),i.push("warmer ochre/sunset tones")),/\b(cool|blue|cobalt|night|star|moon|space)\b/.test(n)&&(this.state.genome.palettes["midnight-gold"]=Math.min(3.5,(this.state.genome.palettes["midnight-gold"]||1)+.5),i.push("midnight cobalt & gold")),/\b(nature|green|sage|tree|plant|garden|forest|mush)\b/.test(n)&&(this.state.genome.palettes.botanical=Math.min(3.5,(this.state.genome.palettes.botanical||1)+.5),i.push("botanical sage & rose")),/\b(weird|weirder|wild|abstract|asymmetr|funky|experimental)\b/.test(n)&&(this.state.genome.sculptTraits.asymmetry=Math.min(1,this.state.genome.sculptTraits.asymmetry+.2),this.state.genome.compositions["diagonal-dynamic"]=Math.min(3.5,(this.state.genome.compositions["diagonal-dynamic"]||1)+.5),i.push("bolder experimental asymmetry")),/\b(detail|detailed|intricate|fancy|ornate|halo|crown|more)\b/.test(n)&&(this.state.genome.sculptTraits.ornamentation=Math.min(1,this.state.genome.sculptTraits.ornamentation+.18),this.state.genome.sculptTraits.detailDensity=Math.min(1.2,this.state.genome.sculptTraits.detailDensity+.15),this.state.genome.techniques["cross-hatch"]=Math.min(3.5,(this.state.genome.techniques["cross-hatch"]||1)+.45),i.push("more intricate detail & cross-hatching")),/\b(water|lake|river|reflect|reflection|pond)\b/.test(n)&&(this.state.genome.compositions["water-reflection"]=Math.min(3.5,(this.state.genome.compositions["water-reflection"]||1)+.6),i.push("water reflection compositions"));const o=!!this.pendingQuestion,a=e.replace(/^(try|maybe|how about|you should|i like|i love|paint|sculpt|draw|make|build)\s+/i,"").slice(0,42).trim();if((o||i.length>0)&&a.length>=3&&!this.state.learnedTopics.includes(a)&&(this.state.learnedTopics.push(a),this.state.learnedTopics.length>24&&this.state.learnedTopics.shift()),o||i.length>0){this.state.paintXP+=6,this.state.sculptXP+=6;const r=i.length>0?i.join(", "):`"${a}"`;return this.addNotebookEntry({kind:"learned",title:o?"Visitor answered my question!":"Studio note from visitor",note:`Wrote down ${r} from "${e.slice(0,72)}". Going to explore this in my next studio session!`}),this.pendingQuestion=null,{learnedSummary:r,answeredQuestion:o,topic:a}}return null}generateProactiveChat(t,e){var r,l;const n=this.getState(),i=n.learnedTopics[Math.floor(Math.random()*n.learnedTopics.length)]||"mushroom hills",o=[{kind:"ask-subject",text:`Hey! I'm jotting ideas in my Sketchbook (Painting Lv.${n.paintLevel}). What should I try drawing next — maybe something with "${i}", or do you have a brand-new idea for me?`},{kind:"ask-style",text:"Quick studio question: for my next piece, should I push toward warmer sunset colors, cooler midnight blues, or try something weirder and more experimental?"},{kind:"ask-sculpt",text:`I'm at Sculpting Lv.${n.sculptLevel} and want to test a new statue silhouette on my turntable. What creature, character, or monument should I sculpt next?`},{kind:"ask-points",text:t<80?`Just wrote a floor-plan sketch in my Notebook — I'm ${80-t} Studio Points away from building a new museum wing! Chat with me or share an art idea to help me get there.`:`We have ${t} Studio Points saved up! Should I expand the museum with a new wing, or sculpt a big centerpiece statue?`},{kind:"share-mush",text:`Mush is in a ${((l=(r=e==null?void 0:e.mushMoodMeta)==null?void 0:r.label)==null?void 0:l.toLowerCase())||"playful"} mood (${(e==null?void 0:e.mushMood)??80}%)! Want us to play a round of HALO, or should I do a quick practice sketch on my easel?`}],a=o[Math.floor(Math.random()*o.length)];return this.pendingQuestion={kind:a.kind,prompt:a.text,askedAt:Date.now()},this.addNotebookEntry({kind:"note",title:"Asked visitors in chat",note:a.text}),a}}class Y_{constructor({mook:t,mush:e,museum:n,curator:i,matrix:o,craft:a,life:r}){this.mook=t,this.mush=e,this.museum=n,this.curator=i,this.matrix=o,this.craft=a,this.life=r,this.listeners=new Set,this._scanTimer=0,this._weightFeedTimer=0,this._dwellTargetId=null,this._dwellSeconds=0,this.state={targetId:null,targetName:"Gallery 2",targetKind:"room",distance:4,synCode:0,thought:"Taking in the sunlit gallery walls...",dwellSeconds:0},this._eyePos=new R,this._lookDir=new R,this._toTarget=new R}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){const t=this.getState();for(const e of this.listeners)e(t)}getState(){return{...this.state}}_getMookGazeRay(){var e,n;const t=this.mook.group.position;if(this._eyePos.set(t.x,t.y+1.78,t.z),this.museum.firstPerson){const i=this.museum.fpYaw??this.mook.currentYaw;this._lookDir.set(Math.sin(i),0,Math.cos(i)).normalize()}else{const i=this.mook.currentYaw+(((n=(e=this.mook.headPivot)==null?void 0:e.rotation)==null?void 0:n.y)||0);this._lookDir.set(Math.sin(i),0,Math.cos(i)).normalize()}}_collectVisibleCandidates(){const t=[];for(const e of this.curator.getExhibits()){const n=this.museum.pedestals.get(`${e.galleryId}:${e.pedestalIndex}`);n&&t.push({id:e.id,name:e.name,kind:"exhibit",pos:n.topPosition,galleryId:e.galleryId,synCode:e.stateCode??0,paletteHint:e.stateCode===7?"mook-split":e.stateCode===3?"sunset-ochre":e.stateCode===4?"botanical":"midnight-gold",promptHint:e.name})}if(this.mush&&t.push({id:"mush-live",name:"Mush",kind:"companion",pos:this.mush.group.position,galleryId:"gallery-2",synCode:7,paletteHint:"botanical",promptHint:"Mush in a mushroom garden"}),this.museum.workshop&&(t.push({id:"workshop-easel",name:"My Painting Easel",kind:"workshop",pos:new R(-3.65,1.4,5.05),galleryId:"gallery-2",synCode:5,paletteHint:"sunset-ochre",promptHint:"studio painting on easel"}),t.push({id:"workshop-turntable",name:"Sculpting Turntable",kind:"workshop",pos:new R(-5.1,1.1,4.75),galleryId:"gallery-2",synCode:6,paletteHint:"rainbowbrain",promptHint:"sculpted guardian statue"})),this.museum.haloStation&&t.push({id:"halo-station",name:"HALO Game Table",kind:"station",pos:this.museum.haloStation.origin,galleryId:"gallery-2",synCode:2,paletteHint:"midnight-gold",promptHint:"HALO card game night"}),this.museum.cabin){const e=this.museum.cabin.origin;t.push({id:"cabin-hearth",name:"Cozy Cabin Hearth",kind:"cabin",pos:new R(e.x,1,e.z-2.4),galleryId:"gallery-1",synCode:3,paletteHint:"sunset-ochre",promptHint:"cozy timber cabin hearth"})}return t}_composeThought(t){var e,n,i;return t?t.kind==="companion"?"Watching Mush hop around — makes me want to sketch mushrooms and forest hills!":t.kind==="exhibit"?`Studying ${t.name} (${t.distance.toFixed(1)}m away) — feeding its shapes into my weights.`:t.id==="workshop-easel"?"Looking at my easel — itching to try a fresh stroke study!":t.id==="workshop-turntable"?"Eyeing my sculpting turntable — imagining a new silhouette.":t.kind==="station"?"Spotted the HALO table — wondering if Mush wants a rematch!":t.kind==="cabin"?"Warming up by the Cabin hearth — cozy thoughts flowing into my sketchbook.":`Observing ${t.name} in the museum.`:`Looking at the ${((i=(n=(e=this.life)==null?void 0:e.getState())==null?void 0:n.wallColor)==null?void 0:i.name)||"painted"} gallery walls — feeling the light shift.`}update(t){var c,d;if(this._scanTimer+=t,this._weightFeedTimer+=t,this._scanTimer<.35)return;const e=this._scanTimer;this._scanTimer=0,this._getMookGazeRay();const n=this._collectVisibleCandidates();let i=null,o=-1/0;for(const p of n){this._toTarget.set(p.pos.x-this._eyePos.x,0,p.pos.z-this._eyePos.z);const u=this._toTarget.length();if(u<.35||u>14.5)continue;this._toTarget.divideScalar(u);const g=this._lookDir.dot(this._toTarget);if(g<.58)continue;const _=g*2.2-u*.11;_>o&&(o=_,i={...p,distance:u,align:g})}const a=i?i.id:"gallery-walls";a===this._dwellTargetId?this._dwellSeconds+=e:(this._dwellTargetId=a,this._dwellSeconds=e);const r=(d=(c=this.life)==null?void 0:c.getState())==null?void 0:d.wallColor,l={targetId:a,targetName:i?i.name:`${(r==null?void 0:r.name)||"Gallery"} Walls`,targetKind:i?i.kind:"room",distance:i?i.distance:5,synCode:i?i.synCode:(r==null?void 0:r.stateCode)??4,promptHint:i?i.promptHint:`${(r==null?void 0:r.name)||"sunlit"} gallery study`,paletteHint:i?i.paletteHint:"botanical",thought:this._composeThought(i),dwellSeconds:this._dwellSeconds},h=l.targetId!==this.state.targetId||Math.floor(l.dwellSeconds)!==Math.floor(this.state.dwellSeconds);if(this.state=l,this._weightFeedTimer>=1.2){this._weightFeedTimer=0;const p=new Set(this.curator.getExhibits().filter(u=>u.locked).map(u=>u.id));if(i&&i.kind==="exhibit"?(this.matrix.pulseNode(i.id,.22,i.synCode,p),this.matrix.coupleNodeToGallery(i.id,i.galleryId,.12,p)):i&&i.galleryId&&this.matrix.pulseNode(i.galleryId,.14,i.synCode,p),this.craft&&l.paletteHint&&this._dwellSeconds>=1.5){const u=this.craft.state.genome.palettes;l.paletteHint in u&&(u[l.paletteHint]=Math.min(3.5,(u[l.paletteHint]||1)+.04))}}h&&this._emit()}}const q_=document.getElementById("canvas-container"),_e=new Hg,Mn=new z_,Bs=new $_,hs=new Vg(_e.getGalleries(),_e.getExhibits()),Ut=new T_(q_,hs);Ut.setWallColor(Mn.getState().wallColor.hex,!0);const j_=Ut.workshop.getState().expansionCount||0;for(let s=0;s<j_;s++){const t=Vi[s];t&&(_e.registerGallery(t),Ut.buildExpansionWing(t))}const be=new A_,En=new C_;Ut.scene.add(be.group);Ut.scene.add(En.group);const je=new X_,yi=new Y_({mook:be,mush:En,museum:Ut,curator:_e,matrix:hs,craft:Bs,life:Mn}),ve=new P_({onPulse:(s,t)=>be.setSpeechPulse(s,t)}),K_=new U_,Yh=document.getElementById("geov-portal-modal"),Hc=document.getElementById("geov-portal-frame");function qh(){Hc.src||(Hc.src=Uo),Yh.classList.remove("hidden")}function Z_(){Yh.classList.add("hidden")}document.getElementById("btn-open-portal").addEventListener("click",qh);document.getElementById("btn-close-portal").addEventListener("click",Z_);const Ve=new G_({curator:_e,matrix:hs,museum:Ut,mook:be,mush:En,workshop:Ut.workshop,life:Mn,craft:Bs,vision:yi,haloGallery:je,githubMuseum:K_,onOpenPortal:qh,onVisitEpisode:s=>$o(s,{speak:!1}),onWatchEpisode:s=>zs(s)});Ut.syncExhibits(_e.getExhibits());be.setState(_e.getState().mookStateCode);const Vc=document.getElementById("mook-state-dot"),J_=document.getElementById("mook-state-label"),Bn=Array.from(document.querySelectorAll(".camera-presets .hud-btn")),Ga=document.getElementById("chat-log"),Q_=document.getElementById("chat-form"),Wc=document.getElementById("chat-input"),jh=document.getElementById("exhibit-list"),t1=document.getElementById("palette-legend"),e1=document.getElementById("telemetry-list"),Kh={notebook:document.getElementById("panel-notebook"),episodes:document.getElementById("panel-episodes"),halo:document.getElementById("panel-halo"),geosplat:document.getElementById("panel-geosplat"),inspector:document.getElementById("panel-inspector"),telemetry:document.getElementById("panel-telemetry"),settings:document.getElementById("panel-settings")};function Si(s){for(const[t,e]of Object.entries(Kh))t===s?e.classList.toggle("hidden"):e.classList.add("hidden")}function ol(s){const t=Se(s),e=yi?yi.getState():null;Vc.style.backgroundColor=t.hex,Vc.style.boxShadow=`0 0 10px ${t.hex}`,J_.textContent=e?`[${t.code}] ${t.role.toUpperCase()} · 👁 ${e.targetName.toUpperCase()}`:`[${t.code}] ${t.role.toUpperCase()}`}yi.subscribe(()=>{ol(_e.getState().mookStateCode),Kh.notebook.classList.contains("hidden")||Xo()});function n1(){t1.innerHTML=Object.values(vi).map(s=>`<span class="palette-chip" title="[${s.code}] ${s.name} — ${s.role}">
          <i style="background:${s.hex};${s.code===9?"border:1px solid #475569;":""}"></i>${s.code}
        </span>`).join("")}function Zh(){const s=_e.getExhibits(),t=_e.getGalleries();jh.innerHTML=t.map(e=>{const n=s.filter(o=>o.galleryId===e.id),i=n.length?n.map(o=>{const a=Se(o.stateCode);return`
              <div class="exhibit-card ${o.locked?"is-locked":""}" data-exhibit-id="${o.id}">
                <div class="exhibit-top">
                  <span class="exhibit-name">
                    <i class="state-pill" style="background:${a.hex}"></i>
                    ${o.locked?"🎬 ":""}${o.name}
                  </span>
                  <span class="exhibit-slot">P${o.pedestalIndex+1} · [${o.stateCode}]</span>
                </div>
                <p class="exhibit-notes">${o.notes}</p>
                <div class="exhibit-controls">
                  <button class="mini-btn" data-action="inspect" data-id="${o.id}">Inspect</button>
                  <button class="mini-btn ${o.locked?"locked-active":""}" data-action="toggle-lock" data-id="${o.id}">
                    ${o.locked?"🎬 Unlock":"Lock Canon"}
                  </button>
                  <button class="mini-btn" data-action="pulse" data-id="${o.id}">Pulse</button>
                </div>
              </div>`}).join(""):'<div class="empty-slot">No exhibits currently placed.</div>';return`<div class="gallery-group"><h3>${e.shortName}</h3>${i}</div>`}).join("")}function Jh(){const s=[..._e.getState().telemetry].reverse();e1.innerHTML=s.map(t=>{const e=Se(t.stateCode),n=new Date(t.timestamp).toLocaleTimeString([],{hour12:!1});return`
      <div class="telemetry-item">
        <span class="telemetry-meta">
          <i class="state-pill" style="background:${e.hex}"></i>
          <strong>[${e.code}]</strong> ${n}
        </span>
        <div class="telemetry-msg">${t.message}</div>
      </div>`}).join("")}function we(s,t,e=null,n=null){const i=document.createElement("div");i.className=`chat-msg ${s}`;const o=s==="user"?"YOU":"MOOK",a=s==="mook"&&n!==null?`<i class="state-pill" style="background:${Se(n).hex}"></i>`:"",r=e?`<span class="action-badge">${e}</span>`:"";i.innerHTML=`
    <div class="chat-msg-head">${a}<span>${o}</span>${r}</div>
    <div class="chat-msg-body"></div>
  `,i.querySelector(".chat-msg-body").textContent=t,Ga.appendChild(i),Ga.scrollTop=Ga.scrollHeight}_e.subscribe((s,t)=>{ol(s.mookStateCode),Zh(),Jh(),t!=="telemetry"&&Ut.syncExhibits(s.exhibits)});n1();ol(_e.getState().mookStateCode);Zh();Jh();we("mook","Welcome to my sunlit Museum & Creative Workshop! Every message you send gifts me Studio Points I use to sculpt 3D GEO_SPLAT statues (25 pts) and paint new canvases on my easel (15 pts). Click WORKSHOP, SCULPT, or PAINT — or tell me what to create!","WORKSHOP READY · 60 PTS",5);const Zi=document.getElementById("btn-mood-meter"),Ts=document.getElementById("btn-studio-points"),Ji=document.getElementById("btn-sculpt-now"),Qi=document.getElementById("btn-paint-now"),Ha=document.getElementById("btn-paint-walls"),As=document.getElementById("btn-expand-room"),ts=document.getElementById("btn-play-halo"),Xc=document.getElementById("notebook-skills"),i1=document.getElementById("notebook-topics"),s1=document.getElementById("notebook-entries");function Xo(s=Bs.getState()){if(!Xc)return;const t=Math.min(100,Math.round(s.paintIntoLevel/Math.max(1,s.paintNextNeed)*100)),e=Math.min(100,Math.round(s.sculptIntoLevel/Math.max(1,s.sculptNextNeed)*100)),n=s.unlockedTechniques.map(r=>r.name).join(" · "),i=s.unlockedCompositions.map(r=>r.name).join(" · "),o=yi?yi.getState():null;Xc.innerHTML=`
    ${o?`<div class="nb-skill-card" style="grid-column:1/-1;border-color:#2f9fbc;">
      <div class="nb-skill-head"><span>👁 LIVE VIEW → WEIGHTS</span><span>${o.targetName.toUpperCase()}</span></div>
      <div class="nb-skill-sub">${o.thought}</div>
    </div>`:""}
    <div class="nb-skill-card">
      <div class="nb-skill-head"><span>🎨 PAINTING</span><span>LV.${s.paintLevel}</span></div>
      <div class="nb-bar-track"><div class="nb-bar-fill" style="width:${t}%"></div></div>
      <div class="nb-skill-sub"><strong>Unlocked:</strong> ${n}<br/><strong>Compositions:</strong> ${i}</div>
    </div>
    <div class="nb-skill-card">
      <div class="nb-skill-head"><span>🗿 SCULPTING</span><span>LV.${s.sculptLevel}</span></div>
      <div class="nb-bar-track"><div class="nb-bar-fill" style="width:${e}%"></div></div>
      <div class="nb-skill-sub"><strong>Style DNA:</strong> Ornament ${Math.round(s.genome.sculptTraits.ornamentation*100)}% · Asymmetry ${Math.round(s.genome.sculptTraits.asymmetry*100)}% · Detail ${Math.round(s.genome.sculptTraits.detailDensity*100)}%</div>
    </div>
  `,i1.innerHTML='<span class="nb-topic-chip" style="background:rgba(47,159,188,0.28);border-color:#2f9fbc;">LEARNED IDEAS:</span>'+s.learnedTopics.map(r=>`<span class="nb-topic-chip">${r}</span>`).join("");const a=[...s.notebook].reverse();s1.innerHTML=a.map(r=>`
      <div class="nb-entry is-${r.kind}">
        ${r.thumb?`<img class="nb-thumb" src="${r.thumb}" alt="${r.title}" />`:""}
        <div class="nb-entry-body">
          <div class="nb-entry-meta"><span>${r.levelTag}</span><span>${r.time}</span></div>
          <div class="nb-entry-title">${r.title}</div>
          <div class="nb-entry-note">${r.note}</div>
        </div>
      </div>`).join("")}Bs.subscribe(Xo);Xo();var ih;(ih=document.getElementById("btn-practice-sketch"))==null||ih.addEventListener("click",async()=>{zn(!1),Bn.forEach(t=>t.classList.toggle("active",t.dataset.preset==="workshop")),Ut.setCameraPreset("workshop");const s=await Ve.processMessage("Practice sketch");s.reply&&(we("mook",s.reply,s.actionSummary,s.stateCode),ve.speak(s.reply))});var sh;(sh=document.getElementById("btn-mook-speak"))==null||sh.addEventListener("click",()=>{const s=Bs.generateProactiveChat(Ut.workshop.getState().points,Mn.getState());be.setState(3),we("mook",s.text,"💬 MOOK ASKS VISITORS",3),ve.speak(s.text)});function Qh(s=Mn.getState()){Zi&&(Zi.textContent=`${s.mookMoodMeta.icon} MOOK ${s.mookMood}% · 🍄 MUSH ${s.mushMood}%`,Zi.title=`Mook (${s.mookMoodMeta.label}: ${s.mookActivity}) · Mush (${s.mushMoodMeta.label}: ${s.mushActivity}) · Walls: ${s.wallColor.name} — Click to cheer them on!`)}Mn.subscribe(Qh);Qh();Zi==null||Zi.addEventListener("click",()=>{Mn.adjustMood("both",10,"Feeling appreciated!");const s=Mn.getState();we("mook",`Thanks for cheering us on! Mood boosted — Mook ${s.mookMood}% (${s.mookMoodMeta.label}), Mush ${s.mushMood}% (${s.mushMoodMeta.label}).`,"♥ CHEERED (+10 MOOD)",3),ve.speak("Thank you! Both Mush and I feel super inspired!")});function td(s=Ut.workshop.getState()){if(Ts&&(Ts.textContent=`★ ${s.points} PTS · +GIFT`),As){const t=Ut.workshop.getNextExpansionSpec();As.textContent=t?"🏗 EXPAND (80)":`🏗 ${s.expansionCount} WINGS`}}Ut.workshop.subscribe(td);td();Ts==null||Ts.addEventListener("click",()=>{const s=Ut.workshop.awardPoints(20,"visitor gift");Mn.adjustMood("both",8,"Inspired by gift!"),we("mook",`Thank you for the +20 Studio Points (+8 mood)! I now have ${s.points} pts ready for sculpting statues and painting in my Workshop.`,`+20 STUDIO PTS (${s.points})`,3),ve.speak("Thank you for the studio points! Ready to sculpt or paint.")});Ha==null||Ha.addEventListener("click",async()=>{const s=await Ve.processMessage("Paint the walls a new color");s.reply&&(we("mook",s.reply,s.actionSummary,s.stateCode),ve.speak(s.reply))});As==null||As.addEventListener("click",async()=>{const s=await Ve.processMessage("Expand museum with a new room");s.reply&&(we("mook",s.reply,s.actionSummary,s.stateCode),ve.speak(s.reply))});ts==null||ts.addEventListener("click",async()=>{zn(!1),Bn.forEach(t=>t.classList.toggle("active",t.dataset.preset==="halo")),Ut.setCameraPreset("halo");const s=await Ve.processMessage("Play HALO");s.reply&&(we("mook",s.reply,s.actionSummary,s.stateCode),ve.speak(s.reply))});const $c=["Sculpt a golden owl statue","Sculpt a guardian statue with a brass halo","Sculpt a denim robot statue","Sculpt a red and teal dancer statue","Sculpt a cosmic lantern statue","Sculpt a forest spirit creature statue"];let Yc=0;Ji==null||Ji.addEventListener("click",async()=>{const s=$c[Yc%$c.length];Yc+=1,zn(!1),Bn.forEach(e=>e.classList.toggle("active",e.dataset.preset==="workshop")),Ut.setCameraPreset("workshop");const t=await Ve.processMessage(s);t.reply&&(we("mook",t.reply,t.actionSummary,t.stateCode),ve.speak(t.reply),ni())});const qc=["Paint a sunlit mushroom garden","Paint a Rainbowbrain self portrait","Paint a warm sunset over the council hills","Paint a starry cosmic night sky","Paint a colorful geometric synesthesia study"];let jc=0;Qi==null||Qi.addEventListener("click",async()=>{const s=qc[jc%qc.length];jc+=1,zn(!1),Bn.forEach(e=>e.classList.toggle("active",e.dataset.preset==="workshop")),Ut.setCameraPreset("workshop");const t=await Ve.processMessage(s);t.reply&&(we("mook",t.reply,t.actionSummary,t.stateCode),ve.speak(t.reply))});const Oo=document.getElementById("btn-first-person");function zn(s){Ut.setFirstPerson(s,be),Oo.classList.toggle("fp",s),Oo.textContent=s?"👁 EXIT":"👁 V-EYE",s&&Bn.forEach(t=>t.classList.remove("active"))}Oo.addEventListener("click",()=>{zn(!Ut.firstPerson),Oo.blur()});window.addEventListener("keydown",s=>{var e;const t=(e=document.activeElement)==null?void 0:e.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||s.code==="KeyV"&&!s.repeat&&zn(!Ut.firstPerson)});Bn.forEach(s=>{s.addEventListener("click",()=>{s.dataset.preset&&(zn(!1),Bn.forEach(t=>t.classList.remove("active")),s.classList.add("active"),Ut.setCameraPreset(s.dataset.preset))})});var oh;(oh=document.getElementById("btn-toggle-notebook"))==null||oh.addEventListener("click",()=>{Xo(),Si("notebook")});document.getElementById("btn-toggle-episodes").addEventListener("click",()=>{Si("episodes"),al()});document.getElementById("btn-enter-ep-wing").addEventListener("click",()=>{zn(!1),Bn.forEach(s=>s.classList.toggle("active",s.dataset.preset==="episodes")),Ut.setCameraPreset("episodes")});document.getElementById("btn-toggle-halo").addEventListener("click",()=>{Si("halo"),hl()});document.getElementById("btn-toggle-geosplat").addEventListener("click",()=>{ni(),Si("geosplat")});document.getElementById("btn-toggle-inspector").addEventListener("click",()=>Si("inspector"));document.getElementById("btn-toggle-telemetry").addEventListener("click",()=>Si("telemetry"));document.getElementById("btn-toggle-settings").addEventListener("click",()=>Si("settings"));document.querySelectorAll(".close-panel").forEach(s=>{s.addEventListener("click",()=>{var t;(t=document.getElementById(s.dataset.close))==null||t.classList.add("hidden")})});document.getElementById("btn-stewardship").addEventListener("click",async()=>{const s=await Ve.processMessage("Run stewardship");we("mook",s.reply,s.actionSummary,s.stateCode),ve.speak(s.reply)});let Wi=!0;const Va=document.getElementById("btn-autobuild");async function o1(){const s=await Ve.processMessage("Build on your own");s.reply&&(we("mook",s.reply,s.actionSummary,s.stateCode),ve.speak(s.reply),ni())}Va.addEventListener("click",()=>{if(Wi=!Wi,Va.textContent=Wi?"ALIVE: ON":"ALIVE: OFF",Va.classList.toggle("active",Wi),Wi){const s=Ve.runAutonomousLifeBeat();s!=null&&s.reply&&we("mook",s.reply,s.actionSummary,s.stateCode)}});document.getElementById("btn-build-now").addEventListener("click",()=>{o1()});document.getElementById("btn-export-state").addEventListener("click",()=>{const s=new Blob([_e.exportJSON()],{type:"application/json"}),t=URL.createObjectURL(s),e=document.createElement("a");e.href=t,e.download=`mook-museum-state-${Date.now()}.json`,e.click(),URL.revokeObjectURL(t)});document.getElementById("btn-reset-state").addEventListener("click",()=>{_e.reset(),hs.syncExhibits(_e.getExhibits()),Ut.syncExhibits(_e.getExhibits()),be.setState(0),we("mook","Museum manifest reset to v0.1 canonical defaults.","STATE RESET",0)});jh.addEventListener("click",async s=>{const t=s.target.closest("button[data-action]");if(!t)return;const e=_e.findExhibit(t.dataset.id);if(!e)return;let n="";if(t.dataset.action==="inspect"&&(n=`Inspect ${e.name}`),t.dataset.action==="toggle-lock"&&(n=`${e.locked?"Unlock":"Lock"} ${e.name}`),t.dataset.action==="pulse"&&(n=`Pulse ${e.name}`),n){const i=await Ve.processMessage(n);we("mook",i.reply,i.actionSummary,i.stateCode),ve.speak(i.reply)}});Ut.renderer.domElement.addEventListener("click",async s=>{if(Ut.pickHaloStation(s.clientX,s.clientY)==="play-halo"){ts==null||ts.click();return}const e=Ut.pickWorkshopAction(s.clientX,s.clientY);if(e==="sculpt"){Ji==null||Ji.click();return}if(e==="paint"){Qi==null||Qi.click();return}const n=Ut.pickEpisodeBay(s.clientX,s.clientY);if(n){const{bay:r,action:l}=n;l==="watch"?zs(r.ep.ep):$o(r.ep.ep,{speak:!0});return}const i=Ut.pickPedestal(s.clientX,s.clientY);if(!i||!i.exhibitId)return;const o=_e.findExhibit(i.exhibitId);if(!o)return;const a=await Ve.processMessage(`Inspect ${o.name}`);we("mook",a.reply,a.actionSummary,a.stateCode),ve.speak(a.reply)});const ed=document.getElementById("episode-search"),nd=document.getElementById("episode-guide-list"),a1=document.getElementById("episode-guide-stats"),Ls=document.getElementById("episode-modal"),id=document.getElementById("ep-modal-iframe"),r1=document.getElementById("ep-modal-dot"),l1=document.getElementById("ep-modal-tag"),c1=document.getElementById("ep-modal-title"),h1=document.getElementById("ep-modal-subtitle"),d1=document.getElementById("ep-modal-meta"),u1=document.getElementById("ep-modal-synopsis"),p1=document.getElementById("ep-modal-artifact-title"),f1=document.getElementById("ep-modal-artifact-note"),m1=document.getElementById("ep-modal-cast"),g1=document.getElementById("ep-modal-quote"),_1=document.getElementById("btn-ep-youtube");let ls=1;function $o(s,{speak:t=!0}={}){const e=Ut.focusEpisode(s);if(e&&(zn(!1),Bn.forEach(n=>n.classList.toggle("active",n.dataset.preset==="episodes")),be.setState(e.ep.stateCode),be.moveTo(e.mookPos,e.lookAt),t)){const n=`Bay ${e.ep.ep} · "${e.ep.title}" (${e.ep.subtitle}). ${e.ep.mookQuote}`;we("mook",n,`EP. ${e.ep.ep} EXHIBITION`,e.ep.stateCode),ve.speak(n)}}function zs(s){const t=Dr(s);if(!t)return;ls=t.ep;const e=Se(t.stateCode);r1.style.backgroundColor=t.accentHex||e.hex,l1.textContent=`EPISODE ${String(t.ep).padStart(2,"0")}`,c1.textContent=t.title,h1.textContent=t.subtitle,d1.textContent=`${t.runtime} · ${t.location} · AIR DATE ${t.publishedAt}`,u1.textContent=t.synopsis,p1.textContent=t.artifactTitle,f1.textContent=t.artifactNote,m1.innerHTML=t.characters.map(n=>`<span class="cast-chip">${n}</span>`).join(""),g1.textContent=`Mook: "${t.mookQuote}"`,_1.href=`https://www.youtube.com/watch?v=${t.videoId}`,id.src=`https://www.youtube-nocookie.com/embed/${t.videoId}?rel=0`,Ls.classList.remove("hidden")}function Yo(){Ls.classList.add("hidden"),id.src=""}document.getElementById("btn-close-episode-modal").addEventListener("click",Yo);Ls.addEventListener("click",s=>{s.target===Ls&&Yo()});document.getElementById("btn-ep-prev").addEventListener("click",()=>{zs(ls>1?ls-1:17)});document.getElementById("btn-ep-next").addEventListener("click",()=>{zs(ls<17?ls+1:1)});document.getElementById("btn-ep-visit-bay").addEventListener("click",()=>{const s=ls;Yo(),$o(s,{speak:!0})});window.addEventListener("keydown",s=>{s.key==="Escape"&&!Ls.classList.contains("hidden")&&Yo()});function al(){const s=(ed.value||"").trim().toLowerCase(),t=Rs.filter(e=>s?String(e.ep).includes(s)||e.title.toLowerCase().includes(s)||e.subtitle.toLowerCase().includes(s)||e.location.toLowerCase().includes(s)||e.artifactTitle.toLowerCase().includes(s)||e.characters.some(n=>n.toLowerCase().includes(s))||e.synopsis.toLowerCase().includes(s):!0);a1.textContent=`Showing ${t.length} of ${Rs.length} Season 1 Exhibitions (North Wing)`,nd.innerHTML=t.map(e=>`
      <div class="episode-card-item" style="border-left-color:${e.accentHex}">
        <img class="episode-card-thumb" src="${e.thumbnail}" alt="Ep ${e.ep}: ${e.title}" loading="lazy" data-ep-watch="${e.ep}" />
        <div class="episode-card-info">
          <div class="episode-card-head">
            <span class="episode-card-title">Ep. ${e.ep} · ${e.title}</span>
            <span class="episode-card-time">${e.runtime}</span>
          </div>
          <div class="episode-card-sub">${e.subtitle}</div>
          <div class="episode-card-artifact">✦ ${e.artifactTitle}</div>
          <div class="episode-card-actions">
            <button class="mini-btn" data-ep-visit="${e.ep}">Visit 3D Bay</button>
            <button class="mini-btn" data-ep-watch="${e.ep}">▶ Watch &amp; Plaque</button>
          </div>
        </div>
      </div>`).join("")}ed.addEventListener("input",al);nd.addEventListener("click",s=>{const t=s.target.closest("[data-ep-visit]");if(t){$o(Number(t.dataset.epVisit),{speak:!0});return}const e=s.target.closest("[data-ep-watch]");e&&zs(Number(e.dataset.epWatch))});al();Q_.addEventListener("submit",async s=>{s.preventDefault();const t=Wc.value.trim();if(!t)return;Wc.value="";const e=15+Math.min(15,Math.floor(t.length/4)),n=Ut.workshop.awardPoints(e,"visitor message");Mn.adjustMood("both",6),we("user",t,`+${n.delta} PTS · +6 MOOD`);const i=await Ve.processMessage(t);i.reply&&(we("mook",i.reply,i.actionSummary,i.stateCode),ve.speak(i.reply),Ur.value=Ut.splatParams.renderMode,Or.value=Ut.splatParams.inkEdge,dd.textContent=Number(Ut.splatParams.inkEdge).toFixed(2),ni())});const rl=document.getElementById("voice-enabled"),ll=document.getElementById("voice-select"),Is=document.getElementById("voice-pitch"),sd=document.getElementById("voice-pitch-val"),Fs=document.getElementById("voice-rate"),od=document.getElementById("voice-rate-val"),ad=document.getElementById("llm-provider"),rd=document.getElementById("llm-endpoint"),ld=document.getElementById("llm-apikey"),cd=document.getElementById("llm-model"),Kc=document.getElementById("settings-status");function hd(s){const t=ve.getConfig();ll.innerHTML='<option value="">System Default Voice</option>'+s.map(e=>`<option value="${e.voiceURI}" ${e.voiceURI===t.voiceURI?"selected":""}>${e.name} (${e.lang})</option>`).join("")}ve.onVoicesReady=hd;hd(ve.getVoices());function x1(){const s=ve.getConfig();rl.checked=s.enabled,Is.value=s.pitch,sd.textContent=Number(s.pitch).toFixed(2),Fs.value=s.rate,od.textContent=Number(s.rate).toFixed(2);const t=Ve.getConfig();ad.value=t.provider,rd.value=t.endpoint,ld.value=t.apiKey,cd.value=t.model}x1();Is.addEventListener("input",()=>{sd.textContent=Number(Is.value).toFixed(2)});Fs.addEventListener("input",()=>{od.textContent=Number(Fs.value).toFixed(2)});document.getElementById("btn-test-voice").addEventListener("click",()=>{ve.saveConfig({enabled:rl.checked,voiceURI:ll.value,pitch:Number(Is.value),rate:Number(Fs.value)}),ve.speak("Curatorial voice synthesis calibrated. Alien color matrix standing by.")});document.getElementById("btn-save-settings").addEventListener("click",()=>{ve.saveConfig({enabled:rl.checked,voiceURI:ll.value,pitch:Number(Is.value),rate:Number(Fs.value)}),Ve.saveConfig({provider:ad.value,endpoint:rd.value.trim(),apiKey:ld.value.trim(),model:cd.value.trim()}),Kc.textContent="Saved to localStorage.",setTimeout(()=>{Kc.textContent=""},2500)});const Ur=document.getElementById("splat-mode"),Or=document.getElementById("splat-ink"),dd=document.getElementById("splat-ink-val"),Zc=document.getElementById("splat-size"),v1=document.getElementById("splat-size-val"),Jc=document.getElementById("splat-fuzz"),y1=document.getElementById("splat-fuzz-val"),Qc=document.getElementById("splat-density"),M1=document.getElementById("splat-density-val"),S1=document.getElementById("geosplat-stats");function ni(){const s=Ut.getSplatStats(be);S1.textContent=`${s.totalHandles} .geo handle nodes → ${s.totalSplats.toLocaleString()} live splat points (0 exhibit polygons)`}ni();Ur.addEventListener("change",()=>{Ut.setSplatParams({renderMode:Ur.value},be,En),ni()});Or.addEventListener("input",()=>{const s=Number(Or.value);dd.textContent=s.toFixed(2),Ut.setSplatParams({inkEdge:s},be,En)});Zc.addEventListener("input",()=>{const s=Number(Zc.value);v1.textContent=s.toFixed(3),Ut.setSplatParams({splatSize:s},be,En)});Jc.addEventListener("input",()=>{const s=Number(Jc.value);y1.textContent=s.toFixed(3),Ut.setSplatParams({fuzz:s},be,En)});Qc.addEventListener("change",()=>{const s=Number(Qc.value);M1.textContent=String(s),Ut.setSplatParams({density:s},be,En),Ut.syncExhibits(_e.getExhibits()),ni()});setInterval(()=>{if(Wi&&!Ut.firstPerson){const t=Ve.runAutonomousLifeBeat();t!=null&&t.reply&&(we("mook",t.reply,t.actionSummary,t.stateCode),ni());return}const s=_e.runStewardshipPass(hs);if(Ut.syncExhibits(_e.getExhibits()),s.targetExhibit){const t=Ut.getExhibitInspectPositions(s.targetExhibit);be.setState(5),be.moveTo(t.mookPos,t.lookAt)}},26e3);W_({maxCount:18,texLong:512,onPainted:s=>{Ut.hangRealGeoVPainting(s)},onStatus:s=>{_e.log(s,4)}});const Bo=document.getElementById("halo-deck-select"),ud=document.getElementById("halo-search"),pd=document.getElementById("halo-stats"),th=document.getElementById("halo-grid");function cl(s="all"){if(!je.ready)return;const e=je.getFeaturedCards(s,8).map(n=>({card:n,texture:je.renderCardTexture(n,260)}));Ut.mountHaloCardShowcase(e)}function hl(){if(!je.ready)return;const s=Bo.value||"all",t=ud.value||"",e=je.filterCards(s,t);pd.textContent=`Showing ${e.length} of ${je.cards.length} HALO cards across ${je.getDeckOptions().length} decks (click any card to inspect)`,th.innerHTML="";const n=e.slice(0,60);for(const i of n){const o=document.createElement("button");o.type="button",o.className="halo-card-cell",o.title=`${i.name} — ${i.flavor||i.type}`;const a=je.renderCardCanvas(i,160,"laminate");a&&o.appendChild(a);const r=document.createElement("span");r.textContent=i.name,o.appendChild(r),o.addEventListener("click",()=>{var d,p;const l=((p=(d=je.data)==null?void 0:d.deckNames)==null?void 0:p[i.deck])||i.deck,h=[i.A!==null&&i.A!==void 0?`A:${i.A}`:null,i.D!==null&&i.D!==void 0?`D:${i.D}`:null,i.econ!==void 0?`ECON:${i.econ}`:null,i.dev!==void 0?`DEV:${i.dev}`:null].filter(Boolean).join(" · "),c=`HALO Card "${i.name}" (${l}${h?` · ${h}`:""}). ${i.flavor||""}`;we("mook",c,"HALO CARD",3),ve.speak(c),cl(i.deck)}),th.appendChild(o)}}Bo.addEventListener("change",()=>{hl(),cl(Bo.value)});ud.addEventListener("input",hl);je.init().then(s=>{if(!s){pd.textContent="HALO cards could not be loaded.";return}const t=je.getDeckOptions();Bo.innerHTML=`<option value="all">All Decks (${je.cards.length} cards)</option>`+t.map(e=>`<option value="${e.id}">${e.name} (${e.count})</option>`).join(""),cl("all"),_e.log(`Loaded ${je.cards.length} HALO cards across ${t.length} decks (incl. Kip & Lo).`,4)});window.addEventListener("resize",()=>Ut.handleResize());const eh=new ep,nh=(s,t,e,n,i,o)=>Ut.resolveCharacterMove(s,t,e,n,i,o);function fd(){var i,o;requestAnimationFrame(fd);const s=Math.min(.05,eh.getDelta()),t=eh.elapsedTime,e=hs.step(s,_e.getExhibits());Mn.tick(s),yi.update(s);const n=((o=(i=Ut.workshop)==null?void 0:i.getDrawCursor)==null?void 0:o.call(i))||null;be.update(s,t,Ut.camera.position,nh,En.group.position,n),En.update(s,t,be,nh),Ut.update(s,t,be,e)}fd();
