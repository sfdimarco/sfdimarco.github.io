(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tr="174",Hi={ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,ol=1,id=2,zc=1,Gc=2,Pn=3,jn=0,qe=1,je=2,Xn=0,Vi=1,al=2,rl=3,ll=4,sd=5,di=100,od=101,ad=102,rd=103,ld=104,cd=200,hd=201,dd=202,ud=203,La=204,Ia=205,fd=206,pd=207,md=208,gd=209,_d=210,xd=211,vd=212,yd=213,Md=214,Fa=0,Da=1,Na=2,Ki=3,Ua=4,ka=5,Oa=6,Ba=7,Hc=0,Sd=1,bd=2,$n=0,wd=1,Ed=2,Td=3,Vc=4,Ad=5,Cd=6,Pd=7,Wc=300,Zi=301,Ji=302,za=303,Ga=304,No=306,Ha=1e3,fi=1001,Va=1002,gn=1003,Rd=1004,zs=1005,nn=1006,Vo=1007,pi=1008,Fn=1009,Xc=1010,$c=1011,Es=1012,Ar=1013,mi=1014,Rn=1015,Ls=1016,Cr=1017,Pr=1018,Qi=1020,Yc=35902,jc=1021,qc=1022,mn=1023,Kc=1024,Zc=1025,Wi=1026,ts=1027,Jc=1028,Rr=1029,Qc=1030,Lr=1031,Ir=1033,vo=33776,yo=33777,Mo=33778,So=33779,Wa=35840,Xa=35841,$a=35842,Ya=35843,ja=36196,qa=37492,Ka=37496,Za=37808,Ja=37809,Qa=37810,tr=37811,er=37812,nr=37813,ir=37814,sr=37815,or=37816,ar=37817,rr=37818,lr=37819,cr=37820,hr=37821,bo=36492,dr=36494,ur=36495,th=36283,fr=36284,pr=36285,mr=36286,Ld=3200,Id=3201,eh=0,Fd=1,Wn="",fe="srgb",es="srgb-linear",To="linear",he="srgb",yi=7680,cl=519,Dd=512,Nd=513,Ud=514,nh=515,kd=516,Od=517,Bd=518,zd=519,gr=35044,hl="300 es",Ln=2e3,Ao=2001;class xi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wo=Math.PI/180,_r=180/Math.PI;function Yn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[s&255]+Ne[s>>8&255]+Ne[s>>16&255]+Ne[s>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Gd(s,t){return(s%t+t)%t}function Wo(s,t,e){return(1-e)*s+e*t}function yn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Hd={DEG2RAD:wo};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*i+t.x,this.y=o*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,o,a,r,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,l,c)}set(t,e,n,i,o,a,r,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],P=i[2],E=i[5],A=i[8];return o[0]=a*x+r*y+l*P,o[3]=a*m+r*v+l*E,o[6]=a*p+r*_+l*A,o[1]=c*x+h*y+d*P,o[4]=c*m+h*v+d*E,o[7]=c*p+h*_+d*A,o[2]=f*x+u*y+g*P,o[5]=f*m+u*v+g*E,o[8]=f*p+u*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*r*c-n*o*h+n*r*l+i*o*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*a-r*c,f=r*l-h*o,u=c*o-a*l,g=e*d+n*f+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(r*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*o-r*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,a,r){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+t,-i*c,i*l,-i*(-c*a+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new jt;function ih(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vd(){const s=Ts("canvas");return s.style.display="block",s}const dl={};function ci(s){s in dl||(dl[s]=!0,console.warn(s))}function Wd(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Xd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $d(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ul=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fl=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const s={enabled:!0,workingColorSpace:es,spaces:{},convert:function(i,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===he&&(i.r=In(i.r),i.g=In(i.g),i.b=In(i.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?To:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,a){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[es]:{primaries:t,whitePoint:n,transfer:To,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:he,toXYZ:ul,fromXYZ:fl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),s}const ae=Yd();function In(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Mi;class jd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Mi===void 0&&(Mi=Ts("canvas")),Mi.width=t.width,Mi.height=t.height;const n=Mi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Mi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ts("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=In(o[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qd=0;class Fr{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push($o(i[a].image)):o.push($o(i[a]))}else o=$o(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function $o(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kd=0;class ke extends xi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=fi,i=fi,o=nn,a=pi,r=mn,l=Fn,c=ke.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Yn(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ha:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ha:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Wc;ke.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(u+1)/2,P=(p+1)/2,E=(h+f)/4,A=(d+x)/4,T=(g+m)/4;return v>_&&v>P?v<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(v),i=E/n,o=A/n):_>P?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=E/i,o=T/i):P<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(P),n=A/o,i=T/o),this.set(n,i,o,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends xi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ke(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends Zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class sh extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=gn,this.minFilter=gn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,a,r){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=o[a+0],u=o[a+1],g=o[a+2],x=o[a+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==f||c!==u||h!==g){let m=1-r;const p=l*f+c*u+h*g+d*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const P=Math.sqrt(v),E=Math.atan2(P,p*y);m=Math.sin(m*E)/P,r=Math.sin(r*E)/P}const _=r*y;if(l=l*m+f*_,c=c*m+u*_,h=h*m+g*_,d=d*m+x*_,m===1-r){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,a){const r=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=o[a],f=o[a+1],u=o[a+2],g=o[a+3];return t[e]=r*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-r*u,t[e+2]=c*g+h*u+r*f-l*d,t[e+3]=h*g-r*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,a=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(i/2),d=r(o/2),f=l(n/2),u=l(i/2),g=l(o/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],a=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+r+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(o-c)*u,this._z=(a-i)*u}else if(n>r&&n>d){const u=2*Math.sqrt(1+n-r-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(o+c)/u}else if(r>d){const u=2*Math.sqrt(1+r-n-d);this._w=(o-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-r);this._w=(a-i)/u,this._x=(o+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,a=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*r+i*c-o*l,this._y=i*h+a*l+o*r-n*c,this._z=o*h+a*c+n*l-i*r,this._w=a*h-n*r-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const l=1-r*r;if(l<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,a=t.y,r=t.z,l=t.w,c=2*(a*i-r*n),h=2*(r*e-o*i),d=2*(o*n-a*e);return this.x=e+l*c+a*d-r*h,this.y=n+l*h+r*c-o*d,this.z=i+l*d+o*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,a=e.x,r=e.y,l=e.z;return this.x=i*l-o*r,this.y=o*a-n*l,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yo=new C,pl=new qn;class Is{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(o,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(t.matrixWorld),this.union(Gs)}const i=t.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Hs.subVectors(this.max,ls),Si.subVectors(t.a,ls),bi.subVectors(t.b,ls),wi.subVectors(t.c,ls),kn.subVectors(bi,Si),On.subVectors(wi,bi),ii.subVectors(Si,wi);let e=[0,-kn.z,kn.y,0,-On.z,On.y,0,-ii.z,ii.y,kn.z,0,-kn.x,On.z,0,-On.x,ii.z,0,-ii.x,-kn.y,kn.x,0,-On.y,On.x,0,-ii.y,ii.x,0];return!jo(e,Si,bi,wi,Hs)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,Si,bi,wi,Hs))?!1:(Vs.crossVectors(kn,On),e=[Vs.x,Vs.y,Vs.z],jo(e,Si,bi,wi,Hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new C,new C,new C,new C,new C,new C,new C,new C],dn=new C,Gs=new Is,Si=new C,bi=new C,wi=new C,kn=new C,On=new C,ii=new C,ls=new C,Hs=new C,Vs=new C,si=new C;function jo(s,t,e,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){si.fromArray(s,o);const r=i.x*Math.abs(si.x)+i.y*Math.abs(si.y)+i.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Qd=new Is,cs=new C,qo=new C;class Fs{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let i=0;for(let o=0,a=t.length;o<a;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(qo)),this.expandByPoint(cs.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new C,Ko=new C,Ws=new C,Bn=new C,Zo=new C,Xs=new C,Jo=new C;class Ds{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ko.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),Bn.copy(this.origin).sub(Ko);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),r=Bn.dot(this.direction),l=-Bn.dot(Ws),c=Bn.lengthSq(),h=Math.abs(1-a*a);let d,f,u,g;if(h>0)if(d=a*l-r,f=a*r-l,g=o*h,d>=0)if(f>=-g)if(f<=g){const x=1/h;d*=x,f*=x,u=d*(d+a*f+2*r)+f*(a*d+f+2*l)+c}else f=o,d=Math.max(0,-(a*f+r)),u=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(a*f+r)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*o+r)),f=d>0?-o:Math.min(Math.max(-o,-l),o),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-o,-l),o),u=f*(f+2*l)+c):(d=Math.max(0,-(a*o+r)),f=d>0?o:Math.min(Math.max(-o,-l),o),u=-d*d+f*(f+2*l)+c);else f=a>0?-o:o,d=Math.max(0,-(a*f+r)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ko).addScaledVector(Ws,f),u}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),i=wn.dot(wn)-n*n,o=t.radius*t.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,a,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),d>=0?(r=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(r=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||r>i)||((r>n||n!==n)&&(n=r),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,i,o){Zo.subVectors(e,t),Xs.subVectors(n,t),Jo.crossVectors(Zo,Xs);let a=this.direction.dot(Jo),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Bn.subVectors(this.origin,t);const l=r*this.direction.dot(Xs.crossVectors(Bn,Xs));if(l<0)return null;const c=r*this.direction.dot(Zo.cross(Bn));if(c<0||l+c>a)return null;const h=-r*Bn.dot(Jo);return h<0?null:this.at(h/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,i,o,a,r,l,c,h,d,f,u,g,x,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,l,c,h,d,f,u,g,x,m)}set(t,e,n,i,o,a,r,l,c,h,d,f,u,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=a,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ei.setFromMatrixColumn(t,0).length(),o=1/Ei.setFromMatrixColumn(t,1).length(),a=1/Ei.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=a*h,u=a*d,g=r*h,x=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-x*c,e[9]=-r*l,e[2]=x-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f+x*r,e[4]=g*r-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-r,e[2]=u*r-g,e[6]=x+f*r,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,g=c*h,x=c*d;e[0]=f-x*r,e[4]=-a*d,e[8]=g+u*r,e[1]=u+g*r,e[5]=a*h,e[9]=x-f*r,e[2]=-a*c,e[6]=r,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*d,g=r*h,x=r*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-g,e[2]=-c,e[6]=r*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,g=r*l,x=r*c;e[0]=l*h,e[4]=x-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-r*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-x*d}else if(t.order==="XZY"){const f=a*l,u=a*c,g=r*l,x=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=r*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tu,t,eu)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),zn.crossVectors(n,Je),zn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),zn.crossVectors(n,Je)),zn.normalize(),$s.crossVectors(Je,zn),i[0]=zn.x,i[4]=$s.x,i[8]=Je.x,i[1]=zn.y,i[5]=$s.y,i[9]=Je.y,i[2]=zn.z,i[6]=$s.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],P=n[15],E=i[0],A=i[4],T=i[8],S=i[12],M=i[1],I=i[5],U=i[9],N=i[13],G=i[2],k=i[6],H=i[10],j=i[14],X=i[3],nt=i[7],ct=i[11],yt=i[15];return o[0]=a*E+r*M+l*G+c*X,o[4]=a*A+r*I+l*k+c*nt,o[8]=a*T+r*U+l*H+c*ct,o[12]=a*S+r*N+l*j+c*yt,o[1]=h*E+d*M+f*G+u*X,o[5]=h*A+d*I+f*k+u*nt,o[9]=h*T+d*U+f*H+u*ct,o[13]=h*S+d*N+f*j+u*yt,o[2]=g*E+x*M+m*G+p*X,o[6]=g*A+x*I+m*k+p*nt,o[10]=g*T+x*U+m*H+p*ct,o[14]=g*S+x*N+m*j+p*yt,o[3]=y*E+v*M+_*G+P*X,o[7]=y*A+v*I+_*k+P*nt,o[11]=y*T+v*U+_*H+P*ct,o[15]=y*S+v*N+_*j+P*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],a=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+o*l*d-i*c*d-o*r*f+n*c*f+i*r*u-n*l*u)+x*(+e*l*u-e*c*f+o*a*f-i*a*u+i*c*h-o*l*h)+m*(+e*c*d-e*r*u-o*a*d+n*a*u+o*r*h-n*c*h)+p*(-i*r*h-e*l*d+e*r*f+i*a*d-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=d*m*c-x*f*c+x*l*u-r*m*u-d*l*p+r*f*p,v=g*f*c-h*m*c-g*l*u+a*m*u+h*l*p-a*f*p,_=h*x*c-g*d*c+g*r*u-a*x*u-h*r*p+a*d*p,P=g*d*l-h*x*l-g*r*f+a*x*f+h*r*m-a*d*m,E=e*y+n*v+i*_+o*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=y*A,t[1]=(x*f*o-d*m*o-x*i*u+n*m*u+d*i*p-n*f*p)*A,t[2]=(r*m*o-x*l*o+x*i*c-n*m*c-r*i*p+n*l*p)*A,t[3]=(d*l*o-r*f*o-d*i*c+n*f*c+r*i*u-n*l*u)*A,t[4]=v*A,t[5]=(h*m*o-g*f*o+g*i*u-e*m*u-h*i*p+e*f*p)*A,t[6]=(g*l*o-a*m*o-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*f*o-h*l*o+h*i*c-e*f*c-a*i*u+e*l*u)*A,t[8]=_*A,t[9]=(g*d*o-h*x*o-g*n*u+e*x*u+h*n*p-e*d*p)*A,t[10]=(a*x*o-g*r*o+g*n*c-e*x*c-a*n*p+e*r*p)*A,t[11]=(h*r*o-a*d*o-h*n*c+e*d*c+a*n*u-e*r*u)*A,t[12]=P*A,t[13]=(h*x*i-g*d*i+g*n*f-e*x*f-h*n*m+e*d*m)*A,t[14]=(g*r*i-a*x*i-g*n*l+e*x*l+a*n*m-e*r*m)*A,t[15]=(a*d*i-h*r*i+h*n*l-e*d*l-a*n*f+e*r*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,a=t.x,r=t.y,l=t.z,c=o*a,h=o*r;return this.set(c*a+n,c*r-i*l,c*l+i*r,0,c*r+i*l,h*r+n,h*l-i*a,0,c*l-i*r,h*l+i*a,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,a){return this.set(1,n,o,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,a=e._y,r=e._z,l=e._w,c=o+o,h=a+a,d=r+r,f=o*c,u=o*h,g=o*d,x=a*h,m=a*d,p=r*d,y=l*c,v=l*h,_=l*d,P=n.x,E=n.y,A=n.z;return i[0]=(1-(x+p))*P,i[1]=(u+_)*P,i[2]=(g-v)*P,i[3]=0,i[4]=(u-_)*E,i[5]=(1-(f+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+v)*A,i[9]=(m-y)*A,i[10]=(1-(f+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ei.set(i[0],i[1],i[2]).length();const a=Ei.set(i[4],i[5],i[6]).length(),r=Ei.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],un.copy(this);const c=1/o,h=1/a,d=1/r;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=d,un.elements[9]*=d,un.elements[10]*=d,e.setFromRotationMatrix(un),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,i,o,a,r=Ln){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let u,g;if(r===Ln)u=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Ao)u=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,a,r=Ln){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(a-o),f=(e+t)*c,u=(n+i)*h;let g,x;if(r===Ln)g=(a+o)*d,x=-2*d;else if(r===Ao)g=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ei=new C,un=new me,tu=new C(0,0,0),eu=new C(1,1,1),zn=new C,$s=new C,Je=new C,ml=new me,gl=new qn;class xn{constructor(t=0,e=0,n=0,i=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],a=i[4],r=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ml.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ml,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Dr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nu=0;const _l=new C,Ti=new qn,En=new me,Ys=new C,hs=new C,iu=new C,su=new qn,xl=new C(1,0,0),vl=new C(0,1,0),yl=new C(0,0,1),Ml={type:"added"},ou={type:"removed"},Ai={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Ee extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new C,e=new xn,n=new qn,i=new C(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new jt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(xl,t)}rotateY(t){return this.rotateOnAxis(vl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xl,t)}translateY(t){return this.translateOnAxis(vl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(hs,Ys,this.up):En.lookAt(Ys,hs,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),Ti.setFromRotationMatrix(En),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ml),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ou),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ml),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(t.materials,this.material[l]));i.material=r}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];i.animations.push(o(t.animations,l))}}if(e){const r=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ee.DEFAULT_UP=new C(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new C,Tn=new C,ta=new C,An=new C,Ci=new C,Pi=new C,Sl=new C,ea=new C,na=new C,ia=new C,sa=new pe,oa=new pe,aa=new pe;class ln{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fn.subVectors(t,e),i.cross(fn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){fn.subVectors(i,e),Tn.subVectors(n,e),ta.subVectors(t,e);const a=fn.dot(fn),r=fn.dot(Tn),l=fn.dot(ta),c=Tn.dot(Tn),h=Tn.dot(ta),d=a*c-r*r;if(d===0)return o.set(0,0,0),null;const f=1/d,u=(c*l-r*h)*f,g=(a*h-r*l)*f;return o.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,o,a,r,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,An.x),l.addScaledVector(a,An.y),l.addScaledVector(r,An.z),l)}static getInterpolatedAttribute(t,e,n,i,o,a){return sa.setScalar(0),oa.setScalar(0),aa.setScalar(0),sa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(sa,o.x),a.addScaledVector(oa,o.y),a.addScaledVector(aa,o.z),a}static isFrontFacing(t,e,n,i){return fn.subVectors(n,e),Tn.subVectors(t,e),fn.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),fn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let a,r;Ci.subVectors(i,n),Pi.subVectors(o,n),ea.subVectors(t,n);const l=Ci.dot(ea),c=Pi.dot(ea);if(l<=0&&c<=0)return e.copy(n);na.subVectors(t,i);const h=Ci.dot(na),d=Pi.dot(na);if(h>=0&&d<=h)return e.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ci,a);ia.subVectors(t,o);const u=Ci.dot(ia),g=Pi.dot(ia);if(g>=0&&u<=g)return e.copy(o);const x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(Pi,r);const m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Sl.subVectors(o,i),r=(d-h)/(d-h+(u-g)),e.copy(i).addScaledVector(Sl,r);const p=1/(m+x+f);return a=x*p,r=f*p,e.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},js={h:0,s:0,l:0};function ra(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Gd(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=ra(a,o,t+1/3),this.g=ra(a,o,t),this.b=ra(a,o,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=fe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){const n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return ae.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Qt(Ue.r*255,0,255))*65536+Math.round(Qt(Ue.g*255,0,255))*256+Math.round(Qt(Ue.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,o=Ue.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let l,c;const h=(r+a)/2;if(r===a)l=0,c=0;else{const d=a-r;switch(c=h<=.5?d/(a+r):d/(2-a-r),a){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=fe){ae.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(js);const n=Wo(Gn.h,js.h,e),i=Wo(Gn.s,js.s,e),o=Wo(Gn.l,js.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Ot;Ot.NAMES=oh;let au=0;class Zn extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Vi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Ia,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const l=o[r];delete l.metadata,a.push(l)}return a}if(e){const o=i(t.textures),a=i(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jt extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new C,qs=new Ft;let ru=0;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ru++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gr,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gr&&(t.usage=this.usage),t}}class ah extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rh extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lu=0;const an=new me,la=new Ee,Ri=new C,Qe=new Is,ds=new Is,Ie=new C;class Te extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?rh:ah)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new jt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return la.lookAt(t),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Qe.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];ds.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(Qe.min,ds.min),Qe.expandByPoint(Ie),Ie.addVectors(Qe.max,ds.max),Qe.expandByPoint(Ie)):(Qe.expandByPoint(ds.min),Qe.expandByPoint(ds.max))}Qe.getCenter(n);let i=0;for(let o=0,a=t.count;o<a;o++)Ie.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)Ie.fromBufferAttribute(r,c),l&&(Ri.fromBufferAttribute(t,c),Ie.add(Ri)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let T=0;T<n.count;T++)r[T]=new C,l[T]=new C;const c=new C,h=new C,d=new C,f=new Ft,u=new Ft,g=new Ft,x=new C,m=new C;function p(T,S,M){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),f.fromBufferAttribute(o,T),u.fromBufferAttribute(o,S),g.fromBufferAttribute(o,M),h.sub(c),d.sub(c),u.sub(f),g.sub(f);const I=1/(u.x*g.y-g.x*u.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(I),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(I),r[T].add(x),r[S].add(x),r[M].add(x),l[T].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let T=0,S=y.length;T<S;++T){const M=y[T],I=M.start,U=M.count;for(let N=I,G=I+U;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const v=new C,_=new C,P=new C,E=new C;function A(T){P.fromBufferAttribute(i,T),E.copy(P);const S=r[T];v.copy(S),v.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(E,S);const I=_.dot(l[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,I)}for(let T=0,S=y.length;T<S;++T){const M=y[T],I=M.start,U=M.count;for(let N=I,G=I+U;N<G;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new C,o=new C,a=new C,r=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let f=0,u=t.count;f<u;f+=3){const g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,o),d.subVectors(i,o),h.cross(d),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),r.add(h),l.add(h),c.add(h),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,o),d.subVectors(i,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,f=new c.constructor(l.length*h);let u=0,g=0;for(let x=0,m=l.length;x<m;x++){r.isInterleavedBufferAttribute?u=l[x]*r.data.stride+r.offset:u=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new _n(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const r in i){const l=i[r],c=t(l,n);e.setAttribute(r,c)}const o=this.morphAttributes;for(const r in o){const l=[],c=o[r];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bl=new me,oi=new Ds,Ks=new Fs,wl=new C,Zs=new C,Js=new C,Qs=new C,ca=new C,to=new C,El=new C,eo=new C;class F extends Ee{constructor(t=new Te,e=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(o&&r){to.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=r[l],d=o[l];h!==0&&(ca.fromBufferAttribute(d,t),a?to.addScaledVector(ca,h):to.addScaledVector(ca.sub(e),h))}e.add(to)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(o),oi.copy(t.ray).recast(t.near),!(Ks.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Ks,wl)===null||oi.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(bl.copy(o).invert(),oi.copy(t.ray).applyMatrix4(bl),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,u=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(r.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,P=v;_<P;_+=3){const E=r.getX(_),A=r.getX(_+1),T=r.getX(_+2);i=no(this,p,t,n,c,h,d,E,A,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),x=Math.min(r.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){const y=r.getX(m),v=r.getX(m+1),_=r.getX(m+2);i=no(this,a,t,n,c,h,d,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,P=v;_<P;_+=3){const E=_,A=_+1,T=_+2;i=no(this,p,t,n,c,h,d,E,A,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){const y=m,v=m+1,_=m+2;i=no(this,a,t,n,c,h,d,y,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function cu(s,t,e,n,i,o,a,r){let l;if(t.side===qe?l=n.intersectTriangle(a,o,i,!0,r):l=n.intersectTriangle(i,o,a,t.side===jn,r),l===null)return null;eo.copy(r),eo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:s}}function no(s,t,e,n,i,o,a,r,l,c){s.getVertexPosition(r,Zs),s.getVertexPosition(l,Js),s.getVertexPosition(c,Qs);const h=cu(s,t,e,n,Zs,Js,Qs,El);if(h){const d=new C;ln.getBarycoord(El,Zs,Js,Qs,d),i&&(h.uv=ln.getInterpolatedAttribute(i,r,l,c,d,new Ft)),o&&(h.uv1=ln.getInterpolatedAttribute(o,r,l,c,d,new Ft)),a&&(h.normal=ln.getInterpolatedAttribute(a,r,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:r,b:l,c,normal:new C,materialIndex:0};ln.getNormal(Zs,Js,Qs,f.normal),h.face=f,h.barycoord=d}return h}class Z extends Te{constructor(t=1,e=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,o,0),g("z","y","x",1,-1,n,e,-t,a,o,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function g(x,m,p,y,v,_,P,E,A,T,S){const M=_/A,I=P/T,U=_/2,N=P/2,G=E/2,k=A+1,H=T+1;let j=0,X=0;const nt=new C;for(let ct=0;ct<H;ct++){const yt=ct*I-N;for(let Lt=0;Lt<k;Lt++){const Gt=Lt*M-U;nt[x]=Gt*y,nt[m]=yt*v,nt[p]=G,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Lt/A),d.push(1-ct/T),j+=1}}for(let ct=0;ct<T;ct++)for(let yt=0;yt<A;yt++){const Lt=f+yt+k*ct,Gt=f+yt+k*(ct+1),Y=f+(yt+1)+k*(ct+1),ot=f+(yt+1)+k*ct;l.push(Lt,Gt,ot),l.push(Gt,Y,ot),X+=6}r.addGroup(u,X,S),u+=X,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Z(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(s){const t={};for(let e=0;e<s.length;e++){const n=ns(s[e]);for(const i in n)t[i]=n[i]}return t}function hu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const du={clone:ns,merge:ze};var uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Dn extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uu,this.fragmentShader=fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ch extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Ln}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new C,Tl=new Ft,Al=new Ft;class en extends ch{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,Tl,Al),e.subVectors(Al,Tl)}setViewOffset(t,e,n,i,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Li=-90,Ii=1;class pu extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Li,Ii,t,e);i.layers=this.layers,this.add(i);const o=new en(Li,Ii,t,e);o.layers=this.layers,this.add(o);const a=new en(Li,Ii,t,e);a.layers=this.layers,this.add(a);const r=new en(Li,Ii,t,e);r.layers=this.layers,this.add(r);const l=new en(Li,Ii,t,e);l.layers=this.layers,this.add(l);const c=new en(Li,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,a,r,l]=e;for(const c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class hh extends ke{constructor(t,e,n,i,o,a,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,i,o,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mu extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new hh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Z(5,5,5),o=new Dn({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Xn});o.uniforms.tEquirect.value=e;const a=new F(i,o),r=e.minFilter;return e.minFilter===pi&&(e.minFilter=nn),new pu(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(o)}}class ee extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gu={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(gu)))}return r!==null&&(r.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new Nr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _u extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gr,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new C;class Co{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Co(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ur extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fi;const us=new C,Di=new C,Ni=new C,Ui=new Ft,fs=new Ft,dh=new me,io=new C,ps=new C,so=new C,Cl=new Ft,da=new Ft,Pl=new Ft;class uh extends Ee{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xu(e,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new Co(n,3,0,!1)),Fi.setAttribute("uv",new Co(n,2,3,!1))}this.geometry=Fi,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),dh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ni.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ni.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const a=this.center;oo(io.set(-.5,-.5,0),Ni,a,Di,i,o),oo(ps.set(.5,-.5,0),Ni,a,Di,i,o),oo(so.set(.5,.5,0),Ni,a,Di,i,o),Cl.set(0,0),da.set(1,0),Pl.set(1,1);let r=t.ray.intersectTriangle(io,ps,so,!1,us);if(r===null&&(oo(ps.set(-.5,.5,0),Ni,a,Di,i,o),da.set(0,1),r=t.ray.intersectTriangle(io,so,ps,!1,us),r===null))return;const l=t.ray.origin.distanceTo(us);l<t.near||l>t.far||e.push({distance:l,point:us.clone(),uv:ln.getInterpolation(us,io,ps,so,Cl,da,Pl,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oo(s,t,e,n,i,o){Ui.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(fs.x=o*Ui.x-i*Ui.y,fs.y=i*Ui.x+o*Ui.y):fs.copy(Ui),s.copy(t),s.x+=fs.x,s.y+=fs.y,s.applyMatrix4(dh)}const ua=new C,vu=new C,yu=new jt;class Vn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ua.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yu.getNormalMatrix(t),i=this.coplanarPoint(ua).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Fs,ao=new C;class kr{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,o=new Vn,a=new Vn){this.planes=[t,e,n,i,o,a]}set(t,e,n,i,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln){const n=this.planes,i=t.elements,o=i[0],a=i[1],r=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],u=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-o,f-c,m-u,_-p).normalize(),n[1].setComponents(l+o,f+c,m+u,_+p).normalize(),n[2].setComponents(l+a,f+h,m+g,_+y).normalize(),n[3].setComponents(l-a,f-h,m-g,_-y).normalize(),n[4].setComponents(l-r,f-d,m-x,_-v).normalize(),e===Ln)n[5].setComponents(l+r,f+d,m+x,_+v).normalize();else if(e===Ao)n[5].setComponents(r,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ao.x=i.normal.x>0?t.max.x:t.min.x,ao.y=i.normal.y>0?t.max.y:t.min.y,ao.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Or extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Po=new C,Ro=new C,Rl=new me,ms=new Ds,ro=new Fs,fa=new C,Ll=new C;class fh extends Ee{constructor(t=new Te,e=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Po.fromBufferAttribute(e,i-1),Ro.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Po.distanceTo(Ro);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ro.radius+=o,t.ray.intersectsSphere(ro)===!1)return;Rl.copy(i).invert(),ms.copy(t.ray).applyMatrix4(Rl);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){const p=h.getX(x),y=h.getX(x+1),v=lo(this,t,ms,l,p,y,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(u),p=lo(this,t,ms,l,x,m,g-1);p&&e.push(p)}}else{const u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=c){const p=lo(this,t,ms,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=lo(this,t,ms,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function lo(s,t,e,n,i,o,a){const r=s.geometry.attributes.position;if(Po.fromBufferAttribute(r,i),Ro.fromBufferAttribute(r,o),e.distanceSqToSegment(Po,Ro,fa,Ll)>n)return;fa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(fa);if(!(c<t.near||c>t.far))return{distance:c,point:Ll.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Il=new C,Fl=new C;class Mu extends fh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)Il.fromBufferAttribute(e,i),Fl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Il.distanceTo(Fl);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ph extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dl=new me,xr=new Ds,co=new Fs,ho=new C;class mh extends Ee{constructor(t=new Te,e=new ph){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(i),co.radius+=o,t.ray.intersectsSphere(co)===!1)return;Dl.copy(i).invert(),xr.copy(t.ray).applyMatrix4(Dl);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,x=u;g<x;g++){const m=c.getX(g);ho.fromBufferAttribute(d,m),Nl(ho,m,l,i,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,x=u;g<x;g++)ho.fromBufferAttribute(d,g),Nl(ho,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function Nl(s,t,e,n,i,o,a){const r=xr.distanceSqToPoint(s);if(r<e){const l=new C;xr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ge extends ke{constructor(t,e,n,i,o,a,r,l,c){super(t,e,n,i,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gh extends ke{constructor(t,e,n,i,o,a,r,l,c,h=Wi){if(h!==Wi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Wi&&(n=mi),n===void 0&&h===ts&&(n=Qi),super(null,i,o,a,r,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _h{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let a;e?a=e:a=t*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(i=Math.floor(r+(l-r)/2),c=n[i]-a,c<0)r=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(o-1);const h=n[i],f=n[i+1]-h,u=(a-h)/f;return(i+u)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const a=this.getPoint(i),r=this.getPoint(o),l=e||(a.isVector2?new Ft:new C);return l.copy(r).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],o=[],a=[],r=new C,l=new me;for(let u=0;u<=t;u++){const g=u/t;i[u]=this.getTangentAt(g,new C)}o[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),r.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],r),a[0].crossVectors(i[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),a[u]=a[u-1].clone(),r.crossVectors(i[u-1],i[u]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(Qt(i[u-1].dot(i[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(r,g))}a[u].crossVectors(i[u],o[u])}if(e===!0){let u=Math.acos(Qt(o[0].dot(o[t]),-1,1));u/=t,i[0].dot(r.crossVectors(o[0],o[t]))>0&&(u=-u);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],u*g)),a[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Br(){let s=0,t=0,e=0,n=0;function i(o,a,r,l){s=o,t=r,e=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){i(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,h,d){let f=(a-o)/c-(r-o)/(c+h)+(r-a)/h,u=(r-a)/h-(l-a)/(h+d)+(l-r)/d;f*=h,u*=h,i(a,r,f,u)},calc:function(o){const a=o*o,r=a*o;return s+t*o+e*a+n*r}}}const uo=new C,pa=new Br,ma=new Br,ga=new Br;class Su extends _h{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,o=i.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,h;this.closed||r>0?c=i[(r-1)%o]:(uo.subVectors(i[0],i[1]).add(i[0]),c=uo);const d=i[r%o],f=i[(r+1)%o];if(this.closed||r+2<o?h=i[(r+2)%o]:(uo.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=uo),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),pa.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,x,m),ma.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,x,m),ga.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ma.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ga.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(pa.calc(l),ma.calc(l),ga.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class bu extends _h{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zr extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],a=[],r=[],l=[],c=new C,h=new Ft;a.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends Te{constructor(t=1,e=1,n=1,i=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],d=[],f=[],u=[];let g=0;const x=[],m=n/2;let p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(u,2));function y(){const _=new C,P=new C;let E=0;const A=(e-t)/n;for(let T=0;T<=o;T++){const S=[],M=T/o,I=M*(e-t)+t;for(let U=0;U<=i;U++){const N=U/i,G=N*l+r,k=Math.sin(G),H=Math.cos(G);P.x=I*k,P.y=-M*n+m,P.z=I*H,d.push(P.x,P.y,P.z),_.set(k,A,H).normalize(),f.push(_.x,_.y,_.z),u.push(N,1-M),S.push(g++)}x.push(S)}for(let T=0;T<i;T++)for(let S=0;S<o;S++){const M=x[S][T],I=x[S+1][T],U=x[S+1][T+1],N=x[S][T+1];(t>0||S!==0)&&(h.push(M,I,N),E+=3),(e>0||S!==o-1)&&(h.push(I,U,N),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){const P=g,E=new Ft,A=new C;let T=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*M,0),f.push(0,M,0),u.push(.5,.5),g++;const I=g;for(let U=0;U<=i;U++){const G=U/i*l+r,k=Math.cos(G),H=Math.sin(G);A.x=S*H,A.y=m*M,A.z=S*k,d.push(A.x,A.y,A.z),f.push(0,M,0),E.x=k*.5+.5,E.y=H*.5*M+.5,u.push(E.x,E.y),g++}for(let U=0;U<i;U++){const N=P+U,G=I+U;_===!0?h.push(G,G+1,N):h.push(G+1,G,N),T+=3}c.addGroup(p,T,_===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gr extends qt{constructor(t=1,e=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new Gr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uo extends Te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],a=[];r(i),c(n),h(),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(o.slice(),3)),this.setAttribute("uv",new ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function r(y){const v=new C,_=new C,P=new C;for(let E=0;E<e.length;E+=3)u(e[E+0],v),u(e[E+1],_),u(e[E+2],P),l(v,_,P,y)}function l(y,v,_,P){const E=P+1,A=[];for(let T=0;T<=E;T++){A[T]=[];const S=y.clone().lerp(_,T/E),M=v.clone().lerp(_,T/E),I=E-T;for(let U=0;U<=I;U++)U===0&&T===E?A[T][U]=S:A[T][U]=S.clone().lerp(M,U/I)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){const M=Math.floor(S/2);S%2===0?(f(A[T][M+1]),f(A[T+1][M]),f(A[T][M])):(f(A[T][M+1]),f(A[T+1][M+1]),f(A[T+1][M]))}}function c(y){const v=new C;for(let _=0;_<o.length;_+=3)v.x=o[_+0],v.y=o[_+1],v.z=o[_+2],v.normalize().multiplyScalar(y),o[_+0]=v.x,o[_+1]=v.y,o[_+2]=v.z}function h(){const y=new C;for(let v=0;v<o.length;v+=3){y.x=o[v+0],y.y=o[v+1],y.z=o[v+2];const _=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(_,1-P)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){const v=a[y+0],_=a[y+2],P=a[y+4],E=Math.max(v,_,P),A=Math.min(v,_,P);E>.9&&A<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function u(y,v){const _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const y=new C,v=new C,_=new C,P=new C,E=new Ft,A=new Ft,T=new Ft;for(let S=0,M=0;S<o.length;S+=9,M+=6){y.set(o[S+0],o[S+1],o[S+2]),v.set(o[S+3],o[S+4],o[S+5]),_.set(o[S+6],o[S+7],o[S+8]),E.set(a[M+0],a[M+1]),A.set(a[M+2],a[M+3]),T.set(a[M+4],a[M+5]),P.copy(y).add(v).add(_).divideScalar(3);const I=m(P);x(E,M+0,y,I),x(A,M+2,v,I),x(T,M+4,_,I)}}function x(y,v,_,P){P<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uo(t.vertices,t.indices,t.radius,t.details)}}class Ns extends Uo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ns(t.radius,t.detail)}}class Hr extends Uo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hr(t.radius,t.detail)}}class zt extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,a=e/2,r=Math.floor(n),l=Math.floor(i),c=r+1,h=l+1,d=t/r,f=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*f-a;for(let v=0;v<c;v++){const _=v*d-o;g.push(_,-y,0),x.push(0,0,1),m.push(v/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<r;y++){const v=y+c*p,_=y+c*(p+1),P=y+1+c*(p+1),E=y+1+c*p;u.push(v,_,E),u.push(_,P,E)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vr extends Te{constructor(t=.5,e=1,n=32,i=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const r=[],l=[],c=[],h=[];let d=t;const f=(e-t)/i,u=new C,g=new Ft;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const p=o+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,_=y+n+1,P=y+n+2,E=y+1;r.push(v,_,E),r.push(_,P,E)}}this.setIndex(r),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mn extends Te{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+r,Math.PI);let c=0;const h=[],d=new C,f=new C,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let P=0;P<=e;P++){const E=P/e;d.x=-t*Math.cos(i+E*o)*Math.sin(a+v*r),d.y=t*Math.cos(a+v*r),d.z=t*Math.sin(i+E*o)*Math.sin(a+v*r),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const v=h[p][y+1],_=h[p][y],P=h[p+1][y],E=h[p+1][y+1];(p!==0||a>0)&&u.push(v,_,E),(p!==n-1||l<Math.PI)&&u.push(_,P,E)}this.setIndex(u),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $e extends Te{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],l=[],c=[],h=new C,d=new C,f=new C;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){const x=g/i*o,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){const x=(i+1)*u+g-1,m=(i+1)*(u-1)+g-1,p=(i+1)*(u-1)+g,y=(i+1)*u+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ut extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wu extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Eu extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ul={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Tu{constructor(t,e,n){const i=this;let o=!1,a=0,r=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){r++,o===!1&&i.onStart!==void 0&&i.onStart(h,a,r),o=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,r),a===r&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}}const Au=new Tu;class Wr{constructor(t){this.manager=t!==void 0?t:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,o){n.load(t,i,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";class Cu extends Wr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,a=Ul.get(t);if(a!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(a),o.manager.itemEnd(t)},0),a;const r=Ts("img");function l(){h(),Ul.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(d){h(),i&&i(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(t),r.src=t,r}}class Pu extends Wr{constructor(t){super(t)}load(t,e,n,i){const o=new ke,a=new Cu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(r){o.image=r,o.needsUpdate=!0,e!==void 0&&e(o)},n,i),o}}class ko extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ru extends ko{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new me,kl=new C,Ol=new C;class xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(kl),Ol.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ol),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bl=new me,gs=new C,xa=new C;class Lu extends xh{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),xa.copy(n.position),xa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xa),n.updateMatrixWorld(),i.makeTranslation(-gs.x,-gs.y,-gs.z),Bl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl)}}class pn extends ko{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vh extends ch{constructor(t=-1,e=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Iu extends xh{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fu extends ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Du extends ko{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Nu extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Uu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zl(){return performance.now()}const Gl=new me;class fo{constructor(t,e,n=0,i=1/0){this.ray=new Ds(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gl),this}intersectObject(t,e=!0,n=[]){return vr(t,this,n,e),n.sort(Hl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)vr(t[i],this,n,e);return n.sort(Hl),n}}function Hl(s,t){return s.distance-t.distance}function vr(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let a=0,r=o.length;a<r;a++)vr(o[a],t,e,!0)}}class Vl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ku extends Mu{constructor(t=10,e=10,n=4473924,i=8947848){n=new Ot(n),i=new Ot(i);const o=e/2,a=t/e,r=t/2,l=[],c=[];for(let f=0,u=0,g=-r;f<=e;f++,g+=a){l.push(-r,0,g,r,0,g),l.push(g,0,-r,g,0,r);const x=f===o?n:i;x.toArray(c,u),u+=3,x.toArray(c,u),u+=3,x.toArray(c,u),u+=3,x.toArray(c,u),u+=3}const h=new Te;h.setAttribute("position",new ne(l,3)),h.setAttribute("color",new ne(c,3));const d=new Or({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Ou extends xi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Wl(s,t,e,n){const i=Bu(n);switch(e){case jc:return s*t;case Kc:return s*t;case Zc:return s*t*2;case Jc:return s*t/i.components*i.byteLength;case Rr:return s*t/i.components*i.byteLength;case Qc:return s*t*2/i.components*i.byteLength;case Lr:return s*t*2/i.components*i.byteLength;case qc:return s*t*3/i.components*i.byteLength;case mn:return s*t*4/i.components*i.byteLength;case Ir:return s*t*4/i.components*i.byteLength;case vo:case yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(s,16)*Math.max(t,8)/4;case Wa:case $a:return Math.max(s,8)*Math.max(t,8)/2;case ja:case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case tr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case er:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ir:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case or:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ar:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case rr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case lr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case hr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bo:case dr:case ur:return Math.ceil(s/4)*Math.ceil(t/4)*16;case th:case fr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pr:case mr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bu(s){switch(s){case Fn:case Xc:return{byteLength:1,components:1};case Es:case $c:case Ls:return{byteLength:2,components:1};case Cr:case Pr:return{byteLength:2,components:4};case mi:case Ar:case Rn:return{byteLength:4,components:1};case Yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tr);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let s=null,t=!1,e=null,n=null;function i(o,a){e(o,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function zu(s){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),r.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,r),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){const g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){const x=d[u];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(s.deleteBuffer(l.buffer),t.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:i,remove:o,update:a}}var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hu=`#ifdef USE_ALPHAHASH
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
#endif`,Vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$u=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yu=`#ifdef USE_AOMAP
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
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qu=`#ifdef USE_BATCHING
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
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,ef=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,df=`#define PI 3.141592653589793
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
} // validated`,uf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ff=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,zf=`struct PhysicalMaterial {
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
}`,Gf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,Jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hp=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,jp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,Kp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Gu,alphahash_pars_fragment:Hu,alphamap_fragment:Vu,alphamap_pars_fragment:Wu,alphatest_fragment:Xu,alphatest_pars_fragment:$u,aomap_fragment:Yu,aomap_pars_fragment:ju,batching_pars_vertex:qu,batching_vertex:Ku,begin_vertex:Zu,beginnormal_vertex:Ju,bsdfs:Qu,iridescence_fragment:tf,bumpmap_pars_fragment:ef,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:of,clipping_planes_vertex:af,color_fragment:rf,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:hf,common:df,cube_uv_reflection_fragment:uf,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:_f,colorspace_fragment:xf,colorspace_pars_fragment:vf,envmap_fragment:yf,envmap_common_pars_fragment:Mf,envmap_pars_fragment:Sf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Df,envmap_vertex:wf,fog_vertex:Ef,fog_pars_vertex:Tf,fog_fragment:Af,fog_pars_fragment:Cf,gradientmap_pars_fragment:Pf,lightmap_pars_fragment:Rf,lights_lambert_fragment:Lf,lights_lambert_pars_fragment:If,lights_pars_begin:Ff,lights_toon_fragment:Nf,lights_toon_pars_fragment:Uf,lights_phong_fragment:kf,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:zf,lights_fragment_begin:Gf,lights_fragment_maps:Hf,lights_fragment_end:Vf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Yf,map_fragment:jf,map_pars_fragment:qf,map_particle_fragment:Kf,map_particle_pars_fragment:Zf,metalnessmap_fragment:Jf,metalnessmap_pars_fragment:Qf,morphinstance_vertex:tp,morphcolor_vertex:ep,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:op,normal_fragment_maps:ap,normal_pars_fragment:rp,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:hp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:_p,project_vertex:xp,dithering_fragment:vp,dithering_pars_fragment:yp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:wp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Tp,skinbase_vertex:Ap,skinning_pars_vertex:Cp,skinning_vertex:Pp,skinnormal_vertex:Rp,specularmap_fragment:Lp,specularmap_pars_fragment:Ip,tonemapping_fragment:Fp,tonemapping_pars_fragment:Dp,transmission_fragment:Np,transmission_pars_fragment:Up,uv_pars_fragment:kp,uv_pars_vertex:Op,uv_vertex:Bp,worldpos_vertex:zp,background_vert:Gp,background_frag:Hp,backgroundCube_vert:Vp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:$p,depth_vert:Yp,depth_frag:jp,distanceRGBA_vert:qp,distanceRGBA_frag:Kp,equirect_vert:Zp,equirect_frag:Jp,linedashed_vert:Qp,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:o0,meshmatcap_frag:a0,meshnormal_vert:r0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:d0,meshphysical_frag:u0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:x0,sprite_vert:v0,sprite_frag:y0},ft={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},vn={basic:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ze([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ze([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ze([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ze([ft.points,ft.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ze([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ze([ft.common,ft.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ze([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ze([ft.sprite,ft.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:ze([ft.common,ft.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:ze([ft.lights,ft.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};vn.physical={uniforms:ze([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const po={r:0,b:0,g:0},ri=new xn,M0=new me;function S0(s,t,e,n,i,o,a){const r=new Ot(0);let l=o===!0?0:1,c,h,d=null,f=0,u=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const P=g(v);P===null?p(r,l):P&&P.isColor&&(p(P,1),_=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){const P=g(_);P&&(P.isCubeTexture||P.mapping===No)?(h===void 0&&(h=new F(new Z(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:ns(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ri.copy(_.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(ri)),h.material.toneMapped=ae.getTransfer(P.colorSpace)!==he,(d!==P||f!==P.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=P,f=P.version,u=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new F(new zt(2,2),new Dn({name:"BackgroundMaterial",uniforms:ns(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(P.colorSpace)!==he,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=P,f=P.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(po,lh(s)),n.buffers.color.setClear(po.r,po.g,po.b,_,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(v,_=1){r.set(v),l=_,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(r,l)},render:x,addToRenderList:m,dispose:y}}function b0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let o=i,a=!1;function r(M,I,U,N,G){let k=!1;const H=d(N,U,I);o!==H&&(o=H,c(o.object)),k=u(M,N,U,G),k&&g(M,N,U,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(M,I,U,N),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,I,U){const N=U.wireframe===!0;let G=n[M.id];G===void 0&&(G={},n[M.id]=G);let k=G[I.id];k===void 0&&(k={},G[I.id]=k);let H=k[N];return H===void 0&&(H=f(l()),k[N]=H),H}function f(M){const I=[],U=[],N=[];for(let G=0;G<e;G++)I[G]=0,U[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function u(M,I,U,N){const G=o.attributes,k=I.attributes;let H=0;const j=U.getAttributes();for(const X in j)if(j[X].location>=0){const ct=G[X];let yt=k[X];if(yt===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;H++}return o.attributesNum!==H||o.index!==N}function g(M,I,U,N){const G={},k=I.attributes;let H=0;const j=U.getAttributes();for(const X in j)if(j[X].location>=0){let ct=k[X];ct===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));const yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),G[X]=yt,H++}o.attributes=G,o.attributesNum=H,o.index=N}function x(){const M=o.newAttributes;for(let I=0,U=M.length;I<U;I++)M[I]=0}function m(M){p(M,0)}function p(M,I){const U=o.newAttributes,N=o.enabledAttributes,G=o.attributeDivisors;U[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),G[M]!==I&&(s.vertexAttribDivisor(M,I),G[M]=I)}function y(){const M=o.newAttributes,I=o.enabledAttributes;for(let U=0,N=I.length;U<N;U++)I[U]!==M[U]&&(s.disableVertexAttribArray(U),I[U]=0)}function v(M,I,U,N,G,k,H){H===!0?s.vertexAttribIPointer(M,I,U,G,k):s.vertexAttribPointer(M,I,U,N,G,k)}function _(M,I,U,N){x();const G=N.attributes,k=U.getAttributes(),H=I.defaultAttributeValues;for(const j in k){const X=k[j];if(X.location>=0){let nt=G[j];if(nt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor)),nt!==void 0){const ct=nt.normalized,yt=nt.itemSize,Lt=t.get(nt);if(Lt===void 0)continue;const Gt=Lt.buffer,Y=Lt.type,ot=Lt.bytesPerElement,xt=Y===s.INT||Y===s.UNSIGNED_INT||nt.gpuType===Ar;if(nt.isInterleavedBufferAttribute){const st=nt.data,It=st.stride,et=nt.offset;if(st.isInstancedInterleavedBuffer){for(let at=0;at<X.locationSize;at++)p(X.location+at,st.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<X.locationSize;at++)m(X.location+at);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let at=0;at<X.locationSize;at++)v(X.location+at,yt/X.locationSize,Y,ct,It*ot,(et+yt/X.locationSize*at)*ot,xt)}else{if(nt.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)p(X.location+st,nt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let st=0;st<X.locationSize;st++)m(X.location+st);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let st=0;st<X.locationSize;st++)v(X.location+st,yt/X.locationSize,Y,ct,yt*ot,yt/X.locationSize*st*ot,xt)}}else if(H!==void 0){const ct=H[j];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(X.location,ct);break;case 3:s.vertexAttrib3fv(X.location,ct);break;case 4:s.vertexAttrib4fv(X.location,ct);break;default:s.vertexAttrib1fv(X.location,ct)}}}}y()}function P(){T();for(const M in n){const I=n[M];for(const U in I){const N=I[U];for(const G in N)h(N[G].object),delete N[G];delete I[U]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const U in I){const N=I[U];for(const G in N)h(N[G].object),delete N[G];delete I[U]}delete n[M.id]}function A(M){for(const I in n){const U=n[I];if(U[M.id]===void 0)continue;const N=U[M.id];for(const G in N)h(N[G].object),delete N[G];delete U[M.id]}}function T(){S(),a=!0,o!==i&&(o=i,c(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:T,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function w0(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function l(c,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function E0(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==mn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const T=A===Ls&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!T)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function T0(s){const t=this;let e=null,n=0,i=!1,o=!1;const a=new Vn,r=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||o&&!m)o?h(null):c();else{const y=o?0:n,v=y*4;let _=p.clippingState||null;l.value=_,_=h(g,f,v,u);for(let P=0;P!==v;++P)_[P]=e[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=u+x*4,y=f.matrixWorldInverse;r.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=u;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(y,r),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function A0(s){let t=new WeakMap;function e(a,r){return r===za?a.mapping=Zi:r===Ga&&(a.mapping=Ji),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===za||r===Ga)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new mu(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Gi=4,Xl=[.125,.215,.35,.446,.526,.582],ui=20,va=new vh,$l=new Ot;let ya=null,Ma=0,Sa=0,ba=!1;const hi=(1+Math.sqrt(5))/2,ki=1/hi,Yl=[new C(-hi,ki,0),new C(hi,ki,0),new C(-ki,0,hi),new C(ki,0,hi),new C(0,hi,-ki),new C(0,hi,ki),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],C0=new C;class jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:a=256,position:r=C0}=o;ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,r),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,Ma,Sa),this._renderer.xr.enabled=ba,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ls,format:mn,colorSpace:es,depthBuffer:!1},i=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P0(o)),this._blurMaterial=R0(o,t,e)}return i}_compileMaterial(t){const e=new F(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,n,i,o){const l=new en(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor($l),d.toneMapping=$n,d.autoClear=!1;const g=new Jt({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),x=new F(new Z,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy($l),m=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[y],o.y,o.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[y],o.z)):(l.up.set(0,c[y],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[y]));const _=this._cubeSize;mo(i,v*_,y>2?_:0,_,_),d.setRenderTarget(i),m&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Zi||t.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new F(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const l=this._cubeSize;mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=Yl[(i-o-1)%Yl.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",o),this._halfBlur(a,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new F(this._lodPlanes[i],c),f=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*ui-1),x=o/g,m=isFinite(o)?1+Math.floor(h*x):ui;m>ui&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const p=[];let y=0;for(let A=0;A<ui;++A){const T=A/x,S=Math.exp(-T*T/2);p.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[i],P=3*_*(i>v-Gi?i-v+Gi:0),E=4*(this._cubeSize-_);mo(e,P,E,3*_,2*_),l.setRenderTarget(e),l.render(d,va)}}function P0(s){const t=[],e=[],n=[];let i=s;const o=s-Gi+1+Xl.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);e.push(r);let l=1/r;a>s-Gi?l=Xl[a-s+Gi-1]:a===0&&(l=0),n.push(l);const c=1/(r-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*u),v=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let E=0;E<u;E++){const A=E%3*2/3-1,T=E>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];y.set(S,x*g*E),v.set(f,m*g*E);const M=[E,E,E,E,E,E];_.set(M,p*g*E)}const P=new Te;P.setAttribute("position",new _n(y,x)),P.setAttribute("uv",new _n(v,m)),P.setAttribute("faceIndex",new _n(_,p)),t.push(P),i>Gi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(s,t,e){const n=new gi(s,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function R0(s,t,e){const n=new Float32Array(ui),i=new C(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Kl(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xr(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Zl(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Xr(){return`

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
	`}function L0(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===za||l===Ga,h=l===Zi||l===Ji;if(c||h){let d=t.get(r);const f=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return e===null&&(e=new jl(s)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const u=r.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new jl(s)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function i(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function o(r){const l=r.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function I0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ci("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function F0(s,t,e,n){const i={},o=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const u=o.get(f);u&&(t.remove(u),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function r(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const u in f)t.update(f[u],s.ARRAY_BUFFER)}function c(d){const f=[],u=d.index,g=d.attributes.position;let x=0;if(u!==null){const y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){const P=y[v+0],E=y[v+1],A=y[v+2];f.push(P,E,E,A,A,P)}}else if(g!==void 0){const y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){const P=v+0,E=v+1,A=v+2;f.push(P,E,E,A,A,P)}}else return;const m=new(ih(f)?rh:ah)(f,1);m.version=x;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const f=o.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return o.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function D0(s,t,e){let n;function i(f){n=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,o,f*a),e.update(u,n,1)}function c(f,u,g){g!==0&&(s.drawElementsInstanced(n,u,o,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,o,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function N0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=r*(o/3);break;case s.LINES:e.lines+=r*(o/2);break;case s.LINE_STRIP:e.lines+=r*(o-1);break;case s.LINE_LOOP:e.lines+=r*o;break;case s.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function U0(s,t,e){const n=new WeakMap,i=new pe;function o(a,r,l){const c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(r);if(f===void 0||f.count!==d){let M=function(){T.dispose(),n.delete(r),r.removeEventListener("dispose",M)};var u=M;f!==void 0&&f.texture.dispose();const g=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],y=r.morphAttributes.normal||[],v=r.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let P=r.attributes.position.count*_,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*E*4*d),T=new sh(A,P,E,d);T.type=Rn,T.needsUpdate=!0;const S=_*4;for(let I=0;I<d;I++){const U=p[I],N=y[I],G=v[I],k=P*E*4*I;for(let H=0;H<U.count;H++){const j=H*S;g===!0&&(i.fromBufferAttribute(U,H),A[k+j+0]=i.x,A[k+j+1]=i.y,A[k+j+2]=i.z,A[k+j+3]=0),x===!0&&(i.fromBufferAttribute(N,H),A[k+j+4]=i.x,A[k+j+5]=i.y,A[k+j+6]=i.z,A[k+j+7]=0),m===!0&&(i.fromBufferAttribute(G,H),A[k+j+8]=i.x,A[k+j+9]=i.y,A[k+j+10]=i.z,A[k+j+11]=G.itemSize===4?i.w:1)}}f={count:d,texture:T,size:new Ft(P,E)},n.set(r,f),r.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function k0(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function a(){i=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}const Mh=new ke,Jl=new gh(1,1),Sh=new sh,bh=new Jd,wh=new hh,Ql=[],tc=[],ec=new Float32Array(16),nc=new Float32Array(9),ic=new Float32Array(4);function os(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Ql[i];if(o===void 0&&(o=new Float32Array(i),Ql[i]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,s[a].toArray(o,r)}return o}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Oo(s,t){let e=tc[t];e===void 0&&(e=new Int32Array(t),tc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function O0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function H0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;ic.set(n),s.uniformMatrix2fv(this.addr,!1,ic),Re(e,n)}}function V0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;nc.set(n),s.uniformMatrix3fv(this.addr,!1,nc),Re(e,n)}}function W0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;ec.set(n),s.uniformMatrix4fv(this.addr,!1,ec),Re(e,n)}}function X0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function Y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function q0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function J0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Jl.compareFunction=nh,o=Jl):o=Mh,e.setTexture2D(t||o,i)}function tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bh,i)}function em(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||wh,i)}function nm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sh,i)}function im(s){switch(s){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return G0;case 35674:return H0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return $0;case 35668:case 35672:return Y0;case 35669:case 35673:return j0;case 5125:return q0;case 36294:return K0;case 36295:return Z0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return em;case 36289:case 36303:case 36311:case 36292:return nm}}function sm(s,t){s.uniform1fv(this.addr,t)}function om(s,t){const e=os(t,this.size,2);s.uniform2fv(this.addr,e)}function am(s,t){const e=os(t,this.size,3);s.uniform3fv(this.addr,e)}function rm(s,t){const e=os(t,this.size,4);s.uniform4fv(this.addr,e)}function lm(s,t){const e=os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cm(s,t){const e=os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function hm(s,t){const e=os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dm(s,t){s.uniform1iv(this.addr,t)}function um(s,t){s.uniform2iv(this.addr,t)}function fm(s,t){s.uniform3iv(this.addr,t)}function pm(s,t){s.uniform4iv(this.addr,t)}function mm(s,t){s.uniform1uiv(this.addr,t)}function gm(s,t){s.uniform2uiv(this.addr,t)}function _m(s,t){s.uniform3uiv(this.addr,t)}function xm(s,t){s.uniform4uiv(this.addr,t)}function vm(s,t,e){const n=this.cache,i=t.length,o=Oo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Mh,o[a])}function ym(s,t,e){const n=this.cache,i=t.length,o=Oo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bh,o[a])}function Mm(s,t,e){const n=this.cache,i=t.length,o=Oo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||wh,o[a])}function Sm(s,t,e){const n=this.cache,i=t.length,o=Oo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Sh,o[a])}function bm(s){switch(s){case 5126:return sm;case 35664:return om;case 35665:return am;case 35666:return rm;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return vm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Mm;case 36289:case 36303:case 36311:case 36292:return Sm}}class wm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=im(e.type)}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bm(e.type)}}class Tm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(t,e[r.id],n)}}}const wa=/(\w+)(\])?(\[|\.)?/g;function sc(s,t){s.seq.push(t),s.map[t.id]=t}function Am(s,t,e){const n=s.name,i=n.length;for(wa.lastIndex=0;;){const o=wa.exec(n),a=wa.lastIndex;let r=o[1];const l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===i){sc(e,c===void 0?new wm(r,s,t):new Em(r,s,t));break}else{let d=e.map[r];d===void 0&&(d=new Tm(r),sc(e,d)),e=d}}}class Eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),a=t.getUniformLocation(e,o.name);Am(o,a,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,a=e.length;o!==a;++o){const r=e[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function oc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Cm=37297;let Pm=0;function Rm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const ac=new jt;function Lm(s){ae._getMatrix(ac,ae.workingColorSpace,s);const t=`mat3( ${ac.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case To:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+Rm(s.getShaderSource(t),a)}else return i}function Im(s,t){const e=Lm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fm(s,t){let e;switch(t){case wd:e="Linear";break;case Ed:e="Reinhard";break;case Td:e="Cineon";break;case Vc:e="ACESFilmic";break;case Cd:e="AgX";break;case Pd:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const go=new C;function Dm(){ae.getLuminanceCoefficients(go);const s=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function Um(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:r}}return e}function ys(s){return s!==""}function lc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Om=/^[ \t]*#include +<([\w\d./]+)>/gm;function yr(s){return s.replace(Om,zm)}const Bm=new Map;function zm(s,t){let e=Zt[t];if(e===void 0){const n=Bm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yr(e)}const Gm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hc(s){return s.replace(Gm,Hm)}function Hm(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function dc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Vm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pn&&(t="SHADOWMAP_TYPE_VSM"),t}function Wm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function $m(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case bd:t="ENVMAP_BLENDING_ADD";break}return t}function Ym(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jm(s,t,e,n){const i=s.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const l=Vm(e),c=Wm(e),h=Xm(e),d=$m(e),f=Ym(e),u=Nm(e),g=Um(o),x=i.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[dc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Zt.tonemapping_pars_fragment:"",e.toneMapping!==$n?Fm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Im("linearToOutputTexel",e.outputColorSpace),Dm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ys).join(`
`)),a=yr(a),a=lc(a,e),a=cc(a,e),r=yr(r),r=lc(r,e),r=cc(r,e),a=hc(a),r=hc(r),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+a,_=y+p+r,P=oc(i,i.VERTEX_SHADER,v),E=oc(i,i.FRAGMENT_SHADER,_);i.attachShader(x,P),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(I){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),N=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(E).trim();let k=!0,H=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,P,E);else{const j=rc(i,P,"vertex"),X=rc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+j+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||G==="")&&(H=!1);H&&(I.diagnostics={runnable:k,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(E),T=new Eo(i,x),S=km(i,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Cm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Pm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}let qm=0;class Km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zm(t),e.set(t,n)),n}}class Zm{constructor(t){this.id=qm++,this.code=t,this.usedTimes=0}}function Jm(s,t,e,n,i,o,a){const r=new Dr,l=new Km,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,U,N){const G=U.fog,k=N.geometry,H=S.isMeshStandardMaterial?U.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),X=j&&j.mapping===No?j.image.height:null,nt=g[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,yt=ct!==void 0?ct.length:0;let Lt=0;k.morphAttributes.position!==void 0&&(Lt=1),k.morphAttributes.normal!==void 0&&(Lt=2),k.morphAttributes.color!==void 0&&(Lt=3);let Gt,Y,ot,xt;if(nt){const ce=vn[nt];Gt=ce.vertexShader,Y=ce.fragmentShader}else Gt=S.vertexShader,Y=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),xt=l.getFragmentShaderID(S);const st=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),et=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,St=!!S.map,Rt=!!S.matcap,Tt=!!j,R=!!S.aoMap,dt=!!S.lightMap,pt=!!S.bumpMap,mt=!!S.normalMap,lt=!!S.displacementMap,Bt=!!S.emissiveMap,bt=!!S.metalnessMap,L=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,J=S.dispersion>0,tt=S.iridescence>0,K=S.sheen>0,Dt=S.transmission>0,ht=b&&!!S.anisotropyMap,wt=V&&!!S.clearcoatMap,te=V&&!!S.clearcoatNormalMap,rt=V&&!!S.clearcoatRoughnessMap,At=tt&&!!S.iridescenceMap,Ht=tt&&!!S.iridescenceThicknessMap,Wt=K&&!!S.sheenColorMap,Ct=K&&!!S.sheenRoughnessMap,ie=!!S.specularMap,Kt=!!S.specularColorMap,ge=!!S.specularIntensityMap,O=Dt&&!!S.transmissionMap,gt=Dt&&!!S.thicknessMap,q=!!S.gradientMap,Q=!!S.alphaMap,Mt=S.alphaTest>0,vt=!!S.alphaHash,Yt=!!S.extensions;let ye=$n;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ye=s.toneMapping);const De={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Gt,fragmentShader:Y,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:et,instancingColor:et&&N.instanceColor!==null,instancingMorph:et&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:es,alphaToCoverage:!!S.alphaToCoverage,map:St,matcap:Rt,envMap:Tt,envMapMode:Tt&&j.mapping,envMapCubeUVHeight:X,aoMap:R,lightMap:dt,bumpMap:pt,normalMap:mt,displacementMap:f&&lt,emissiveMap:Bt,normalMapObjectSpace:mt&&S.normalMapType===Fd,normalMapTangentSpace:mt&&S.normalMapType===eh,metalnessMap:bt,roughnessMap:L,anisotropy:b,anisotropyMap:ht,clearcoat:V,clearcoatMap:wt,clearcoatNormalMap:te,clearcoatRoughnessMap:rt,dispersion:J,iridescence:tt,iridescenceMap:At,iridescenceThicknessMap:Ht,sheen:K,sheenColorMap:Wt,sheenRoughnessMap:Ct,specularMap:ie,specularColorMap:Kt,specularIntensityMap:ge,transmission:Dt,transmissionMap:O,thicknessMap:gt,gradientMap:q,opaque:S.transparent===!1&&S.blending===Vi&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:Mt,alphaHash:vt,combine:S.combine,mapUv:St&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:dt&&x(S.lightMap.channel),bumpMapUv:pt&&x(S.bumpMap.channel),normalMapUv:mt&&x(S.normalMap.channel),displacementMapUv:lt&&x(S.displacementMap.channel),emissiveMapUv:Bt&&x(S.emissiveMap.channel),metalnessMapUv:bt&&x(S.metalnessMap.channel),roughnessMapUv:L&&x(S.roughnessMap.channel),anisotropyMapUv:ht&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(S.sheenRoughnessMap.channel),specularMapUv:ie&&x(S.specularMap.channel),specularColorMapUv:Kt&&x(S.specularColorMap.channel),specularIntensityMapUv:ge&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:gt&&x(S.thicknessMap.channel),alphaMapUv:Q&&x(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(mt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(St||Q),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:St&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===he,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===he,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===je,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),S.push(r.mask)}function _(S){const M=g[S.type];let I;if(M){const U=vn[M];I=du.clone(U.uniforms)}else I=S.uniforms;return I}function P(S,M){let I;for(let U=0,N=h.length;U<N;U++){const G=h[U];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new jm(s,M,S,o),h.push(I)),I}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:T}}function Qm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,l){s.get(a)[r]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function tg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fc(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function a(d,f,u,g,x,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function r(d,f,u,g,x,m){const p=a(d,f,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function l(d,f,u,g,x,m){const p=a(d,f,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||tg),n.length>1&&n.sort(f||uc),i.length>1&&i.sort(f||uc)}function h(){for(let d=t,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:r,unshift:l,finish:h,sort:c}}function eg(){let s=new WeakMap;function t(n,i){const o=s.get(n);let a;return o===void 0?(a=new fc,s.set(n,[a])):i>=o.length?(a=new fc,o.push(a)):a=o[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ng(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Ot};break;case"SpotLight":e={position:new C,direction:new C,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function ig(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let sg=0;function og(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ag(s){const t=new ng,e=ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,o=new me,a=new me;function r(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,P=0,E=0,A=0;c.sort(og);for(let S=0,M=c.length;S<M;S++){const I=c[S],U=I.color,N=I.intensity,G=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*N,d+=U.g*N,f+=U.b*N;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],N);A++}else if(I.isDirectionalLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,X=e.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.directionalShadow[u]=X,n.directionalShadowMap[u]=k,n.directionalShadowMatrix[u]=I.shadow.matrix,y++}n.directional[u]=H,u++}else if(I.isSpotLight){const H=t.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(U).multiplyScalar(N),H.distance=G,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[x]=H;const j=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,j.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=j.matrix,I.castShadow){const X=e.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=k,_++}x++}else if(I.isRectAreaLight){const H=t.get(I);H.color.copy(U).multiplyScalar(N),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){const H=t.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const j=I.shadow,X=e.get(I);X.shadowIntensity=j.intensity,X.shadowBias=j.bias,X.shadowNormalBias=j.normalBias,X.shadowRadius=j.radius,X.shadowMapSize=j.mapSize,X.shadowCameraNear=j.camera.near,X.shadowCameraFar=j.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=H,g++}else if(I.isHemisphereLight){const H=t.get(I);H.skyColor.copy(I.color).multiplyScalar(N),H.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=H,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==u||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==y||T.numPointShadows!==v||T.numSpotShadows!==_||T.numSpotMaps!==P||T.numLightProbes!==A)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,T.directionalLength=u,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=y,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=P,T.numLightProbes=A,n.version=sg++)}function l(c,h){let d=0,f=0,u=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const v=c[p];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(v.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:r,setupView:l,state:n}}function pc(s){const t=new ag(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:l,pushLight:o,pushShadow:a}}function rg(s){let t=new WeakMap;function e(i,o=0){const a=t.get(i);let r;return a===void 0?(r=new pc(s),t.set(i,[r])):o>=a.length?(r=new pc(s),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cg=`uniform sampler2D shadow_pass;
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
}`;function hg(s,t,e){let n=new kr;const i=new Ft,o=new Ft,a=new pe,r=new wu({depthPacking:Id}),l=new Eu,c={},h=e.maxTextureSize,d={[jn]:qe,[qe]:jn,[je]:je},f=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:lg,fragmentShader:cg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const g=new Te;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new F(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let p=this.type;this.render=function(E,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Xn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==Pn&&this.type===Pn,G=p===Pn&&this.type!==Pn;for(let k=0,H=E.length;k<H;k++){const j=E[k],X=j.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const nt=X.getFrameExtents();if(i.multiply(nt),o.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/nt.x),i.x=o.x*nt.x,X.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/nt.y),i.y=o.y*nt.y,X.mapSize.y=o.y)),X.map===null||N===!0||G===!0){const yt=this.type!==Pn?{minFilter:gn,magFilter:gn}:{};X.map!==null&&X.map.dispose(),X.map=new gi(i.x,i.y,yt),X.map.texture.name=j.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ct=X.getViewportCount();for(let yt=0;yt<ct;yt++){const Lt=X.getViewport(yt);a.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),U.viewport(a),X.updateMatrices(j,yt),n=X.getFrustum(),_(A,T,X.camera,j,this.type)}X.isPointLightShadow!==!0&&this.type===Pn&&y(X,T),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,I)};function y(E,A){const T=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new gi(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,T,f,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,T,u,x,null)}function v(E,A,T,S){let M=null;const I=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=T.isPointLight===!0?l:r,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const U=M.uuid,N=A.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let k=G[N];k===void 0&&(k=M.clone(),G[N]=k,A.addEventListener("dispose",P)),M=k}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Pn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=T}return M}function _(E,A,T,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Pn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const N=t.update(E),G=E.material;if(Array.isArray(G)){const k=N.groups;for(let H=0,j=k.length;H<j;H++){const X=k[H],nt=G[X.materialIndex];if(nt&&nt.visible){const ct=v(E,nt,S,M);E.onBeforeShadow(s,E,A,T,N,ct,X),s.renderBufferDirect(T,null,N,ct,E,X),E.onAfterShadow(s,E,A,T,N,ct,X)}}}else if(G.visible){const k=v(E,G,S,M);E.onBeforeShadow(s,E,A,T,N,k,null),s.renderBufferDirect(T,null,N,k,E,null),E.onAfterShadow(s,E,A,T,N,k,null)}}const U=E.children;for(let N=0,G=U.length;N<G;N++)_(U[N],A,T,S,M)}function P(E){E.target.removeEventListener("dispose",P);for(const T in c){const S=c[T],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const dg={[Fa]:Da,[Na]:Oa,[Ua]:Ba,[Ki]:ka,[Da]:Fa,[Oa]:Na,[Ba]:Ua,[ka]:Ki};function ug(s,t){function e(){let O=!1;const gt=new pe;let q=null;const Q=new pe(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!O&&(s.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,vt,Yt,ye,De){De===!0&&(Mt*=ye,vt*=ye,Yt*=ye),gt.set(Mt,vt,Yt,ye),Q.equals(gt)===!1&&(s.clearColor(Mt,vt,Yt,ye),Q.copy(gt))},reset:function(){O=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,gt=!1,q=null,Q=null,Mt=null;return{setReversed:function(vt){if(gt!==vt){const Yt=t.get("EXT_clip_control");gt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Mt;Mt=null,this.setClear(ye)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?st(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(vt){q!==vt&&!O&&(s.depthMask(vt),q=vt)},setFunc:function(vt){if(gt&&(vt=dg[vt]),Q!==vt){switch(vt){case Fa:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Na:s.depthFunc(s.LESS);break;case Ki:s.depthFunc(s.LEQUAL);break;case Ua:s.depthFunc(s.EQUAL);break;case ka:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=vt}},setLocked:function(vt){O=vt},setClear:function(vt){Mt!==vt&&(gt&&(vt=1-vt),s.clearDepth(vt),Mt=vt)},reset:function(){O=!1,q=null,Q=null,Mt=null,gt=!1}}}function i(){let O=!1,gt=null,q=null,Q=null,Mt=null,vt=null,Yt=null,ye=null,De=null;return{setTest:function(ce){O||(ce?st(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(ce){gt!==ce&&!O&&(s.stencilMask(ce),gt=ce)},setFunc:function(ce,cn,Sn){(q!==ce||Q!==cn||Mt!==Sn)&&(s.stencilFunc(ce,cn,Sn),q=ce,Q=cn,Mt=Sn)},setOp:function(ce,cn,Sn){(vt!==ce||Yt!==cn||ye!==Sn)&&(s.stencilOp(ce,cn,Sn),vt=ce,Yt=cn,ye=Sn)},setLocked:function(ce){O=ce},setClear:function(ce){De!==ce&&(s.clearStencil(ce),De=ce)},reset:function(){O=!1,gt=null,q=null,Q=null,Mt=null,vt=null,Yt=null,ye=null,De=null}}}const o=new e,a=new n,r=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,P=null,E=null,A=new Ot(0,0,0),T=0,S=!1,M=null,I=null,U=null,N=null,G=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,j=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=j>=2);let nt=null,ct={};const yt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Gt=new pe().fromArray(yt),Y=new pe().fromArray(Lt);function ot(O,gt,q,Q){const Mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(O,vt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<q;Yt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(gt+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return vt}const xt={};xt[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),st(s.DEPTH_TEST),a.setFunc(Ki),pt(!1),mt(ol),st(s.CULL_FACE),R(Xn);function st(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function It(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function et(O,gt){return d[O]!==gt?(s.bindFramebuffer(O,gt),d[O]=gt,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=gt),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function at(O,gt){let q=u,Q=!1;if(O){q=f.get(gt),q===void 0&&(q=[],f.set(gt,q));const Mt=O.textures;if(q.length!==Mt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Yt=Mt.length;vt<Yt;vt++)q[vt]=s.COLOR_ATTACHMENT0+vt;q.length=Mt.length,Q=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,Q=!0);Q&&s.drawBuffers(q)}function St(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Rt={[di]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};Rt[rd]=s.MIN,Rt[ld]=s.MAX;const Tt={[cd]:s.ZERO,[hd]:s.ONE,[dd]:s.SRC_COLOR,[La]:s.SRC_ALPHA,[_d]:s.SRC_ALPHA_SATURATE,[md]:s.DST_COLOR,[fd]:s.DST_ALPHA,[ud]:s.ONE_MINUS_SRC_COLOR,[Ia]:s.ONE_MINUS_SRC_ALPHA,[gd]:s.ONE_MINUS_DST_COLOR,[pd]:s.ONE_MINUS_DST_ALPHA,[xd]:s.CONSTANT_COLOR,[vd]:s.ONE_MINUS_CONSTANT_COLOR,[yd]:s.CONSTANT_ALPHA,[Md]:s.ONE_MINUS_CONSTANT_ALPHA};function R(O,gt,q,Q,Mt,vt,Yt,ye,De,ce){if(O===Xn){x===!0&&(It(s.BLEND),x=!1);return}if(x===!1&&(st(s.BLEND),x=!0),O!==sd){if(O!==m||ce!==S){if((p!==di||_!==di)&&(s.blendEquation(s.FUNC_ADD),p=di,_=di),ce)switch(O){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case al:s.blendFunc(s.ONE,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case al:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,v=null,P=null,E=null,A.set(0,0,0),T=0,m=O,S=ce}return}Mt=Mt||gt,vt=vt||q,Yt=Yt||Q,(gt!==p||Mt!==_)&&(s.blendEquationSeparate(Rt[gt],Rt[Mt]),p=gt,_=Mt),(q!==y||Q!==v||vt!==P||Yt!==E)&&(s.blendFuncSeparate(Tt[q],Tt[Q],Tt[vt],Tt[Yt]),y=q,v=Q,P=vt,E=Yt),(ye.equals(A)===!1||De!==T)&&(s.blendColor(ye.r,ye.g,ye.b,De),A.copy(ye),T=De),m=O,S=!1}function dt(O,gt){O.side===je?It(s.CULL_FACE):st(s.CULL_FACE);let q=O.side===qe;gt&&(q=!q),pt(q),O.blending===Vi&&O.transparent===!1?R(Xn):R(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),o.setMask(O.colorWrite);const Q=O.stencilWrite;r.setTest(Q),Q&&(r.setMask(O.stencilWriteMask),r.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),r.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Bt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function mt(O){O!==nd?(st(s.CULL_FACE),O!==I&&(O===ol?s.cullFace(s.BACK):O===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),I=O}function lt(O){O!==U&&(H&&s.lineWidth(O),U=O)}function Bt(O,gt,q){O?(st(s.POLYGON_OFFSET_FILL),(N!==gt||G!==q)&&(s.polygonOffset(gt,q),N=gt,G=q)):It(s.POLYGON_OFFSET_FILL)}function bt(O){O?st(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function L(O){O===void 0&&(O=s.TEXTURE0+k-1),nt!==O&&(s.activeTexture(O),nt=O)}function b(O,gt,q){q===void 0&&(nt===null?q=s.TEXTURE0+k-1:q=nt);let Q=ct[q];Q===void 0&&(Q={type:void 0,texture:void 0},ct[q]=Q),(Q.type!==O||Q.texture!==gt)&&(nt!==q&&(s.activeTexture(q),nt=q),s.bindTexture(O,gt||xt[O]),Q.type=O,Q.texture=gt)}function V(){const O=ct[nt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function te(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(O){Gt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Gt.copy(O))}function Ct(O){Y.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function ie(O,gt){let q=c.get(gt);q===void 0&&(q=new WeakMap,c.set(gt,q));let Q=q.get(O);Q===void 0&&(Q=s.getUniformBlockIndex(gt,O.name),q.set(O,Q))}function Kt(O,gt){const Q=c.get(gt).get(O);l.get(gt)!==Q&&(s.uniformBlockBinding(gt,Q,O.__bindingPointIndex),l.set(gt,Q))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ct={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,P=null,E=null,A=new Ot(0,0,0),T=0,S=!1,M=null,I=null,U=null,N=null,G=null,Gt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:st,disable:It,bindFramebuffer:et,drawBuffers:at,useProgram:St,setBlending:R,setMaterial:dt,setFlipSided:pt,setCullFace:mt,setLineWidth:lt,setPolygonOffset:Bt,setScissorTest:bt,activeTexture:L,bindTexture:b,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:At,texImage3D:Ht,updateUBOMapping:ie,uniformBlockBinding:Kt,texStorage2D:te,texStorage3D:rt,texSubImage2D:K,texSubImage3D:Dt,compressedTexSubImage2D:ht,compressedTexSubImage3D:wt,scissor:Wt,viewport:Ct,reset:ge}}function fg(s,t,e,n,i,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return u?new OffscreenCanvas(L,b):Ts("canvas")}function x(L,b,V){let J=1;const tt=bt(L);if((tt.width>V||tt.height>V)&&(J=V/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const K=Math.floor(J*tt.width),Dt=Math.floor(J*tt.height);d===void 0&&(d=g(K,Dt));const ht=b?g(K,Dt):d;return ht.width=K,ht.height=Dt,ht.getContext("2d").drawImage(L,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+Dt+")."),ht}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,b,V,J,tt=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=b;if(b===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),b===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),b===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),b===s.RGBA){const Dt=tt?To:ae.getTransfer(J);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=Dt===he?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(L,b){let V;return L?b===null||b===mi||b===Qi?V=s.DEPTH24_STENCIL8:b===Rn?V=s.DEPTH32F_STENCIL8:b===Es&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===mi||b===Qi?V=s.DEPTH_COMPONENT24:b===Rn?V=s.DEPTH_COMPONENT32F:b===Es&&(V=s.DEPTH_COMPONENT16),V}function P(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==gn&&L.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function E(L){const b=L.target;b.removeEventListener("dispose",E),T(b),b.isVideoTexture&&h.delete(b)}function A(L){const b=L.target;b.removeEventListener("dispose",A),M(b)}function T(L){const b=n.get(L);if(b.__webglInit===void 0)return;const V=L.source,J=f.get(V);if(J){const tt=J[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(L),Object.keys(J).length===0&&f.delete(V)}n.remove(L)}function S(L){const b=n.get(L);s.deleteTexture(b.__webglTexture);const V=L.source,J=f.get(V);delete J[b.__cacheKey],a.memory.textures--}function M(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let tt=0;tt<b.__webglFramebuffer[J].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[J][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=L.textures;for(let J=0,tt=V.length;J<tt;J++){const K=n.get(V[J]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(L)}let I=0;function U(){I=0}function N(){const L=I;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function G(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function k(L,b){const V=n.get(L);if(L.isVideoTexture&&lt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const J=L.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,L,b);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function H(L,b){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function j(L,b){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function X(L,b){const V=n.get(L);if(L.version>0&&V.__version!==L.version){ot(V,L,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const nt={[Ha]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},ct={[gn]:s.NEAREST,[Rd]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Vo]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},yt={[Dd]:s.NEVER,[zd]:s.ALWAYS,[Nd]:s.LESS,[nh]:s.LEQUAL,[Ud]:s.EQUAL,[Bd]:s.GEQUAL,[kd]:s.GREATER,[Od]:s.NOTEQUAL};function Lt(L,b){if(b.type===Rn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===nn||b.magFilter===Vo||b.magFilter===zs||b.magFilter===pi||b.minFilter===nn||b.minFilter===Vo||b.minFilter===zs||b.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,nt[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,nt[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,nt[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ct[b.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,yt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==zs&&b.minFilter!==pi||b.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(L,b){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",E));const J=b.source;let tt=f.get(J);tt===void 0&&(tt={},f.set(J,tt));const K=G(b);if(K!==L.__cacheKey){tt[K]===void 0&&(tt[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[K].usedTimes++;const Dt=tt[L.__cacheKey];Dt!==void 0&&(tt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(b)),L.__cacheKey=K,L.__webglTexture=tt[K].texture}return V}function Y(L,b,V){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);const tt=Gt(L,b),K=b.source;e.bindTexture(J,L.__webglTexture,s.TEXTURE0+V);const Dt=n.get(K);if(K.version!==Dt.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);const ht=ae.getPrimaries(ae.workingColorSpace),wt=b.colorSpace===Wn?null:ae.getPrimaries(b.colorSpace),te=b.colorSpace===Wn||ht===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let rt=x(b.image,!1,i.maxTextureSize);rt=Bt(b,rt);const At=o.convert(b.format,b.colorSpace),Ht=o.convert(b.type);let Wt=v(b.internalFormat,At,Ht,b.colorSpace,b.isVideoTexture);Lt(J,b);let Ct;const ie=b.mipmaps,Kt=b.isVideoTexture!==!0,ge=Dt.__version===void 0||tt===!0,O=K.dataReady,gt=P(b,rt);if(b.isDepthTexture)Wt=_(b.format===ts,b.type),ge&&(Kt?e.texStorage2D(s.TEXTURE_2D,1,Wt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Wt,rt.width,rt.height,0,At,Ht,null));else if(b.isDataTexture)if(ie.length>0){Kt&&ge&&e.texStorage2D(s.TEXTURE_2D,gt,Wt,ie[0].width,ie[0].height);for(let q=0,Q=ie.length;q<Q;q++)Ct=ie[q],Kt?O&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(s.TEXTURE_2D,q,Wt,Ct.width,Ct.height,0,At,Ht,Ct.data);b.generateMipmaps=!1}else Kt?(ge&&e.texStorage2D(s.TEXTURE_2D,gt,Wt,rt.width,rt.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt.width,rt.height,At,Ht,rt.data)):e.texImage2D(s.TEXTURE_2D,0,Wt,rt.width,rt.height,0,At,Ht,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Kt&&ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Wt,ie[0].width,ie[0].height,rt.depth);for(let q=0,Q=ie.length;q<Q;q++)if(Ct=ie[q],b.format!==mn)if(At!==null)if(Kt){if(O)if(b.layerUpdates.size>0){const Mt=Wl(Ct.width,Ct.height,b.format,b.type);for(const vt of b.layerUpdates){const Yt=Ct.data.subarray(vt*Mt/Ct.data.BYTES_PER_ELEMENT,(vt+1)*Mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,vt,Ct.width,Ct.height,1,At,Yt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,rt.depth,At,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Wt,Ct.width,Ct.height,rt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Ct.width,Ct.height,rt.depth,At,Ht,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Wt,Ct.width,Ct.height,rt.depth,0,At,Ht,Ct.data)}else{Kt&&ge&&e.texStorage2D(s.TEXTURE_2D,gt,Wt,ie[0].width,ie[0].height);for(let q=0,Q=ie.length;q<Q;q++)Ct=ie[q],b.format!==mn?At!==null?Kt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Wt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?O&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,Ct.width,Ct.height,At,Ht,Ct.data):e.texImage2D(s.TEXTURE_2D,q,Wt,Ct.width,Ct.height,0,At,Ht,Ct.data)}else if(b.isDataArrayTexture)if(Kt){if(ge&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,Wt,rt.width,rt.height,rt.depth),O)if(b.layerUpdates.size>0){const q=Wl(rt.width,rt.height,b.format,b.type);for(const Q of b.layerUpdates){const Mt=rt.data.subarray(Q*q/rt.data.BYTES_PER_ELEMENT,(Q+1)*q/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,At,Ht,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,At,Ht,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,rt.width,rt.height,rt.depth,0,At,Ht,rt.data);else if(b.isData3DTexture)Kt?(ge&&e.texStorage3D(s.TEXTURE_3D,gt,Wt,rt.width,rt.height,rt.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,At,Ht,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,rt.width,rt.height,rt.depth,0,At,Ht,rt.data);else if(b.isFramebufferTexture){if(ge)if(Kt)e.texStorage2D(s.TEXTURE_2D,gt,Wt,rt.width,rt.height);else{let q=rt.width,Q=rt.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(s.TEXTURE_2D,Mt,Wt,q,Q,0,At,Ht,null),q>>=1,Q>>=1}}else if(ie.length>0){if(Kt&&ge){const q=bt(ie[0]);e.texStorage2D(s.TEXTURE_2D,gt,Wt,q.width,q.height)}for(let q=0,Q=ie.length;q<Q;q++)Ct=ie[q],Kt?O&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,At,Ht,Ct):e.texImage2D(s.TEXTURE_2D,q,Wt,At,Ht,Ct);b.generateMipmaps=!1}else if(Kt){if(ge){const q=bt(rt);e.texStorage2D(s.TEXTURE_2D,gt,Wt,q.width,q.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At,Ht,rt)}else e.texImage2D(s.TEXTURE_2D,0,Wt,At,Ht,rt);m(b)&&p(J),Dt.__version=K.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ot(L,b,V){if(b.image.length!==6)return;const J=Gt(L,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(s.TEXTURE0+V);const Dt=ae.getPrimaries(ae.workingColorSpace),ht=b.colorSpace===Wn?null:ae.getPrimaries(b.colorSpace),wt=b.colorSpace===Wn||Dt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const te=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,At=[];for(let Q=0;Q<6;Q++)!te&&!rt?At[Q]=x(b.image[Q],!0,i.maxCubemapSize):At[Q]=rt?b.image[Q].image:b.image[Q],At[Q]=Bt(b,At[Q]);const Ht=At[0],Wt=o.convert(b.format,b.colorSpace),Ct=o.convert(b.type),ie=v(b.internalFormat,Wt,Ct,b.colorSpace),Kt=b.isVideoTexture!==!0,ge=K.__version===void 0||J===!0,O=tt.dataReady;let gt=P(b,Ht);Lt(s.TEXTURE_CUBE_MAP,b);let q;if(te){Kt&&ge&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,ie,Ht.width,Ht.height);for(let Q=0;Q<6;Q++){q=At[Q].mipmaps;for(let Mt=0;Mt<q.length;Mt++){const vt=q[Mt];b.format!==mn?Wt!==null?Kt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,vt.width,vt.height,Wt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,ie,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,0,0,vt.width,vt.height,Wt,Ct,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt,ie,vt.width,vt.height,0,Wt,Ct,vt.data)}}}else{if(q=b.mipmaps,Kt&&ge){q.length>0&&gt++;const Q=bt(At[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,ie,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,At[Q].width,At[Q].height,Wt,Ct,At[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ie,At[Q].width,At[Q].height,0,Wt,Ct,At[Q].data);for(let Mt=0;Mt<q.length;Mt++){const Yt=q[Mt].image[Q].image;Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Yt.width,Yt.height,Wt,Ct,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,ie,Yt.width,Yt.height,0,Wt,Ct,Yt.data)}}else{Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Wt,Ct,At[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ie,Wt,Ct,At[Q]);for(let Mt=0;Mt<q.length;Mt++){const vt=q[Mt];Kt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,0,0,Wt,Ct,vt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Mt+1,ie,Wt,Ct,vt.image[Q])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),K.__version=tt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function xt(L,b,V,J,tt,K){const Dt=o.convert(V.format,V.colorSpace),ht=o.convert(V.type),wt=v(V.internalFormat,Dt,ht,V.colorSpace),te=n.get(b),rt=n.get(V);if(rt.__renderTarget=b,!te.__hasExternalTextures){const At=Math.max(1,b.width>>K),Ht=Math.max(1,b.height>>K);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,wt,At,Ht,b.depth,0,Dt,ht,null):e.texImage2D(tt,K,wt,At,Ht,0,Dt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),mt(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,tt,rt.__webglTexture,0,pt(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,tt,rt.__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(L,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){const J=b.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=_(b.stencilBuffer,tt),Dt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=pt(b);mt(b)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,K,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,L)}else{const J=b.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],Dt=o.convert(K.format,K.colorSpace),ht=o.convert(K.type),wt=v(K.internalFormat,Dt,ht,K.colorSpace),te=pt(b);V&&mt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,wt,b.width,b.height):mt(b)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,wt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,wt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);const tt=J.__webglTexture,K=pt(b);if(b.depthTexture.format===Wi)mt(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(b.depthTexture.format===ts)mt(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function et(L){const b=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const J=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=J}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");It(b.__webglFramebuffer,L)}else if(V){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=s.createRenderbuffer(),st(b.__webglDepthbuffer[J],L,!1);else{const tt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,K)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),st(b.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(L,b,V){const J=n.get(L);b!==void 0&&xt(J.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&et(L)}function St(L){const b=L.texture,V=n.get(L),J=n.get(b);L.addEventListener("dispose",A);const tt=L.textures,K=L.isWebGLCubeRenderTarget===!0,Dt=tt.length>1;if(Dt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let wt=0;wt<b.mipmaps.length;wt++)V.__webglFramebuffer[ht][wt]=s.createFramebuffer()}else V.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)V.__webglFramebuffer[ht]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let ht=0,wt=tt.length;ht<wt;ht++){const te=n.get(tt[ht]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&mt(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const wt=tt[ht];V.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);const te=o.convert(wt.format,wt.colorSpace),rt=o.convert(wt.type),At=v(wt.internalFormat,te,rt,wt.colorSpace,L.isXRRenderTarget===!0),Ht=pt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,At,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),st(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)xt(V.__webglFramebuffer[ht][wt],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,wt);else xt(V.__webglFramebuffer[ht],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ht=0,wt=tt.length;ht<wt;ht++){const te=tt[ht],rt=n.get(te);e.bindTexture(s.TEXTURE_2D,rt.__webglTexture),Lt(s.TEXTURE_2D,te),xt(V.__webglFramebuffer,L,te,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(te)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Lt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)xt(V.__webglFramebuffer[wt],L,b,s.COLOR_ATTACHMENT0,ht,wt);else xt(V.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,ht,0);m(b)&&p(ht),e.unbindTexture()}L.depthBuffer&&et(L)}function Rt(L){const b=L.textures;for(let V=0,J=b.length;V<J;V++){const tt=b[V];if(m(tt)){const K=y(L),Dt=n.get(tt).__webglTexture;e.bindTexture(K,Dt),p(K),e.unbindTexture()}}}const Tt=[],R=[];function dt(L){if(L.samples>0){if(mt(L)===!1){const b=L.textures,V=L.width,J=L.height;let tt=s.COLOR_BUFFER_BIT;const K=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(L),ht=b.length>1;if(ht)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const te=n.get(b[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,V,J,0,0,V,J,tt,s.NEAREST),l===!0&&(Tt.length=0,R.length=0,Tt.push(s.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Tt.push(K),R.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);const te=n.get(b[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,te,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function pt(L){return Math.min(i.maxSamples,L.samples)}function mt(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(L){const b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Bt(L,b){const V=L.colorSpace,J=L.format,tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==es&&V!==Wn&&(ae.getTransfer(V)===he?(J!==mn||tt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function bt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=X,this.rebindTextures=at,this.setupRenderTarget=St,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=mt}function pg(s,t){function e(n,i=Wn){let o;const a=ae.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Cr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return s.BYTE;if(n===$c)return s.SHORT;if(n===Es)return s.UNSIGNED_SHORT;if(n===Ar)return s.INT;if(n===mi)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===Ls)return s.HALF_FLOAT;if(n===jc)return s.ALPHA;if(n===qc)return s.RGB;if(n===mn)return s.RGBA;if(n===Kc)return s.LUMINANCE;if(n===Zc)return s.LUMINANCE_ALPHA;if(n===Wi)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===Jc)return s.RED;if(n===Rr)return s.RED_INTEGER;if(n===Qc)return s.RG;if(n===Lr)return s.RG_INTEGER;if(n===Ir)return s.RGBA_INTEGER;if(n===vo||n===yo||n===Mo||n===So)if(a===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===$a||n===Ya)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Wa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===qa||n===Ka)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ja||n===qa)return a===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===Ja||n===Qa||n===tr||n===er||n===nr||n===ir||n===sr||n===or||n===ar||n===rr||n===lr||n===cr||n===hr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Za)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===er)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ir)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===or)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ar)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hr)return a===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===dr||n===ur)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===bo)return a===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ur)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===fr||n===pr||n===mr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===bo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===fr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gg=`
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

}`;class _g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ke,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Dn({vertexShader:mg,fragmentShader:gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xg extends xi{constructor(t,e){super();const n=this;let i=null,o=1,a=null,r="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null;const x=new _g,m=e.getContextAttributes();let p=null,y=null;const v=[],_=[],P=new Ft;let E=null;const A=new en;A.viewport=new pe;const T=new en;T.viewport=new pe;const S=[A,T],M=new Nu;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=v[Y];return ot===void 0&&(ot=new ha,v[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=v[Y];return ot===void 0&&(ot=new ha,v[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=v[Y];return ot===void 0&&(ot=new ha,v[Y]=ot),ot.getHandSpace()};function N(Y){const ot=_.indexOf(Y.inputSource);if(ot===-1)return;const xt=v[ot];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||a),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",k);for(let Y=0;Y<v.length;Y++){const ot=_[Y];ot!==null&&(_[Y]=null,v[Y].disconnect(ot))}I=null,U=null,x.reset(),t.setRenderTarget(p),u=null,f=null,d=null,i=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",G),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,st=null,It=null;m.depth&&(It=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?ts:Wi,st=m.stencil?Qi:mi);const et={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:o};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(et),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new gi(f.textureWidth,f.textureHeight,{format:mn,type:Fn,depthTexture:new gh(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new gi(u.framebufferWidth,u.framebufferHeight,{format:mn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(r),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Y){for(let ot=0;ot<Y.removed.length;ot++){const xt=Y.removed[ot],st=_.indexOf(xt);st>=0&&(_[st]=null,v[st].disconnect(xt))}for(let ot=0;ot<Y.added.length;ot++){const xt=Y.added[ot];let st=_.indexOf(xt);if(st===-1){for(let et=0;et<v.length;et++)if(et>=_.length){_.push(xt),st=et;break}else if(_[et]===null){_[et]=xt,st=et;break}if(st===-1)break}const It=v[st];It&&It.connect(xt)}}const H=new C,j=new C;function X(Y,ot,xt){H.setFromMatrixPosition(ot.matrixWorld),j.setFromMatrixPosition(xt.matrixWorld);const st=H.distanceTo(j),It=ot.projectionMatrix.elements,et=xt.projectionMatrix.elements,at=It[14]/(It[10]-1),St=It[14]/(It[10]+1),Rt=(It[9]+1)/It[5],Tt=(It[9]-1)/It[5],R=(It[8]-1)/It[0],dt=(et[8]+1)/et[0],pt=at*R,mt=at*dt,lt=st/(-R+dt),Bt=lt*-R;if(ot.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Bt),Y.translateZ(lt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),It[10]===-1)Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const bt=at+lt,L=St+lt,b=pt-Bt,V=mt+(st-Bt),J=Rt*St/L*bt,tt=Tt*St/L*bt;Y.projectionMatrix.makePerspective(b,V,J,tt,bt,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function nt(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ot=Y.near,xt=Y.far;x.texture!==null&&(x.depthNear>0&&(ot=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),M.near=T.near=A.near=ot,M.far=T.far=A.far=xt,(I!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,U=M.far),A.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|T.layers.mask;const st=Y.parent,It=M.cameras;nt(M,st);for(let et=0;et<It.length;et++)nt(It[et],st);It.length===2?X(M,A,T):M.projectionMatrix.copy(A.projectionMatrix),ct(Y,M,st)};function ct(Y,ot,xt){xt===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_r*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let yt=null;function Lt(Y,ot){if(h=ot.getViewerPose(c||a),g=ot,h!==null){const xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let st=!1;xt.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let at=0;at<xt.length;at++){const St=xt[at];let Rt=null;if(u!==null)Rt=u.getViewport(St);else{const R=d.getViewSubImage(f,St);Rt=R.viewport,at===0&&(t.setRenderTargetTextures(y,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let Tt=S[at];Tt===void 0&&(Tt=new en,Tt.layers.enable(at),Tt.viewport=new pe,S[at]=Tt),Tt.matrix.fromArray(St.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(St.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),at===0&&(M.matrix.copy(Tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Tt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&d){const at=d.getDepthInformation(xt[0]);at&&at.isValid&&at.texture&&x.init(t,at,i.renderState)}}for(let xt=0;xt<v.length;xt++){const st=_[xt],It=v[xt];st!==null&&It!==void 0&&It.update(st,ot,c||a)}yt&&yt(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const Gt=new yh;Gt.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}}const li=new xn,vg=new me;function yg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),x(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,li.copy(_),li.x*=-1,li.y*=-1,li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(li)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mg(s,t,e,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(g(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",m));const P=v.program;n.updateUBOMapping(y,P);const E=t.render.frame;o[y.id]!==E&&(f(y),o[y.id]=E)}function h(y){const v=d();y.__bindingPointIndex=v;const _=s.createBuffer(),P=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<r;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=i[y.id],_=y.uniforms,P=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){const T=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,M=T.length;S<M;S++){const I=T[S];if(u(I,E,S,P)===!0){const U=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let k=0;k<N.length;k++){const H=N[k],j=x(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,U+G,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(y,v,_,P){const E=y.value,A=v+"_"+_;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{const T=P[A];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return P[A]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(y){const v=y.uniforms;let _=0;const P=16;for(let A=0,T=v.length;A<T;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,I=S.length;M<I;M++){const U=S[M],N=Array.isArray(U.value)?U.value:[U.value];for(let G=0,k=N.length;G<k;G++){const H=N[G],j=x(H),X=_%P,nt=X%j.boundary,ct=X+nt;_+=nt,ct!==0&&P-ct<j.storage&&(_+=P-ct),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=j.storage}}}const E=_%P;return E>0&&(_+=P-E),y.__size=_,y.__cache={},this}function x(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete o[v.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},o={}}return{bind:l,update:c,dispose:p}}class Sg{constructor(t={}){const{canvas:e=Vd(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=$n,this.toneMappingExposure=1;const _=this;let P=!1,E=0,A=0,T=null,S=-1,M=null;const I=new pe,U=new pe;let N=null;const G=new Ot(0);let k=0,H=e.width,j=e.height,X=1,nt=null,ct=null;const yt=new pe(0,0,H,j),Lt=new pe(0,0,H,j);let Gt=!1;const Y=new kr;let ot=!1,xt=!1;this.transmissionResolutionScale=1;const st=new me,It=new me,et=new C,at=new pe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Rt=!1;function Tt(){return T===null?X:1}let R=n;function dt(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tr}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),R===null){const B="webgl2";if(R=dt(B,w),R===null)throw dt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let pt,mt,lt,Bt,bt,L,b,V,J,tt,K,Dt,ht,wt,te,rt,At,Ht,Wt,Ct,ie,Kt,ge,O;function gt(){pt=new I0(R),pt.init(),Kt=new pg(R,pt),mt=new E0(R,pt,t,Kt),lt=new ug(R,pt),mt.reverseDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),Bt=new N0(R),bt=new Qm,L=new fg(R,pt,lt,bt,mt,Kt,Bt),b=new A0(_),V=new L0(_),J=new zu(R),ge=new b0(R,J),tt=new F0(R,J,Bt,ge),K=new k0(R,tt,J,Bt),Wt=new U0(R,mt,L),rt=new T0(bt),Dt=new Jm(_,b,V,pt,mt,ge,rt),ht=new yg(_,bt),wt=new eg,te=new rg(pt),Ht=new S0(_,b,V,lt,K,u,l),At=new hg(_,K,mt),O=new Mg(R,Bt,mt,lt),Ct=new w0(R,pt,Bt),ie=new D0(R,pt,Bt),Bt.programs=Dt.programs,_.capabilities=mt,_.extensions=pt,_.properties=bt,_.renderLists=wt,_.shadowMap=At,_.state=lt,_.info=Bt}gt();const q=new xg(_,R);this.xr=q,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(H,j,!1))},this.getSize=function(w){return w.set(H,j)},this.setSize=function(w,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,j=B,e.width=Math.floor(w*X),e.height=Math.floor(B*X),W===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(H*X,j*X).floor()},this.setDrawingBufferSize=function(w,B,W){H=w,j=B,X=W,e.width=Math.floor(w*W),e.height=Math.floor(B*W),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(I)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,B,W,$){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,B,W,$),lt.viewport(I.copy(yt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Lt)},this.setScissor=function(w,B,W,$){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,B,W,$),lt.scissor(U.copy(Lt).multiplyScalar(X).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){lt.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,W=!0){let $=0;if(w){let z=!1;if(T!==null){const it=T.texture.format;z=it===Ir||it===Lr||it===Rr}if(z){const it=T.texture.type,_t=it===Fn||it===mi||it===Es||it===Qi||it===Cr||it===Pr,Et=Ht.getClearColor(),Pt=Ht.getClearAlpha(),Xt=Et.r,$t=Et.g,Nt=Et.b;_t?(g[0]=Xt,g[1]=$t,g[2]=Nt,g[3]=Pt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Xt,x[1]=$t,x[2]=Nt,x[3]=Pt,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}B&&($|=R.DEPTH_BUFFER_BIT),W&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ht.dispose(),wt.dispose(),te.dispose(),bt.dispose(),b.dispose(),V.dispose(),K.dispose(),ge.dispose(),O.dispose(),Dt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Jr),q.removeEventListener("sessionend",Qr),ei.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=Bt.autoReset,B=At.enabled,W=At.autoUpdate,$=At.needsUpdate,z=At.type;gt(),Bt.autoReset=w,At.enabled=B,At.autoUpdate=W,At.needsUpdate=$,At.type=z}function vt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){const B=w.target;B.removeEventListener("dispose",Yt),ye(B)}function ye(w){De(w),bt.remove(w)}function De(w){const B=bt.get(w).programs;B!==void 0&&(B.forEach(function(W){Dt.releaseProgram(W)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,W,$,z,it){B===null&&(B=St);const _t=z.isMesh&&z.matrixWorld.determinant()<0,Et=Kh(w,B,W,$,z);lt.setMaterial($,_t);let Pt=W.index,Xt=1;if($.wireframe===!0){if(Pt=tt.getWireframeAttribute(W),Pt===void 0)return;Xt=2}const $t=W.drawRange,Nt=W.attributes.position;let se=$t.start*Xt,re=($t.start+$t.count)*Xt;it!==null&&(se=Math.max(se,it.start*Xt),re=Math.min(re,(it.start+it.count)*Xt)),Pt!==null?(se=Math.max(se,0),re=Math.min(re,Pt.count)):Nt!=null&&(se=Math.max(se,0),re=Math.min(re,Nt.count));const be=re-se;if(be<0||be===1/0)return;ge.setup(z,$,Et,W,Pt);let Me,oe=Ct;if(Pt!==null&&(Me=J.get(Pt),oe=ie,oe.setIndex(Me)),z.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*Tt()),oe.setMode(R.LINES)):oe.setMode(R.TRIANGLES);else if(z.isLine){let Ut=$.linewidth;Ut===void 0&&(Ut=1),lt.setLineWidth(Ut*Tt()),z.isLineSegments?oe.setMode(R.LINES):z.isLineLoop?oe.setMode(R.LINE_LOOP):oe.setMode(R.LINE_STRIP)}else z.isPoints?oe.setMode(R.POINTS):z.isSprite&&oe.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ci("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,Fe=z._multiDrawCounts,le=z._multiDrawCount,hn=Pt?J.get(Pt).bytesPerElement:1,vi=bt.get($).currentProgram.getUniforms();for(let Ze=0;Ze<le;Ze++)vi.setValue(R,"_gl_DrawID",Ze),oe.render(Ut[Ze]/hn,Fe[Ze])}else if(z.isInstancedMesh)oe.renderInstances(se,be,z.count);else if(W.isInstancedBufferGeometry){const Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Fe=Math.min(W.instanceCount,Ut);oe.renderInstances(se,be,Fe)}else oe.render(se,be)};function ce(w,B,W){w.transparent===!0&&w.side===je&&w.forceSinglePass===!1?(w.side=qe,w.needsUpdate=!0,Bs(w,B,W),w.side=jn,w.needsUpdate=!0,Bs(w,B,W),w.side=je):Bs(w,B,W)}this.compile=function(w,B,W=null){W===null&&(W=w),p=te.get(W),p.init(B),v.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==W&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const $=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let _t=0;_t<it.length;_t++){const Et=it[_t];ce(Et,W,z),$.add(Et)}else ce(it,W,z),$.add(it)}),p=v.pop(),$},this.compileAsync=function(w,B,W=null){const $=this.compile(w,B,W);return new Promise(z=>{function it(){if($.forEach(function(_t){bt.get(_t).currentProgram.isReady()&&$.delete(_t)}),$.size===0){z(w);return}setTimeout(it,10)}pt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let cn=null;function Sn(w){cn&&cn(w)}function Jr(){ei.stop()}function Qr(){ei.start()}const ei=new yh;ei.setAnimationLoop(Sn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(w){cn=w,q.setAnimationLoop(w),w===null?ei.stop():ei.start()},q.addEventListener("sessionstart",Jr),q.addEventListener("sessionend",Qr),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,B,T),p=te.get(w,v.length),p.init(B),v.push(p),It.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(It),xt=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,xt),m=wt.get(w,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Go(it,B,-1/0,_.sortObjects)}Go(w,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(nt,ct),Rt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Rt&&Ht.addToRenderList(m,w),this.info.render.frame++,ot===!0&&rt.beginShadows();const W=p.state.shadowsArray;At.render(W,w,B),ot===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const it=B.cameras;if(z.length>0)for(let _t=0,Et=it.length;_t<Et;_t++){const Pt=it[_t];el($,z,w,Pt)}Rt&&Ht.render(w);for(let _t=0,Et=it.length;_t<Et;_t++){const Pt=it[_t];tl(m,w,Pt,Pt.viewport)}}else z.length>0&&el($,z,w,B),Rt&&Ht.render(w),tl(m,w,B);T!==null&&A===0&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,B),ge.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ot===!0&&rt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Go(w,B,W,$){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){$&&at.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);const _t=K.update(w),Et=w.material;Et.visible&&m.push(w,_t,Et,W,at.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const _t=K.update(w),Et=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),at.copy(w.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),at.copy(_t.boundingSphere.center)),at.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(Et)){const Pt=_t.groups;for(let Xt=0,$t=Pt.length;Xt<$t;Xt++){const Nt=Pt[Xt],se=Et[Nt.materialIndex];se&&se.visible&&m.push(w,_t,se,W,at.z,Nt)}}else Et.visible&&m.push(w,_t,Et,W,at.z,null)}}const it=w.children;for(let _t=0,Et=it.length;_t<Et;_t++)Go(it[_t],B,W,$)}function tl(w,B,W,$){const z=w.opaque,it=w.transmissive,_t=w.transparent;p.setupLightsView(W),ot===!0&&rt.setGlobalState(_.clippingPlanes,W),$&&lt.viewport(I.copy($)),z.length>0&&Os(z,B,W),it.length>0&&Os(it,B,W),_t.length>0&&Os(_t,B,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function el(w,B,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new gi(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Ls:Fn,minFilter:pi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const it=p.state.transmissionRenderTarget[$.id],_t=$.viewport||I;it.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);const Et=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(G),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),Rt&&Ht.render(W);const Pt=_.toneMapping;_.toneMapping=$n;const Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ot===!0&&rt.setGlobalState(_.clippingPlanes,$),Os(w,W,$),L.updateMultisampleRenderTarget(it),L.updateRenderTargetMipmap(it),pt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Nt=0,se=B.length;Nt<se;Nt++){const re=B[Nt],be=re.object,Me=re.geometry,oe=re.material,Ut=re.group;if(oe.side===je&&be.layers.test($.layers)){const Fe=oe.side;oe.side=qe,oe.needsUpdate=!0,nl(be,W,$,Me,oe,Ut),oe.side=Fe,oe.needsUpdate=!0,$t=!0}}$t===!0&&(L.updateMultisampleRenderTarget(it),L.updateRenderTargetMipmap(it))}_.setRenderTarget(Et),_.setClearColor(G,k),Xt!==void 0&&($.viewport=Xt),_.toneMapping=Pt}function Os(w,B,W){const $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,it=w.length;z<it;z++){const _t=w[z],Et=_t.object,Pt=_t.geometry,Xt=$===null?_t.material:$,$t=_t.group;Et.layers.test(W.layers)&&nl(Et,B,W,Pt,Xt,$t)}}function nl(w,B,W,$,z,it){w.onBeforeRender(_,B,W,$,z,it),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(_,B,W,$,w,it),z.transparent===!0&&z.side===je&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,_.renderBufferDirect(W,B,$,z,w,it),z.side=jn,z.needsUpdate=!0,_.renderBufferDirect(W,B,$,z,w,it),z.side=je):_.renderBufferDirect(W,B,$,z,w,it),w.onAfterRender(_,B,W,$,z,it)}function Bs(w,B,W){B.isScene!==!0&&(B=St);const $=bt.get(w),z=p.state.lights,it=p.state.shadowsArray,_t=z.state.version,Et=Dt.getParameters(w,z.state,it,B,W),Pt=Dt.getProgramCacheKey(Et);let Xt=$.programs;$.environment=w.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(w.isMeshStandardMaterial?V:b).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Yt),Xt=new Map,$.programs=Xt);let $t=Xt.get(Pt);if($t!==void 0){if($.currentProgram===$t&&$.lightsStateVersion===_t)return sl(w,Et),$t}else Et.uniforms=Dt.getUniforms(w),w.onBeforeCompile(Et,_),$t=Dt.acquireProgram(Et,Pt),Xt.set(Pt,$t),$.uniforms=Et.uniforms;const Nt=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Nt.clippingPlanes=rt.uniform),sl(w,Et),$.needsLights=Jh(w),$.lightsStateVersion=_t,$.needsLights&&(Nt.ambientLightColor.value=z.state.ambient,Nt.lightProbe.value=z.state.probe,Nt.directionalLights.value=z.state.directional,Nt.directionalLightShadows.value=z.state.directionalShadow,Nt.spotLights.value=z.state.spot,Nt.spotLightShadows.value=z.state.spotShadow,Nt.rectAreaLights.value=z.state.rectArea,Nt.ltc_1.value=z.state.rectAreaLTC1,Nt.ltc_2.value=z.state.rectAreaLTC2,Nt.pointLights.value=z.state.point,Nt.pointLightShadows.value=z.state.pointShadow,Nt.hemisphereLights.value=z.state.hemi,Nt.directionalShadowMap.value=z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Nt.spotShadowMap.value=z.state.spotShadowMap,Nt.spotLightMatrix.value=z.state.spotLightMatrix,Nt.spotLightMap.value=z.state.spotLightMap,Nt.pointShadowMap.value=z.state.pointShadowMap,Nt.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=$t,$.uniformsList=null,$t}function il(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Eo.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function sl(w,B){const W=bt.get(w);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Kh(w,B,W,$,z){B.isScene!==!0&&(B=St),L.resetTextureUnits();const it=B.fog,_t=$.isMeshStandardMaterial?B.environment:null,Et=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:es,Pt=($.isMeshStandardMaterial?V:b).get($.envMap||_t),Xt=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,$t=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Nt=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,re=!!W.morphAttributes.color;let be=$n;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(be=_.toneMapping);const Me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=Me!==void 0?Me.length:0,Ut=bt.get($),Fe=p.state.lights;if(ot===!0&&(xt===!0||w!==M)){const Oe=w===M&&$.id===S;rt.setState($,w,Oe)}let le=!1;$.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Fe.state.version||Ut.outputColorSpace!==Et||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Pt||$.fog===!0&&Ut.fog!==it||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==rt.numPlanes||Ut.numIntersection!==rt.numIntersection)||Ut.vertexAlphas!==Xt||Ut.vertexTangents!==$t||Ut.morphTargets!==Nt||Ut.morphNormals!==se||Ut.morphColors!==re||Ut.toneMapping!==be||Ut.morphTargetsCount!==oe)&&(le=!0):(le=!0,Ut.__version=$.version);let hn=Ut.currentProgram;le===!0&&(hn=Bs($,B,z));let vi=!1,Ze=!1,rs=!1;const _e=hn.getUniforms(),sn=Ut.uniforms;if(lt.useProgram(hn.program)&&(vi=!0,Ze=!0,rs=!0),$.id!==S&&(S=$.id,Ze=!0),vi||M!==w){lt.buffers.depth.getReversed()?(st.copy(w.projectionMatrix),Xd(st),$d(st),_e.setValue(R,"projectionMatrix",st)):_e.setValue(R,"projectionMatrix",w.projectionMatrix),_e.setValue(R,"viewMatrix",w.matrixWorldInverse);const He=_e.map.cameraPosition;He!==void 0&&He.setValue(R,et.setFromMatrixPosition(w.matrixWorld)),mt.logarithmicDepthBuffer&&_e.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Ze=!0,rs=!0)}if(z.isSkinnedMesh){_e.setOptional(R,z,"bindMatrix"),_e.setOptional(R,z,"bindMatrixInverse");const Oe=z.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(R,"boneTexture",Oe.boneTexture,L))}z.isBatchedMesh&&(_e.setOptional(R,z,"batchingTexture"),_e.setValue(R,"batchingTexture",z._matricesTexture,L),_e.setOptional(R,z,"batchingIdTexture"),_e.setValue(R,"batchingIdTexture",z._indirectTexture,L),_e.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(R,"batchingColorTexture",z._colorsTexture,L));const on=W.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Wt.update(z,W,hn),(Ze||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,_e.setValue(R,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(sn.envMap.value=Pt,sn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),Ze&&(_e.setValue(R,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Zh(sn,rs),it&&$.fog===!0&&ht.refreshFogUniforms(sn,it),ht.refreshMaterialUniforms(sn,$,X,j,p.state.transmissionRenderTarget[w.id]),Eo.upload(R,il(Ut),sn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Eo.upload(R,il(Ut),sn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(R,"center",z.center),_e.setValue(R,"modelViewMatrix",z.modelViewMatrix),_e.setValue(R,"normalMatrix",z.normalMatrix),_e.setValue(R,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Oe=$.uniformsGroups;for(let He=0,Ho=Oe.length;He<Ho;He++){const ni=Oe[He];O.update(ni,hn),O.bind(ni,hn)}}return hn}function Zh(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Jh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,B,W){bt.get(w.texture).__webglTexture=B,bt.get(w.depthTexture).__webglTexture=W;const $=bt.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const W=bt.get(w);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const Qh=R.createFramebuffer();this.setRenderTarget=function(w,B=0,W=0){T=w,E=B,A=W;let $=!0,z=null,it=!1,_t=!1;if(w){const Pt=bt.get(w);if(Pt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Pt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Pt.__hasExternalTextures)L.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Nt=w.depthTexture;if(Pt.__boundDepthTexture!==Nt){if(Nt!==null&&bt.has(Nt)&&(w.width!==Nt.image.width||w.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(_t=!0);const $t=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[B])?z=$t[B][W]:z=$t[B],it=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?z=bt.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?z=$t[W]:z=$t,I.copy(w.viewport),U.copy(w.scissor),N=w.scissorTest}else I.copy(yt).multiplyScalar(X).floor(),U.copy(Lt).multiplyScalar(X).floor(),N=Gt;if(W!==0&&(z=Qh),lt.bindFramebuffer(R.FRAMEBUFFER,z)&&$&&lt.drawBuffers(w,z),lt.viewport(I),lt.scissor(U),lt.setScissorTest(N),it){const Pt=bt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,W)}else if(_t){const Pt=bt.get(w.texture),Xt=B;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.__webglTexture,W,Xt)}else if(w!==null&&W!==0){const Pt=bt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(w,B,W,$,z,it,_t){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et){lt.bindFramebuffer(R.FRAMEBUFFER,Et);try{const Pt=w.texture,Xt=Pt.format,$t=Pt.type;if(!mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!mt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-$&&W>=0&&W<=w.height-z&&R.readPixels(B,W,$,z,Kt.convert(Xt),Kt.convert($t),it)}finally{const Pt=T!==null?bt.get(T).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(w,B,W,$,z,it,_t){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_t!==void 0&&(Et=Et[_t]),Et){const Pt=w.texture,Xt=Pt.format,$t=Pt.type;if(!mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!mt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-$&&W>=0&&W<=w.height-z){lt.bindFramebuffer(R.FRAMEBUFFER,Et);const Nt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Nt),R.bufferData(R.PIXEL_PACK_BUFFER,it.byteLength,R.STREAM_READ),R.readPixels(B,W,$,z,Kt.convert(Xt),Kt.convert($t),0);const se=T!==null?bt.get(T).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,se);const re=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Wd(R,re,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Nt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,it),R.deleteBuffer(Nt),R.deleteSync(re),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,W=0){w.isTexture!==!0&&(ci("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-W),z=Math.floor(w.image.width*$),it=Math.floor(w.image.height*$),_t=B!==null?B.x:0,Et=B!==null?B.y:0;L.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,_t,Et,z,it),lt.unbindTexture()};const td=R.createFramebuffer(),ed=R.createFramebuffer();this.copyTextureToTexture=function(w,B,W=null,$=null,z=0,it=null){w.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],B=arguments[2],it=arguments[3]||0,W=null),it===null&&(z!==0?(ci("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let _t,Et,Pt,Xt,$t,Nt,se,re,be;const Me=w.isCompressedTexture?w.mipmaps[it]:w.image;if(W!==null)_t=W.max.x-W.min.x,Et=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,Xt=W.min.x,$t=W.min.y,Nt=W.isBox3?W.min.z:0;else{const on=Math.pow(2,-z);_t=Math.floor(Me.width*on),Et=Math.floor(Me.height*on),w.isDataArrayTexture?Pt=Me.depth:w.isData3DTexture?Pt=Math.floor(Me.depth*on):Pt=1,Xt=0,$t=0,Nt=0}$!==null?(se=$.x,re=$.y,be=$.z):(se=0,re=0,be=0);const oe=Kt.convert(B.format),Ut=Kt.convert(B.type);let Fe;B.isData3DTexture?(L.setTexture3D(B,0),Fe=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Fe=R.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Fe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);const le=R.getParameter(R.UNPACK_ROW_LENGTH),hn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),vi=R.getParameter(R.UNPACK_SKIP_PIXELS),Ze=R.getParameter(R.UNPACK_SKIP_ROWS),rs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Me.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Me.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xt),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Nt);const _e=w.isDataArrayTexture||w.isData3DTexture,sn=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const on=bt.get(w),Oe=bt.get(B),He=bt.get(on.__renderTarget),Ho=bt.get(Oe.__renderTarget);lt.bindFramebuffer(R.READ_FRAMEBUFFER,He.__webglFramebuffer),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ho.__webglFramebuffer);for(let ni=0;ni<Pt;ni++)_e&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,z,Nt+ni),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,it,be+ni)),R.blitFramebuffer(Xt,$t,_t,Et,se,re,_t,Et,R.DEPTH_BUFFER_BIT,R.NEAREST);lt.bindFramebuffer(R.READ_FRAMEBUFFER,null),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||bt.has(w)){const on=bt.get(w),Oe=bt.get(B);lt.bindFramebuffer(R.READ_FRAMEBUFFER,td),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ed);for(let He=0;He<Pt;He++)_e?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,on.__webglTexture,z,Nt+He):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,on.__webglTexture,z),sn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Oe.__webglTexture,it,be+He):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Oe.__webglTexture,it),z!==0?R.blitFramebuffer(Xt,$t,_t,Et,se,re,_t,Et,R.COLOR_BUFFER_BIT,R.NEAREST):sn?R.copyTexSubImage3D(Fe,it,se,re,be+He,Xt,$t,_t,Et):R.copyTexSubImage2D(Fe,it,se,re,Xt,$t,_t,Et);lt.bindFramebuffer(R.READ_FRAMEBUFFER,null),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else sn?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Fe,it,se,re,be,_t,Et,Pt,oe,Ut,Me.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Fe,it,se,re,be,_t,Et,Pt,oe,Me.data):R.texSubImage3D(Fe,it,se,re,be,_t,Et,Pt,oe,Ut,Me):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,it,se,re,_t,Et,oe,Ut,Me.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,it,se,re,Me.width,Me.height,oe,Me.data):R.texSubImage2D(R.TEXTURE_2D,it,se,re,_t,Et,oe,Ut,Me);R.pixelStorei(R.UNPACK_ROW_LENGTH,le),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,vi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rs),it===0&&B.generateMipmaps&&R.generateMipmap(Fe),lt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,W=null,$=null,z=0){return w.isTexture!==!0&&(ci("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,w=arguments[2],B=arguments[3],z=arguments[4]||0),ci('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,W,$,z)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,lt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const _i=Object.freeze({0:{code:0,name:"Cyan",hex:"#00FFFF",role:"Idle / Neutral"},1:{code:1,name:"Red",hex:"#FF0000",role:"Active / Alert / Mutation"},2:{code:2,name:"Blue",hex:"#0000FF",role:"Spatial / Structural"},3:{code:3,name:"Yellow",hex:"#FFFF00",role:"Attention / Highlight"},4:{code:4,name:"Green",hex:"#00FF00",role:"Validated / Stable"},5:{code:5,name:"Orange",hex:"#FF8000",role:"Maintenance / Stewardship"},6:{code:6,name:"Purple",hex:"#8000FF",role:"Emergent / Matrix Coupling"},7:{code:7,name:"Pink",hex:"#FF69B4",role:"Character / Persona Token"},8:{code:8,name:"White",hex:"#FFFFFF",role:"Canon / Locked"},9:{code:9,name:"Black",hex:"#000000",role:"Void / Boundary"}}),We=[{id:"gallery-1",shortName:"Gallery 1",title:"Gallery 1 — Geometry & Foundations",centerX:-18,pedestalCount:5,description:"Procedural quadtree lattices, Z-order Morton curves, and structural wireframe artifacts."},{id:"gallery-2",shortName:"Gallery 2",title:"Gallery 2 — Character Tokens",centerX:0,pedestalCount:5,description:"Dedicated pedestals and lighting rigs for swappable character persona tokens."},{id:"gallery-3",shortName:"Gallery 3",title:"Gallery 3 — The Emergent Matrix",centerX:18,pedestalCount:5,description:"Live bounded all-to-all weighted state matrix projection wall and resonance pedestals."}],mc=Object.freeze([{id:"quadtree-lattice",name:"Quadtree Lattice",galleryId:"gallery-1",pedestalIndex:0,stateCode:8,baseStateCode:2,locked:!0,kind:"quadtree",assetRef:null,notes:"Canonical recursive spatial subdivision artifact. Protected under Canon Lock."},{id:"z-order-morton",name:"Z-Order Morton Relic",galleryId:"gallery-1",pedestalIndex:1,stateCode:2,baseStateCode:2,locked:!1,kind:"zorder",assetRef:null,notes:"3D space-filling Lebesgue curve mapping multi-dimensional locality into linear order."},{id:"poly-wireframe",name:"Tessellated Polyhedron",galleryId:"gallery-1",pedestalIndex:2,stateCode:4,baseStateCode:4,locked:!1,kind:"wireframe",assetRef:null,notes:"Validated geodesic boundary study calibrated to Gallery 1 acoustics."},{id:"tv-girl",name:"TV Girl",galleryId:"gallery-2",pedestalIndex:1,stateCode:7,baseStateCode:7,locked:!1,kind:"character-token",tokenStyle:"tv-girl",assetRef:null,notes:"Signal-bearing CRT character token broadcasting nostalgic harmonic frequencies."},{id:"otis-red-whiskers",name:"Otis Red Whiskers",galleryId:"gallery-2",pedestalIndex:2,stateCode:7,baseStateCode:7,locked:!1,kind:"character-token",tokenStyle:"otis",assetRef:null,notes:"Feline archivist token with crimson whisker antennas. Eligible for Canon Lock."},{id:"kip",name:"Kip",galleryId:"gallery-2",pedestalIndex:3,stateCode:5,baseStateCode:5,locked:!1,kind:"character-token",tokenStyle:"kip",assetRef:null,notes:"Faulty Tolerance · Bench Light token. Carries the lantern core & hinged workshop deck."},{id:"lo",name:"Lo",galleryId:"gallery-2",pedestalIndex:4,stateCode:2,baseStateCode:2,locked:!1,kind:"character-token",tokenStyle:"lo",assetRef:null,notes:"Faulty Tolerance · Waymarks token. Carries the brass compass ring & waymarker staff."},{id:"matrix-resonance",name:"Matrix Resonance Node",galleryId:"gallery-3",pedestalIndex:0,stateCode:6,baseStateCode:6,locked:!1,kind:"matrix-node",assetRef:null,notes:"Coupled harmonic anchor linking the 3D gallery space to the N×N state matrix."}]),gc="mook_museum_v01_state",Ea=60;function xe(s){const t=Number.isInteger(s)&&s>=0&&s<=9?s:0;return _i[t]}class bg{constructor(){this.listeners=new Set,this.state=this._loadState(),this._stewardshipCursor=0}_createDefaultState(){return{version:"0.1.0",mookStateCode:0,activeGalleryId:"gallery-2",selectedExhibitId:null,stewardshipCycle:0,exhibits:mc.map(t=>({...t})),telemetry:[{id:`t-${Date.now()}`,timestamp:new Date().toISOString(),stateCode:0,message:"Museum v0.1 initialized. Mook assumed curatorial stewardship across 3 galleries."}]}}_loadState(){try{const t=localStorage.getItem(gc);if(!t)return this._createDefaultState();const e=JSON.parse(t);if(!e||!Array.isArray(e.exhibits)||e.exhibits.length===0)return this._createDefaultState();const n=e.exhibits.filter(i=>i.id!=="mush").map(i=>({baseStateCode:i.baseStateCode??(i.locked?2:i.stateCode??0),assetRef:null,...i}));for(const i of mc)if(!n.some(o=>o.id===i.id)){const o=new Set(n.filter(r=>r.galleryId===i.galleryId).map(r=>r.pedestalIndex));let a=i.pedestalIndex;o.has(a)&&(a=[0,1,2,3,4].find(r=>!o.has(r))??a),n.push({...i,pedestalIndex:a})}return{...this._createDefaultState(),...e,exhibits:n,telemetry:Array.isArray(e.telemetry)?e.telemetry.slice(-Ea):[]}}catch{return this._createDefaultState()}}_save(){try{localStorage.setItem(gc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(t="state",e=null){this._save();for(const n of this.listeners)n(this.state,t,e)}getState(){return this.state}getExhibits(){return this.state.exhibits}getGalleries(){return We}registerGallery(t){!t||!t.id||We.some(e=>e.id===t.id)||(We.push({...t}),this._emit("gallery-expanded",t))}getGallery(t){if(!t)return null;const e=String(t).trim().toLowerCase();return We.find((n,i)=>n.id===e||n.shortName.toLowerCase()===e||String(i+1)===e||n.title.toLowerCase().includes(e))||null}findExhibit(t){if(!t)return null;const e=String(t).trim().toLowerCase();let n=this.state.exhibits.find(i=>i.id.toLowerCase()===e||i.name.toLowerCase()===e);return n||(n=this.state.exhibits.find(i=>i.name.toLowerCase().includes(e)||e.includes(i.name.toLowerCase())||i.id.includes(e)),n||null)}log(t,e=this.state.mookStateCode){const n={id:`t-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,timestamp:new Date().toISOString(),stateCode:e,message:t};return this.state.telemetry.push(n),this.state.telemetry.length>Ea&&(this.state.telemetry=this.state.telemetry.slice(-Ea)),this._emit("telemetry",n),n}setMookState(t){const e=Number.isInteger(t)&&t>=0&&t<=9?t:0;this.state.mookStateCode=e,this._emit("mook-state",e)}selectExhibit(t){const e=this.findExhibit(t);return this.state.selectedExhibitId=e?e.id:null,this._emit("select",e),e}_findFreePedestal(t,e=null){const n=this.getGallery(t),i=n?n.pedestalCount:3,o=new Set(this.state.exhibits.filter(a=>a.galleryId===t&&a.id!==e).map(a=>a.pedestalIndex));for(let a=0;a<i;a++)if(!o.has(a))return a;return-1}moveExhibit(t,e,n=null){var h;const i=this.findExhibit(t);if(!i)return{ok:!1,message:`No exhibit matching "${t}" exists in the manifest.`};if(i.locked){this.setMookState(8);const d=`Curatorial boundary enforced: 🎬 ${i.name} is Canon-Locked and cannot be moved.`;return this.log(d,8),{ok:!1,locked:!0,exhibit:i,message:d}}const o=this.getGallery(e);if(!o)return{ok:!1,exhibit:i,message:`Unknown gallery "${e}". Use Gallery 1, 2, or 3.`};let a=n;if((a==null||Number.isNaN(a))&&(a=this._findFreePedestal(o.id,i.id),a<0)){const d=this.state.exhibits.find(f=>f.galleryId===o.id&&f.id!==i.id&&!f.locked);d&&(a=d.pedestalIndex)}if(a<0||a>=o.pedestalCount)return{ok:!1,exhibit:i,message:`${o.shortName} has no vacant or unlocked pedestals available.`};const r=this.state.exhibits.find(d=>d.galleryId===o.id&&d.pedestalIndex===a&&d.id!==i.id);if(r){if(r.locked){this.setMookState(8);const d=`Cannot swap with pedestal ${a+1} in ${o.shortName}: 🎬 ${r.name} is Canon-Locked.`;return this.log(d,8),{ok:!1,locked:!0,exhibit:i,message:d}}r.galleryId=i.galleryId,r.pedestalIndex=i.pedestalIndex}const l=((h=this.getGallery(i.galleryId))==null?void 0:h.shortName)||i.galleryId;i.galleryId=o.id,i.pedestalIndex=a,i.stateCode=1,this.setMookState(2);const c=r?`Relocated ${i.name} from ${l} to ${o.shortName} (Pedestal ${a+1}), swapping with ${r.name}.`:`Relocated ${i.name} from ${l} to ${o.shortName} (Pedestal ${a+1}).`;return this.log(c,2),this._emit("exhibit-moved",{exhibit:i,targetGallery:o}),{ok:!0,exhibit:i,targetGallery:o,message:c}}setLock(t,e){const n=this.findExhibit(t);if(!n)return{ok:!1,message:`No exhibit matching "${t}" found.`};const i=!!e;if(i&&!n.locked){n.baseStateCode=n.stateCode===8?n.baseStateCode??4:n.stateCode,n.locked=!0,n.stateCode=8,this.setMookState(8);const o=`Canon Lock 🎬 engaged on ${n.name}. Protected against autonomous drift and relocation.`;return this.log(o,8),this._emit("exhibit-locked",n),{ok:!0,exhibit:n,message:o}}if(!i&&n.locked){n.locked=!1,n.stateCode=n.baseStateCode??4,this.setMookState(4);const o=`Canon Lock released on ${n.name}. Exhibit returned to active stewardship.`;return this.log(o,4),this._emit("exhibit-unlocked",n),{ok:!0,exhibit:n,message:o}}return{ok:!0,exhibit:n,message:`${n.name} is already ${i?"Canon-Locked 🎬":"unlocked"}.`}}setExhibitState(t,e){const n=this.findExhibit(t);if(!n)return{ok:!1,message:`No exhibit matching "${t}" found.`};if(n.locked){this.setMookState(8);const r=`Refused state mutation on 🎬 ${n.name}: exhibit is Canon-Locked.`;return this.log(r,8),{ok:!1,locked:!0,exhibit:n,message:r}}const i=Number(e);if(!Number.isInteger(i)||i<0||i>9)return{ok:!1,exhibit:n,message:"State code must be an integer between 0 and 9."};n.stateCode=i,n.baseStateCode=i;const o=xe(i),a=`Set ${n.name} to state [${i}] ${o.name} (${o.role}).`;return this.log(a,i),this._emit("exhibit-state",n),{ok:!0,exhibit:n,message:a}}runStewardshipPass(t){var h;this.state.stewardshipCycle+=1,this.setMookState(5);const e=this.state.exhibits.filter(d=>d.locked),n=this.state.exhibits.filter(d=>!d.locked);if(e.length>0){const d=e.map(f=>`🎬 ${f.name}`).join(", ");this.log(`Cycle #${this.state.stewardshipCycle}: Verified canon integrity for ${d}.`,8)}if(n.length===0){const d=`Cycle #${this.state.stewardshipCycle}: All exhibits are Canon-Locked. Holding perimeter.`;return this.log(d,5),{targetExhibit:e[0]||null,message:d}}const i=n[this._stewardshipCursor%n.length];this._stewardshipCursor+=1;const o=i.kind==="character-token"?[7,4,6,3]:[4,2,6,5],a=o[this.state.stewardshipCycle%o.length];if(i.stateCode=a,t){const d=new Set(e.map(f=>f.id));t.pulseNode(i.id,.35,a,d),t.coupleNodeToGallery(i.id,i.galleryId,.25,d)}const r=xe(a),l=((h=this.getGallery(i.galleryId))==null?void 0:h.shortName)||i.galleryId,c=`Cycle #${this.state.stewardshipCycle}: Inspected ${i.name} in ${l}; calibrated to [${a}] ${r.name} and balanced matrix coupling.`;return this.log(c,5),this._emit("stewardship",{targetExhibit:i,cycle:this.state.stewardshipCycle}),{targetExhibit:i,message:c}}addExhibit(t,e=null){const n=We.filter(c=>c.id.startsWith("wing-"));let i=this.getGallery(t.galleryId)||(n.length?n[n.length-1]:We[0]),o=this._findFreePedestal(i.id);if(o<0){const c=[...n.slice().reverse(),...We];for(const h of c){const d=this._findFreePedestal(h.id);if(d>=0){i=h,o=d;break}}}let a=null;if(o<0){const c=this.state.exhibits.findIndex(d=>d.builtByMook&&!d.locked);if(c<0)return{ok:!1,message:"All 15 museum pedestals are occupied by protected or canonical exhibits. Unlock or remove one first."};const h=this.state.exhibits[c];a=h.name,i=this.getGallery(h.galleryId)||We[0],o=h.pedestalIndex,this.state.exhibits.splice(c,1)}const r={...t,galleryId:i.id,pedestalIndex:o,locked:!1};this.state.exhibits.push(r),e&&typeof e.addNode=="function"&&e.addNode(r),this.setMookState(1);const l=a?`Built ${r.name} in ${i.shortName} (Pedestal ${o+1}), recycling unlocked sketch "${a}".`:`Built ${r.name} in ${i.shortName} (Pedestal ${o+1}).`;return this.log(l,6),this._emit("exhibit-built",{exhibit:r,targetGallery:i}),{ok:!0,exhibit:r,targetGallery:i,message:l}}exportJSON(){return JSON.stringify(this.state,null,2)}reset(){return this.state=this._createDefaultState(),this._stewardshipCursor=0,this._emit("reset",null),this.state}}function tn(s,t,e){return Math.max(t,Math.min(e,s))}class wg{constructor(t,e){this.nodes=[],this.indexById=new Map,this.weights=[],this.nodeStates=[],this.nodeEnergy=[],this.time=0,this.history=[],this._initNodes(t,e),this.canvas=document.createElement("canvas"),this.canvas.width=640,this.canvas.height=512,this.ctx=this.canvas.getContext("2d"),this._lastDraw=0,this.renderCanvas()}_initNodes(t,e){this.nodes=[...t.map((i,o)=>({id:i.id,label:`G${o+1}`,fullName:i.shortName,kind:"gallery"})),...e.map(i=>({id:i.id,label:i.name.slice(0,6).toUpperCase(),fullName:i.name,kind:"exhibit"}))],this.indexById.clear(),this.nodes.forEach((i,o)=>this.indexById.set(i.id,o));const n=this.nodes.length;this.weights=Array.from({length:n},(i,o)=>Array.from({length:n},(a,r)=>{if(o===r)return .75;const l=Math.sin((o+1)*1.7+(r+1)*2.3)*.35;return tn(l,-.8,.8)})),this.nodeStates=this.nodes.map((i,o)=>{if(i.kind==="gallery")return o===0?2:o===1?7:6;const a=e.find(r=>r.id===i.id);return a?a.stateCode:0}),this.nodeEnergy=this.nodes.map(()=>.35),e.forEach(i=>{this.coupleNodeToGallery(i.id,i.galleryId,.55)})}syncExhibits(t){for(const e of t){const n=this.indexById.get(e.id);n!==void 0&&(this.nodeStates[n]=e.stateCode)}}addNode(t){if(!t||this.indexById.has(t.id))return;const e=this.nodes.length;this.nodes.push({id:t.id,label:t.name.slice(0,6).toUpperCase(),fullName:t.name,kind:"exhibit"}),this.indexById.set(t.id,e),this.nodeStates.push(t.stateCode??6),this.nodeEnergy.push(.75);for(let i=0;i<e;i++){const o=tn(Math.sin((i+1)*1.9+e)*.3,-.8,.8);this.weights[i].push(o)}const n=[];for(let i=0;i<e;i++)n.push(this.weights[i][e]);n.push(.8),this.weights.push(n),this.coupleNodeToGallery(t.id,t.galleryId,.6),this.pulseNode(t.id,.45,t.stateCode??6)}coupleNodeToGallery(t,e,n=.3,i=new Set){const o=this.indexById.get(t),a=this.indexById.get(e);o===void 0||a===void 0||i.has(t)||(this.weights[o][a]=tn(this.weights[o][a]+n,-1,1),this.weights[a][o]=tn(this.weights[a][o]+n,-1,1),this.nodeEnergy[o]=tn(this.nodeEnergy[o]+Math.abs(n)*.5,0,1),this.nodeEnergy[a]=tn(this.nodeEnergy[a]+Math.abs(n)*.4,0,1))}pulseNode(t,e=.4,n=null,i=new Set){const o=this.indexById.get(t);if(o===void 0)return!1;const a=this.nodes.length;n!==null&&!i.has(t)&&(this.nodeStates[o]=n),this.nodeEnergy[o]=tn(this.nodeEnergy[o]+Math.abs(e),0,1);for(let r=0;r<a;r++){if(r===o){this.weights[o][o]=tn(this.weights[o][o]+e*.25,.1,1);continue}const l=this.nodes[r].id,c=i.has(l)?.08:.42,h=e*c*Math.cos((o-r)*.65);this.weights[o][r]=Math.tanh(this.weights[o][r]+h),this.weights[r][o]=Math.tanh(this.weights[r][o]+h*.85),this.nodeEnergy[r]=tn(this.nodeEnergy[r]+Math.abs(h)*.35,0,1)}return!0}step(t,e=[]){this.time+=t;const n=new Set(e.filter(r=>r.locked).map(r=>r.id));this.syncExhibits(e);const i=this.nodes.length;let o=0;for(let r=0;r<i;r++){const l=n.has(this.nodes[r].id),c=l?.5:.28;this.nodeEnergy[r]+=(c-this.nodeEnergy[r])*Math.min(1,t*.45),o+=this.nodeEnergy[r];for(let h=r+1;h<i;h++){const d=n.has(this.nodes[h].id),f=l||d?.004:.022,u=Math.sin(this.time*.6+r*.9+h*1.1)*f*t,g=tn(this.weights[r][h]*(1-.03*t)+u,-1,1);this.weights[r][h]=g,this.weights[h][r]=g}}const a=o/Math.max(1,i);return this.history.length===0||this.time-this._lastDraw>.08?(this.history.push(a),this.history.length>72&&this.history.shift(),this.renderCanvas(n),this._lastDraw=this.time,!0):!1}getGalleryModulation(t){const e=this.indexById.get(t);if(e===void 0)return{energy:.3,hex:"#00FFFF",stateCode:0};const n=this.weights[e];let i=e,o=0,a=0;for(let c=0;c<n.length;c++){if(c===e)continue;const h=Math.abs(n[c]);a+=h,h>o&&(o=h,i=c)}const r=tn(this.nodeEnergy[e]*.65+a/Math.max(1,n.length-1)*.5,.15,1),l=this.nodeStates[i]??6;return{energy:r,stateCode:l,hex:xe(l).hex}}getCanvas(){return this.canvas}renderCanvas(t=new Set){const e=this.ctx,n=this.canvas.width,i=this.canvas.height,o=this.nodes.length;e.fillStyle="#06080f",e.fillRect(0,0,n,i),e.fillStyle="#00FFFF",e.font="bold 16px monospace",e.fillText("EMERGENT TEMPORAL WEIGHT MATRIX  [N×N BOUNDED]",20,28),e.fillStyle="#8b9bb4",e.font="12px monospace",e.fillText(`NODES: ${o}   T=${this.time.toFixed(1)}s   COUPLING: [-1.0, +1.0]`,20,46);const a=76,r=76,l=330,c=l/o;for(let m=0;m<o;m++){const p=this.nodes[m],y=r+m*c,v=this.nodeStates[m]??0;e.fillStyle=xe(v).hex,e.font="bold 11px monospace",e.textAlign="right";const _=t.has(p.id)?"🎬 ":"";e.fillText(`${_}${p.label}`,a-8,y+c*.65),e.save(),e.translate(a+m*c+c*.5,r-8),e.rotate(-Math.PI/5),e.textAlign="left",e.fillText(p.label,0,0),e.restore();for(let P=0;P<o;P++){const E=a+P*c,A=this.weights[m][P],T=Math.abs(A),S=xe(this.nodeStates[P]??0).hex;e.fillStyle="#0d1220",e.fillRect(E+1,y+1,c-2,c-2),e.globalAlpha=.14+T*.78,e.fillStyle=A>=0?S:"#FF0000",e.fillRect(E+2,y+2,c-4,c-4),e.globalAlpha=1,e.fillStyle=T>.55?"#04060a":"#dbe7ff",e.font="10px monospace",e.textAlign="center",e.fillText(A.toFixed(1),E+c*.5,y+c*.62)}}const h=a+l+24,d=n-h-24;e.textAlign="left",e.fillStyle="#9db2ce",e.font="bold 12px monospace",e.fillText("NODE RESONANCE",h,r-6);for(let m=0;m<o;m++){const p=r+m*c+4,y=Math.max(8,c-10),v=this.nodeEnergy[m],_=xe(this.nodeStates[m]??0).hex;e.fillStyle="#111827",e.fillRect(h,p,d,y),e.fillStyle=_,e.fillRect(h,p,d*tn(v,0,1),y),e.fillStyle="#e2e8f0",e.font="10px monospace",e.fillText(`${this.nodes[m].label} [${this.nodeStates[m]}]`,h+4,p+y-3)}const f=20,u=428,g=n-40,x=66;e.fillStyle="#0a0f1d",e.fillRect(f,u,g,x),e.strokeStyle="#1e293b",e.strokeRect(f,u,g,x),this.history.length>1&&(e.beginPath(),e.strokeStyle=_i[6].hex,e.lineWidth=2,this.history.forEach((m,p)=>{const y=f+p/(this.history.length-1)*g,v=u+x-8-tn(m,0,1)*(x-16);p===0?e.moveTo(y,v):e.lineTo(y,v)}),e.stroke()),e.fillStyle="#8b9bb4",e.font="10px monospace",e.fillText("TEMPORAL COHERENCE TRACE",f+8,u+14)}}const _c={type:"change"},$r={type:"start"},Eh={type:"end"},_o=new Ds,xc=new Vn,Eg=Math.cos(70*Hd.DEG2RAD),Ae=new C,Ve=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ta=1e-6;class Tg extends Ou{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new qn,this._lastTargetPosition=new C,this._quat=new qn().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vl,this._sphericalDelta=new Vl,this._scale=1,this._panOffset=new C,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new C,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cg.bind(this),this._onPointerDown=Ag.bind(this),this._onPointerUp=Pg.bind(this),this._onContextMenu=Ug.bind(this),this._onMouseWheel=Ig.bind(this),this._onKeyDown=Fg.bind(this),this._onTouchStart=Dg.bind(this),this._onTouchMove=Ng.bind(this),this._onMouseDown=Rg.bind(this),this._onMouseMove=Lg.bind(this),this._interceptControlDown=kg.bind(this),this._interceptControlUp=Og.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_c),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ve:n>Math.PI&&(n-=Ve),i<-Math.PI?i+=Ve:i>Math.PI&&(i-=Ve),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const r=Ae.length();a=this._clampDistance(r*this._scale);const l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const r=new C(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(_o.origin.copy(this.object.position),_o.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_o.direction))<Eg?this.object.lookAt(this.target):(xc.setFromNormalAndCoplanarPoint(this.object.up,this.target),_o.intersectPlane(xc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Ta||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ta||this._lastTargetPosition.distanceToSquared(this.target)>Ta?(this.dispatchEvent(_c),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ve/60*this.autoRotateSpeed*t:Ve/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Ae.copy(i).sub(this.target);let o=Ae.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,o=e-n.top,a=n.width,r=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ve*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(i,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ve*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ve*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,o=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Ag(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Cg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Pg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Eh),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Rg(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ue.DOLLY;break;case Hi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}break;case Hi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent($r)}function Lg(s){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ig(s){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(s.preventDefault(),this.dispatchEvent($r),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Eh))}function Fg(s){this.enabled!==!1&&this._handleKeyDown(s)}function Dg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ue.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ue.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent($r)}function Ng(s){switch(this._trackPointer(s),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ue.NONE}}function Ug(s){this.enabled!==!1&&s.preventDefault()}function kg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Og(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const D=Object.freeze({BALL:0,BOX:1,CYL:2,BELL:3,DISH:4,RING:5,PEAR:6}),Lo=2.4,Bg=.82;function kt(s,t,e,n=1.85){return[s*n,e*n,-t*n]}function Ms(s,t){const e=s[0][0],n=s[s.length-1][0],i=e+(n-e)*t;for(let a=0;a<s.length-1;a++){const[r,l,c]=s[a],[h,d,f]=s[a+1];if(i>=r&&i<=h){let u=(i-r)/Math.max(1e-5,h-r);return a>=s.length-4&&(u=u*u*(3-2*u)),[i,l+(d-l)*u,c+(f-c)*u]}}const o=s[s.length-1];return[o[0],o[1],o[2]]}function zg(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Gg(s,t,e,n){const i=t*e,o=t*n,a=e*n,r=i+o+a,l=Math.sqrt(Math.max(1e-6,i)),c=4*Math.PI*l*n,h=2*Math.PI*i;switch(s){case D.BALL:return 4*Math.PI/3*r;case D.BOX:return 8*r;case D.CYL:return c+h;case D.BELL:return c*.925;case D.DISH:return 2*Math.PI/3*r;case D.RING:return Math.PI*i*(Lo*Lo-1);default:return 4*Math.PI/3*r}}function Hg(s,t,e,n,i){const o=i()*2-1,a=i()*2-1,r=i()*2-1,l=i(),c=i(),h=i(),d=o<0?-1:1,f=a<0?-1:1,u=r<0?-1:1,g=c*Math.PI*2,x=Math.cos(g),m=Math.sin(g);let p=0,y=0,v=0,_=0,P=1,E=0;if(s===D.BALL||s===D.DISH){const A=Math.hypot(o,a,r)||1;p=o/A,y=a/A,v=r/A,s===D.DISH&&(y=-Math.abs(y));const T=Math.hypot(p/Math.max(1e-4,t),y/Math.max(1e-4,e),v/Math.max(1e-4,n))||1;_=p/Math.max(1e-4,t)/T,P=y/Math.max(1e-4,e)/T,E=v/Math.max(1e-4,n)/T,s===D.DISH&&(_=-_,P=-P,E=-E)}else if(s===D.BOX){const A=e*n,T=t*n,S=t*e,M=l*(A+T+S);M<A?(p=d,y=a,v=r,_=d,P=0,E=0):M<A+T?(p=o,y=f,v=r,_=0,P=f,E=0):(p=o,y=a,v=u,_=0,P=0,E=u)}else if(s===D.CYL)if(l<e*2/(e*2+Math.sqrt(Math.max(1e-6,t*n))))p=x,y=a,v=m,_=x,P=0,E=m;else{const T=Math.sqrt(h);p=T*x,y=f,v=T*m,_=0,P=f,E=0}else if(s===D.BELL){const A=1+(a+1)*(Bg-1)*.5;p=A*x,y=a,v=A*m,_=x,P=.15,E=m;const T=Math.hypot(_,P,E)||1;_/=T,P/=T,E/=T}else if(s===D.RING){const A=Math.sqrt(h*(Lo*Lo-1)+1);p=A*x,y=0,v=A*m,_=0,P=1,E=0}return{ux:p,uy:y,uz:v,nx:_,ny:P,nz:E}}function Vg(s){return new Dn({uniforms:{uSplatSize:{value:s.splatSize},uFuzz:{value:s.fuzz},uInkEdge:{value:s.inkEdge},uInkColor:{value:new Ot("#1c1a21")},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)},uTime:{value:0},uPulse:{value:0},uTintColor:{value:new Ot("#ffffff")},uTintStrength:{value:0}},vertexShader:`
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
    `,transparent:!1,depthWrite:!0})}function Nn(s,t){const e=zg(s.seed||1337),n=t.density??1600,i=t.sizeJitter??.25,o=[],a=[],r=[],l=[],c=[],h=[],d=new Ot,f=new Ot,u=new qn,g=new xn,x=new C,m=new C,p=new C(0,0,1),y=new C,v=s.solids||[];for(const k of v){const[H,j,X]=k.pos||[0,0,0],[nt,ct,yt]=k.size||[.25,.25,.25];if(k.dir)y.set(k.dir[0],k.dir[1],k.dir[2]).normalize(),u.setFromUnitVectors(p,y);else{const[St,Rt,Tt]=k.rot||[0,0,0];g.set(St,Rt,Tt),u.setFromEuler(g)}const Lt=k.shape??D.BALL,Gt=k.fine??1,Y=k.splatScale??1,ot=k.noink?1:0,xt=k.denim?1:0;if(d.set(k.col||"#00FFFF"),f.set(k.col2||k.col||"#00FFFF"),Lt===D.PEAR&&k.profile){const St=k.profile,Rt=St[0][0],Tt=St[St.length-1][0],R=Math.max(.05,Tt-Rt),dt=St.reduce((lt,Bt)=>Math.max(lt,Bt[1],Bt[2]),.1),pt=Math.PI*2*dt*.72*R,mt=Math.max(120,Math.min(6e3,Math.round(pt*n*Gt)));for(let lt=0;lt<mt;lt++){const Bt=e(),[bt,L,b]=Ms(St,Bt);if(L<.005)continue;const V=e()*Math.PI*2,J=Math.cos(V),tt=Math.sin(V),K=L*J,Dt=b*tt,[,ht]=Ms(St,Math.min(1,Bt+.02)),wt=(L-ht)/Math.max(.005,R*.02);m.set(J/Math.max(.01,L),wt,tt/Math.max(.01,b)).normalize().applyQuaternion(u),x.set(K,bt,Dt).applyQuaternion(u),o.push(H+x.x,j+x.y,X+x.z),a.push(m.x,m.y,m.z);const te=K<0?d:f;r.push(te.r,te.g,te.b),l.push((1-i+e()*i)/Math.sqrt(Math.max(.3,Gt))*Y),c.push(e()*2-1),h.push(ot)}continue}const st=Gg(Lt,nt,ct,yt),It=Math.max(48,Math.min(5500,Math.round(st*n*Gt))),et=k.cutout||null;let at=null;et&&(at=new C(et.dir[0],et.dir[1],et.dir[2]).normalize());for(let St=0;St<It;St++){const{ux:Rt,uy:Tt,uz:R,nx:dt,ny:pt,nz:mt}=Hg(Lt,nt,ct,yt,e);if(et&&(Rt*at.x+Tt*at.y+R*at.z>et.cosAngle||et.minY!==void 0&&Tt<et.minY))continue;x.set(Rt*nt,Tt*ct,R*yt).applyQuaternion(u),m.set(dt,pt,mt).applyQuaternion(u).normalize(),o.push(H+x.x,j+x.y,X+x.z),a.push(m.x,m.y,m.z);const lt=Rt<0?d:f;let Bt=lt.r,bt=lt.g,L=lt.b;if(xt>.5){const b=e()<.35?.22:.04;Bt=Bt*(1-b)+b,bt=bt*(1-b)+b,L=L*(1-b)+b}r.push(Bt,bt,L),l.push((1-i+e()*i)/Math.sqrt(Math.max(.3,Gt))*Y),c.push(e()*2-1),h.push(ot)}}const _=s.limbs||[],P=1/Math.sqrt(Math.max(120,n*1.5)),E=new C(0,1,0),A=new C(1,0,0);for(const k of _){const H=(k.points||[k.from,k.mid,k.to].filter(Boolean)).map(st=>new C(st[0],st[1],st[2]));if(H.length<2)continue;const j=!!k.closed,X=H.length>=3?new Su(H,j):new bu(H[0],H[1]),nt=X.getLength(),ct=Math.max(8,Math.min(110,Math.ceil(nt/Math.max(.012,P)))),yt=k.rad??.045,Lt=Array.isArray(k.rads)&&k.rads.length>=2?k.rads:null,Gt=k.fine??1,Y=k.splatScale??1;d.set(k.col||"#00FFFF"),f.set(k.col2||k.col||"#00FFFF");const ot=k.noink?1:0,xt=k.denim?1:0;for(let st=0;st<=ct;st++){const It=st/ct;let et=yt;if(Lt){const pt=It*(Lt.length-1),mt=Math.min(Lt.length-2,Math.floor(pt)),lt=pt-mt;et=Lt[mt]+(Lt[mt+1]-Lt[mt])*lt}const at=Math.max(6,Math.min(36,Math.round(2*Math.PI*et*P*n*Gt*2.1))),St=X.getPoint(It),Rt=X.getTangent(It).normalize(),Tt=Math.abs(Rt.dot(E))>.92?A:E,R=new C().crossVectors(Rt,Tt).normalize(),dt=new C().crossVectors(Rt,R).normalize();for(let pt=0;pt<at;pt++){const mt=e()*Math.PI*2,lt=(e()-.5)*P,Bt=Math.cos(mt),bt=Math.sin(mt),L=R.x*Bt+dt.x*bt,b=R.y*Bt+dt.y*bt,V=R.z*Bt+dt.z*bt;o.push(St.x+L*et+Rt.x*lt,St.y+b*et+Rt.y*lt,St.z+V*et+Rt.z*lt),a.push(L,b,V);let J=d.r,tt=d.g,K=d.b;if(xt>.5){const ht=Math.sin(mt*24+It*nt*120)<0?.25:.05;J=J*(1-ht)+ht,tt=tt*(1-ht)+ht,K=K*(1-ht)+ht}r.push(J,tt,K),l.push((1-i+e()*i)*Y),c.push(e()*2-1),h.push(ot)}}}const T=new Te;T.setAttribute("position",new ne(o,3)),T.setAttribute("aNormal",new ne(a,3)),T.setAttribute("aColor",new ne(r,3)),T.setAttribute("aJitter",new ne(l,1)),T.setAttribute("aFuzzSeed",new ne(c,1)),T.setAttribute("aNoInk",new ne(h,1)),T.computeBoundingSphere();const S=Vg(t),M=new mh(T,S);M.name=`GeoSplat_${s.id}`;const I=new ee;I.name=`GeoHandle_${s.id}`,I.visible=t.renderMode!=="splats";const U=new Hr(.045,0),N=new Jt({color:65535,wireframe:!0});for(const k of v){const[H,j,X]=k.pos||[0,0,0],nt=new F(U,N);nt.position.set(H,j,X),I.add(nt)}const G=new Or({color:16776960});for(const k of _){const H=(k.points||[k.from,k.mid,k.to].filter(Boolean)).map(j=>new C(j[0],j[1],j[2]));if(H.length>=2){const j=new Te().setFromPoints(H);I.add(new fh(j,G))}}return{pointsMesh:M,material:S,geometry:T,handleOverlay:I,splatCount:o.length/3,handleCount:v.length+_.length}}function Wg(){const t="#c93c45",e="#2f9fbc",n="#df8e96",i="#8ccad9",o="#1c1a21",a="#fdfcf5",r="#e8c531",l="#8d9ba0",c="#6e472b",h=[],d=[],f=[0,0,.945],u=.142;h.push({pos:kt(0,0,.945,1.85),size:[u*1.85,u*1.85,u*1.85],shape:D.BALL,col:t,col2:e,fine:1.8});const g=u/.15*1.12;for(const v of[-1,1]){const _=v*.06,P=.024,E=-Math.sqrt(Math.max(1e-6,u*u-_*_-P*P)),A=_/u,T=E/u,S=P/u,M=[A,S,-T],I=U=>kt(f[0]+A*(u+U),f[1]+T*(u+U),f[2]+S*(u+U),1.85);h.push({pos:I(.0025),size:[.047*g*1.85,.047*g*1.85,.007],dir:M,shape:D.BALL,col:o,col2:o,noink:!0,fine:2.2}),h.push({pos:I(.005),size:[.04*g*1.85,.04*g*1.85,.018],dir:M,shape:D.BALL,col:a,col2:a,noink:!0,fine:2.4}),h.push({pos:I(.015),size:[.013*g*1.85,.013*g*1.85,.01],dir:M,shape:D.BALL,col:o,col2:o,noink:!0,fine:2.4})}d.push({points:[kt(-.004,-u+.014,f[2]-.008,1.85),kt(-.005,-u-.014,f[2]-.02,1.85),kt(-.006,-u-.036,f[2]-.036,1.85)],rads:[.02*1.85,.0115*1.85,.0042*1.85],col:t,fine:1.8});const x=Math.hypot(-.07,-.86,-.5),m=-.07/x,p=-.86/x,y=-.5/x;h.push({pos:kt(f[0]+m*(u+.002),f[1]+p*(u+.002),f[2]+y*(u+.002),1.85),size:[.015*1.85,.009*1.85,.009],dir:[m,y,-p],shape:D.BALL,col:o,col2:o,noink:!0,fine:2.2});for(let v=0;v<3;v++){const _=v*.02;d.push({points:[kt(_,-.02,f[2]+u-.008,1.85),kt(_+.006,-.02,f[2]+u+.028,1.85),kt(_+.02,-.02,f[2]+u+.052,1.85)],rads:[.0048*1.85,.0045*1.85,.0038*1.85],col:o,noink:!0,fine:1.6})}h.push({pos:kt(0,.018,.795,1.85),size:[.148*1.85,.048*1.85,.118*1.85],shape:D.BALL,col:i,col2:n,fine:1.4}),h.push({pos:kt(0,.125,.775,1.85),size:[.125*1.85,.092*1.85,.105*1.85],shape:D.BALL,col:i,col2:n,fine:1.4}),h.push({pos:kt(0,-.075,.725,1.85),size:[.046*1.85,.062*1.85,.026*1.85],shape:D.BALL,col:a,col2:a,noink:!0,fine:1.8}),h.push({pos:kt(0,0,.6,1.85),size:[.132*1.85,.19*1.85,.092*1.85],shape:D.BELL,col:n,col2:i,fine:1.7}),h.push({pos:kt(-.046,-.091,.515,1.85),size:[.044*1.85,.056*1.85,.014*1.85],shape:D.BOX,col:i,col2:i,fine:1.5}),h.push({pos:kt(.046,-.091,.515,1.85),size:[.044*1.85,.056*1.85,.014*1.85],shape:D.BOX,col:n,col2:n,fine:1.5}),d.push({points:[kt(0,-.088,.7,1.85),kt(0,-.098,.425,1.85)],rad:.0045*1.85,col:c,noink:!0,fine:1.5});for(const v of[-1,1])d.push({points:[kt(v*.04,-.082,.775,1.85),kt(v*.044,-.094,.675,1.85)],rad:.0038*1.85,col:o,noink:!0,fine:1.4}),h.push({pos:kt(v*.044,-.098,.658,1.85),size:[.012*1.85,.012*1.85,.012*1.85],shape:D.BALL,col:r,col2:r,noink:!0,fine:2});h.push({pos:kt(0,0,.43,1.85),size:[.085*1.85,.04*1.85,.068*1.85],shape:D.BALL,col:l,col2:l,denim:1,fine:1.3});for(const v of[-1,1]){const _=v<0?e:t,P=v<0?t:e,E=[v*.152,0,.742],A=[v*.172,.022,.562],T=[v*.166,-.005,.397];d.push({points:[kt(...E,1.85),kt(...A,1.85),kt(T[0],T[1],T[2]+.012,1.85)],rads:[.041*1.85,.036*1.85,.029*1.85],col:_,fine:1.5}),d.push({points:[kt(T[0],T[1],T[2]+.015,1.85),kt(T[0],T[1],T[2]-.012,1.85)],rad:.032*1.85,col:t,fine:1.6}),h.push({pos:kt(T[0],T[1],T[2]-.036,1.85),size:[.016*1.85,.034*1.85,.031*1.85],shape:D.BALL,col:P,col2:P,fine:1.8});const S=.0215,M=.0108*1.85;for(let I=-1;I<=1;I++){const U=T[1]+I*S,N=[T[0],U,T[2]-.062],G=[T[0]-v*.008,U+I*S*.25,T[2]-.105],k=[T[0]-v*.024,U+I*S*.5,T[2]-.14];d.push({points:[kt(...N,1.85),kt(...G,1.85),kt(...k,1.85)],rads:[M,M,M*.88],col:P,fine:1.6})}d.push({points:[kt(T[0],T[1]-.03,T[2]-.024,1.85),kt(T[0]-v*.006,T[1]-.052,T[2]-.052,1.85),kt(T[0]-v*.016,T[1]-.068,T[2]-.072,1.85)],rads:[M*1.05,M,M*.88],col:P,fine:1.6})}for(const v of[-1,1]){const _=v<0?e:t;d.push({points:[kt(v*.05,0,.43,1.85),kt(v*.05,-.01,.235,1.85),kt(v*.05,0,.045,1.85)],rads:[.021*1.85,.019*1.85,.018*1.85],col:l,denim:1,fine:1.6}),h.push({pos:kt(v*.05,0,.068,1.85),size:[.027*1.85,.022*1.85,.027*1.85],shape:D.CYL,col:l,col2:l,denim:1,fine:1.5}),h.push({pos:kt(v*.05,-.034,.022,1.85),size:[.036*1.85,.022*1.85,.078*1.85],shape:D.BALL,col:_,col2:_,fine:1.7})}return{id:"mook",seed:101,solids:h,limbs:d}}function Xg(){const t="#3b79e0",e="#e8506a",n="#f6ebcb",i="#d8be82",o="#fafafa",a="#f2c230",r="#f7c2cb",l="#bad0f4",c="#1c1a21",h=[],d=[],u=[0,0,.46399999999999997],g=.135;h.push({pos:kt(u[0],u[1],u[2],1.85),size:[g*1.85,g*1.85,g*1.85],shape:D.BALL,col:n,col2:n,fine:2});const x=(et,at,St=.002)=>{const Rt=-Math.sqrt(Math.max(1e-6,g*g-et*et-at*at)),Tt=et/g,R=Rt/g,dt=at/g;return{pos:kt(u[0]+et+Tt*St,u[1]+Rt+R*St,u[2]+at+dt*St,1.85),dir:[Tt,dt,-R]}},m=[[-.07,.07,.017],[0,.09,.015],[.065,.065,.018],[.09,-.01,.014],[-.095,0,.012],[-.075,-.06,.016],[-.015,-.085,.015],[.05,-.08,.013],[.02,.055,.011]];for(const[et,at,St]of m){const{pos:Rt,dir:Tt}=x(et,at,.0025);h.push({pos:Rt,size:[St*1.85,St*1.85,.006],dir:Tt,shape:D.BALL,col:i,col2:i,noink:!0,fine:1.8})}const p=[{ex:-.047,ez:.013,er:.043,fill:r},{ex:.04,ez:.027,er:.024,fill:l}];for(const{ex:et,ez:at,er:St,fill:Rt}of p){const Tt=-Math.sqrt(Math.max(1e-6,g*g-et*et-at*at)),R=et/g,dt=Tt/g,pt=at/g,mt=[R,pt,-dt],lt=bt=>kt(u[0]+R*(g+bt),u[1]+dt*(g+bt),u[2]+pt*(g+bt),1.85),Bt=St/.046;h.push({pos:lt(.003),size:[St*1.85,St*1.85,.006],dir:mt,shape:D.BALL,col:c,col2:c,noink:!0,fine:2.3}),h.push({pos:lt(.005),size:[St*.85*1.85,St*.85*1.85,.014*Bt],dir:mt,shape:D.BALL,col:Rt,col2:Rt,noink:!0,fine:2.4}),h.push({pos:lt(.006+.012*Bt),size:[.0065*1.85,.0065*1.85,.008],dir:mt,shape:D.BALL,col:c,col2:c,noink:!0,fine:2.5})}d.push({points:[x(-.004,.006,.004).pos,x(-.014,-.006,.004).pos,x(-.004,-.018,.004).pos],rad:.0038*1.85,col:c,noink:!0,fine:1.8});const y=Math.hypot(.25,-.85,-.45),v=.25/y,_=-.85/y,P=-.45/y;h.push({pos:kt(u[0]+v*(g+.002),u[1]+_*(g+.002),u[2]+P*(g+.002),1.85),size:[.017*1.85,.0045*1.85,.007],dir:[v,P,-_],shape:D.BALL,col:c,col2:c,noink:!0,fine:2});const E=.16,T=[u[0],u[1]+.02,u[2]],S=10*Math.PI/180,M=56*Math.PI/180,I=[0,Math.sin(S),Math.cos(S)],U=Math.cos(M);h.push({pos:kt(T[0],T[1],T[2],1.85),size:[E*1.85,E*1.85,E*1.85],shape:D.BALL,col:o,col2:o,cutout:{dir:I,cosAngle:U-.02,minY:-.78},fine:2.1});const N=(E+.007)*1.85,G=new C(...kt(T[0],T[1],T[2],1.85)).addScaledVector(new C(...I),N*U),k=N*Math.sin(M),H=new C(...I).normalize(),j=new C(1,0,0),X=new C().crossVectors(H,j).normalize(),nt=[],ct=28;for(let et=0;et<ct;et++){const at=et/ct*Math.PI*2,St=G.clone().addScaledVector(j,Math.cos(at)*k).addScaledVector(X,Math.sin(at)*k);nt.push([St.x,St.y,St.z])}d.push({points:nt,closed:!0,rad:.0125*1.85,col:o,fine:1.8});const yt=41*Math.PI/180,Lt=[-Math.sin(yt),0,Math.cos(yt)],Gt=.956*.16,Y=et=>kt(T[0]+Lt[0]*et*Gt,T[1]+Lt[1]*et*Gt,T[2]+Lt[2]*et*Gt,1.85);d.push({points:[Y(.93),Y(1.07)],rad:.017*1.85,col:e,fine:1.8}),d.push({points:[Y(1.07),Y(1.26)],rad:.0045*1.85,col:c,noink:!0,fine:1.6}),h.push({pos:Y(1.37),size:[.145*Gt*1.85,.145*Gt*1.85,.145*Gt*1.85],shape:D.BALL,col:t,col2:t,fine:2});const xt=[[.012,.194],[.05,.205],[.1,.202],[.16,.188],[.22,.163],[.27,.137],[.31,.111],[.345,.079],[.365,.047],[.374,0]].map(([et,at])=>[et*1.85,at*1.85,at*.8*1.85]);h.push({pos:[0,0,0],size:[.205*1.85,.374*1.85,.164*1.85],shape:D.PEAR,profile:xt,col:t,col2:e,fine:2.2});const st=(et,at,St=.007)=>{const[,Rt,Tt]=Ms(xt,(at-.012)/.362),R=Rt/1.85,dt=Tt/1.85,pt=R*Math.sin(et),mt=-dt*Math.cos(et),lt=Math.sin(et),Bt=-Math.cos(et);return{pos:kt(pt+lt*St,mt+Bt*St,at,1.85),dir:[lt,.15,-Bt]}},It=[[.262,.0185],[.196,.0165],[.128,.0155]];for(const[et,at]of It){const[,St]=Ms(xt,(et-.012)/.362),Rt=Math.max(.05,St/1.85),Tt=Math.asin(Math.max(-.92,-.068/Rt)),{pos:R,dir:dt}=st(Tt,et,.008);h.push({pos:R,size:[at*1.85,at*1.85,.009],dir:dt,shape:D.BALL,col:a,col2:a,fine:2.2})}for(let et=0;et<5;et++){const at=et/4,St=.025*(1-at)+.003,Rt=.292+at*.026,{pos:Tt}=st(-St/.12,Rt,.009),{pos:R}=st(St/.12,Rt,.009);d.push({points:[Tt,R],rad:.0045*1.85,col:a,noink:!0,fine:1.8})}for(const et of[.255,.205,.155,.105,.058]){const[,at]=Ms(xt,(et-.012)/.362),Rt=.016/Math.max(.05,at/1.85),{pos:Tt}=st(-Rt,et,.007),{pos:R}=st(Rt,et,.007);d.push({points:[Tt,R],rad:.0032*1.85,col:c,noink:!0,fine:1.7})}for(const et of[-1,1]){const at=et<0?t:e,St=et<0?e:t,Rt=et<0?e:t,Tt=[et*.125,0,.315],R=[et*.168,.005,.275],dt=[et*.192,-.006,.232];d.push({points:[kt(...Tt,1.85),kt(...R,1.85),kt(...dt,1.85)],rads:[.024*1.85,.03*1.85,.042*1.85],col:at,fine:1.7}),h.push({pos:kt(dt[0]+et*.022,dt[1]-.004,dt[2]-.016,1.85),size:[.033*1.85,.032*1.85,.028*1.85],shape:D.BALL,col:St,col2:St,fine:1.8}),h.push({pos:kt(et*.088,-.052,.024,1.85),size:[.042*1.85,.028*1.85,.068*1.85],shape:D.BALL,col:Rt,col2:Rt,fine:1.8})}return{id:"mush",seed:202,solids:h,limbs:d}}const is=Object.freeze({mook:Wg(),mush:Xg(),"tv-girl":{id:"tv-girl",seed:303,solids:[{pos:[0,.86,0],size:[.42,.34,.3],shape:D.BOX,col:"#3B4A62",col2:"#2A3548",fine:1.2},{pos:[0,.86,.31],size:[.33,.24,.02],shape:D.BOX,col:"#FF69B4",col2:"#00FFFF",noink:!0,fine:1.5},{pos:[0,.34,0],size:[.28,.32,.24],shape:D.BELL,col:"#FF69B4",col2:"#8000FF",fine:1.1}],limbs:[{points:[[-.12,1.18,0],[-.34,1.54,0]],rad:.02,col:"#E2E8F0"},{points:[[.12,1.18,0],[.34,1.54,0]],rad:.02,col:"#E2E8F0"},{points:[[-.12,.06,0],[-.12,-.02,0]],rad:.055,col:"#2E5BE6",denim:1},{points:[[.12,.06,0],[.12,-.02,0]],rad:.055,col:"#2E5BE6",denim:1}]},"otis-red-whiskers":{id:"otis-red-whiskers",seed:404,solids:[{pos:[0,.82,0],size:[.38,.34,.34],shape:D.BALL,col:"#1F2430",col2:"#2B3140",fine:1.3},{pos:[-.24,1.16,0],size:[.12,.16,.12],rot:[0,0,.25],shape:D.BELL,col:"#FF69B4",col2:"#1F2430",fine:1.1},{pos:[.24,1.16,0],size:[.12,.16,.12],rot:[0,0,-.25],shape:D.BELL,col:"#1F2430",col2:"#FF69B4",fine:1.1},{pos:[-.13,.88,.3],size:[.065,.065,.05],shape:D.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.5},{pos:[.13,.88,.3],size:[.065,.065,.05],shape:D.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.5},{pos:[0,.34,0],size:[.26,.32,.24],shape:D.CYL,col:"#2A3142",col2:"#1F2430",fine:1}],limbs:[{points:[[-.22,.78,.24],[-.66,.84,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[-.22,.72,.24],[-.64,.66,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[.22,.78,.24],[.66,.84,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[.22,.72,.24],[.64,.66,.28]],rad:.022,col:"#FF0000",noink:!0},{points:[[0,.18,-.22],[.24,.32,-.44],[.36,.58,-.34]],rad:.045,col:"#1F2430"}]},kip:{id:"kip",seed:414,solids:[{pos:[0,.96,0],size:[.28,.28,.28],shape:D.BALL,col:"#b98e62",col2:"#e8c531",fine:1.3},{pos:[-.09,.99,.25],size:[.055,.055,.025],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[.09,.99,.25],size:[.055,.055,.025],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[-.09,.99,.272],size:[.024,.024,.015],shape:D.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[.09,.99,.272],size:[.024,.024,.015],shape:D.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[0,1.24,0],size:[.36,.12,.36],shape:D.BELL,col:"#b98e62",col2:"#ef6c00",fine:1.1},{pos:[0,.46,0],size:[.26,.32,.2],shape:D.BOX,col:"#27d3e8",col2:"#b98e62",fine:1.1}],limbs:[{points:[[-.26,.64,0],[-.42,.42,.14]],rad:.045,col:"#b98e62"},{points:[[.26,.64,0],[.42,.42,.14]],rad:.045,col:"#27d3e8"},{points:[[-.1,.22,0],[-.1,.02,0]],rad:.052,col:"#22356b",denim:1},{points:[[.1,.22,0],[.1,.02,0]],rad:.052,col:"#22356b",denim:1}]},lo:{id:"lo",seed:424,solids:[{pos:[0,.96,0],size:[.26,.27,.26],shape:D.BALL,col:"#2e5be6",col2:"#3faa4e",fine:1.3},{pos:[-.085,.99,.24],size:[.052,.052,.024],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[.085,.99,.24],size:[.052,.052,.024],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.5},{pos:[-.085,.99,.262],size:[.024,.024,.015],shape:D.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[.085,.99,.262],size:[.024,.024,.015],shape:D.BALL,col:"#120c16",col2:"#120c16",noink:!0,fine:1.5},{pos:[0,.44,0],size:[.28,.36,.24],shape:D.BELL,col:"#2e5be6",col2:"#3faa4e",fine:1.2},{pos:[0,.64,0],size:[.24,.24,.24],rot:[.45,.2,.2],shape:D.RING,col:"#b98e62",col2:"#27d3e8",fine:.9}],limbs:[{points:[[.34,.02,.1],[.34,1.36,.1]],rad:.024,col:"#b98e62"},{points:[[-.24,.66,0],[-.36,.44,.1]],rad:.044,col:"#2e5be6"},{points:[[.24,.66,0],[.34,.56,.1]],rad:.044,col:"#3faa4e"}]},"quadtree-lattice":{id:"quadtree-lattice",seed:505,solids:[{pos:[0,.72,0],size:[.48,.48,.48],shape:D.BOX,col:"#FFFFFF",col2:"#00FFFF",fine:.9},{pos:[.24,.96,.24],size:[.22,.22,.22],shape:D.BOX,col:"#0000FF",col2:"#00FFFF",fine:1},{pos:[-.24,.48,-.24],size:[.22,.22,.22],shape:D.BOX,col:"#00FFFF",col2:"#FFFFFF",fine:1}],limbs:[{points:[[-.48,.72,0],[.48,.72,0]],rad:.025,col:"#FFFFFF"},{points:[[0,.24,0],[0,1.2,0]],rad:.025,col:"#00FFFF"}]},"z-order-morton":{id:"z-order-morton",seed:606,solids:[{pos:[0,.72,0],size:[.16,.16,.16],shape:D.BALL,col:"#0000FF",col2:"#00FFFF",fine:1}],limbs:[{points:[[-.42,.32,-.32],[.42,.32,-.32],[-.42,.72,0],[.42,.72,0],[-.42,1.12,.32],[.42,1.12,.32]],rad:.048,col:"#2E5BE6",fine:1.2}]},"poly-wireframe":{id:"poly-wireframe",seed:707,solids:[{pos:[0,.74,0],size:[.46,.46,.46],shape:D.BALL,col:"#00FF00",col2:"#00FFFF",fine:.95},{pos:[0,.74,0],size:[.24,.24,.24],rot:[.7,.4,0],shape:D.RING,col:"#00FF00",col2:"#FFFF00",fine:.8}],limbs:[]},"matrix-resonance":{id:"matrix-resonance",seed:808,solids:[{pos:[0,.78,0],size:[.34,.34,.34],shape:D.BALL,col:"#8000FF",col2:"#00FFFF",fine:1.1},{pos:[0,.78,0],size:[.28,.28,.28],rot:[.4,0,.4],shape:D.RING,col:"#8000FF",col2:"#FF69B4",fine:.85},{pos:[0,.78,0],size:[.28,.28,.28],rot:[-.4,.8,0],shape:D.RING,col:"#00FFFF",col2:"#8000FF",fine:.85}],limbs:[{points:[[0,.15,0],[0,1.38,0]],rad:.03,col:"#8000FF"}]}}),Cn={0:"#10A6B8",1:"#D7263D",2:"#2455D3",3:"#F2C230",4:"#2FA84F",5:"#F08A2A",6:"#8A4BD6",7:"#F06AA8",8:"#F3EFE6",9:"#221C29"};function Aa(s,{bg:t="#efe9e0",fg:e="#3a2b22",border:n="#b98e62",w:i=512,h:o=192}={}){const a=document.createElement("canvas");a.width=i,a.height=o;const r=a.getContext("2d");r.fillStyle=t,r.fillRect(0,0,i,o),r.strokeStyle=n,r.lineWidth=8,r.strokeRect(4,4,i-8,o-8),r.fillStyle=e,r.textAlign="center",r.textBaseline="middle";const l=o/(s.length+1);s.forEach((h,d)=>{r.font=`bold ${s.length===1?76:36}px ui-monospace, "SF Mono", Menlo, monospace`,r.fillText(h,i/2,l*(d+1))});const c=new Ge(a);return c.colorSpace=fe,c}class $g{constructor(){this.group=new ee,this.group.name="CanonMuseumGrounds",this.swayBanners=[],this.waveFlags=[],this.monolithCanvas=document.createElement("canvas"),this.monolithCanvas.width=512,this.monolithCanvas.height=512,this.monolithCtx=this.monolithCanvas.getContext("2d"),this.monolithTex=new Ge(this.monolithCanvas),this.monolithTex.colorSpace=fe,this._lastMonolithStep=-1,this._buildAll(),this._drawMonolith(0)}_buildAll(){const t=new ut({color:12160610,roughness:.34,metalness:.78}),e=new ut({color:14275012,roughness:.78,metalness:.08}),n=new ut({color:5660783,roughness:.45,metalness:.65}),i=new ut({color:9071192,roughness:.75});[{mask:"1000",dig:8,x:7.4},{mask:"0100",dig:4,x:10.2},{mask:"0010",dig:2,x:13},{mask:"0001",dig:1,x:15.8}].forEach((I,U)=>{const N=Cn[I.dig],G=I.dig===8?"#3a3040":"#fff8f0",k=Aa([I.mask],{bg:N,fg:G,border:"#120c16",w:256,h:480}),H=new F(new qt(.045,.045,2.3,10),t);H.rotation.z=Math.PI/2,H.position.set(I.x,5.45,7.95),this.group.add(H);const j=new F(new zt(2,3.8),new ut({map:k,side:je,roughness:.65}));j.position.set(I.x,3.55,7.98),this.group.add(j),this.swayBanners.push({mesh:j,phase:U*1.1})});for(const I of[-6.4,6.4]){const U=new F(new Z(1.15,.72,1.15),e);U.position.set(I,.36,11.2),this.group.add(U);const N=new F(new Mn(.72,16,12),new ut({color:6066008,roughness:.85}));N.position.set(I,1.12,11.2),this.group.add(N)}const a=new F(new Z(3.3,1.45,.22),e);a.position.set(-10.5,.72,14.5),this.group.add(a);const r=Aa(["PLEASE DO NOT","EAT THE RECTANGLES"],{bg:"#efe9e0",fg:"#5a4030",border:"#b98e62",w:512,h:224}),l=new F(new zt(3.16,1.32),new Jt({map:r}));l.position.set(-10.5,.76,14.63),this.group.add(l);const c=new F(new Z(3.4,.85,1.1),e);c.position.set(10.5,.425,15.5),this.group.add(c);const h=new F(new Z(4.2,4.2,.35),new ut({color:1709088,roughness:.45,metalness:.25}));h.position.set(10.5,3,15.5),this.group.add(h);const d=new F(new zt(4,4),new Jt({map:this.monolithTex}));d.position.set(10.5,3,15.7),this.group.add(d);const f=d.clone();f.rotation.y=Math.PI,f.position.set(10.5,3,15.3),this.group.add(f);const u=new F(new Z(6.4,.16,3.8),e);u.position.set(10.5,.06,21.2),this.group.add(u);const g=new F(new zt(5.8,3.2),new ut({color:7301786,emissive:3877962,emissiveIntensity:.45,roughness:.08,metalness:.65}));g.rotation.x=-Math.PI/2,g.position.set(10.5,.15,21.2),this.group.add(g);const x=new F(new zt(5.6,1.15),new Jt({color:13209498,transparent:!0,opacity:.42}));x.rotation.x=-Math.PI/2,x.position.set(10.5,.16,20.5),this.group.add(x);const m=(I,U,N=0)=>{const G=new ee;G.position.set(I,0,U),G.rotation.y=N;const k=new F(new Z(2,.1,.56),i);k.position.y=.46,G.add(k);for(const H of[-.8,.8]){const j=new F(new Z(.12,.44,.44),n);j.position.set(H,.22,0),G.add(j)}this.group.add(G)};m(6.4,21.2,Math.PI/2),m(14.6,21.2,Math.PI/2),m(-12.6,22.8,0);const p=new F(new qt(.06,.06,2.8,8),n);p.position.set(-10.5,1.4,22.6),this.group.add(p);const y=Aa(["BUS"],{bg:Cn[2],fg:"#fff8f0",border:"#120c16",w:256,h:160}),v=new F(new Z(1.1,.72,.08),new Jt({map:y}));v.position.set(-10.5,2.45,22.6),this.group.add(v);const _=[1,2,4,5,6,7,8,0,9,1,2,4,6],P=new F(new qt(5.6,5.8,.08,32),new ut({color:2498094,roughness:.88}));P.position.set(-21,.01,18.5),this.group.add(P),_.forEach((I,U)=>{const N=(U+.5)/13*Math.PI*2,G=-21+Math.cos(N)*4.7,k=18.5+Math.sin(N)*4.7,H=1.65+U*37%10*.09,j=new F(new Z(.76,H,.44),e);j.position.set(G,H/2,k),j.lookAt(-21,H/2,18.5),this.group.add(j);const X=new F(new Z(.78,.12,.46),new Jt({color:Cn[I]}));X.position.set(G,H+.05,k),X.lookAt(-21,H+.05,18.5),this.group.add(X)}),[[-17.2,11.2,8],[-17.2,15.2,2],[-17.2,19.2,4],[-17.2,23.2,1],[17.2,11.2,0],[17.2,15.2,5],[17.2,19.2,7],[17.2,23.2,6]].forEach(([I,U,N],G)=>{const k=new F(new qt(.05,.06,6.2,8),n);k.position.set(I,3.1,U),this.group.add(k);const H=new F(new zt(1.75,1,6,1),new ut({color:Cn[N],side:je,roughness:.6}));H.position.set(I+.9,5.55,U),this.group.add(H),this.waveFlags.push({mesh:H,phase:G*.9})});const A=[[-13.5,18],[13.5,11.2]];for(const[I,U]of A){const N=new F(new Z(4.8,.1,4.8),new ut({color:3889468,roughness:.9}));N.position.set(I,.04,U),this.group.add(N)}const T=[[-24,10,"cherry"],[-28,17,"maple"],[-26,25,"mush"],[24,10,"maple"],[27,18,"cherry"],[24,25,"mush"],[-12,28,"mush"],[12,28,"cherry"]],S=new ut({color:6046776,roughness:.88}),M={cherry:15243700,maple:14247992,mush:14100029};T.forEach(([I,U,N])=>{const G=new ee;G.position.set(I,0,U);const k=new F(new qt(.24,.34,N==="mush"?2.8:3.6,10),N==="mush"?e:S);k.position.y=N==="mush"?1.4:1.8,G.add(k);const H=new F(N==="mush"?new Mn(2.1,16,10,0,Math.PI*2,0,Math.PI*.52):new Ns(2.2,1),new ut({color:M[N],roughness:.82}));H.position.y=N==="mush"?2.6:4.4,G.add(H),this.group.add(G)})}_drawMonolith(t){const e=this.monolithCtx,n=512,i=[8,4,2,1],o={8:Cn[8],4:Cn[4],2:Cn[2],1:Cn[1]};e.fillStyle=Cn[9],e.fillRect(0,0,n,n);const a=(r,l,c,h,d)=>{if(h>2)return;const f=i[(d+h)%4],u=c/2,g=[[8,0,0],[4,1,0],[2,1,1],[1,0,1]];for(const[x,m,p]of g){const y=r+m*u,v=l+p*u,_=(f&x)!==0;_&&(e.fillStyle=o[x],e.globalAlpha=h===0?.35:h===1?.65:.92,e.fillRect(y+4,v+4,u-8,u-8),e.globalAlpha=1),e.strokeStyle="#efe9e0",e.lineWidth=Math.max(1.5,4-h),e.strokeRect(y+3,v+3,u-6,u-6),_&&h<2&&a(y,v,u,h+1,d+1)}};a(12,12,n-24,0,t),this.monolithTex.needsUpdate=!0}update(t){const e=Math.floor(t*1.6);e!==this._lastMonolithStep&&(this._lastMonolithStep=e,this._drawMonolith(e));for(const n of this.swayBanners)n.mesh.rotation.x=Math.sin(t*1.2+n.phase)*.05;for(const n of this.waveFlags)n.mesh.rotation.y=Math.sin(t*2.4+n.phase)*.16}}const As=[{ep:1,id:"ep-01-downhill",videoId:"xen3MACcZbs",thumbnail:"./episodes/ep01.jpg",title:"DOWNHILL!",subtitle:"or; The Slowest Box Car Ever Built",runtime:"10:36",publishedAt:"2026-10-02",stateCode:5,accentHex:"#FF8000",location:"Mowerville Hill, Planet Dwarf",characters:["Mook","Mush","TV Gurl","The Mower"],synopsis:"Mook has been afraid of speed ever since he fell to Dwarf. Mush signs them up for the Mowersville Downhill anyway, so Mook engineers the slowest, safest pop-tart box car in history — with zero brakes — to face a bathtub, a wheelbarrow, and the reigning champion, The Mower.",artifactTitle:"The Pop-Tart Box Car",artifactNote:"Frosted strawberry-tan cardboard chassis, four wobbly caster wheels, steering stick, and checkered finish flag.",mookQuote:"Episode 1! I engineered that box car for maximum aerodynamic drag. Mush still signed us up for the steepest hill on Dwarf.",geoHandle:{id:"ep-01-boxcar",seed:101,solids:[{pos:[0,.36,0],size:[.34,.2,.56],shape:D.BOX,col:"#D9A76A",col2:"#C48B4C",fine:1.15},{pos:[0,.57,0],size:[.28,.04,.48],shape:D.BOX,col:"#FF69B4",col2:"#F598C5",fine:1.3},{pos:[-.1,.61,.16],size:[.04,.03,.04],shape:D.BALL,col:"#00FFFF",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[.1,.61,-.1],size:[.04,.03,.04],shape:D.BALL,col:"#FF0000",col2:"#00FF00",noink:!0,fine:1.4},{pos:[-.38,.16,.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:D.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[.38,.16,.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:D.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[-.38,.16,-.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:D.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[.38,.16,-.36],size:[.06,.16,.16],rot:[0,0,Math.PI/2],shape:D.CYL,col:"#221C29",col2:"#443B4E",fine:1.1},{pos:[.14,1.16,-.44],size:[.18,.12,.02],shape:D.BOX,col:"#FF0000",col2:"#FFFFFF",fine:1.2}],limbs:[{points:[[0,.56,.16],[0,.84,.06]],rad:.026,col:"#B98E62"},{points:[[0,.56,-.44],[0,1.26,-.44]],rad:.022,col:"#EFE9E0"},{points:[[-.38,.16,.36],[.38,.16,.36]],rad:.03,col:"#64748B"},{points:[[-.38,.16,-.36],[.38,.16,-.36]],rad:.03,col:"#64748B"}]}},{ep:2,id:"ep-02-square-eyes",videoId:"EbJyxJTFUdo",thumbnail:"./episodes/ep02.jpg",title:"SQUARE EYES",subtitle:"or; The TV Who Sees in Squares",runtime:"10:59",publishedAt:"2026-10-03",stateCode:7,accentHex:"#FF69B4",location:"The Orphanage Steps & Neighborhood",characters:["Mook","Mush","TV Gurl"],synopsis:"A mysterious package delivers TV Gurl, a sentient television with legs who sees the world strictly through a 16×16 grid of chunky pixels and updates every five minutes and seven seconds. Mook challenges Mush to hide-and-seek while Mush camouflages as a street lamp, gumball, and balloon.",artifactTitle:"TV Gurl 16×16 Grid Monitor",artifactNote:"Retro CRT chassis with twin rabbit-ear antennas, chunky pixel-quadrant eye tiles, and a floating red decoy balloon.",mookQuote:"Episode 2: TV Gurl only updates every five minutes and seven seconds. Mush hid in plain sight as a street lamp and a balloon!",geoHandle:{id:"ep-02-square-eyes",seed:102,solids:[{pos:[0,.7,0],size:[.38,.3,.28],shape:D.BOX,col:"#E8558D",col2:"#C73872",fine:1.2},{pos:[-.14,.76,.29],size:[.11,.09,.02],shape:D.BOX,col:"#00FFFF",col2:"#00FFFF",noink:!0,fine:1.4},{pos:[.14,.76,.29],size:[.11,.09,.02],shape:D.BOX,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[-.14,.62,.29],size:[.11,.09,.02],shape:D.BOX,col:"#2E5BE6",col2:"#2E5BE6",noink:!0,fine:1.4},{pos:[.14,.62,.29],size:[.11,.09,.02],shape:D.BOX,col:"#00FF00",col2:"#00FF00",noink:!0,fine:1.4},{pos:[.46,1.24,.08],size:[.17,.21,.17],shape:D.BALL,col:"#FF3B5C",col2:"#FF85A1",fine:1.25}],limbs:[{points:[[-.16,.4,0],[-.18,.05,.04]],rad:.042,col:"#241B2C"},{points:[[.16,.4,0],[.18,.05,-.04]],rad:.042,col:"#241B2C"},{points:[[-.08,1,0],[-.28,1.38,-.06]],rad:.02,col:"#D9D1C4"},{points:[[.08,1,0],[.28,1.38,-.06]],rad:.02,col:"#D9D1C4"},{points:[[.46,1.02,.08],[.38,.66,.06],[.42,.32,.02]],rad:.014,col:"#EFE9E0"}]}},{ep:3,id:"ep-03-groove-machine",videoId:"RHTErtGOQRI",thumbnail:"./episodes/ep03.jpg",title:"THE GROOVE MACHINE",subtitle:"or; A Crash Next Door",runtime:"16:25",publishedAt:"2026-10-06",stateCode:6,accentHex:"#8000FF",location:"The Pool Clubhouse & Starfield",characters:["Mook","Mush","Finley","Barbarossa","Team Smite Force"],synopsis:"Mook and Mush arrive late to their Halo scrimmage against Team Smite Force and their ruthless purple starfish leader. Mid holographic space battle, the legendary space pirate Barbarossa literally crash-lands his psychedelic van-spaceship right into the pool.",artifactTitle:"Barbarossa’s Groove Machine",artifactNote:"Psychedelic camper-spaceship hull with glowing thruster rings and a miniature Smite Force purple starfish hull.",mookQuote:"Episode 3 — our scrimmage turned into a real space-pirate crash landing! Barbarossa parked the Groove Machine right next door.",geoHandle:{id:"ep-03-groove-machine",seed:103,solids:[{pos:[0,.62,0],size:[.34,.26,.56],shape:D.BOX,col:"#8A4BD6",col2:"#FF8000",fine:1.2},{pos:[0,.72,.44],size:[.28,.16,.16],shape:D.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.35},{pos:[0,.9,-.06],size:[.24,.06,.36],shape:D.BOX,col:"#FFFF00",col2:"#FF69B4",fine:1.15},{pos:[0,.58,-.58],size:[.16,.16,.06],rot:[Math.PI/2,0,0],shape:D.RING,col:"#00FFFF",col2:"#8000FF",noink:!0,fine:1.3},{pos:[0,.12,0],size:[.3,.05,.3],shape:D.RING,col:"#2E5BE6",col2:"#00FFFF",noink:!0,fine:1}],limbs:[{points:[[-.34,.7,-.1],[-.66,.96,-.24]],rad:.025,col:"#B98E62"},{points:[[.34,.7,-.1],[.66,.96,-.24]],rad:.025,col:"#B98E62"},{points:[[0,.96,0],[0,1.26,-.12]],rad:.022,col:"#FF69B4"}]}},{ep:4,id:"ep-04-mowing-day",videoId:"ox660uLa8II",thumbnail:"./episodes/ep04.jpg",title:"MOWING DAY",subtitle:"or; Never Bet a Tortoise at Cards",runtime:"11:00",publishedAt:"2026-10-08",stateCode:4,accentHex:"#00FF00",location:"Mount Clipping & Tortimer’s Card Bazaar",characters:["Mook","Mush","Finley","Tortimer"],synopsis:"All 412 lawns on Dwarf are mowed at the exact same time, and Mook is allergic to cut grass. To dodge mowing Mount Clipping, Mook, Mush, and Finley bet Tortimer the tortoise at a high-stakes game of Halo Aliquid Nihil in his Card Bazaar.",artifactTitle:"Mount Clipping & Tortimer’s Shell",artifactNote:"Steep emerald grass peak, push-mower deck, and Tortimer’s hexagonal card-table shell with floating Halo cards.",mookQuote:"Episode 4! All 412 lawns on Dwarf mowed simultaneously — my allergies could never survive Mount Clipping. Never bet a tortoise at cards.",geoHandle:{id:"ep-04-mowing-day",seed:104,solids:[{pos:[0,.34,0],size:[.54,.34,.54],shape:D.BELL,col:"#2FA84F",col2:"#1E7A38",fine:1.2},{pos:[0,.74,.06],size:[.24,.1,.28],shape:D.BOX,col:"#D7263D",col2:"#FF4D5A",fine:1.25},{pos:[0,.88,.06],size:[.1,.08,.1],shape:D.CYL,col:"#221C29",col2:"#B98E62",fine:1.1},{pos:[-.46,1.04,.18],size:[.12,.18,.02],rot:[.2,.5,-.2],shape:D.BOX,col:"#EFE9E0",col2:"#B98E62",fine:1.25},{pos:[.46,1.12,-.12],size:[.12,.18,.02],rot:[-.15,-.4,.2],shape:D.BOX,col:"#EFE9E0",col2:"#2E5BE6",fine:1.25}],limbs:[{points:[[-.14,.78,-.18],[-.16,1.18,-.44],[.16,1.18,-.44],[.14,.78,-.18]],rad:.022,col:"#CBD5E1"}]}},{ep:5,id:"ep-05-the-fhat",videoId:"HM1jWlas3iA",thumbnail:"./episodes/ep05.jpg",title:"THE FHAT",subtitle:"or; The Hat Plays for the Pool",runtime:"11:00",publishedAt:"2026-10-09",stateCode:2,accentHex:"#2E5BE6",location:"The Dogwoods Abandoned Swimming Pool",characters:["Mook","Mush","Finley","Puff","Fianna","The Fhat"],synopsis:"Escaping Mowing Day Part 2 into the un-mowed Dogwoods, the gang finds Fianna already in their abandoned swimming pool. She won’t play cards — but her sentient hat, The Fhat, will. Finley battles The Fhat one-on-one across a seven-ring holographic planet for ownership of the pool.",artifactTitle:"The Fhat & 7-Ring Pool Planet",artifactNote:"The sentient wide-brimmed Fhat hovering above a glowing cyan Dogwoods pool planet ringed by holographic orbits.",mookQuote:"Episode 5: Fianna wouldn’t play cards for the Dogwoods pool, so her hat did! Finley won us Tuesdays and Thursdays.",geoHandle:{id:"ep-05-the-fhat",seed:105,solids:[{pos:[0,.42,0],size:[.24,.24,.24],shape:D.BALL,col:"#00FFFF",col2:"#2E5BE6",fine:1.25},{pos:[0,.42,0],size:[.26,.03,.26],rot:[.22,0,.12],shape:D.RING,col:"#FFFF00",col2:"#00FFFF",noink:!0,fine:1.1},{pos:[0,.42,0],size:[.34,.02,.34],rot:[-.28,.3,-.14],shape:D.RING,col:"#8000FF",col2:"#FF69B4",noink:!0,fine:1},{pos:[0,.96,0],size:[.24,.04,.24],shape:D.RING,col:"#3B2848",col2:"#5B3E70",fine:1.2},{pos:[0,1.16,0],size:[.24,.22,.24],shape:D.BELL,col:"#4C335E",col2:"#2A1B38",fine:1.25},{pos:[0,1.02,0],size:[.25,.04,.25],shape:D.CYL,col:"#F2C230",col2:"#B98E62",fine:1.2},{pos:[-.08,1.14,.22],size:[.04,.04,.03],shape:D.BALL,col:"#FFFF00",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[.08,1.14,.22],size:[.04,.04,.03],shape:D.BALL,col:"#FFFF00",col2:"#FFFFFF",noink:!0,fine:1.4}],limbs:[]}},{ep:6,id:"ep-06-snooze",videoId:"fSacRPNsgis",thumbnail:"./episodes/ep06.jpg",title:"SNOOZE",subtitle:"or; The New Kid Wins in His Sleep",runtime:"11:00",publishedAt:"2026-10-13",stateCode:0,accentHex:"#00FFFF",location:"The Cloister & Floor Clock",characters:["Mook","Mush","Leo","Tortimer"],synopsis:"Before dawn, Tortimer’s bus drops off a new kid: Leo, a gentle giant of Puff’s kind who sleeps balanced on one leg with his eyes wide open. Mook gives him the grand tour of the Cloister — from the clock in the floor to the basement’s basement — before Leo gets dealt into a card game and wins fast asleep.",artifactTitle:"Sleeping Stork-Ball Leo & Floor Clock",artifactNote:"Giant round stork-ball silhouette perched serenely on one leg above the Cloister’s inlaid brass floor clock.",mookQuote:"Episode 6: I gave Leo the best tour of the Cloister in history. He slept on one leg the entire time and still won the card game!",geoHandle:{id:"ep-06-snooze",seed:106,solids:[{pos:[0,.08,0],size:[.54,.04,.54],shape:D.CYL,col:"#EFE9E0",col2:"#B98E62",fine:1.15},{pos:[0,.11,0],size:[.26,.02,.26],shape:D.RING,col:"#B98E62",col2:"#221C29",fine:1.1},{pos:[0,.88,0],size:[.38,.36,.38],shape:D.BALL,col:"#E8EDF5",col2:"#B8D4E8",fine:1.25},{pos:[-.14,.96,.34],size:[.065,.065,.04],shape:D.BALL,col:"#FFFFFF",col2:"#00FFFF",noink:!0,fine:1.4},{pos:[.14,.96,.34],size:[.065,.065,.04],shape:D.BALL,col:"#FFFFFF",col2:"#00FFFF",noink:!0,fine:1.4},{pos:[.36,1.38,.08],size:[.09,.09,.09],shape:D.BALL,col:"#00FFFF",col2:"#8000FF",noink:!0,fine:1.3}],limbs:[{points:[[0,.52,0],[0,.12,0]],rad:.036,col:"#F08A2A"},{points:[[.14,.56,.04],[.22,.42,.14],[.04,.4,.1]],rad:.03,col:"#F08A2A"},{points:[[0,.13,0],[.34,.13,.1]],rad:.02,col:"#120C16"},{points:[[0,.13,0],[-.12,.13,.28]],rad:.02,col:"#D7263D"}]}},{ep:7,id:"ep-07-sign-ups",videoId:"9B7YG-2siXw",thumbnail:"./episodes/ep07.jpg",title:"SIGN-UPS",subtitle:"or; Who Gets to Be Captain?",runtime:"11:00",publishedAt:"2026-10-16",stateCode:3,accentHex:"#FFFF00",location:"The Stadium Sign-Up Desk",characters:["Mook","Mush","Finley","Puff","Mayor McCool","Dog Stars of Sirius"],synopsis:"Tournament sign-ups close at sundown. The team needs a name, three players, and a captain — and both Mook and Finley want the armband. They duel one-on-one at cards while Mayor McCool mans the desk, the Dog Stars of Sirius roll in, and Puff makes a very small new friend.",artifactTitle:"The Captain’s Sign-Up Desk",artifactNote:"Brass tournament sign-up lectern, glowing sundown hourglass, and crossed captaincy duel cards.",mookQuote:"Episode 7: Sundown deadline at the Stadium! Finley and I dueled for captain while the Dog Stars of Sirius rolled into town.",geoHandle:{id:"ep-07-sign-ups",seed:107,solids:[{pos:[0,.44,0],size:[.54,.36,.26],shape:D.BOX,col:"#7A5230",col2:"#5A3A20",fine:1.15},{pos:[-.14,.84,.02],size:[.22,.03,.18],shape:D.BOX,col:"#EFE9E0",col2:"#D9D1C4",fine:1.2},{pos:[.2,1.12,0],size:[.16,.16,.06],shape:D.BALL,col:"#F2C230",col2:"#FF8000",noink:!0,fine:1.35},{pos:[.2,1.12,0],size:[.14,.02,.14],rot:[Math.PI/2,.4,0],shape:D.RING,col:"#FFFF00",col2:"#FF0000",noink:!0,fine:1.2},{pos:[-.26,1.12,.04],size:[.12,.18,.02],rot:[0,.2,.25],shape:D.BOX,col:"#FF0000",col2:"#EFE9E0",fine:1.25},{pos:[-.16,1.14,-.02],size:[.12,.18,.02],rot:[0,-.2,-.25],shape:D.BOX,col:"#2E5BE6",col2:"#EFE9E0",fine:1.25}],limbs:[{points:[[-.02,.86,.04],[.06,1.16,.08]],rad:.018,col:"#EFE9E0"}]}},{ep:8,id:"ep-08-the-jaguar",videoId:"TckG3eP3CfM",thumbnail:"./episodes/ep08.jpg",title:"THE JAGUAR",subtitle:"Night Watch at the Institute",runtime:"09:53",publishedAt:"2026-10-20",stateCode:4,accentHex:"#00FF00",location:"The Institute & Jaguar Observatory",characters:["Mook","Mush","Finley","Mayor McCool","Beatle"],synopsis:"That same night, the mysterious green dot in the sky jumps. Mook, Mush, and Finley cross sleeping Mowersville to the Institute, borrow the keys from Mayor McCool, and climb the winding stair with Beatle the night keeper to aim the Jaguar telescope before tomorrow’s tournament.",artifactTitle:"The Jaguar Observatory Telescope",artifactNote:"Brass refracting observatory tube aimed skyward at an eerie pulsing emerald dot suspended above the dome.",mookQuote:"Episode 8: Beatle let us up the winding stair to the Jaguar. One look through that lens and we knew the green dot was moving.",geoHandle:{id:"ep-08-the-jaguar",seed:108,solids:[{pos:[0,.24,0],size:[.46,.24,.46],shape:D.CYL,col:"#2B2233",col2:"#3B3044",fine:1.1},{pos:[0,.78,0],size:[.13,.5,.13],rot:[.85,0,0],shape:D.CYL,col:"#B98E62",col2:"#E8C23A",fine:1.25},{pos:[0,1.06,.34],size:[.16,.06,.16],rot:[.85,0,0],shape:D.CYL,col:"#F2C230",col2:"#B98E62",fine:1.3},{pos:[0,1.1,.39],size:[.13,.02,.13],rot:[.85,0,0],shape:D.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[0,1.42,.58],size:[.09,.09,.09],shape:D.BALL,col:"#00FF00",col2:"#80FF80",noink:!0,fine:1.5}],limbs:[{points:[[0,.62,0],[-.28,.42,.2]],rad:.03,col:"#64748B"},{points:[[0,.62,0],[.28,.42,.2]],rad:.03,col:"#64748B"},{points:[[0,.62,0],[0,.42,-.32]],rad:.03,col:"#64748B"}]}},{ep:9,id:"ep-09-tournament-day",videoId:"qEH2qdtnU_0",thumbnail:"./episodes/ep09.jpg",title:"TOURNAMENT DAY!",subtitle:"or; The Final Nobody Won",runtime:"09:45",publishedAt:"2026-10-23",stateCode:1,accentHex:"#FF0000",location:"Mowersville Stadium",characters:["Mook","Mush","Finley","The Big TV","Dale","Kingpin","Tortimer"],synopsis:"The whole town packs the Stadium for the first full three-on-three Halo Aliquid Nihil tournament. The orphans cheer from the stands, the Big TV presides as judge, and the Poptarts play for the cup — while every time we cut outside, the green dot is a little bigger.",artifactTitle:"The Stadium Cup & Big TV Judge",artifactNote:"Golden tournament trophy cup flanked by the Big TV judge screen and an ominously growing green dot overhead.",mookQuote:"Episode 9: The Poptarts played our hearts out under the Big TV’s gaze — and every cutaway, that green dot got bigger.",geoHandle:{id:"ep-09-tournament-day",seed:109,solids:[{pos:[0,.14,0],size:[.3,.08,.3],shape:D.RING,col:"#3B3044",col2:"#B98E62",fine:1.1},{pos:[0,.32,0],size:[.16,.16,.16],shape:D.CYL,col:"#B98E62",col2:"#7A5230",fine:1.15},{pos:[0,.68,0],size:[.24,.24,.24],shape:D.DISH,col:"#F2C230",col2:"#FF8000",fine:1.3},{pos:[0,1.06,-.26],size:[.38,.24,.1],shape:D.BOX,col:"#1E293B",col2:"#00FFFF",fine:1.2},{pos:[0,1.44,.12],size:[.13,.13,.13],shape:D.BALL,col:"#00FF00",col2:"#39FF14",noink:!0,fine:1.45}],limbs:[{points:[[-.22,.72,0],[-.36,.64,0],[-.2,.5,0]],rad:.025,col:"#F2C230"},{points:[[.22,.72,0],[.36,.64,0],[.2,.5,0]],rad:.025,col:"#F2C230"}]}},{ep:10,id:"ep-10-red-beard",videoId:"MWCHbOlu8hQ",thumbnail:"./episodes/ep10.jpg",title:"RED BEARD",subtitle:"or; Loser Sweeps the Stadium",runtime:"08:45",publishedAt:"2026-10-27",stateCode:1,accentHex:"#D7263D",location:"The Stadium & Landing Field",characters:["Barbarossa","Bronconius","Finley","Puff","Dog Stars"],synopsis:"The morning after Tournament Day, the Stadium is ankle-deep in popcorn. Bronconius demands a rematch on Tortimer’s new board: loser sweeps the whole bowl alone. Out on the landing field, Finley discovers her backpack empty — Puff has sneaked aboard the Dog Stars’ ship.",artifactTitle:"The Pirate Broom & Poptart Portal",artifactNote:"Barbarossa’s crimson-bearded pirate crest, the stadium sweeping broom, and a humming Poptart-sized dimensional portal.",mookQuote:"Episode 10: A stupid bet, a stadium full of popcorn, a broom for the loser — and Puff stowing away on the Dog Stars’ ship!",geoHandle:{id:"ep-10-red-beard",seed:110,solids:[{pos:[0,.78,-.1],size:[.34,.44,.04],shape:D.BOX,col:"#8000FF",col2:"#00FFFF",noink:!0,fine:1.35},{pos:[0,1.24,-.06],size:[.26,.14,.16],shape:D.BELL,col:"#D7263D",col2:"#8B0000",fine:1.2},{pos:[.26,.22,.22],size:[.18,.18,.12],shape:D.BELL,col:"#E8B93A",col2:"#C48B4C",fine:1.2},{pos:[-.26,.12,.24],size:[.08,.08,.08],shape:D.BALL,col:"#FFF8DC",col2:"#F2C230",fine:1.2},{pos:[-.12,.1,.34],size:[.07,.07,.07],shape:D.BALL,col:"#FFF8DC",col2:"#F2C230",fine:1.2}],limbs:[{points:[[.26,.36,.22],[-.18,1.32,.16]],rad:.028,col:"#8A6A58"}]}},{ep:11,id:"ep-11-the-big-one",videoId:"7BPL2zKEzFQ",thumbnail:"./episodes/ep11.jpg",title:"THE BIG ONE",subtitle:"or; The Library Has No Bottom",runtime:"10:38",publishedAt:"2026-10-30",stateCode:2,accentHex:"#2E5BE6",location:"The Lake & The Infinite Library",characters:["Bronconius","Leo","Rose","Gil","Finley","Fianna","The Fhat","Puff"],synopsis:"Smite Force take Leo to the lake because Bronconius read stork balls are Dwarf’s greatest fishers — Leo sleeps through the entire trip and catches everything. Meanwhile under the Cloister, Finley and Fianna pry open a floor hatch and descend floor after endless floor searching for the grav-drive cards.",artifactTitle:"The Giant Koi & Bottomless Library Hatch",artifactNote:"A leaping golden-orange koi arching above an illuminated spiral library hatch descending into infinite bookshelves.",mookQuote:"Episode 11: Leo caught the biggest koi in his sleep while Finley and Fianna found out the Cloister library has no bottom.",geoHandle:{id:"ep-11-the-big-one",seed:111,solids:[{pos:[0,.12,0],size:[.28,.04,.28],shape:D.RING,col:"#B98E62",col2:"#221C29",fine:1.1},{pos:[0,.28,0],size:[.22,.04,.22],shape:D.RING,col:"#8000FF",col2:"#2E5BE6",noink:!0,fine:1.1},{pos:[0,.84,0],size:[.2,.22,.46],rot:[-.35,.2,0],shape:D.BALL,col:"#FF8000",col2:"#FFFFFF",fine:1.3},{pos:[-.06,.64,-.44],size:[.06,.22,.18],rot:[-.35,.2,0],shape:D.BELL,col:"#FF4500",col2:"#FFFF00",fine:1.2},{pos:[.04,1.06,-.02],size:[.04,.12,.22],rot:[-.35,.2,0],shape:D.BOX,col:"#FFFFFF",col2:"#FF8000",fine:1.2}],limbs:[{points:[[-.44,.14,.2],[-.32,1.32,.12]],rad:.022,col:"#8A6A58"},{points:[[-.32,1.32,.12],[.04,.96,.34]],rad:.012,col:"#00FFFF"}]}},{ep:12,id:"ep-12-matchstick-house",videoId:"AhLTRJh8SJ4",thumbnail:"./episodes/ep12.jpg",title:"THE MATCHSTICK HOUSE",subtitle:"or; It's Not a Bunker",runtime:"09:34",publishedAt:"2026-11-03",stateCode:5,accentHex:"#FF8000",location:"Next Door & Barbarossa’s Camper",characters:["Mook","Barbarossa","Finley","Otis","Mayor McCool"],synopsis:"For community service, Barbarossa has to rebuild the matchstick house he flattened. Mook uncharacteristically volunteers and drafts the blueprints: meter-thick walls, a hatch, zero windows — definitely not a bunker while the green dot parks overhead. Meanwhile Finley bribes Otis and fires up the Groove Machine’s solar sails.",artifactTitle:"The Meter-Thick Matchstick Bunker",artifactNote:"Windowless timber-and-matchstick fortress with top blast hatch and twin golden solar sails unfurling behind it.",mookQuote:"Episode 12: Meter-thick walls, a top hatch, and no windows is just good thermal insulation! It is NOT a bunker.",geoHandle:{id:"ep-12-matchstick-house",seed:112,solids:[{pos:[0,.42,0],size:[.42,.36,.42],shape:D.BOX,col:"#C48B4C",col2:"#9A6832",fine:1.2},{pos:[0,.8,0],size:[.22,.06,.22],shape:D.CYL,col:"#475569",col2:"#B98E62",fine:1.2},{pos:[-.36,.8,.36],size:[.07,.08,.07],shape:D.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[.36,.8,.36],size:[.07,.08,.07],shape:D.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[-.36,.8,-.36],size:[.07,.08,.07],shape:D.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[.36,.8,-.36],size:[.07,.08,.07],shape:D.BALL,col:"#D7263D",col2:"#FF4500",fine:1.3},{pos:[0,1.18,-.34],size:[.56,.26,.02],rot:[.2,0,0],shape:D.BOX,col:"#F2C230",col2:"#FF8000",noink:!0,fine:1.25}],limbs:[{points:[[0,.82,-.34],[0,1.44,-.34]],rad:.024,col:"#B98E62"}]}},{ep:13,id:"ep-13-lights-out",videoId:"IJMqT9mvvkk",thumbnail:"./episodes/ep13.jpg",title:"LIGHTS OUT",subtitle:"or; Mook Is in Charge",runtime:"10:04",publishedAt:"2026-11-06",stateCode:9,accentHex:"#F2C230",location:"The Cloister & Night Sky Power Lines",characters:["Mook","Dale","Nova","Shelby","Kingpin","Finley","Barbarossa"],synopsis:"Tortimer is away for the night and leaves Mook in charge of the orphans. Bedtime spirals, Dale tells a ghost story about the Lantern Man, and every light in the Cloister dies — because across town, Finley’s first midnight flying lesson in the Groove Machine just hooked the town’s power line.",artifactTitle:"The Lantern Man’s Beacon",artifactNote:"Glowing amber-gold Cloister lantern suspended from an iron crook, crackling with cyan power-line sparks.",mookQuote:"Episode 13: I had bedtime completely under control until Dale started the Lantern Man story and Finley snagged the town power line!",geoHandle:{id:"ep-13-lights-out",seed:113,solids:[{pos:[0,.42,0],size:[.2,.06,.2],shape:D.CYL,col:"#221C29",col2:"#B98E62",fine:1.15},{pos:[0,.94,0],size:[.22,.08,.22],shape:D.BELL,col:"#221C29",col2:"#B98E62",fine:1.15},{pos:[0,.68,0],size:[.16,.2,.16],shape:D.CYL,col:"#FFFF00",col2:"#FF8000",noink:!0,fine:1.45},{pos:[-.36,1.18,.08],size:[.06,.06,.06],shape:D.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[.34,1.06,-.06],size:[.055,.055,.055],shape:D.BALL,col:"#00FFFF",col2:"#8000FF",noink:!0,fine:1.4}],limbs:[{points:[[-.36,.05,0],[-.36,1.24,0],[-.18,1.38,0],[0,1.26,0],[0,1.02,0]],rad:.028,col:"#3B4252"},{points:[[.44,1.3,-.12],[.28,1.04,-.04],[.46,.78,.1]],rad:.016,col:"#00FFFF"}]}},{ep:14,id:"ep-14-draft-night",videoId:"Ua-E4a9w9eI",thumbnail:"./episodes/ep14.jpg",title:"DRAFT NIGHT",subtitle:"or; Never Play the Polite One",runtime:"10:15",publishedAt:"2026-11-10",stateCode:3,accentHex:"#E8B93A",location:"Tortimer’s Card Bazaar & Mowersville",characters:["Mook","Mush","Dale","Tortimer","Rose","Finley","Fianna","The Fhat"],synopsis:"Three booster packs each, no trades. Mook pulls absolute junk while first-timer Dale apologizes before every move and plays like a ruthless card shark. Meanwhile Tortimer hands Fianna an overdue slip for the grav-drive cards the Fhat borrowed, sparking a town-wide chase.",artifactTitle:"Three-Pack Booster Fan & Maple Jar",artifactNote:"Fanned metallic Halo booster packs, an overdue library slip, and a glowing amber jar of maple syrup.",mookQuote:'Episode 14: Dale said "sorry" before every single move and completely demolished my draft deck. Never play the polite one!',geoHandle:{id:"ep-14-draft-night",seed:114,solids:[{pos:[-.26,.82,0],size:[.16,.28,.03],rot:[0,0,.34],shape:D.BOX,col:"#FF69B4",col2:"#8000FF",fine:1.25},{pos:[0,.9,.04],size:[.16,.28,.03],rot:[0,0,0],shape:D.BOX,col:"#F2C230",col2:"#FF8000",fine:1.3},{pos:[.26,.82,0],size:[.16,.28,.03],rot:[0,0,-.34],shape:D.BOX,col:"#00FFFF",col2:"#2E5BE6",fine:1.25},{pos:[0,.26,.22],size:[.15,.2,.15],shape:D.CYL,col:"#C86D1F",col2:"#F2C230",fine:1.2},{pos:[0,.48,.22],size:[.11,.05,.11],shape:D.CYL,col:"#D7263D",col2:"#EFE9E0",fine:1.15}],limbs:[{points:[[-.42,1.18,0],[0,1.36,.04],[.42,1.18,0]],rad:.018,col:"#FFFF00"}]}},{ep:15,id:"ep-15-the-bowl",videoId:"ibtiBrn1qFM",thumbnail:"./episodes/ep15.jpg",title:"THE BOWL",subtitle:"or; Somebody Pulled the Plug",runtime:"11:38",publishedAt:"2026-11-13",stateCode:0,accentHex:"#00FFFF",location:"The Drained Lake Basin",characters:["Finley","Puff","Mook","Bronconius","Rose","Gil","Fianna","Barbarossa","Tortimer"],synopsis:"Overnight, the only lake on Dwarf vanishes, leaving a colossal dry skate-bowl with a warm, humming hatch at the bottom. Tortimer forbids anyone from going down — so Finley drops in immediately and the whole town follows. Mook just wants to know where the water went before it comes back tonight.",artifactTitle:"The Drained Lake Skate-Bowl",artifactNote:"Concave stone lake-basin dish with a warm glowing bottom drain hatch and Finley’s skateboard mid-carve on the rim.",mookQuote:"Episode 15: The entire lake disappeared overnight and left a humming hatch at the bottom. Everybody skated in it while I worried about the return tide!",geoHandle:{id:"ep-15-the-bowl",seed:115,solids:[{pos:[0,.62,0],size:[.58,.42,.58],shape:D.DISH,col:"#5C6F82",col2:"#3A4A5A",fine:1.25},{pos:[0,.24,0],size:[.18,.05,.18],shape:D.CYL,col:"#FF8000",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[0,.64,0],size:[.27,.03,.27],shape:D.RING,col:"#00FFFF",col2:"#2E5BE6",noink:!0,fine:1.1},{pos:[.42,.82,.12],size:[.12,.03,.34],rot:[.25,.4,-.55],shape:D.BOX,col:"#FF69B4",col2:"#FFFF00",fine:1.3}],limbs:[{points:[[0,.3,0],[-.06,.66,.04],[.05,1.04,-.02]],rad:.02,col:"#FF8000"}]}},{ep:16,id:"ep-16-grwm",videoId:"TXBdDmkvKaw",thumbnail:"./episodes/ep16.jpg",title:"GET READY WITH ME",subtitle:"or; #GRWM #StrutDay",runtime:"08:46",publishedAt:"2026-11-17",stateCode:7,accentHex:"#FF69B4",location:"The Playhouse Theatre",characters:["Finley","Puff","Leo","TV Gurl","Rose","Fianna","The Fhat","Big TV"],synopsis:"It’s Strut Day — opening night at the Playhouse, Mowersville’s first theatre! Finley, Puff, and Leo style TV Gurl for the runway, Rose helps the boys (badly), Fianna preps the orphans under the Fhat’s ruthless critique, and the Big TV hosts. Puff was not invited onto the runway.",artifactTitle:"The Playhouse Runway Arch",artifactNote:"Velvet-pink Strut Day catwalk, marquee spotlight arch, and a glittering runway crown for TV Gurl’s big debut.",mookQuote:"Episode 16: Opening night at the Playhouse! Strut Day was pure chaos — and Puff definitely crashed the runway anyway.",geoHandle:{id:"ep-16-grwm",seed:116,solids:[{pos:[0,.14,.06],size:[.28,.08,.56],shape:D.BOX,col:"#FF69B4",col2:"#D7263D",fine:1.2},{pos:[0,.78,-.26],size:[.24,.05,.24],rot:[Math.PI/2,0,0],shape:D.RING,col:"#F2C230",col2:"#FF69B4",noink:!0,fine:1.3},{pos:[0,.78,.08],size:[.2,.16,.16],shape:D.BALL,col:"#FF85C0",col2:"#FFFFFF",fine:1.3},{pos:[-.38,1.18,-.22],size:[.08,.08,.08],shape:D.BALL,col:"#FFFF00",col2:"#FFFFFF",noink:!0,fine:1.4},{pos:[.38,1.18,-.22],size:[.08,.08,.08],shape:D.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.4}],limbs:[{points:[[-.44,.14,-.26],[-.44,1.14,-.26]],rad:.032,col:"#B98E62"},{points:[[.44,.14,-.26],[.44,1.14,-.26]],rad:.032,col:"#B98E62"}]}},{ep:17,id:"ep-17-cloud-sheep",videoId:"K-tYYCfPAAk",thumbnail:"./episodes/ep17.jpg",title:"THE CLOUD SHEEP",subtitle:"or; Somebody Followed Me Here",runtime:"11:24",publishedAt:"2026-11-21",stateCode:8,accentHex:"#FFFFFF",location:"Main Street, Mushroom Meadow & The Stars",characters:["Mook","Mush","Finley","Puff","TV Gurl","Barbarossa","Tortimer","Otis","The Forager"],synopsis:"The cloud sheep from Strut Day followed someone home and stood under the lamp outside the Cloister all night staring at TV Gurl’s window. Mook, Mush, and Finley trail it up the long stair — Mush ties a scarf around its leg, Barbarossa throws a net, and then it stands on two legs, shakes off the wool, and reveals the Forager. Everyone piles into the Groove Machine for a dogfight straight into the stars.",artifactTitle:"The Cloud Sheep / Forager Reveal",artifactNote:"Billowing white wool-cloud fleece parting around the tall dark bipedal Forager silhouette, tied with Mush’s crimson scarf.",mookQuote:"Episode 17 — our Season Finale! That cloud sheep stood outside TV Gurl’s window all night... then shook off its wool and revealed the Forager!",geoHandle:{id:"ep-17-cloud-sheep",seed:117,solids:[{pos:[0,.72,0],size:[.16,.42,.16],shape:D.CYL,col:"#1C1526",col2:"#4C1D95",fine:1.25},{pos:[-.07,1.06,.15],size:[.04,.04,.03],shape:D.BALL,col:"#00FF00",col2:"#FFFFFF",noink:!0,fine:1.5},{pos:[.07,1.06,.15],size:[.04,.04,.03],shape:D.BALL,col:"#00FF00",col2:"#FFFFFF",noink:!0,fine:1.5},{pos:[-.3,.8,.1],size:[.22,.2,.22],shape:D.BALL,col:"#FFFFFF",col2:"#E2E8F0",fine:1.3},{pos:[.3,.82,-.08],size:[.22,.2,.22],shape:D.BALL,col:"#FFFFFF",col2:"#E2E8F0",fine:1.3},{pos:[0,.62,-.26],size:[.24,.2,.2],shape:D.BALL,col:"#FFFFFF",col2:"#CBD5E1",fine:1.25},{pos:[0,1.28,-.06],size:[.2,.16,.2],shape:D.BALL,col:"#FFFFFF",col2:"#F8FAFC",fine:1.25},{pos:[0,1.38,0],size:[.24,.03,.24],rot:[.2,0,-.15],shape:D.RING,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.2}],limbs:[{points:[[-.1,.34,0],[-.12,.04,.04]],rad:.042,col:"#1C1526"},{points:[[.1,.34,0],[.12,.04,-.04]],rad:.042,col:"#1C1526"},{points:[[.12,.16,0],[.32,.18,.18],[.46,.1,.3]],rad:.032,col:"#D7263D"}]}}];function Mr(s){return As.find(t=>t.ep===Number(s))||null}function Yg(s,t,e,n,i,o,a=4){const r=t.split(/\s+/);let l="",c=0;for(let h=0;h<r.length;h++){const d=l?`${l} ${r[h]}`:r[h];if(s.measureText(d).width>i&&l){if(c++,c>=a){s.fillText(`${l.slice(0,-1)}…`,e,n);return}s.fillText(l,e,n),l=r[h],n+=o}else l=d}l&&c<a&&s.fillText(l,e,n)}function jg(s,t,e="#b98e62",n=1024,i=192){const o=document.createElement("canvas");o.width=n,o.height=i;const a=o.getContext("2d");a.fillStyle="#efe9e0",a.fillRect(0,0,n,i),a.fillStyle=e,a.fillRect(0,0,18,i),a.fillRect(n-18,0,18,i),a.strokeStyle="rgba(18, 12, 22, 0.24)",a.lineWidth=4,a.strokeRect(4,4,n-8,i-8),a.fillStyle="#120c16",a.textAlign="center",a.font='bold 46px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.fillText(s,n/2,i*.48),a.fillStyle="rgba(18, 12, 22, 0.72)",a.font='600 22px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.fillText(t,n/2,i*.78);const r=new Ge(o);return r.colorSpace=fe,r}function qg(s){const n=document.createElement("canvas");n.width=1024,n.height=300;const i=n.getContext("2d");i.fillStyle="#efe9e0",i.fillRect(0,0,1024,300),i.fillStyle=s.accentHex||"#b98e62",i.fillRect(0,0,20,300),i.strokeStyle="rgba(18, 12, 22, 0.22)",i.lineWidth=4,i.strokeRect(3,3,1018,294);const o=`EPISODE ${String(s.ep).padStart(2,"0")} · ${s.runtime} · ${s.location.toUpperCase()}`;i.fillStyle="#7a5230",i.font='700 20px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.textAlign="left",i.fillText(o.slice(0,68),40,44),i.fillStyle="#120c16",i.font='bold 38px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText(`${s.title}  —  ${s.subtitle}`.slice(0,46),40,92),i.fillStyle="rgba(185, 142, 98, 0.55)",i.fillRect(40,108,944,2),i.fillStyle="#261d2e",i.font="500 22px system-ui, -apple-system, Segoe UI, sans-serif",Yg(i,s.synopsis,40,142,944,30,3),i.fillStyle="rgba(18, 12, 22, 0.68)",i.font='600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace';const a=`ARTIFACT: ${s.artifactTitle.toUpperCase()}  ·  CAST: ${s.characters.slice(0,5).join(", ")}`;i.fillText(a.slice(0,86),40,272);const r=new Ge(n);return r.colorSpace=fe,r}function Kg(s,t){const i=document.createElement("canvas");i.width=512,i.height=136;const o=i.getContext("2d");o.fillStyle="#efe9e0",o.fillRect(0,0,512,136),o.fillStyle=s.accentHex||"#b98e62",o.fillRect(0,0,14,136),o.strokeStyle="rgba(18, 12, 22, 0.25)",o.lineWidth=3,o.strokeRect(2,2,508,132),o.fillStyle="#120c16",o.font='bold 28px ui-monospace, "SF Mono", Menlo, Consolas, monospace',o.textAlign="left",o.fillText(`EP.${String(s.ep).padStart(2,"0")} · ${s.title}`.slice(0,26),26,56),o.fillStyle="rgba(18, 12, 22, 0.72)",o.font='600 17px ui-monospace, "SF Mono", Menlo, Consolas, monospace',o.fillText(`${s.artifactTitle.slice(0,26).toUpperCase()} · ${t} PTS`,26,102);const a=new Ge(i);return a.colorSpace=fe,a}class Zg{constructor(t){this.group=new ee,this.group.name="Season1EpisodeWing",this.splatParams={...t,density:Math.min(t.density||1100,800)},this.bays=new Map,this.clickableMeshes=[],this.textureLoader=new Pu,this._buildArchitecture(),this._buildAllBays()}_buildArchitecture(){const t=new ut({color:2103336,roughness:.74,metalness:.14}),e=new ut({color:3484223,roughness:.65,metalness:.16}),n=new ut({color:12160610,roughness:.32,metalness:.78}),i=new ut({color:2610152,emissive:1452858,emissiveIntensity:.4,roughness:.15,metalness:.35,transparent:!0,opacity:.35}),o=57.2,a=-36.1,r=30,l=new F(new zt(r,o),new ut({color:1577503,roughness:.48,metalness:.24}));l.rotation.x=-Math.PI/2,l.position.set(0,.002,a),l.receiveShadow=!0,this.group.add(l);const c=new F(new zt(5.6,o-3.5),new ut({color:2889515,roughness:.85,metalness:.05}));c.rotation.x=-Math.PI/2,c.position.set(0,.012,a-.4),this.group.add(c);for(const E of[-2.85,2.85]){const A=new F(new Z(.1,.02,o-3.5),n);A.position.set(E,.015,a-.4),this.group.add(A)}const h=new F(new zt(r,o),new ut({color:1182742,roughness:.9,metalness:.1}));h.rotation.x=Math.PI/2,h.position.set(0,7.3,a),this.group.add(h);const d=new F(new Z(5.4,.4,o-6),i);d.position.set(0,7.45,a),this.group.add(d);const f=new F(new Z(.45,7.3,o),t);f.position.set(-15,3.65,a),this.group.add(f);const u=new F(new Z(.45,7.3,o),t);u.position.set(15,3.65,a),this.group.add(u);const g=new F(new Z(r+.5,7.3,.5),t);g.position.set(0,3.65,-64.7),this.group.add(g);const x=new F(new Z(.12,.08,o-.5),n);x.position.set(-14.74,1.12,a),this.group.add(x);const m=new F(new Z(.12,.08,o-.5),n);m.position.set(14.74,1.12,a),this.group.add(m);const p=new F(new Z(r-.5,.08,.12),n);p.position.set(0,1.12,-64.4),this.group.add(p);for(let E=0;E<=8;E++){const A=-9.7-E*6.2,T=new F(new Z(r-.4,.34,.38),e);T.position.set(0,7.12,A),this.group.add(T);for(const S of[-14.72,14.72]){const M=new F(new Z(.35,7.3,.42),e);M.position.set(S,3.65,A),this.group.add(M)}}const y=jg("SEASON 1 EXHIBITION · EPISODES 1–17","THE MISADVENTURES OF MOOK & MUSH · CLICK ANY BAY TO INSPECT OR WATCH","#b98e62",1152,192),v=new F(new zt(11,1.8),new Jt({map:y}));v.position.set(0,5.9,-8.05),v.rotation.y=Math.PI,this.group.add(v);const _=new F(new zt(9.6,1.6),new Jt({map:y}));_.position.set(0,5.85,-10.2),this.group.add(_);const P=[-14,-26,-38,-50,-60];P.forEach((E,A)=>{const T=A===P.length-1,S=new pn(T?14742270:16246996,T?28:22,28,1.45);S.position.set(0,6.2,E),this.group.add(S)})}_buildAllBays(){const t=new qt(.72,.85,1.15,24),e=new ut({color:1976635,roughness:.35,metalness:.62}),n=new ut({color:12160610,roughness:.32,metalness:.78}),i=new $e(.86,.045,10,36);As.forEach(o=>{const a=o.ep===17,r=o.ep<=8,l=r?o.ep-1:o.ep-9,c=a?-59.6:-12.8-l*6.2,h=new ee;h.name=`EpisodeBay_${o.ep}`;const d=a?0:r?-9.8:9.8,f=c,u=new ee;if(u.position.set(d,0,f),a){const Gt=new F(new qt(2.3,2.5,.24,36),new ut({color:2826803,roughness:.5,metalness:.3}));Gt.position.y=.12,u.add(Gt);const Y=new F(new $e(2.35,.045,10,48),n);Y.rotation.x=Math.PI/2,Y.position.y=.24,u.add(Y)}const g=new F(t,e);g.position.y=a?.82:.575,g.castShadow=!0,g.receiveShadow=!0,g.userData={episodeNumber:o.ep,episodeAction:"inspect"},u.add(g),this.clickableMeshes.push(g);const x=xe(o.stateCode),m=new Ot(o.accentHex||x.hex),p=new ut({color:m,emissive:m,emissiveIntensity:a?1.15:.78,roughness:.2}),y=new F(i,p);y.rotation.x=Math.PI/2,y.position.y=a?.3:.06,u.add(y);const v=new F(new $e(.73,.025,8,32),n);v.rotation.x=Math.PI/2,v.position.y=a?1.39:1.15,u.add(v);const _=new ee,P=a?1.48:1.24;_.position.set(0,P,0),a&&_.scale.setScalar(1.25);const E=Nn(o.geoHandle,this.splatParams);E.pointsMesh.visible=this.splatParams.renderMode!=="handles",E.handleOverlay.visible=this.splatParams.renderMode!=="splats",_.add(E.pointsMesh),_.add(E.handleOverlay),u.add(_);const A=new uh(new Ur({map:Kg(o,E.splatCount),transparent:!0}));A.scale.set(a?2.2:1.85,a?.58:.49,1),A.position.set(0,P+(a?2.15:1.82),0),u.add(A),h.add(u);const T=new ee;a?(T.position.set(0,0,-64.32),T.rotation.y=0):r?(T.position.set(-14.68,0,c),T.rotation.y=Math.PI/2):(T.position.set(14.68,0,c),T.rotation.y=-Math.PI/2);const S=a?5.2:3.36,M=S*(9/16),I=a?4.4:4.2,U=new F(new Z(S+.18,M+.18,.08),n);U.position.set(0,I,0),T.add(U);const N=this.textureLoader.load(o.thumbnail);N.colorSpace=fe;const G=new F(new zt(S,M),new Jt({map:N}));G.position.set(0,I,.055),G.userData={episodeNumber:o.ep,episodeAction:"watch"},T.add(G),this.clickableMeshes.push(G);const k=a?5.2:3.45,H=k*(300/1024),j=I-M/2-H/2-.28,X=qg(o),nt=new F(new zt(k,H),new Jt({map:X}));nt.position.set(0,j,.045),nt.userData={episodeNumber:o.ep,episodeAction:"watch"},T.add(nt),this.clickableMeshes.push(nt),h.add(T),this.group.add(h);let ct,yt,Lt;a?(ct=new C(0,3.6,-52.8),yt=new C(0,2.7,-61.8),Lt=new C(-2.6,2.35,-56.5)):r?(ct=new C(-4.2,3.1,c+.6),yt=new C(-12.5,2.6,c),Lt=new C(-7,2.35,c+1.1)):(ct=new C(4.2,3.1,c+.6),yt=new C(12.5,2.6,c),Lt=new C(7,2.35,c+1.1)),this.bays.set(o.ep,{ep:o,bayGroup:h,pedGroup:u,bodyGroup:_,splatObj:E,ringMat:p,camPos:ct,camTarget:yt,mookPos:Lt,lookAt:new C(d,P+.55,f)})})}getBay(t){return this.bays.get(Number(t))||null}setSplatParams(t,e=!1){this.splatParams={...t,density:Math.min(t.density||1100,800)};for(const n of this.bays.values()){e&&(n.bodyGroup.remove(n.splatObj.pointsMesh),n.bodyGroup.remove(n.splatObj.handleOverlay),n.splatObj.geometry.dispose(),n.splatObj.material.dispose(),n.splatObj=Nn(n.ep.geoHandle,this.splatParams),n.bodyGroup.add(n.splatObj.pointsMesh),n.bodyGroup.add(n.splatObj.handleOverlay));const i=n.splatObj.material.uniforms;i.uSplatSize.value=this.splatParams.splatSize,i.uFuzz.value=this.splatParams.fuzz,i.uInkEdge.value=this.splatParams.inkEdge,n.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",n.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}}getSplatStats(){let t=0,e=0;for(const n of this.bays.values())t+=n.splatObj.handleCount,e+=n.splatObj.splatCount;return{handles:t,splats:e}}update(t){for(const e of this.bays.values())e.bodyGroup.rotation.y=t*.38+e.ep.ep*.4,e.splatObj.material.uniforms.uTime.value=t}}const vc="mook_museum_v01_studio_v1",_s=25,xs=15,vs=80,Oi=[{id:"wing-1",kind:"rotunda",shortName:"East Rotunda",title:"East Rotunda — Domed Sculpture Hall",centerX:36,centerZ:0,pedestalCount:4,description:"Domed glass-and-brass octagonal sculpture rotunda branching east of Gallery 3."},{id:"wing-2",kind:"conservatory",shortName:"N. Conservatory",title:"North Conservatory — Botanical Glasshouse",centerX:36,centerZ:-15.5,pedestalCount:4,description:"Sunlit glasshouse conservatory with indoor planters & sculpture plinths branching north of the Rotunda."},{id:"wing-3",kind:"atelier",shortName:"West Atelier",title:"West Atelier — Timber-Truss Loft",centerX:-36,centerZ:0,pedestalCount:4,description:"Warm oak-trussed artist loft and painting gallery branching west of Gallery 1."},{id:"wing-4",kind:"pavilion",shortName:"S. Pavilion",title:"South Pavilion — Open-Air Colonnade",centerX:36,centerZ:15.5,pedestalCount:4,description:"Classical sunlit colonnade and oak pergola sculpture courtyard branching south of the Rotunda."}];function Jg(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function Th(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Qg(){const s=document.createElement("canvas");s.width=512,s.height=140;const t=s.getContext("2d");t.fillStyle="#f6f1e5",t.fillRect(0,0,s.width,s.height);const e=["#00bcd4","#e53935","#1565c0","#f9a825","#2e7d32","#ef6c00","#6a1b9a","#c2185b"],n=s.width/e.length;e.forEach((o,a)=>{t.fillStyle=o,t.fillRect(a*n,0,n+1,16)}),t.strokeStyle="#1c1a21",t.lineWidth=4,t.strokeRect(4,4,s.width-8,s.height-8),t.fillStyle="#1c1a21",t.font='bold 34px ui-monospace, "SF Mono", Menlo, Consolas, monospace',t.fillText("MOOK'S WORKSHOP",26,68),t.fillStyle="#5a4a3a",t.font='600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace',t.fillText("SCULPTING TURNTABLE · PAINTING EASEL",26,108);const i=new Ge(s);return i.colorSpace=fe,i}function t_(){const s=document.createElement("canvas");s.width=512,s.height=512;const t=s.getContext("2d");t.fillStyle="#efe7d6",t.fillRect(0,0,512,512),t.strokeStyle="#c8b496",t.lineWidth=14,t.strokeRect(18,18,476,476);const e=Th(4242),n=["#c93c45","#2f9fbc","#f2c230","#3b79e0","#e8506a","#2e7d32","#ef6c00","#8f63c9"];for(let o=0;o<65;o++){t.fillStyle=n[Math.floor(e()*n.length)],t.globalAlpha=.25+e()*.45;const a=48+e()*416,r=48+e()*416,l=4+e()*18;t.beginPath(),t.arc(a,r,l,0,Math.PI*2),t.fill()}t.globalAlpha=1;const i=new Ge(s);return i.colorSpace=fe,i}function yc(s,t,e="",n=3){const i=s.getContext("2d"),o=s.width,a=s.height,r=Jg(t+"|"+e+"|"+n),l=Th(r),c=(t+" "+e).toLowerCase();i.fillStyle="#f6f1e5",i.fillRect(0,0,o,a),i.fillStyle="rgba(180, 160, 130, 0.08)";for(let m=0;m<180;m++)i.fillRect(l()*o,l()*a,2+l()*5,2);const d=["#c93c45","#2f9fbc","#3b79e0","#e8506a","#f2c230","#2fa84f","#f07a1a","#8f63c9",xe(n).hex],f=()=>d[Math.floor(l()*d.length)],u=i.createLinearGradient(0,0,0,a*.65);/night|space|star|moon|cosmic|galaxy/.test(c)?(u.addColorStop(0,"#223f95"),u.addColorStop(1,"#6e95f2")):/sunset|sun|warm|fire|orange|gold/.test(c)?(u.addColorStop(0,"#f07a1a"),u.addColorStop(1,"#f6d38b")):(u.addColorStop(0,"#cfeaf7"),u.addColorStop(1,"#f6f1e5")),i.fillStyle=u,i.fillRect(16,16,o-32,a-32);const g=(m=5)=>{i.strokeStyle="#1c1a21",i.lineWidth=m,i.lineJoin="round",i.lineCap="round",i.stroke()},x=a*(.62+l()*.12);if(i.beginPath(),i.moveTo(16,a-16),i.lineTo(16,x),i.bezierCurveTo(o*.3,x-45-l()*35,o*.65,x+35,o-16,x-10),i.lineTo(o-16,a-16),i.closePath(),i.fillStyle=/forest|green|hill|meadow|garden|mush/.test(c)?"#7bc063":f(),i.fill(),g(5),/mush|mushroom|forest|garden/.test(c)){const m=o*.5,p=x+25;i.beginPath(),i.roundRect(m-32,p-90,64,105,18),i.fillStyle="#f6ebcb",i.fill(),g(5),i.beginPath(),i.arc(m,p-88,86,Math.PI,0),i.closePath(),i.fillStyle="#e8506a",i.fill(),g(5),i.save(),i.beginPath(),i.rect(16,16,m-16,a),i.clip(),i.beginPath(),i.arc(m,p-88,86,Math.PI,0),i.closePath(),i.fillStyle="#3b79e0",i.fill(),i.restore(),g(5)}else if(/portrait|mook|face|friend|character|self/.test(c)){const m=o*.5,p=a*.48,y=82;i.beginPath(),i.arc(m,p,y,Math.PI/2,Math.PI*3/2),i.closePath(),i.fillStyle="#c93c45",i.fill(),i.beginPath(),i.arc(m,p,y,-Math.PI/2,Math.PI/2),i.closePath(),i.fillStyle="#2f9fbc",i.fill(),i.beginPath(),i.arc(m,p,y,0,Math.PI*2),g(6);for(const v of[-28,28])i.beginPath(),i.arc(m+v,p-8,21,0,Math.PI*2),i.fillStyle="#fdfcf5",i.fill(),g(4),i.beginPath(),i.arc(m+v,p-8,6,0,Math.PI*2),i.fillStyle="#1c1a21",i.fill()}else{const m=o*(.24+l()*.52),p=a*(.24+l()*.16);i.beginPath(),i.arc(m,p,34+l()*18,0,Math.PI*2),i.fillStyle="#f2c230",i.fill(),g(5);const y=5+Math.floor(l()*4);for(let v=0;v<y;v++){const _=80+l()*(o-160),P=90+l()*(a-180),E=22+l()*46;i.fillStyle=f(),i.beginPath(),v%3===0?i.arc(_,P,E,0,Math.PI*2):v%3===1?i.roundRect(_-E,P-E*.7,E*2,E*1.4,10):(i.moveTo(_,P-E),i.lineTo(_+E,P+E*.8),i.lineTo(_-E,P+E*.8),i.closePath()),i.fill(),g(4.5)}}i.strokeStyle="#1c1a21",i.lineWidth=6,i.strokeRect(16,16,o-32,a-32),i.fillStyle="#1c1a21",i.font='bold 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText("MOOK",o-82,a-28)}class e_{constructor(){this.group=new ee,this.group.name="MookWorkshop",this.origin=new C(-5.1,0,4.9),this.group.position.copy(this.origin),this.group.rotation.y=.52,this.listeners=new Set,this.state=this._loadState(),this.turntable=null,this.activeSculpture=null,this.sculptAnim=0,this.easelCanvas=document.createElement("canvas"),this.easelCanvas.width=512,this.easelCanvas.height=384,this.easelTexture=new Ge(this.easelCanvas),this.easelTexture.colorSpace=fe,this.paintAnim=0,this.clickableMeshes=[],this._buildStudioFurniture(),yc(this.easelCanvas,"Morning Mushroom Study","mushroom garden sunny",3),this.easelTexture.needsUpdate=!0}_loadState(){try{const t=localStorage.getItem(vc);if(t){const e=JSON.parse(t);if(typeof e.points=="number")return{points:e.points,totalEarned:e.totalEarned||e.points,sculptCount:e.sculptCount||0,paintCount:e.paintCount||0,expansionCount:Math.max(0,Math.min(Oi.length,e.expansionCount||0))}}}catch{}return{points:60,totalEarned:60,sculptCount:0,paintCount:0,expansionCount:0}}_saveState(){try{localStorage.setItem(vc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){const t=this.getState();for(const e of this.listeners)e(t)}getState(){return{...this.state}}awardPoints(t,e="visitor message"){const n=Math.max(1,Math.round(t));return this.state.points+=n,this.state.totalEarned+=n,this._saveState(),this._emit(),{delta:n,points:this.state.points,reason:e}}spendPoints(t){return this.state.points<t?{ok:!1,needed:t-this.state.points,points:this.state.points}:(this.state.points-=t,this._saveState(),this._emit(),{ok:!0,points:this.state.points})}getNextExpansionSpec(){return this.state.expansionCount>=Oi.length?null:Oi[this.state.expansionCount]}recordExpansionBuilt(){return this.state.expansionCount=Math.min(Oi.length,(this.state.expansionCount||0)+1),this._saveState(),this._emit(),Oi[this.state.expansionCount-1]}getMookWorkPositions(){const t=new C(.1,0,1.35).applyAxisAngle(new C(0,1,0),this.group.rotation.y).add(this.origin),e=new C(0,1.3,0).applyAxisAngle(new C(0,1,0),this.group.rotation.y).add(this.origin),n=new C(1.55,0,1.15).applyAxisAngle(new C(0,1,0),this.group.rotation.y).add(this.origin),i=new C(1.65,1.45,-.2).applyAxisAngle(new C(0,1,0),this.group.rotation.y).add(this.origin);return{sculptStand:t,sculptLook:e,easelStand:n,easelLook:i}}_buildStudioFurniture(){const t=new ut({color:12949350,roughness:.65,metalness:.05}),e=new ut({color:9397822,roughness:.72,metalness:.05}),n=new ut({color:12752227,roughness:.3,metalness:.75}),i=new ut({color:14271913,roughness:.85}),o=new F(new zt(4.8,3.2),new ut({map:t_(),roughness:.92}));o.rotation.x=-Math.PI/2,o.position.set(.3,.02,.1),o.receiveShadow=!0,this.group.add(o);const a=new ee;a.position.set(0,0,-.15);const r=new F(new qt(.46,.56,.86,20),t);r.position.y=.43,r.castShadow=!0,r.receiveShadow=!0,r.userData={workshopAction:"sculpt"},a.add(r),this.clickableMeshes.push(r),this.turntable=new ee,this.turntable.position.y=.88;const l=new F(new qt(.56,.56,.06,28),i),c=new F(new $e(.56,.026,8,32),n);c.rotation.x=Math.PI/2,this.turntable.add(l,c),a.add(this.turntable),this.group.add(a);const h=new ee;h.position.set(-1.55,0,-.35);const d=new F(new Z(1.45,.09,.72),t);d.position.y=.86,d.castShadow=!0,d.receiveShadow=!0,h.add(d);for(const[A,T]of[[-.62,-.26],[.62,-.26],[-.62,.26],[.62,.26]]){const S=new F(new Z(.08,.84,.08),e);S.position.set(A,.42,T),h.add(S)}for(let A=0;A<8;A++){const T=_i[A],S=new F(new qt(.045,.045,.11,12),new ut({color:T.hex,roughness:.35}));if(S.position.set(-.52+A*.14,.96,-.14+A%2*.12),h.add(S),A%2===0){const M=new F(new qt(.008,.008,.22,6),e);M.position.set(S.position.x,1.07,S.position.z),M.rotation.z=.22,h.add(M)}}const f=new F(new qt(.02,.025,.52,8),n);f.position.set(-.55,1.15,-.2),h.add(f);const u=new F(new Gr(.16,.14,16,1,!0),n);u.position.set(-.46,1.42,-.15),u.rotation.z=-.45,h.add(u),this.studioLight=new pn(16771524,8,9,1.5),this.studioLight.position.set(.2,2.6,.4),this.group.add(this.studioLight),this.group.add(h);const g=new ee;g.position.set(1.65,0,-.22),g.rotation.y=-.28;const x=new Z(.06,1.95,.06),m=new F(x,e);m.position.set(-.42,.95,.12),m.rotation.z=-.14,m.rotation.x=-.12,g.add(m);const p=new F(x,e);p.position.set(.42,.95,.12),p.rotation.z=.14,p.rotation.x=-.12,g.add(p);const y=new F(x,e);y.position.set(0,.92,-.35),y.rotation.x=.28,g.add(y);const v=new F(new Z(1.38,.06,.12),t);v.position.set(0,.98,.16),g.add(v);const _=new F(new Z(1.36,1.04,.05),t);_.position.set(0,1.52,.1),_.rotation.x=-.12,_.userData={workshopAction:"paint"},g.add(_),this.clickableMeshes.push(_),this.easelMesh=new F(new zt(1.28,.96),new Jt({map:this.easelTexture})),this.easelMesh.position.set(0,1.52,.132),this.easelMesh.rotation.x=-.12,this.easelMesh.userData={workshopAction:"paint"},g.add(this.easelMesh),this.clickableMeshes.push(this.easelMesh),this.group.add(g);const P=new F(new qt(.03,.03,1.55,8),n);P.position.set(-1.55,.78,.55),this.group.add(P);const E=new F(new zt(1.32,.36),new Jt({map:Qg()}));E.position.set(-1.55,1.62,.58),this.group.add(E)}showSculptureOnTurntable(t,e){this.activeSculpture&&(this.turntable.remove(this.activeSculpture.pointsMesh),this.turntable.remove(this.activeSculpture.handleOverlay),this.activeSculpture.geometry.dispose(),this.activeSculpture.material.dispose());const n=Nn(t,{...e,density:Math.max(1500,e.density||1500)});n.pointsMesh.scale.setScalar(.72),n.pointsMesh.position.y=.05,n.handleOverlay.visible=!1,this.turntable.add(n.pointsMesh),this.turntable.add(n.handleOverlay),this.activeSculpture=n,this.sculptAnim=.05,this.state.sculptCount+=1,this._saveState(),this._emit()}paintOnEasel(t,e,n=3){yc(this.easelCanvas,t,e,n),this.easelTexture.needsUpdate=!0,this.paintAnim=.05;const i=document.createElement("canvas");i.width=this.easelCanvas.width,i.height=this.easelCanvas.height,i.getContext("2d").drawImage(this.easelCanvas,0,0);const o=new Ge(i);return o.colorSpace=fe,this.state.paintCount+=1,this._saveState(),this._emit(),{title:t,texture:o,aspect:i.width/i.height}}update(t,e){if(this.turntable&&(this.turntable.rotation.y+=t*(this.sculptAnim>0&&this.sculptAnim<1?2.4:.45)),this.activeSculpture){if(this.sculptAnim<1){this.sculptAnim=Math.min(1,this.sculptAnim+t*.75);const n=1-Math.pow(1-this.sculptAnim,3);this.activeSculpture.pointsMesh.scale.setScalar(.72*Math.max(.08,n))}this.activeSculpture.material.uniforms.uTime.value=e,this.activeSculpture.material.uniforms.uPulse.value=this.sculptAnim<1?(1-this.sculptAnim)*.8:.02}if(this.paintAnim>0&&this.paintAnim<1){this.paintAnim=Math.min(1,this.paintAnim+t*.9);const n=1-Math.pow(1-this.paintAnim,3);this.easelMesh.scale.set(.92+.08*n,.92+.08*n,1)}}}function Sr(s,t,e="#2e5be6"){const n=document.createElement("canvas");n.width=512,n.height=140;const i=n.getContext("2d");i.fillStyle="#f6f1e5",i.fillRect(0,0,n.width,n.height),i.fillStyle=e,i.fillRect(0,0,n.width,16),i.strokeStyle="#1c1a21",i.lineWidth=4,i.strokeRect(4,4,n.width-8,n.height-8),i.fillStyle="#1c1a21",i.font='bold 32px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText(s,24,68),i.fillStyle="#5a4a3a",i.font='600 18px ui-monospace, "SF Mono", Menlo, Consolas, monospace',i.fillText(t,24,108);const o=new Ge(n);return o.colorSpace=fe,o}function xo(s,t,e,n){const i=document.createElement("canvas");i.width=256,i.height=358;const o=i.getContext("2d");o.fillStyle="#f6f1e5",o.fillRect(0,0,256,358),o.fillStyle=n,o.fillRect(14,14,228,175),o.strokeStyle="#1c1a21",o.lineWidth=8,o.strokeRect(10,10,236,338),o.fillStyle="#fdfcf5",o.beginPath(),o.arc(128,100,44,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#1c1a21",o.font="bold 24px ui-monospace, monospace",o.fillText(s.slice(0,16),22,234),o.font="bold 26px ui-monospace, monospace",o.fillStyle="#c93c45",o.fillText(`A:${t}`,24,298),o.fillStyle="#2e5be6",o.fillText(`D:${e}`,144,298);const a=new Ge(i);return a.colorSpace=fe,a}class n_{constructor(){this.group=new ee,this.group.name="HaloGameStation",this.origin=new C(5.1,0,4.9),this.group.position.copy(this.origin),this.group.rotation.y=-.52,this.clickableMeshes=[],this.cardAnim=0,this._buildStation()}_buildStation(){const t=new ut({color:12949350,roughness:.62,metalness:.05}),e=new ut({color:9397822,roughness:.7}),n=new ut({color:3897943,roughness:.92}),i=new ut({color:12752227,roughness:.3,metalness:.72}),o=new F(new zr(2.1,32),new ut({color:15129800,roughness:.95}));o.rotation.x=-Math.PI/2,o.position.y=.02,o.receiveShadow=!0,this.group.add(o);const a=new F(new qt(.16,.38,.82,16),e);a.position.y=.41,a.castShadow=!0,this.group.add(a);const r=new F(new qt(1.02,1.02,.08,32),t);r.position.y=.84,r.castShadow=!0,r.receiveShadow=!0,r.userData={stationAction:"play-halo"},this.group.add(r),this.clickableMeshes.push(r);const l=new F(new qt(.9,.9,.02,32),n);l.position.y=.89,l.userData={stationAction:"play-halo"},this.group.add(l),this.clickableMeshes.push(l);const c=new F(new $e(.96,.024,8,36),i);c.rotation.x=Math.PI/2,c.position.y=.88,this.group.add(c);for(const[f,u]of[[-1.35,13188165],[1.35,3897824]]){const g=new F(new qt(.06,.16,.48,12),e);g.position.set(f,.24,0),this.group.add(g);const x=new F(new qt(.28,.26,.1,18),new ut({color:u,roughness:.78}));x.position.set(f,.52,0),this.group.add(x)}const h=new F(new Z(.22,.1,.3),new ut({color:2244501,roughness:.5}));h.position.set(0,.95,-.35),h.userData={stationAction:"play-halo"},this.group.add(h),this.clickableMeshes.push(h),this.mookCardMesh=new F(new zt(.38,.52),new Jt({map:xo("MOOK SPARK",5,4,"#c93c45"),side:je})),this.mookCardMesh.rotation.x=-Math.PI/2,this.mookCardMesh.rotation.z=.12,this.mookCardMesh.position.set(-.34,.915,.16),this.mookCardMesh.userData={stationAction:"play-halo"},this.group.add(this.mookCardMesh),this.clickableMeshes.push(this.mookCardMesh),this.mushCardMesh=new F(new zt(.38,.52),new Jt({map:xo("MUSH SPORE",4,5,"#3b79e0"),side:je})),this.mushCardMesh.rotation.x=-Math.PI/2,this.mushCardMesh.rotation.z=-.12,this.mushCardMesh.position.set(.34,.915,.16),this.mushCardMesh.userData={stationAction:"play-halo"},this.group.add(this.mushCardMesh),this.clickableMeshes.push(this.mushCardMesh);const d=new F(new qt(.03,.03,1.55,8),i);d.position.set(1.3,.78,-.95),this.group.add(d),this.scoreSign=new F(new zt(1.36,.38),new Jt({map:Sr("HALO GAME STATION","CLICK TO PLAY A ROUND","#2e5be6")})),this.scoreSign.position.set(1.3,1.62,-.92),this.scoreSign.userData={stationAction:"play-halo"},this.group.add(this.scoreSign),this.clickableMeshes.push(this.scoreSign)}getPlayerPositions(){const t=this.group.rotation.y,e=new C(0,1,0),n=new C(-1.1,0,1.05).applyAxisAngle(e,t).add(this.origin),i=new C(1.1,0,1.05).applyAxisAngle(e,t).add(this.origin),o=new C(0,.95,0).applyAxisAngle(e,t).add(this.origin);return{mookStand:n,mushStand:i,tableCenter:o}}playRound(t,e){let n={name:"Kip Bench Light",A:4+Math.floor(Math.random()*5),D:3+Math.floor(Math.random()*5)},i={name:"Lo Waymarker",A:4+Math.floor(Math.random()*5),D:3+Math.floor(Math.random()*5)},o=null,a=null;if(t&&t.ready&&t.cards.length>=2){const h=t.cards,d=Math.floor(Math.random()*h.length);let f=Math.floor(Math.random()*h.length);f===d&&(f=(d+1)%h.length),n=h[d],i=h[f],o=t.renderCardTexture(n,256),a=t.renderCardTexture(i,256)}else o=xo(n.name,n.A,n.D,"#c93c45"),a=xo(i.name,i.A,i.D,"#3b79e0");o&&(this.mookCardMesh.material.map=o,this.mookCardMesh.material.needsUpdate=!0),a&&(this.mushCardMesh.material.map=a,this.mushCardMesh.material.needsUpdate=!0),this.cardAnim=.05;const r=(Number(n.A)||3)+(Number(n.D)||3)+Math.floor(Math.random()*3),l=(Number(i.A)||3)+(Number(i.D)||3)+Math.floor(Math.random()*3),c=r>=l?"mook":"mush";if(e){e.recordHaloWin(c),e.adjustMood("both",16,"Playing HALO");const h=e.getState();this.scoreSign.material.map=Sr("HALO GAME STATION",`MOOK ${h.haloWinsMook} · MUSH ${h.haloWinsMush}`,c==="mook"?"#c93c45":"#3b79e0"),this.scoreSign.material.needsUpdate=!0}return{winner:c,mookCardName:n.name,mushCardName:i.name,mookPower:r,mushPower:l}}update(t){if(this.cardAnim>0&&this.cardAnim<1){this.cardAnim=Math.min(1,this.cardAnim+t*1.6);const e=Math.sin(this.cardAnim*Math.PI)*.16;this.mookCardMesh.position.y=.915+e,this.mushCardMesh.position.y=.915+e}else this.mookCardMesh.position.y=.915,this.mushCardMesh.position.y=.915}}class i_{constructor(){this.group=new ee,this.group.name="CozyLivingCabin",this.origin=new C(-21.5,0,-15.5),this.group.position.copy(this.origin),this.fireLight=null,this.emberMesh=null,this._buildCabin()}_buildCabin(){const t=new ut({color:11960658,roughness:.78}),e=new ut({color:8147762,roughness:.82}),n=new ut({color:14136970,roughness:.72}),i=new ut({color:10985107,roughness:.88}),o=new ut({color:16183781,roughness:.86}),a=new ut({color:12752227,roughness:.32,metalness:.72});for(let G=0;G<6;G++){const k=new F(new qt(.55,.62,.08,12),i);k.position.set(G%2===0?-.18:.18,.02,7.2-G*.72),k.receiveShadow=!0,this.group.add(k)}const r=new F(new Z(7.8,.18,6.6),n);r.position.set(0,.09,0),r.receiveShadow=!0,this.group.add(r);const l=new F(new Z(7.8,.14,1.4),e);l.position.set(0,.07,3.85),l.receiveShadow=!0,this.group.add(l);const c=new F(new zt(4.4,3),new ut({color:15127733,roughness:.94}));c.rotation.x=-Math.PI/2,c.position.set(0,.19,.3),this.group.add(c);const h=new F(new Z(7.8,4.6,.28),t);h.position.set(0,2.35,-3.16),h.castShadow=!0,h.receiveShadow=!0,this.group.add(h);const d=new F(new Z(.28,3.4,6.4),t);d.position.set(-3.76,1.8,0),d.castShadow=!0,this.group.add(d);const f=new F(new Z(.28,3.4,6.4),t);f.position.set(3.76,1.8,0),f.castShadow=!0,this.group.add(f);for(const G of[-3.65,-1.65,1.65,3.65]){const k=new F(new qt(.11,.13,3.4,10),e);k.position.set(G,1.8,3.25),this.group.add(k)}const u=new F(new Z(7.9,.32,.34),e);u.position.set(0,3.55,3.25),this.group.add(u);const g=new F(new Z(4.6,.22,8.2),e);g.position.set(-2.05,4.35,.4),g.rotation.z=.34,this.group.add(g);const x=new F(new Z(4.6,.22,8.2),e);x.position.set(2.05,4.35,.4),x.rotation.z=-.34,this.group.add(x);const m=new F(new zt(2.6,.68),new Jt({map:Sr("MOOK & MUSH'S CABIN","HOME BEHIND THE MUSEUM","#c93c45")}));m.position.set(0,3.12,3.44),this.group.add(m);const p=new F(new Z(1.7,2.8,.65),i);p.position.set(0,1.5,-2.72),this.group.add(p);const y=new F(new Z(.95,.85,.45),new ut({color:2760476,roughness:.95}));y.position.set(0,.65,-2.52),this.group.add(y),this.emberMesh=new F(new Ns(.24,0),new Jt({color:16747563})),this.emberMesh.position.set(0,.48,-2.48),this.group.add(this.emberMesh),this.fireLight=new pn(16755285,10,12,1.4),this.fireLight.position.set(0,1.2,-1.8),this.group.add(this.fireLight);const v=new F(new Z(1.5,.36,2.2),e);v.position.set(-2.55,.36,-1.2),this.group.add(v);const _=new F(new Z(.74,.24,1.95),new ut({color:13188165,roughness:.85}));_.position.set(-2.92,.64,-1.08),this.group.add(_);const P=new F(new Z(.74,.24,1.95),new ut({color:3121084,roughness:.85}));P.position.set(-2.18,.64,-1.08),this.group.add(P);const E=new F(new Z(1.15,.18,.42),o);E.position.set(-2.55,.72,-1.96),this.group.add(E);const A=new F(new qt(.95,1.05,.26,24),new ut({color:3897824,roughness:.88}));A.position.set(2.45,.31,-1.35),this.group.add(A);const T=new F(new qt(.78,.82,.14,24),new ut({color:15224938,roughness:.88}));T.position.set(2.45,.48,-1.35),this.group.add(T);const S=new F(new qt(.58,.58,.07,20),t);S.position.set(0,.72,.75),this.group.add(S);const M=new F(new qt(.08,.22,.54,12),e);M.position.set(0,.44,.75),this.group.add(M);const I=new F(new qt(.055,.05,.11,10),new ut({color:13188165,roughness:.3}));I.position.set(-.2,.81,.72),this.group.add(I);const U=new F(new qt(.055,.05,.11,10),new ut({color:3897824,roughness:.3}));U.position.set(.2,.81,.78),this.group.add(U);const N=new pn(16773590,9,14,1.4);N.position.set(0,3.1,.8),this.group.add(N);for(const G of[-1.65,1.65]){const k=new F(new Mn(.12,10,10),a);k.position.set(G,2.75,3.32),this.group.add(k)}}getCabinSpots(){return{mookHome:new C(this.origin.x-1,.04,this.origin.z+1),mushHome:new C(this.origin.x+1.4,.02,this.origin.z+.4),hearthLook:new C(this.origin.x,1.1,this.origin.z-2.4),doorEntry:new C(this.origin.x,.04,-7.5)}}update(t){if(this.fireLight&&this.emberMesh){const e=.85+Math.sin(t*7.3)*.12+Math.sin(t*13.1)*.06;this.fireLight.intensity=10.5*e,this.emberMesh.scale.setScalar(.92+e*.1)}}}function rn(s,t="",e="#b98e62",n=512,i=160){const o=document.createElement("canvas");o.width=n,o.height=i;const a=o.getContext("2d");a.fillStyle="#efe9e0",a.fillRect(0,0,n,i),a.fillStyle=e,a.fillRect(0,0,14,i),a.strokeStyle="rgba(18, 12, 22, 0.22)",a.lineWidth=3,a.strokeRect(2,2,n-4,i-4),a.fillStyle="#120c16",a.font='bold 28px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.textAlign="left",a.fillText(s,28,t?i*.48:i*.58),t&&(a.fillStyle="rgba(18, 12, 22, 0.72)",a.font='600 17px ui-monospace, "SF Mono", Menlo, Consolas, monospace',a.fillText(t,28,i*.78));const r=new Ge(o);return r.colorSpace=fe,r}class s_{constructor(t,e){this.container=t,this.matrix=e,this.scene=new _u,this.scene.background=new Ot("#d7e9f4"),this.scene.fog=new Nr("#e8e2d7",.0042),this.camera=new en(55,t.clientWidth/Math.max(1,t.clientHeight),.1,220),this.camera.position.set(0,4,6.2),this.renderer=new Sg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Gc,this.renderer.toneMapping=Vc,this.renderer.toneMappingExposure=1.18,t.appendChild(this.renderer.domElement),this.controls=new Tg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.maxPolarAngle=Math.PI*.49,this.controls.minDistance=2.5,this.controls.maxDistance=58,this.controls.target.set(0,1.8,-1.5),this.pedestals=new Map,this.exhibitMeshes=new Map,this.galleryLights=new Map,this.clickableMeshes=[],this.splatParams={density:1100,splatSize:.065,sizeJitter:.25,fuzz:.008,inkEdge:.3,renderMode:"splats"},this.activePreset="gallery-2",this.firstPerson=!1,this.fpYaw=Math.PI,this.fpPitch=0,this._fpDrag=null,this.cameraTransition=null,this.keys=new Set,this.matrixTexture=new Ge(e.getCanvas()),this.matrixTexture.colorSpace=fe,this.matrixTexture.minFilter=nn,this._buildLighting(),this._buildArchitecture(),this.canonGrounds=new $g,this.scene.add(this.canonGrounds.group),this.episodeWing=new Zg(this.splatParams),this.scene.add(this.episodeWing.group),this.workshop=new e_,this.scene.add(this.workshop.group),this.haloStation=new n_,this.scene.add(this.haloStation.group),this.cabin=new i_,this.scene.add(this.cabin.group),this.expansionGroup=new ee,this.expansionGroup.name="MuseumExpansionWings",this.scene.add(this.expansionGroup),this.eastBoundX=27,this.expandedWingIds=new Set,this._targetWallColor=null,this._mookPaintingSlotCursor=0,this._mookHungBySlot=new Map,this._buildPedestals(),this._buildMatrixProjectionWall(),this._bindKeyboard(),this._bindFirstPersonLook()}_bindFirstPersonLook(){const t=this.renderer.domElement;t.addEventListener("pointerdown",n=>{this.firstPerson&&(this._fpDrag={id:n.pointerId,x:n.clientX,y:n.clientY},t.setPointerCapture(n.pointerId))}),t.addEventListener("pointermove",n=>{if(!this.firstPerson||!this._fpDrag||n.pointerId!==this._fpDrag.id)return;const i=n.clientX-this._fpDrag.x,o=n.clientY-this._fpDrag.y;this._fpDrag.x=n.clientX,this._fpDrag.y=n.clientY,this.fpYaw-=i*.0048,this.fpPitch=Math.max(-.85,Math.min(.75,this.fpPitch-o*.0036))});const e=n=>{this._fpDrag&&n.pointerId===this._fpDrag.id&&(this._fpDrag=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}_isWalkable(t,e){if(e<=-7.8&&t>-14.2&&t<14.2)return e>-63.8;if(e<=-7.8&&t>-25.2&&t<-17.8&&e>-18.5||this.expandedWingIds.has("wing-2")&&t>27.5&&t<44.5&&e<=-7.2&&e>-22.6||this.expandedWingIds.has("wing-4")&&t>27.5&&t<44.5&&e>=7.2&&e<22.6)return!0;const n=this.expandedWingIds.has("wing-3")?-44.6:-27.4,i=this.expandedWingIds.has("wing-1")?44.6:27.4;if(t<Math.min(-38,n-6)||t>Math.max(38,i+6)||e<-24||e>32)return!1;const o=t>n&&t<i,a=e>-7.9&&e<7.9,r=t>-8.45&&t<-6.25||t>6.25&&t<8.45||t>-22.75&&t<-20.25||this.expandedWingIds.has("wing-2")&&t>33.4&&t<38.6,l=Math.abs(t)<=3||this.expandedWingIds.has("wing-4")&&t>33.4&&t<38.6;if(o&&Math.abs(e- -7.5)<.7&&!r||o&&Math.abs(e-7.5)<.7&&!l||a&&(Math.abs(t-n)<.7||Math.abs(t-i)<.7))return!1;if(a){const c=[-9,9];this.expandedWingIds.has("wing-1")&&c.push(27),this.expandedWingIds.has("wing-3")&&c.push(-27);for(const h of c)if(Math.abs(t-h)<.72&&(e<-2||e>3))return!1}return!0}_buildLighting(){const t=new Du(16775406,1.15);this.scene.add(t);const e=new Ru(16776696,14207412,.95);this.scene.add(e);const n=new Fu(16774368,1.15);n.position.set(16,26,18),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.camera.near=2,n.shadow.camera.far=80,n.shadow.camera.left=-32,n.shadow.camera.right=32,n.shadow.camera.top=20,n.shadow.camera.bottom=-20,this.scene.add(n);const i={"gallery-1":16774628,"gallery-2":16774110,"gallery-3":15986687};for(const o of We){const a=new pn(i[o.id]||16774110,22,26,1.35);a.position.set(o.centerX,6.2,0),a.castShadow=!1,this.scene.add(a);const r=new pn(16775922,16,22,1.35);r.position.set(o.centerX,5.5,3.6),this.scene.add(r),this.galleryLights.set(o.id,{main:a,fill:r})}}_buildArchitecture(){var Tt;const t=new ee;t.name="MuseumArchitecture";const e=new zt(54,15),n=new ut({color:14866115,roughness:.62,metalness:.05}),i=new F(e,n);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,t.add(i);const o=new ku(54,54,13087899,14207670);o.position.y=.01,t.add(o);const a=new ut({color:16249835,roughness:.9,metalness:.02}),r=new F(new zt(54,15),a);r.rotation.x=Math.PI/2,r.position.y=7.2,t.add(r);const l=new Jt({color:16776437});for(const R of[-18,0,18]){const dt=new F(new zt(11.5,6.5),l);dt.rotation.x=Math.PI/2,dt.position.set(R,7.16,.2),t.add(dt)}const c=new ut({color:14213327,roughness:.86,metalness:.02});this.wallMat=c;const h=new ut({color:12752227,roughness:.32,metalness:.72}),d=new F(new Z(4.4,7.2,.4),c);d.position.set(-25,3.6,-7.5),d.receiveShadow=!0,t.add(d);const f=new F(new Z(11.65,7.2,.4),c);f.position.set(-14.375,3.6,-7.5),f.receiveShadow=!0,t.add(f);const u=new F(new Z(2.6,2.5,.46),c);u.position.set(-21.5,5.95,-7.5),t.add(u);const g=new F(new Z(2.7,.14,.54),h);g.position.set(-21.5,4.72,-7.5),t.add(g);for(const R of[-1.28,1.28]){const dt=new F(new Z(.14,4.75,.52),h);dt.position.set(-21.5+R,2.375,-7.5),t.add(dt)}const x=new F(new zt(2.4,.65),new Jt({map:rn("↑ MOOK & MUSH'S CABIN","COZY HOME BEHIND THE MUSEUM","#c93c45",512,140)}));x.position.set(-21.5,5.45,-7.24),t.add(x);const m=new F(new Z(12.3,7.2,.4),c);m.position.set(0,3.6,-7.5),m.receiveShadow=!0,t.add(m);const p=new F(new Z(18.65,7.2,.4),c);p.position.set(17.875,3.6,-7.5),p.receiveShadow=!0,t.add(p);const y=rn("↑ EPISODES 1–17","SEASON 1 EXHIBITION WING","#b98e62",512,140);for(const R of[-7.35,7.35]){const dt=new F(new Z(2.5,2.2,.46),c);dt.position.set(R,6.1,-7.5),t.add(dt);const pt=new F(new Z(2.56,.12,.52),h);pt.position.set(R,5.02,-7.5),t.add(pt);for(const lt of[-1.22,1.22]){const Bt=new F(new Z(.12,5.05,.5),h);Bt.position.set(R+lt,2.525,-7.5),t.add(Bt)}const mt=new F(new zt(2.25,.62),new Jt({map:y}));mt.position.set(R,5.65,-7.24),t.add(mt)}const v=new F(new Z(18.5,.08,.12),h);v.position.set(-17.875,1.15,-7.26),t.add(v);const _=new F(new Z(12.2,.08,.12),h);_.position.set(0,1.15,-7.26),t.add(_);const P=new F(new Z(18.5,.08,.12),h);P.position.set(17.875,1.15,-7.26),t.add(P),this.westEndWall=new F(new Z(.4,7.2,15),c),this.westEndWall.position.set(-27,3.6,0),t.add(this.westEndWall),this.eastEndWall=new F(new Z(.4,7.2,15),c),this.eastEndWall.position.set(27,3.6,0),t.add(this.eastEndWall),this._archGroup=t,this._brassMat=h,this._floorMat=n,this._ceilingMat=a;const E=new ut({color:15130064,roughness:.78,metalness:.05}),A=new ut({color:14273980,roughness:.68,metalness:.08}),T=new ut({color:10476784,emissive:14677244,emissiveIntensity:.35,roughness:.1,metalness:.2,transparent:!0,opacity:.42});this._trimStoneMat=A,this._glassMat=T;const S=new ut({color:6070604,roughness:.88,metalness:.02}),M=new F(new zt(160,140),new ut({color:8569958,roughness:.92,metalness:.02}));M.rotation.x=-Math.PI/2,M.position.set(0,-.04,8),M.receiveShadow=!0,t.add(M);const I=new F(new Z(9.2,.08,24),E);I.position.set(0,-.01,19.5),I.receiveShadow=!0,t.add(I);for(const R of[-4.65,4.65]){const dt=new F(new Z(.14,.14,24),h);dt.position.set(R,.03,19.5),t.add(dt)}const U=new F(new Z(56.4,.24,17.4),A);U.position.set(0,-.1,0),t.add(U);const N=new F(new Z(23.8,7.2,.55),E);N.position.set(-15.1,3.6,7.5),t.add(N);const G=new F(new Z(23.8,7.2,.55),E);G.position.set(15.1,3.6,7.5),t.add(G);const k=new F(new Z(6.8,2.1,.65),A);k.position.set(0,6.15,7.5),t.add(k);const H=new F(new Z(6.8,.14,.72),h);H.position.set(0,5.1,7.5),t.add(H);const j=new F(new Z(11.6,.65,4.2),A);j.position.set(0,7.55,9.5),t.add(j);const X=new F(new Z(11.8,.14,4.35),h);X.position.set(0,7.9,9.5),t.add(X);const nt=rn("THE MUSEUM","ON THE COUNCIL'S PLANET · GEO_SPLAT & GEOV","#b98e62",820,150),ct=new F(new zt(8.4,1.55),new Jt({map:nt}));ct.position.set(0,6.45,11.64),t.add(ct);const yt=new qt(.32,.38,7.2,18);for(const R of[-5.1,-3.5,3.5,5.1]){const dt=new F(yt,A);dt.position.set(R,3.6,11.1),dt.castShadow=!0,t.add(dt);const pt=new F(new Z(.9,.24,.9),h);pt.position.set(R,7.12,11.1),t.add(pt);const mt=new F(new Z(.95,.26,.95),A);mt.position.set(R,.13,11.1),t.add(mt)}for(const R of[-18,18]){const dt=new F(new Z(3.6,3.8,.65),h);dt.position.set(R,3.7,7.5),t.add(dt);const pt=new F(new Z(3.3,3.5,.7),T);pt.position.set(R,3.7,7.5),t.add(pt)}const Lt=new F(new Z(55.2,.55,.9),A);Lt.position.set(0,7.45,7.6),t.add(Lt);const Gt=new F(new Z(55.2,.55,.9),A);Gt.position.set(0,7.45,-7.6),t.add(Gt);const Y=new F(new Z(55.4,.12,15.6),h);Y.position.set(0,7.75,0),t.add(Y);const ot=new F(new qt(5.6,5.8,1.3,32,1,!0),A);ot.position.set(0,8.3,0),t.add(ot);const xt=new F(new Mn(5.55,32,16,0,Math.PI*2,0,Math.PI*.5),T);xt.position.set(0,8.9,0),t.add(xt);const st=new F(new Mn(5.62,16,8,0,Math.PI*2,0,Math.PI*.5),new Jt({color:12160610,wireframe:!0}));st.position.set(0,8.9,0),t.add(st);for(const R of[-18,18]){const dt=new F(new Z(11.4,1.1,6.2),A);dt.position.set(R,8.2,0),t.add(dt);const pt=new F(new Z(10.6,.65,6.35),T);pt.position.set(R,8.25,0),t.add(pt)}for(const R of[-15,15]){const dt=new F(new Z(14,1.25,1.8),S);dt.position.set(R,.62,12.2),t.add(dt)}for(const R of[13.5,19.5,25.5])for(const dt of[-5.2,5.2]){const pt=new F(new qt(.1,.13,1.35,10),h);pt.position.set(dt,.67,R),t.add(pt);const mt=new F(new Mn(.18,10,10),new Jt({color:15722976}));mt.position.set(dt,1.42,R),t.add(mt)}const It=new pn(15984080,42,48,1.3);It.position.set(0,12.5,21),t.add(It);for(const R of[-22,-14,-4.5,4.5,14,22]){const dt=new F(new Z(.38,.32,14.8),A);dt.position.set(R,7.06,0),t.add(dt)}for(const R of[-26.6,-9.4,-8.6,8.6,9.4,26.6]){const dt=new F(new Z(.36,7.2,.28),A);dt.position.set(R,3.6,-7.24),t.add(dt)}const et=[];for(let R=0;R<420;R++){const dt=R*73.13%360*(Math.PI/180),pt=Math.acos(.15+R*.6180339887%.85),mt=95;et.push(mt*Math.sin(pt)*Math.cos(dt),mt*Math.cos(pt),mt*Math.sin(pt)*Math.sin(dt))}const at=new Te;at.setAttribute("position",new ne(et,3));const St=new mh(at,new ph({color:15722976,size:.45,transparent:!0,opacity:.72}));t.add(St);for(const R of[-9,9]){const dt=new F(new Z(.5,7.2,5.2),c);dt.position.set(R,3.6,-4.9),t.add(dt);const pt=new F(new Z(.5,7.2,4.2),c);pt.position.set(R,3.6,5.4),t.add(pt);const mt=new F(new Z(.5,2,5.6),c);mt.position.set(R,6.2,.5),t.add(mt);const lt=new F(new Z(.56,.1,5.6),h);lt.position.set(R,5.18,.5),t.add(lt)}const Rt={"gallery-1":{mask:"1000",accent:"#f3f0ea"},"gallery-2":{mask:"0100",accent:"#3faa4e"},"gallery-3":{mask:"0010",accent:"#2e5be6"}};for(const R of We){const dt=Rt[R.id]||{mask:"0001",accent:"#b98e62"},pt=rn(`${dt.mask} · ${R.shortName.toUpperCase()}`,((Tt=R.title.split("—")[1])==null?void 0:Tt.trim().toUpperCase())||"",dt.accent,680,140),mt=new F(new zt(6.8,1.4),new Jt({map:pt}));mt.position.set(R.centerX,5.85,-7.24),t.add(mt);const lt=new F(new Z(10,.08,.2),h);lt.position.set(R.centerX,7.12,-1.5),t.add(lt)}this.wallPaintingsGroup=new ee,this.wallPaintingsGroup.name="RealGeoVPaintings",this.scene.add(this.wallPaintingsGroup),this.haloCardsGroup=new ee,this.haloCardsGroup.name="HaloCardShowcase",this.scene.add(this.haloCardsGroup),this.wallPaintingSlots=[{x:-4.4,y:3.2,z:-7.22,rotY:0},{x:0,y:3.2,z:-7.22,rotY:0},{x:4.4,y:3.2,z:-7.22,rotY:0},{x:-17.6,y:3.2,z:-7.22,rotY:0},{x:-14.2,y:3.2,z:-7.22,rotY:0},{x:-11,y:3.2,z:-7.22,rotY:0},{x:-26.74,y:3.2,z:-4.2,rotY:Math.PI/2},{x:-26.74,y:3.2,z:0,rotY:Math.PI/2},{x:-26.74,y:3.2,z:4.2,rotY:Math.PI/2},{x:26.74,y:3.2,z:-4.2,rotY:-Math.PI/2},{x:26.74,y:3.2,z:0,rotY:-Math.PI/2},{x:26.74,y:3.2,z:4.2,rotY:-Math.PI/2},{x:-8.7,y:3.2,z:-4.8,rotY:Math.PI/2},{x:8.7,y:3.2,z:-4.8,rotY:-Math.PI/2},{x:-9.3,y:3.2,z:-4.8,rotY:-Math.PI/2},{x:9.3,y:3.2,z:-4.8,rotY:Math.PI/2}],this.mookPaintingSlots=[{x:-8.7,y:3.2,z:5.2,rotY:Math.PI/2},{x:8.7,y:3.2,z:5.2,rotY:-Math.PI/2},{x:-5.8,y:3.2,z:7.16,rotY:Math.PI},{x:5.8,y:3.2,z:7.16,rotY:Math.PI},{x:-12.8,y:3.2,z:7.16,rotY:Math.PI},{x:12.8,y:3.2,z:7.16,rotY:Math.PI},{x:-23.2,y:3.2,z:7.16,rotY:Math.PI},{x:23.2,y:3.2,z:7.16,rotY:Math.PI}],this.scene.add(t)}hangRealGeoVPainting({id:t,title:e,by:n,kind:i,texture:o,aspect:a,index:r}){const l=this.wallPaintingSlots[r];if(!l)return;const c=new ee;c.position.set(l.x,l.y,l.z),c.rotation.y=l.rotY;const h=2.75,d=2.15,f=Math.max(.5,Math.min(2.2,a||1.33));let u=h,g=u/f;g>d&&(g=d,u=g*f);const x=new ut({color:12160610,roughness:.34,metalness:.76}),m=new F(new Z(u+.16,g+.16,.08),x);c.add(m);const p=new F(new zt(u,g),new Jt({map:o}));p.position.z=.05,c.add(p);const y=[n,i].filter(Boolean).join(" · ").toUpperCase(),v=rn(e.slice(0,32),y.slice(0,42),"#b98e62",512,112),_=new F(new zt(Math.min(2.4,u),.42),new Jt({map:v}));_.position.set(0,-(g/2)-.34,.05),c.add(_),this.wallPaintingsGroup.add(c)}mountHaloCardShowcase(t){for(;this.haloCardsGroup.children.length>0;){const i=this.haloCardsGroup.children[0];this.haloCardsGroup.remove(i)}const e=new ut({color:12160610,roughness:.34,metalness:.78}),n=[{x:11.4,y:4.1,z:-7.18},{x:12.7,y:4.1,z:-7.18},{x:11.4,y:2.2,z:-7.18},{x:12.7,y:2.2,z:-7.18},{x:23.3,y:4.1,z:-7.18},{x:24.6,y:4.1,z:-7.18},{x:23.3,y:2.2,z:-7.18},{x:24.6,y:2.2,z:-7.18}];t.slice(0,n.length).forEach(({card:i,texture:o},a)=>{if(!o)return;const r=n[a],l=new ee;l.position.set(r.x,r.y,r.z);const c=1.05,h=c*1.4,d=new F(new Z(c+.08,h+.08,.06),e);l.add(d);const f=new F(new zt(c,h),new Jt({map:o}));f.position.z=.04,f.userData={haloCardId:i.id},l.add(f),this.haloCardsGroup.add(l)})}_buildPedestals(){const t=new qt(.72,.85,1.15,24),e=new ut({color:16052198,roughness:.58,metalness:.06}),n=new ut({color:12752227,roughness:.32,metalness:.72}),i=new $e(.86,.045,10,36);for(const o of We)(o.id==="gallery-3"?[{x:o.centerX-4.8,z:-1.4},{x:o.centerX,z:.4},{x:o.centerX+4.8,z:-1.4},{x:o.centerX-4.6,z:3.1},{x:o.centerX+4.6,z:3.1}]:[{x:o.centerX-4.6,z:-3.4},{x:o.centerX,z:-4.2},{x:o.centerX+4.6,z:-3.4},{x:o.centerX-(o.id==="gallery-2"?5.6:4.6),z:o.id==="gallery-2"?.6:2.8},{x:o.centerX+(o.id==="gallery-2"?5.6:4.6),z:o.id==="gallery-2"?.6:2.8}]).forEach((r,l)=>{const c=`${o.id}:${l}`,h=new ee;h.position.set(r.x,0,r.z);const d=new F(t,e);d.position.y=.575,d.castShadow=!0,d.receiveShadow=!0,d.userData={pedestalKey:c,galleryId:o.id,pedestalIndex:l},h.add(d),this.clickableMeshes.push(d);const f=new F(new $e(.73,.024,8,32),n);f.rotation.x=Math.PI/2,f.position.y=1.15,h.add(f);const u=new ut({color:65535,emissive:65535,emissiveIntensity:.7,roughness:.2}),g=new F(i,u);g.rotation.x=Math.PI/2,g.position.y=.06,h.add(g);const x=new F(new $e(.78,.03,8,36),new Jt({color:16777215}));x.rotation.x=Math.PI/2,x.position.y=1.18,x.visible=!1,h.add(x),this.scene.add(h),this.pedestals.set(c,{key:c,galleryId:o.id,pedestalIndex:l,group:h,ringMat:u,lockHalo:x,topPosition:new C(r.x,1.25,r.z),inspectPosition:new C(r.x,2.35,r.z+2.3)})})}_buildMatrixProjectionWall(){const t=We.find(o=>o.id==="gallery-3"),e=new ee;e.position.set(t.centerX,3.05,-7.18);const n=new F(new Z(9.4,4.8,.16),new ut({color:1976635,metalness:.8,roughness:.25}));e.add(n);const i=new F(new zt(9,4.4),new Jt({map:this.matrixTexture}));i.position.z=.1,e.add(i),this.scene.add(e)}_createExhibitMesh(t){const e=new ee;e.userData={exhibitId:t.id};const n=new ee,i=t.geoHandle||is[t.id]||is["matrix-resonance"],o=Nn(i,this.splatParams);o.pointsMesh.visible=this.splatParams.renderMode!=="handles",o.handleOverlay.visible=this.splatParams.renderMode!=="splats",n.add(o.pointsMesh),n.add(o.handleOverlay),e.add(n);const a=new uh(new Ur({map:rn(t.locked?`🎬 ${t.name}`:t.name,`[${t.stateCode}] ${xe(t.stateCode).name.toUpperCase()} · ${o.splatCount} PTS`,xe(t.stateCode).hex,512,144),transparent:!0}));return a.scale.set(1.85,.52,1),a.position.set(0,1.88,0),e.add(a),{root:e,bodyGroup:n,splatObj:o,handleDoc:i,labelSprite:a,lastLabelSig:`${t.name}|${t.locked}|${t.stateCode}|${o.splatCount}`}}setSplatParams(t,e=null,n=null){const i=this.splatParams.density,o=this.splatParams.sizeJitter;this.splatParams={...this.splatParams,...t};const a=this.splatParams.density!==i||this.splatParams.sizeJitter!==o;for(const r of this.exhibitMeshes.values()){a&&(r.bodyGroup.remove(r.splatObj.pointsMesh),r.bodyGroup.remove(r.splatObj.handleOverlay),r.splatObj.geometry.dispose(),r.splatObj.material.dispose(),r.splatObj=Nn(r.handleDoc,this.splatParams),r.bodyGroup.add(r.splatObj.pointsMesh),r.bodyGroup.add(r.splatObj.handleOverlay));const l=r.splatObj.material.uniforms;l.uSplatSize.value=this.splatParams.splatSize,l.uFuzz.value=this.splatParams.fuzz,l.uInkEdge.value=this.splatParams.inkEdge,r.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",r.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}e&&typeof e.setSplatParams=="function"&&e.setSplatParams(this.splatParams,a),n&&typeof n.setSplatParams=="function"&&n.setSplatParams(this.splatParams,a),this.episodeWing&&this.episodeWing.setSplatParams(this.splatParams,a)}getSplatStats(t=null){let e=0,n=0;for(const i of this.exhibitMeshes.values())e+=i.splatObj.handleCount,n+=i.splatObj.splatCount;if(this.episodeWing){const i=this.episodeWing.getSplatStats();e+=i.handles,n+=i.splats}return t&&t.splatObj&&(e+=t.splatObj.handleCount,n+=t.splatObj.splatCount),{totalHandles:e,totalSplats:n,params:{...this.splatParams}}}syncExhibits(t){const e=new Set(t.map(n=>n.id));for(const[n,i]of this.exhibitMeshes.entries())e.has(n)||(this.scene.remove(i.root),i.splatObj.geometry.dispose(),i.splatObj.material.dispose(),this.exhibitMeshes.delete(n));for(const n of this.pedestals.values())n.ringMat.color.set("#1e293b"),n.ringMat.emissive.set("#1e293b"),n.ringMat.emissiveIntensity=.2,n.lockHalo.visible=!1,n.exhibitId=null;for(const n of t){let i=this.exhibitMeshes.get(n.id);i||(i=this._createExhibitMesh(n),this.exhibitMeshes.set(n.id,i),this.scene.add(i.root));const o=`${n.galleryId}:${n.pedestalIndex}`,a=this.pedestals.get(o);if(a){i.root.position.copy(a.topPosition);const l=xe(n.stateCode);a.ringMat.color.set(l.hex),a.ringMat.emissive.set(l.hex),a.ringMat.emissiveIntensity=n.locked?1.1:.75,a.lockHalo.visible=!!n.locked,a.exhibitId=n.id}const r=`${n.name}|${n.locked}|${n.stateCode}|${i.splatObj.splatCount}`;if(i.lastLabelSig!==r){const l=xe(n.stateCode),c=i.labelSprite.material.map;i.labelSprite.material.map=rn(n.locked?`🎬 ${n.name}`:n.name,`[${n.stateCode}] ${l.name.toUpperCase()} · ${i.splatObj.splatCount} PTS`,l.hex,512,144),i.labelSprite.material.needsUpdate=!0,c&&c.dispose(),i.lastLabelSig=r}}}getExhibitInspectPositions(t){const e=`${t.galleryId}:${t.pedestalIndex}`,n=this.pedestals.get(e);return n?{mookPos:n.inspectPosition.clone(),lookAt:n.topPosition.clone().add(new C(0,.6,0))}:{mookPos:new C(0,2.35,1.5),lookAt:new C(0,1.8,-2)}}getGalleryCenterPosition(t){const e=We.find(i=>i.id===t),n=e?e.centerX:0;return{mookPos:new C(n,2.35,1.2),lookAt:new C(n,2,-5)}}setFirstPerson(t,e=null){this.firstPerson=!!t,this.controls.enabled=!this.firstPerson,this.firstPerson?(this.activePreset="first-person",this.cameraTransition=null,e&&(e.waypoints=[],this.fpYaw=e.currentYaw??Math.PI,this.fpPitch=-.04)):(e&&(e.avatarPivot.visible=!0),this.activePreset==="first-person"&&this.setCameraPreset("gallery-2"))}setCameraPreset(t){if(this.firstPerson=!1,this.controls.enabled=!0,this.activePreset=t,t==="follow-mook"){this.cameraTransition=null;return}const e={exterior:{pos:new C(0,8.8,31.5),target:new C(0,4.4,4.5)},"gallery-1":{pos:new C(-18,4,5.8),target:new C(-18,2,-3.6)},"gallery-2":{pos:new C(0,4,6.2),target:new C(0,2,-3.6)},"gallery-3":{pos:new C(18,3.8,5.8),target:new C(18,2.4,-5.2)},workshop:{pos:new C(-1.3,2.8,1.8),target:new C(-5.1,1.25,4.9)},halo:{pos:new C(1.3,2.8,1.8),target:new C(5.1,1.15,4.9)},cabin:{pos:new C(-21.5,2.35,-7.8),target:new C(-21.5,1.45,-15.6)},episodes:{pos:new C(0,4.3,-8.8),target:new C(0,2.7,-30)}};if(!e[t]&&t.startsWith("wing-")){const i=We.find(o=>o.id===t);if(i){const o=i.centerZ||0;e[t]={pos:new C(i.centerX,4.1,o+6),target:new C(i.centerX,2,o-3.2)}}}const n=e[t];n&&(this.cameraTransition={targetPos:n.pos.clone(),targetLook:n.target.clone()})}focusEpisode(t){if(!this.episodeWing)return null;const e=this.episodeWing.getBay(t);return e?(this.firstPerson=!1,this.controls.enabled=!0,this.activePreset="episodes",this.cameraTransition={targetPos:e.camPos.clone(),targetLook:e.camTarget.clone()},e):null}pickEpisodeBay(t,e){if(!this.episodeWing)return null;const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new fo;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.episodeWing.clickableMeshes,!1);if(a.length===0)return null;const{episodeNumber:r,episodeAction:l}=a[0].object.userData,c=this.episodeWing.getBay(r);return c?{bay:c,action:l}:null}setWallColor(t,e=!1){this.wallMat&&(e?(this.wallMat.color.set(t),this._targetWallColor=null):this._targetWallColor=new Ot(t))}pickHaloStation(t,e){if(!this.haloStation)return null;const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new fo;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.haloStation.clickableMeshes,!1);return a.length===0?null:a[0].object.userData.stationAction||null}pickWorkshopAction(t,e){if(!this.workshop)return null;const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new fo;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.workshop.clickableMeshes,!1);return a.length===0?null:a[0].object.userData.workshopAction||null}hangMookPainting({title:t,texture:e,aspect:n}){const i=this.mookPaintingSlots||[];if(i.length===0)return;const o=this._mookPaintingSlotCursor%i.length;this._mookPaintingSlotCursor+=1;const a=i[o],r=this._mookHungBySlot.get(o);r&&this.wallPaintingsGroup.remove(r);const l=new ee;l.position.set(a.x,a.y,a.z),l.rotation.y=a.rotY;const c=2.2,h=c/Math.max(.6,Math.min(2,n||1.33)),d=new F(new Z(c+.16,h+.16,.08),new ut({color:12752227,roughness:.34,metalness:.74}));l.add(d);const f=new F(new zt(c,h),new Jt({map:e}));f.position.z=.05,l.add(f);const u=rn(t.slice(0,28),"MOOK'S WORKSHOP · ORIGINAL","#c29563",512,112),g=new F(new zt(2,.4),new Jt({map:u}));g.position.set(0,-(h/2)-.32,.05),l.add(g),this.wallPaintingsGroup.add(l),this._mookHungBySlot.set(o,l)}buildExpansionWing(t){var g,x,m,p;if(!t||this.expandedWingIds.has(t.id))return!1;this.expandedWingIds.add(t.id);const e=t.centerX,n=t.centerZ||0,i=t.kind||"rotunda",o=this.wallMat,a=this._brassMat,r=this._trimStoneMat||new ut({color:14273980,roughness:.68}),l=this._glassMat||new ut({color:10476784,transparent:!0,opacity:.38}),c=new ut({color:11960658,roughness:.72}),h=y=>{const v=new F(new Z(.5,7.2,5.2),o);v.position.set(y,3.6,-4.9),this.expansionGroup.add(v);const _=new F(new Z(.5,7.2,4.2),o);_.position.set(y,3.6,5.4),this.expansionGroup.add(_);const P=new F(new Z(.5,2,5.6),o);P.position.set(y,6.2,.5),this.expansionGroup.add(P);const E=new F(new Z(.56,.12,5.6),a);E.position.set(y,5.18,.5),this.expansionGroup.add(E)},d=(y,v)=>{const _=new F(new Z(6.4,7.2,.5),o);_.position.set(v-5.8,3.6,y),this.expansionGroup.add(_);const P=new F(new Z(6.4,7.2,.5),o);P.position.set(v+5.8,3.6,y),this.expansionGroup.add(P);const E=new F(new Z(5.2,2,.5),o);E.position.set(v,6.2,y),this.expansionGroup.add(E);const A=new F(new Z(5.3,.12,.58),a);A.position.set(v,5.18,y),this.expansionGroup.add(A)},f=y=>{const v=new qt(.72,.85,1.15,24),_=new ut({color:16052198,roughness:.58,metalness:.06}),P=new $e(.86,.045,10,36);y.forEach((E,A)=>{const T=`${t.id}:${A}`,S=new ee;S.position.set(E.x,0,E.z);const M=new F(v,_);M.position.y=.575,M.castShadow=!0,M.receiveShadow=!0,M.userData={pedestalKey:T,galleryId:t.id,pedestalIndex:A},S.add(M),this.clickableMeshes.push(M);const I=new F(new $e(.73,.024,8,32),a);I.rotation.x=Math.PI/2,I.position.y=1.15,S.add(I);const U=new ut({color:65535,emissive:65535,emissiveIntensity:.7,roughness:.2}),N=new F(P,U);N.rotation.x=Math.PI/2,N.position.y=.06,S.add(N);const G=new F(new $e(.78,.03,8,36),new Jt({color:16777215}));G.rotation.x=Math.PI/2,G.position.y=1.18,G.visible=!1,S.add(G),this.scene.add(S),this.pedestals.set(T,{key:T,galleryId:t.id,pedestalIndex:A,group:S,ringMat:U,lockHalo:G,topPosition:new C(E.x,1.25,E.z),inspectPosition:new C(E.x,2.35,E.z+2.3)})})},u=(y,v)=>{const _=new F(new qt(.42,.32,.62,12),new ut({color:13205091,roughness:.8}));_.position.set(y,.31,v),this.expansionGroup.add(_);const P=new F(new qt(.08,.11,1.6,8),c);P.position.set(y,1.3,v),this.expansionGroup.add(P);const E=new F(new Ns(.85,1),new ut({color:6462296,roughness:.85}));E.position.set(y,2.35,v),this.expansionGroup.add(E)};if(i==="rotunda"){(g=this.eastEndWall)!=null&&g.parent&&this.eastEndWall.parent.remove(this.eastEndWall),h(27);const y=new F(new zt(18,15),this._floorMat);y.rotation.x=-Math.PI/2,y.position.set(e,0,0),y.receiveShadow=!0,this.expansionGroup.add(y);const v=new F(new Vr(2.6,2.85,40),new Jt({color:12752227,side:je}));v.rotation.x=-Math.PI/2,v.position.set(e,.02,0),this.expansionGroup.add(v);const _=new F(new zt(18,15),this._ceilingMat);_.rotation.x=Math.PI/2,_.position.set(e,7.2,0),this.expansionGroup.add(_);const P=new F(new Mn(5.2,28,14,0,Math.PI*2,0,Math.PI*.5),l);P.position.set(e,7.2,0),this.expansionGroup.add(P);const E=new F(new Mn(5.26,14,7,0,Math.PI*2,0,Math.PI*.5),new Jt({color:12752227,wireframe:!0}));E.position.set(e,7.2,0),this.expansionGroup.add(E),this._rotundaNorthWall=new F(new Z(18,7.2,.4),o),this._rotundaNorthWall.position.set(e,3.6,-7.5),this.expansionGroup.add(this._rotundaNorthWall),this._rotundaSouthWall=new F(new Z(18,7.2,.5),o),this._rotundaSouthWall.position.set(e,3.6,7.5),this.expansionGroup.add(this._rotundaSouthWall);const A=new F(new Z(.4,7.2,15),o);A.position.set(e+9,3.6,0),this.expansionGroup.add(A);for(const[M,I,U]of[[e+7.6,-6.1,-Math.PI/4],[e+7.6,6.1,Math.PI/4]]){const N=new F(new Z(3.6,7.2,.35),o);N.position.set(M,3.6,I),N.rotation.y=U,this.expansionGroup.add(N)}const T=new F(new zt(6,1.25),new Jt({map:rn("✦ EAST ROTUNDA","DOMED SCULPTURE HALL","#c29563",640,134)}));T.position.set(e+8.74,5.85,0),T.rotation.y=-Math.PI/2,this.expansionGroup.add(T);const S=new pn(16774628,22,28,1.3);S.position.set(e,6.4,0),this.expansionGroup.add(S),f([{x:e,z:0},{x:e-4.4,z:-3.8},{x:e+4.4,z:-3.4},{x:e+4.4,z:3.4}]),this.mookPaintingSlots.push({x:e+8.72,y:3.2,z:-2.4,rotY:-Math.PI/2},{x:e+8.72,y:3.2,z:2.4,rotY:-Math.PI/2},{x:e-4.4,y:3.2,z:-7.22,rotY:0},{x:e+4.4,y:3.2,z:7.18,rotY:Math.PI}),this.eastBoundX=Math.max(this.eastBoundX,45)}else if(i==="conservatory"){(x=this._rotundaNorthWall)!=null&&x.parent&&this._rotundaNorthWall.parent.remove(this._rotundaNorthWall),d(-7.5,e);const y=new F(new zt(18,15.6),new ut({color:14537922,roughness:.72}));y.rotation.x=-Math.PI/2,y.position.set(e,0,n),y.receiveShadow=!0,this.expansionGroup.add(y);const v=new F(new qt(7.6,7.6,17.6,18,1,!0,0,Math.PI),l);v.rotation.z=Math.PI/2,v.position.set(e,5.2,n),this.expansionGroup.add(v);for(const M of[e-6,e,e+6]){const I=new F(new $e(7.62,.08,8,24,Math.PI),a);I.rotation.y=Math.PI/2,I.position.set(M,5.2,n),this.expansionGroup.add(I)}const _=new F(new Z(18,5.4,.4),o);_.position.set(e,2.7,n-7.6),this.expansionGroup.add(_);const P=new F(new Z(.4,5.4,15.6),o);P.position.set(e-8.8,2.7,n),this.expansionGroup.add(P);const E=new F(new Z(.4,5.4,15.6),o);E.position.set(e+8.8,2.7,n),this.expansionGroup.add(E),u(e-7.2,n-6),u(e+7.2,n-6),u(e-7.2,n+5.6),u(e+7.2,n+5.6);const A=new F(new Z(2.6,.52,.72),c);A.position.set(e,.26,n),this.expansionGroup.add(A);const T=new F(new zt(6,1.25),new Jt({map:rn("🌿 N. CONSERVATORY","BOTANICAL GLASSHOUSE","#629b58",640,134)}));T.position.set(e,4.6,n-7.34),this.expansionGroup.add(T);const S=new pn(16775658,22,28,1.3);S.position.set(e,6,n),this.expansionGroup.add(S),f([{x:e-4.2,z:n-3.6},{x:e+4.2,z:n-3.6},{x:e-4.2,z:n+3.2},{x:e+4.2,z:n+3.2}]),this.mookPaintingSlots.push({x:e-3.4,y:2.8,z:n-7.32,rotY:0},{x:e+3.4,y:2.8,z:n-7.32,rotY:0},{x:e-8.52,y:2.8,z:n,rotY:Math.PI/2},{x:e+8.52,y:2.8,z:n,rotY:-Math.PI/2})}else if(i==="atelier"){(m=this.westEndWall)!=null&&m.parent&&this.westEndWall.parent.remove(this.westEndWall),h(-27);const y=new F(new zt(18,15),new ut({color:14271139,roughness:.65}));y.rotation.x=-Math.PI/2,y.position.set(e,0,0),y.receiveShadow=!0,this.expansionGroup.add(y);const v=new F(new zt(18,15),this._ceilingMat);v.rotation.x=Math.PI/2,v.position.set(e,7.2,0),this.expansionGroup.add(v);for(const S of[e-5.5,e,e+5.5]){const M=new F(new Z(.32,.36,14.8),c);M.position.set(S,6.7,0),this.expansionGroup.add(M)}const _=new F(new Z(18,7.2,.4),o);_.position.set(e,3.6,-7.5),this.expansionGroup.add(_);const P=new F(new Z(18,7.2,.5),o);P.position.set(e,3.6,7.5),this.expansionGroup.add(P);const E=new F(new Z(.4,7.2,15),o);E.position.set(e-9,3.6,0),this.expansionGroup.add(E);const A=new F(new zt(6,1.25),new Jt({map:rn("🎨 WEST ATELIER","TIMBER-TRUSS ART LOFT","#b68152",640,134)}));A.position.set(e,5.85,-7.24),this.expansionGroup.add(A);const T=new pn(16774368,22,28,1.3);T.position.set(e,6.2,0),this.expansionGroup.add(T),f([{x:e-4.2,z:-3.2},{x:e+4.2,z:-3.2},{x:e-4.2,z:2.6},{x:e+4.2,z:2.6}]),this.mookPaintingSlots.push({x:e-4.2,y:3.2,z:-7.22,rotY:0},{x:e+4.2,y:3.2,z:-7.22,rotY:0},{x:e-8.72,y:3.2,z:-2.4,rotY:Math.PI/2},{x:e-8.72,y:3.2,z:2.4,rotY:Math.PI/2},{x:e-4.2,y:3.2,z:7.18,rotY:Math.PI},{x:e+4.2,y:3.2,z:7.18,rotY:Math.PI})}else{(p=this._rotundaSouthWall)!=null&&p.parent&&this._rotundaSouthWall.parent.remove(this._rotundaSouthWall),d(7.5,e);const y=new F(new Z(18,.2,15.6),r);y.position.set(e,-.08,n),y.receiveShadow=!0,this.expansionGroup.add(y);const v=new qt(.28,.34,5.2,14);for(const P of[e-8.2,e+8.2])for(const E of[n-5.2,n,n+5.2]){const A=new F(v,r);A.position.set(P,2.6,E),this.expansionGroup.add(A)}for(let P=n-6.2;P<=n+6.2;P+=1.8){const E=new F(new Z(17.2,.22,.28),c);E.position.set(e,5.35,P),this.expansionGroup.add(E)}u(e-7,n+6),u(e+7,n+6);const _=new F(new zt(6,1.25),new Jt({map:rn("☀ SOUTH PAVILION","OPEN-AIR SCULPTURE COLONNADE","#d9ae5b",640,134)}));_.position.set(e,5.4,n+6.5),_.rotation.y=Math.PI,this.expansionGroup.add(_),f([{x:e,z:n},{x:e-4.4,z:n-2.6},{x:e+4.4,z:n-2.6},{x:e,z:n+4.2}])}return!0}_bindKeyboard(){window.addEventListener("keydown",t=>{var n;const e=(n=document.activeElement)==null?void 0:n.tagName;e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||this.keys.add(t.code)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)})}pickPedestal(t,e){const n=this.renderer.domElement.getBoundingClientRect(),i=new Ft((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),o=new fo;o.setFromCamera(i,this.camera);const a=o.intersectObjects(this.clickableMeshes,!1);if(a.length===0)return null;const{pedestalKey:r}=a[0].object.userData;return this.pedestals.get(r)||null}handleResize(){const t=this.container.clientWidth,e=Math.max(1,this.container.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}update(t,e,n,i){i&&(this.matrixTexture.needsUpdate=!0),this.canonGrounds&&this.canonGrounds.update(e),this.episodeWing&&this.episodeWing.update(e);for(const h of this.exhibitMeshes.values())h.bodyGroup.rotation.y=e*.42,h.splatObj.material.uniforms.uTime.value=e;for(const[h,d]of this.galleryLights.entries()){const f=this.matrix.getGalleryModulation(h),u=new Ot(f.hex);d.main.color.lerp(u,Math.min(1,t*1.5)),d.main.intensity=12+f.energy*12}if(this.firstPerson&&n){n.avatarPivot.visible=!1,this.keys.has("ArrowLeft")&&(this.fpYaw+=1.9*t),this.keys.has("ArrowRight")&&(this.fpYaw-=1.9*t);const h=Math.sin(this.fpYaw),d=Math.cos(this.fpYaw),f=-d,u=h;let g=0,x=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(g+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(g-=1),this.keys.has("KeyD")&&(x+=1),this.keys.has("KeyA")&&(x-=1);const p=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?8.2:5.2)*t;if(g!==0||x!==0){const S=Math.hypot(g,x)||1,M=(h*g+f*x)/S*p,I=(d*g+u*x)/S*p,U=n.group.position.x+M,N=n.group.position.z+I;this._isWalkable(U,n.group.position.z)&&(n.group.position.x=U),this._isWalkable(n.group.position.x,N)&&(n.group.position.z=N)}n.currentYaw=this.fpYaw,n.avatarPivot.rotation.y=this.fpYaw;const y=n.group.position,v=g!==0||x!==0?Math.abs(Math.sin(e*10))*.06:0,_=y.y+1.8+v;this.camera.position.set(y.x,_,y.z);const P=Math.cos(this.fpPitch),E=y.x+h*P*5,A=_+Math.sin(this.fpPitch)*5,T=y.z+d*P*5;this.camera.lookAt(E,A,T),this.controls.target.set(E,A,T),this.renderer.render(this.scene,this.camera);return}n&&(n.avatarPivot.visible=!0);const o=8.5*t,a=new C;this.camera.getWorldDirection(a),a.y=0,a.normalize();const r=new C().crossVectors(a,new C(0,1,0)).normalize();let l=!1;const c=new C;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(c.addScaledVector(a,o),l=!0),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(c.addScaledVector(a,-o),l=!0),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(c.addScaledVector(r,-o),l=!0),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(c.addScaledVector(r,o),l=!0),l&&(this.cameraTransition=null,this.activePreset==="follow-mook"&&(this.activePreset="free"),this.camera.position.add(c),this.controls.target.add(c)),this.activePreset==="follow-mook"&&n){const h=n.getPosition(),d=new C(h.x,h.y+1.45,h.z+4.8);this.camera.position.lerp(d,Math.min(1,t*3.5)),this.controls.target.lerp(h,Math.min(1,t*5))}else if(this.cameraTransition){const h=Math.min(1,t*4.2);this.camera.position.lerp(this.cameraTransition.targetPos,h),this.controls.target.lerp(this.cameraTransition.targetLook,h),this.camera.position.distanceTo(this.cameraTransition.targetPos)<.08&&this.controls.target.distanceTo(this.cameraTransition.targetLook)<.08&&(this.cameraTransition=null)}this.workshop&&this.workshop.update(t,e),this.haloStation&&this.haloStation.update(t),this.cabin&&this.cabin.update(e),this._targetWallColor&&this.wallMat&&this.wallMat.color.lerp(this._targetWallColor,Math.min(1,t*3.2)),this.controls.update(),this.renderer.render(this.scene,this.camera)}}class o_{constructor(){this.group=new ee,this.group.name="MookCurator",this.group.position.set(0,.05,2.2),this.stateCode=0,this.targetColor=new Ot(xe(0).hex),this.currentColor=new Ot(xe(0).hex),this.speechPulse=0,this.speechTargetPulse=0,this.isSpeaking=!1,this.waypoints=[],this.lookTarget=new C(0,1.5,6),this.onArriveCallback=null,this.moveSpeed=5.4,this.baseY=.04,this.currentYaw=0,this.paintingTimer=0,this.rollerGroup=null,this.rollerHeadMat=null,this._buildAvatar()}_buildAvatar(){this.splatParams={density:1850,splatSize:.068,sizeJitter:.22,fuzz:.005,inkEdge:.34,renderMode:"splats"},this.avatarPivot=new ee,this.splatObj=Nn(is.mook,this.splatParams),this.splatObj.material.uniforms.uTintStrength.value=0,this.avatarPivot.add(this.splatObj.pointsMesh),this.avatarPivot.add(this.splatObj.handleOverlay),this.group.add(this.avatarPivot),this.light=new pn(this.currentColor.getHex(),2.2,10,1.6),this.light.position.set(0,1.6,.5),this.group.add(this.light),this.rollerGroup=new ee,this.rollerGroup.position.set(-.34,1.05,.28);const t=new F(new qt(.022,.022,.58,8),new ut({color:9397822,roughness:.7}));t.rotation.x=Math.PI*.35,this.rollerGroup.add(t),this.rollerHeadMat=new ut({color:9414792,roughness:.55});const e=new F(new qt(.06,.06,.3,12),this.rollerHeadMat);e.rotation.z=Math.PI/2,e.position.set(0,.24,.28),this.rollerGroup.add(e),this.rollerGroup.visible=!1,this.avatarPivot.add(this.rollerGroup)}startWallPainting(t,e=2.8){this.rollerHeadMat&&this.rollerHeadMat.color.set(t),this.paintingTimer=e,this.rollerGroup&&(this.rollerGroup.visible=!0)}setSplatParams(t,e=!1){this.splatParams={...this.splatParams,...t},e&&(this.avatarPivot.remove(this.splatObj.pointsMesh),this.avatarPivot.remove(this.splatObj.handleOverlay),this.splatObj.geometry.dispose(),this.splatObj.material.dispose(),this.splatObj=Nn(is.mook,this.splatParams),this.splatObj.material.uniforms.uTintStrength.value=0,this.avatarPivot.add(this.splatObj.pointsMesh),this.avatarPivot.add(this.splatObj.handleOverlay));const n=this.splatObj.material.uniforms;n.uSplatSize.value=this.splatParams.splatSize,n.uFuzz.value=this.splatParams.fuzz,n.uInkEdge.value=this.splatParams.inkEdge,this.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",this.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}setState(t){const e=xe(t);this.stateCode=e.code,this.targetColor.set(e.hex)}setSpeechPulse(t,e=null){this.speechTargetPulse=Math.max(0,Math.min(1.5,t)),e!==null&&(this.isSpeaking=e)}moveTo(t,e=null,n=null){const i=t.clone();i.y=this.baseY;const o=this.group.position.x,r=this.group.position.z<-7.6,l=i.z<-7.6;this.waypoints=[],r&&!l?(this.waypoints.push(new C(-21.5,this.baseY,-7.5)),this.waypoints.push(new C(-18,this.baseY,1.2)),Math.abs(-18-i.x)>=8.5&&this.waypoints.push(new C(i.x,this.baseY,1.2))):!r&&l?(o>-9.2&&(this.waypoints.push(new C(o,this.baseY,1.2)),this.waypoints.push(new C(-18,this.baseY,1.2))),this.waypoints.push(new C(-21.5,this.baseY,-4.5)),this.waypoints.push(new C(-21.5,this.baseY,-9.2))):!r&&!l&&(Math.abs(o-i.x)<8.5||(this.waypoints.push(new C(o,this.baseY,1.2)),this.waypoints.push(new C(i.x,this.baseY,1.2)))),this.waypoints.push(i),e&&this.lookTarget.copy(e),this.onArriveCallback=n}lookAt(t){t&&this.lookTarget.copy(t)}getPosition(){return new C(this.group.position.x,this.group.position.y+1.35,this.group.position.z)}update(t,e,n=null){const i=Math.min(1,t*4.5);this.currentColor.lerp(this.targetColor,i);const o=this.stateCode===9?new Ot("#221133"):this.currentColor;this.light.color.copy(o),this.speechPulse+=(this.speechTargetPulse-this.speechPulse)*Math.min(1,t*14),this.isSpeaking||(this.speechTargetPulse*=Math.max(0,1-t*6)),this.light.intensity=2+this.speechPulse*1.6;let a=!1;if(this.waypoints.length>0){const l=this.waypoints[0],c=l.x-this.group.position.x,h=l.z-this.group.position.z,d=Math.hypot(c,h);if(d<.12){if(this.group.position.x=l.x,this.group.position.z=l.z,this.waypoints.shift(),this.waypoints.length===0&&this.onArriveCallback){const f=this.onArriveCallback;this.onArriveCallback=null,f()}}else{a=!0;const f=Math.min(d,this.moveSpeed*t);this.group.position.x+=c/d*f,this.group.position.z+=h/d*f}}const r=this.waypoints.length>0?this.waypoints[0]:this.lookTarget||n;if(r){let c=Math.atan2(r.x-this.group.position.x,r.z-this.group.position.z)-this.currentYaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.currentYaw+=c*Math.min(1,t*6),this.avatarPivot.rotation.y=this.currentYaw}if(this.paintingTimer>0){if(this.paintingTimer=Math.max(0,this.paintingTimer-t),this.rollerGroup){this.rollerGroup.visible=this.paintingTimer>0;const l=Math.sin(e*10.5);this.rollerGroup.position.y=1.15+l*.32,this.rollerGroup.rotation.x=l*.35}this.avatarPivot.position.y=Math.abs(Math.sin(e*5.2))*.05,this.avatarPivot.rotation.z=Math.sin(e*5.2)*.03}else{this.rollerGroup&&(this.rollerGroup.visible=!1);const l=a?Math.abs(Math.sin(e*11))*.08:Math.sin(e*2.2)*.02;this.avatarPivot.position.y=l,this.avatarPivot.rotation.z=a?Math.sin(e*11)*.04:0}if(this.splatObj){const l=this.splatObj.material.uniforms;l.uTime.value=e,l.uPulse.value=.05+this.speechPulse*.65,l.uTintColor.value.copy(o)}}}class a_{constructor(){this.group=new ee,this.group.name="MushCompanion",this.group.position.set(-1.15,.02,2.55),this.mode="idle",this.modeTimer=0,this.wanderTarget=null,this.activityWaypoints=[],this.activityLook=null,this.currentYaw=0,this.hopPhase=0,this.speed=4.6,this.splatParams={density:1850,splatSize:.068,sizeJitter:.22,fuzz:.005,inkEdge:.34,renderMode:"splats"},this.avatarPivot=new ee,this.avatarPivot.scale.setScalar(1),this.splatObj=Nn(is.mush,this.splatParams),this.avatarPivot.add(this.splatObj.pointsMesh),this.avatarPivot.add(this.splatObj.handleOverlay),this.group.add(this.avatarPivot)}setSplatParams(t,e=!1){this.splatParams={...this.splatParams,...t},e&&(this.avatarPivot.remove(this.splatObj.pointsMesh),this.avatarPivot.remove(this.splatObj.handleOverlay),this.splatObj.geometry.dispose(),this.splatObj.material.dispose(),this.splatObj=Nn(is.mush,this.splatParams),this.avatarPivot.add(this.splatObj.pointsMesh),this.avatarPivot.add(this.splatObj.handleOverlay));const n=this.splatObj.material.uniforms;n.uSplatSize.value=this.splatParams.splatSize,n.uFuzz.value=this.splatParams.fuzz,n.uInkEdge.value=this.splatParams.inkEdge,this.splatObj.pointsMesh.visible=this.splatParams.renderMode!=="handles",this.splatObj.handleOverlay.visible=this.splatParams.renderMode!=="splats"}_setMode(t){this.mode=t,this.modeTimer=0}goTo(t,e=null,n="activity"){const i=this.group.position,o=i.z<-7.6,a=t.z<-7.6;this.activityWaypoints=[],o&&!a?(this.activityWaypoints.push({x:-21.5,z:-7.5}),this.activityWaypoints.push({x:-18,z:1.2}),Math.abs(-18-t.x)>=8.5&&this.activityWaypoints.push({x:t.x,z:1.2})):!o&&a?(i.x>-9.2&&(this.activityWaypoints.push({x:i.x,z:1.2}),this.activityWaypoints.push({x:-18,z:1.2})),this.activityWaypoints.push({x:-21.5,z:-4.5}),this.activityWaypoints.push({x:-21.5,z:-9.2})):!o&&!a&&Math.abs(i.x-t.x)>=8.5&&(this.activityWaypoints.push({x:i.x,z:1.2}),this.activityWaypoints.push({x:t.x,z:1.2})),this.activityWaypoints.push({x:t.x,z:t.z}),this.activityLook=e?e.clone():null,this._setMode(n)}_stepToward(t,e,n){const i=this.group.position,o=Math.abs(i.x-t)<8.5;let a=t,r=e;!o&&Math.abs(i.z-1.2)>.6?(a=i.x,r=1.2):o||(r=1.2);const l=a-i.x,c=r-i.z,h=Math.hypot(l,c);if(h<.08)return!1;const d=Math.min(h,this.speed*n);i.x+=l/h*d,i.z+=c/h*d;let u=Math.atan2(l,c)-this.currentYaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;return this.currentYaw+=u*Math.min(1,n*7),!0}update(t,e,n){this.modeTimer+=t;const i=n.group.position,o=this.group.position,a=Math.hypot(i.x-o.x,i.z-o.z);let r=!1;if(this.mode==="activity")if(this.activityWaypoints.length>0){const l=this.activityWaypoints[0],c=l.x-o.x,h=l.z-o.z,d=Math.hypot(c,h);if(d<.14)o.x=l.x,o.z=l.z,this.activityWaypoints.shift();else{r=!0;const f=Math.min(d,this.speed*t);o.x+=c/d*f,o.z+=h/d*f;let g=Math.atan2(c,h)-this.currentYaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.currentYaw+=g*Math.min(1,t*7)}}else{if(this.activityLook){let c=Math.atan2(this.activityLook.x-o.x,this.activityLook.z-o.z)-this.currentYaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.currentYaw+=c*Math.min(1,t*5)}this.modeTimer>14&&this._setMode("idle")}else if(a>6.5&&this.mode!=="follow"&&o.z>-7.2&&i.z>-7.2&&this._setMode("follow"),this.mode==="follow"){const l=i.x-1.15,c=i.z+.55;r=this._stepToward(l,c,t),a<1.85&&this.modeTimer>.8&&this._setMode("idle")}else if(this.mode==="idle"){if(a>4.2&&o.z>-7.2&&i.z>-7.2)this._setMode("follow");else if(this.modeTimer>4.5){const h=e*1.7%(Math.PI*2),d=Math.max(-25,Math.min(25,o.x+Math.cos(h)*2.8)),f=o.z<-7.6?Math.max(-17.8,Math.min(-13.2,o.z+Math.sin(h)*1.4)):Math.max(-5.2,Math.min(4.8,o.z+Math.sin(h)*2.2));this.wanderTarget={x:d,z:f},this._setMode("wander")}let c=Math.atan2(i.x-o.x,i.z-o.z)-this.currentYaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.currentYaw+=c*Math.min(1,t*4)}else if(this.mode==="wander")this.wanderTarget&&(r=this._stepToward(this.wanderTarget.x,this.wanderTarget.z,t)),(!r||this.modeTimer>5.5)&&this._setMode("look");else if(this.mode==="look"){let c=Math.PI-this.currentYaw;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.currentYaw+=c*Math.min(1,t*3.5),this.modeTimer>4.2&&this._setMode(a<4.5?"sleep":"follow")}else this.mode==="sleep"&&this.modeTimer>9&&this._setMode("idle");if(r){this.hopPhase+=t*11.5;const l=Math.abs(Math.sin(this.hopPhase))*.2,c=1+l*.42,h=1/Math.sqrt(c);this.avatarPivot.position.y=l,this.avatarPivot.scale.set(h,c,h),this.avatarPivot.rotation.z=Math.sin(this.hopPhase)*.07}else if(this.mode==="sleep"){const l=.86+Math.sin(e*1.6)*.03,c=1/Math.sqrt(l);this.avatarPivot.position.y=0,this.avatarPivot.scale.set(c,l,c),this.avatarPivot.rotation.z=.05}else{const l=1+Math.sin(e*2.8)*.025,c=1/Math.sqrt(l);this.avatarPivot.position.y=0,this.avatarPivot.scale.set(c,l,c),this.avatarPivot.rotation.z=0}this.avatarPivot.rotation.y=this.currentYaw,this.splatObj&&(this.splatObj.material.uniforms.uTime.value=e)}}const Mc="mook_museum_v01_voice";class r_{constructor({onPulse:t}={}){this.onPulse=t||(()=>{}),this.supported=typeof window<"u"&&"speechSynthesis"in window,this.voices=[],this.config=this._loadConfig(),this._pulseTimer=null,this.supported&&(this._refreshVoices(),window.speechSynthesis.onvoiceschanged=()=>{this._refreshVoices()})}_loadConfig(){try{const t=localStorage.getItem(Mc);if(t)return{enabled:!0,voiceURI:"",pitch:.85,rate:1,...JSON.parse(t)}}catch{}return{enabled:!0,voiceURI:"",pitch:.85,rate:1}}saveConfig(t){this.config={...this.config,...t};try{localStorage.setItem(Mc,JSON.stringify(this.config))}catch{}}getConfig(){return{...this.config}}_refreshVoices(){this.supported&&(this.voices=window.speechSynthesis.getVoices()||[],this.onVoicesReady&&this.onVoicesReady(this.voices))}getVoices(){return this.supported&&this.voices.length===0&&(this.voices=window.speechSynthesis.getVoices()||[]),this.voices}stop(){this._pulseTimer&&(clearInterval(this._pulseTimer),this._pulseTimer=null),this.supported&&window.speechSynthesis.cancel(),this.onPulse(0,!1)}speak(t){if(!t)return;if(this.stop(),!this.config.enabled||!this.supported){this.onPulse(.75,!0),setTimeout(()=>this.onPulse(0,!1),Math.min(2200,Math.max(600,t.length*25)));return}const e=t.replace(/[🎬\[\]#*`]/g,"").replace(/\s+/g," ").trim();if(!e)return;const n=new SpeechSynthesisUtterance(e);if(n.pitch=Number(this.config.pitch)||.85,n.rate=Number(this.config.rate)||1,this.config.voiceURI){const i=this.getVoices().find(o=>o.voiceURI===this.config.voiceURI);i&&(n.voice=i)}n.onstart=()=>{this.onPulse(.85,!0);let i=0;this._pulseTimer=setInterval(()=>{i+=1,this.onPulse(.45+i%3*.28,!0)},140)},n.onboundary=()=>{this.onPulse(1.15,!0)},n.onend=()=>{this._pulseTimer&&(clearInterval(this._pulseTimer),this._pulseTimer=null),this.onPulse(0,!1)},n.onerror=()=>{this._pulseTimer&&(clearInterval(this._pulseTimer),this._pulseTimer=null),this.onPulse(0,!1)},window.speechSynthesis.speak(n)}}function Ah(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function l_(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const c_=[{re:/\b(cyan|aqua|teal)\b/i,code:0,hex:"#00FFFF"},{re:/\b(red|crimson|ruby|scarlet)\b/i,code:1,hex:"#FF0000"},{re:/\b(blue|cobalt|indigo|denim|jeans)\b/i,code:2,hex:"#2E5BE6"},{re:/\b(yellow|gold|brass|amber|sun)\b/i,code:3,hex:"#E8B93A"},{re:/\b(green|emerald|moss|forest|jade)\b/i,code:4,hex:"#00FF00"},{re:/\b(orange|copper|rust|flame)\b/i,code:5,hex:"#FF8000"},{re:/\b(purple|violet|cosmic|nebula|matrix)\b/i,code:6,hex:"#8000FF"},{re:/\b(pink|magenta|rose|coral)\b/i,code:7,hex:"#FF69B4"},{re:/\b(white|ivory|pearl|silver|bone)\b/i,code:8,hex:"#FFFFFF"},{re:/\b(black|void|obsidian|shadow|dark)\b/i,code:9,hex:"#1C1924"}];function h_(s,t,e){const n=[];for(const l of c_)l.re.test(s)&&n.push(l);const i=n[0]||{code:t,hex:xe(t).hex},o=(i.code+2+Math.floor(e()*4))%8,a=n[1]||{code:o,hex:xe(o).hex},r=/\b(denim|jeans|cloth|woven)\b/i.test(s)?1:0;return{primary:i,secondary:a,denim:r}}function d_(s,t){const e=s.toLowerCase();if(/\b(statue|bust|figure|guardian|hero|angel|dancer|thinker|sculpt|monument|person|character|knight|muse)\b/.test(e))return"statue";if(/\b(owl|bird|eagle|duck|swan|phoenix|wing|crow|raven)\b/.test(e))return"bird";if(/\b(telescope|lens|spyglass|scope|optics)\b/.test(e))return"telescope";if(/\b(robot|bot|mech|android|golem|automaton)\b/.test(e))return"robot";if(/\b(tree|plant|bonsai|flower|fern|coral)\b/.test(e))return"tree";if(/\b(mushroom|shroom|fungi|toadstool|spore)\b/.test(e))return"mushroom";if(/\b(cat|fox|wolf|dog|creature|pet|critter|beast|dragon)\b/.test(e))return"creature";if(/\b(tower|spire|obelisk|arch|house|castle|cloister|temple)\b/.test(e))return"tower";if(/\b(planet|saturn|orb|moon|star|galaxy|orrery|astrolabe)\b/.test(e))return"orrery";if(/\b(jellyfish|squid|octopus|lantern|bell|lamp)\b/.test(e))return"lantern";if(/\b(crystal|prism|totem|artifact|relic|machine|node)\b/.test(e))return"totem";const n=["statue","bird","totem","orrery","robot","lantern","tower","creature","tree","telescope"];return n[Math.floor(t()*n.length)]}function u_(s,t,e,n,i,o,a){const r=[],l=[];if(e==="statue")r.push({pos:[0,.14,0],size:[.34,.12,.34],shape:D.BOX,col:"#e8e0d2",col2:"#d8cdbc",fine:1.3},{pos:[0,.62,0],size:[.24,.38,.2],shape:D.BELL,col:n,col2:i,denim:o,fine:1.6},{pos:[0,1.16,.02],size:[.19,.21,.19],shape:D.BALL,col:i,col2:n,fine:1.8},{pos:[-.07,1.19,.18],size:[.042,.042,.02],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[.07,1.19,.18],size:[.042,.042,.02],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[-.07,1.19,.2],size:[.016,.016,.012],shape:D.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8},{pos:[.07,1.19,.2],size:[.016,.016,.012],shape:D.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8},{pos:[0,1.24,-.06],size:[.22,.22,.22],rot:[Math.PI/2,0,0],shape:D.RING,col:"#e8c531",col2:n,fine:1.1}),l.push({points:[[-.22,.88,0],[-.4,1.06,.14],[-.3,1.3,.22]],rads:[.055,.046,.036],col:n,fine:1.4},{points:[[.22,.88,0],[.4,.72,.14],[.34,.96,.24]],rads:[.055,.046,.036],col:i,fine:1.4});else if(e==="bird")r.push({pos:[0,.12,0],size:[.3,.1,.3],shape:D.CYL,col:"#e8e0d2",col2:"#d8cdbc",fine:1.2},{pos:[0,.56,0],size:[.24,.34,.22],shape:D.BALL,col:n,col2:i,fine:1.6},{pos:[0,.96,.04],size:[.18,.17,.18],shape:D.BALL,col:i,col2:n,fine:1.8},{pos:[-.07,1,.19],size:[.05,.05,.02],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[.07,1,.19],size:[.05,.05,.02],shape:D.BALL,col:"#fdfcf5",col2:"#fdfcf5",noink:!0,fine:1.8},{pos:[-.07,1,.21],size:[.02,.02,.012],shape:D.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8},{pos:[.07,1,.21],size:[.02,.02,.012],shape:D.BALL,col:"#1c1a21",col2:"#1c1a21",noink:!0,fine:1.8}),l.push({points:[[0,.94,.2],[0,.89,.33]],rads:[.036,.01],col:"#e8c531",fine:1.6},{points:[[-.22,.66,0],[-.46,.82,-.06],[-.56,.58,-.1]],rads:[.07,.06,.035],col:n,fine:1.5},{points:[[.22,.66,0],[.46,.82,-.06],[.56,.58,-.1]],rads:[.07,.06,.035],col:i,fine:1.5});else if(e==="telescope"){r.push({pos:[0,.92,0],size:[.14,.48,.14],rot:[1.15,0,0],shape:D.CYL,col:n,col2:"#C89B54",fine:1.2},{pos:[0,1.06,.36],size:[.16,.08,.16],rot:[1.15,0,0],shape:D.CYL,col:"#E8C23A",col2:n,fine:1.3},{pos:[0,1.1,.44],size:[.14,.02,.14],rot:[1.15,0,0],shape:D.BALL,col:"#00FFFF",col2:"#FFFFFF",noink:!0,fine:1.5},{pos:[0,.72,0],size:[.1,.1,.1],shape:D.BALL,col:"#2A3142",col2:"#2A3142",fine:1});for(let c=0;c<3;c++){const h=c/3*Math.PI*2+.4;l.push({points:[[0,.72,0],[Math.cos(h)*.38,.05,Math.sin(h)*.38]],rad:.032,col:"#3B4252"})}}else if(e==="robot")r.push({pos:[0,.62,0],size:[.28,.3,.22],shape:D.BOX,col:n,col2:i,denim:o,fine:1.1},{pos:[0,1.06,0],size:[.22,.18,.2],shape:D.BOX,col:i,col2:n,fine:1.2},{pos:[-.08,1.08,.21],size:[.045,.045,.03],shape:D.BALL,col:"#00FFFF",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[.08,1.08,.21],size:[.045,.045,.03],shape:D.BALL,col:"#00FFFF",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[0,.66,.23],size:[.1,.08,.02],shape:D.BOX,col:"#FFFF00",col2:"#00FFFF",noink:!0,fine:1.2}),l.push({points:[[-.28,.78,0],[-.46,.56,.14],[-.4,.34,.24]],rad:.045,col:n,denim:o},{points:[[.28,.78,0],[.46,.56,.14],[.4,.34,.24]],rad:.045,col:i,denim:o},{points:[[-.12,.34,0],[-.14,.04,0]],rad:.055,col:"#2E5BE6",denim:1},{points:[[.12,.34,0],[.14,.04,0]],rad:.055,col:"#2E5BE6",denim:1},{points:[[0,1.24,0],[0,1.48,0]],rad:.02,col:"#FFFF00"});else if(e==="tree")l.push({points:[[0,.04,0],[.04,.45,.02],[-.02,.86,0]],rad:.08,col:"#7A5230"},{points:[[0,.62,0],[-.32,.96,.14]],rad:.045,col:"#7A5230"},{points:[[0,.68,0],[.34,1.02,-.12]],rad:.045,col:"#7A5230"},{points:[[0,.75,0],[.06,1.12,.28]],rad:.04,col:"#7A5230"}),r.push({pos:[0,1.14,0],size:[.44,.3,.44],shape:D.BALL,col:n,col2:i,fine:1.1},{pos:[-.34,.98,.14],size:[.28,.22,.28],shape:D.BALL,col:i,col2:n,fine:1},{pos:[.34,1.02,-.12],size:[.26,.2,.26],shape:D.BALL,col:n,col2:i,fine:1});else if(e==="mushroom")r.push({pos:[0,.36,0],size:[.2,.34,.2],shape:D.BELL,col:"#F3F0EA",col2:"#E2DDD5",fine:1.1},{pos:[0,.84,0],size:[.54,.32,.54],shape:D.BALL,col:n,col2:i,fine:1.25},{pos:[0,.7,0],size:[.48,.16,.48],shape:D.DISH,col:"#F3F0EA",col2:i,fine:.8});else if(e==="creature")r.push({pos:[0,.42,0],size:[.26,.24,.34],shape:D.BALL,col:n,col2:i,denim:o,fine:1.1},{pos:[0,.82,.16],size:[.24,.22,.24],shape:D.BALL,col:i,col2:n,fine:1.2},{pos:[-.15,1.06,.14],size:[.08,.13,.08],rot:[0,0,.25],shape:D.BELL,col:n,col2:i,fine:1},{pos:[.15,1.06,.14],size:[.08,.13,.08],rot:[0,0,-.25],shape:D.BELL,col:i,col2:n,fine:1},{pos:[-.09,.86,.36],size:[.045,.045,.04],shape:D.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.4},{pos:[.09,.86,.36],size:[.045,.045,.04],shape:D.BALL,col:"#FFFF00",col2:"#FFFF00",noink:!0,fine:1.4}),l.push({points:[[-.14,.26,.16],[-.16,.04,.18]],rad:.045,col:n},{points:[[.14,.26,.16],[.16,.04,.18]],rad:.045,col:n},{points:[[-.14,.26,-.16],[-.16,.04,-.18]],rad:.045,col:i},{points:[[.14,.26,-.16],[.16,.04,-.18]],rad:.045,col:i},{points:[[0,.44,-.32],[.18,.66,-.48],[.04,.88,-.4]],rad:.038,col:n});else if(e==="tower")r.push({pos:[0,.26,0],size:[.42,.24,.42],shape:D.BOX,col:n,col2:i,fine:.95},{pos:[0,.68,0],size:[.3,.26,.3],shape:D.CYL,col:i,col2:n,fine:1.05},{pos:[0,1.12,0],size:[.22,.24,.22],shape:D.BELL,col:n,col2:"#FFFFFF",fine:1.15},{pos:[0,1.42,0],size:[.1,.1,.1],shape:D.BALL,col:"#FFFF00",col2:"#00FFFF",noink:!0,fine:1.3}),l.push({points:[[-.4,.06,-.4],[-.4,.56,-.4]],rad:.03,col:i},{points:[[.4,.06,.4],[.4,.56,.4]],rad:.03,col:i});else if(e==="orrery")r.push({pos:[0,.82,0],size:[.3,.3,.3],shape:D.BALL,col:n,col2:i,fine:1.2},{pos:[0,.82,0],size:[.26,.26,.26],rot:[.42,.2,.25],shape:D.RING,col:i,col2:"#FFFFFF",fine:.9},{pos:[0,.82,0],size:[.2,.2,.2],rot:[-.55,.7,.1],shape:D.RING,col:"#FFFF00",col2:n,fine:.8},{pos:[.44,.96,.12],size:[.1,.1,.1],shape:D.BALL,col:"#00FFFF",col2:i,fine:1.2}),l.push({points:[[0,.04,0],[0,.52,0]],rad:.035,col:"#C89B54"});else if(e==="lantern"){r.push({pos:[0,.96,0],size:[.42,.3,.42],shape:D.BELL,col:n,col2:i,fine:1.15},{pos:[0,.84,0],size:[.24,.2,.24],shape:D.BALL,col:"#FFFF00",col2:i,noink:!0,fine:1.2});for(let c=0;c<5;c++){const h=c/5*Math.PI*2,d=.22;l.push({points:[[Math.cos(h)*d,.76,Math.sin(h)*d],[Math.cos(h+.3)*(d*1.2),.44,Math.sin(h+.3)*(d*1.2)],[Math.cos(h-.2)*(d*.9),.12,Math.sin(h-.2)*(d*.9)]],rad:.028,col:c%2===0?n:i})}}else{const c=3+Math.floor(a()*2),h=[D.BALL,D.BOX,D.CYL,D.BELL,D.DISH,D.RING];let d=.24;for(let f=0;f<c;f++){const u=h[Math.floor(a()*h.length)],g=.34-f*.05+a()*.08,x=.18+a()*.14;r.push({pos:[(a()-.5)*.1,d,(a()-.5)*.1],size:[g,x,g],rot:[a()*.4,a()*1.5,a()*.4],shape:u,col:f%2===0?n:i,col2:f%2===0?i:n,denim:o,fine:1}),d+=x*1.45}l.push({points:[[-.36,.22,0],[0,d*.65,.22],[.36,.22,0]],rad:.032,col:i})}return{id:s,seed:t,solids:r,limbs:l}}function f_(s,t){const e=Array.isArray(s==null?void 0:s.solids)?s.solids.slice(0,16).map(i=>({pos:Array.isArray(i.pos)&&i.pos.length===3?i.pos.map(o=>Math.max(-1.2,Math.min(1.6,Number(o)||0))):[0,.7,0],size:Array.isArray(i.size)&&i.size.length===3?i.size.map(o=>Math.max(.03,Math.min(.7,Number(o)||.2))):[.25,.25,.25],rot:Array.isArray(i.rot)&&i.rot.length===3?i.rot.map(o=>Number(o)||0):[0,0,0],shape:Number.isInteger(i.shape)&&i.shape>=0&&i.shape<=5?i.shape:D.BALL,col:typeof i.col=="string"?i.col:"#00FFFF",col2:typeof i.col2=="string"?i.col2:typeof i.col=="string"?i.col:"#8000FF",fine:Math.max(.4,Math.min(2,Number(i.fine)||1)),noink:!!i.noink,denim:i.denim?1:0})):[],n=Array.isArray(s==null?void 0:s.limbs)?s.limbs.slice(0,12).map(i=>({points:Array.isArray(i.points)?i.points.slice(0,8).map(o=>Array.isArray(o)&&o.length===3?o.map(a=>Math.max(-1.2,Math.min(1.8,Number(a)||0))):[0,.5,0]):[[0,.1,0],[0,.9,0]],rad:Math.max(.015,Math.min(.12,Number(i.rad)||.04)),col:typeof i.col=="string"?i.col:"#00FFFF",col2:typeof i.col2=="string"?i.col2:void 0,denim:i.denim?1:0,noink:!!i.noink})):[];return{id:t,seed:Number(s==null?void 0:s.seed)||Ah(t),solids:e,limbs:n}}function br(s,{stateCode:t=6,galleryId:e=null}={}){const n=s.replace(/^(a|an|the|new|some)\s+/i,"").trim().replace(/\b\w/g,g=>g.toUpperCase())||"Emergent Geo Study",o=`mook-${n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,22)||"geo"}-${Date.now().toString(36).slice(-4)}`,a=Ah(o+n),r=l_(a),{primary:l,secondary:c,denim:h}=h_(s,t,r),d=d_(s,r),f=u_(o,a,d,l.hex,c.hex,h,r);return{id:o,name:n,galleryId:e||(d==="creature"||d==="robot"||d==="mushroom"?"gallery-2":d==="orrery"||d==="lantern"?"gallery-3":"gallery-1"),stateCode:l.code,baseStateCode:l.code,locked:!1,kind:"mook-built",builtByMook:!0,archetype:d,geoHandle:f,notes:`Built live by Mook (${d} archetype, ${f.solids.length} solids + ${f.limbs.length} limbs → GEO_SPLAT).`}}const Sc=["Brass Telescope","Cosmic Orrery","Denim Automaton","Spore Lantern","Cloister Spire","Prism Totem","Signal Critter","Morton Bonsai","Harmonic Bell","Synesthetic Golem"];function p_(s,t=1){const e=["gallery-1","gallery-2","gallery-3"];let n="gallery-3",i={energy:0,stateCode:6};for(const c of e){const h=s?s.getGalleryModulation(c):{energy:.5,stateCode:6};h.energy>=i.energy&&(i=h,n=c)}const o=_i[i.stateCode]||_i[6],a=Sc[(t+i.stateCode)%Sc.length],r=`${o.name} ${a}`,l=br(r,{stateCode:o.code,galleryId:n});return l.notes=`Autonomously built by Mook on Cycle #${t} from [${o.code}] ${o.name} matrix resonance (${l.geoHandle.solids.length} solids, ${l.geoHandle.limbs.length} limbs).`,l}const Io=typeof window<"u"&&window.location.pathname.startsWith("/museum")?"./geov.html":"https://sfdimarco.github.io/museum/geov.html",Ss=Object.freeze({url:Io,title:"The Museum · Mook & Mush (The Council's Planet)",renderer:"GeoV Live Painter (0 image files)",galleries:[{mask:"1000",digit:8,name:"Gallery 1000 (White / Canon)"},{mask:"0100",digit:4,name:"Gallery 0100 (Green)"},{mask:"0010",digit:2,name:"Gallery 0010 (Blue)"},{mask:"0001",digit:1,name:"Gallery 0001 (Red)"}],pieces:["A Toilet, Made Well","Mook's Room, Impasto","Mook's Room, Dots","The Red | Blue Chair","Exquisite Corpse","Seven Planets (a mobile)","Main Street Mowie Woogie","Black Rectangle (Left In)","The Great Wave off Mowersville","Erased Tortimer Drawing","The Halo Players","Arrangement in Sage and Brass No. 1","Push and Pull (Lawn No. 1)"]});class m_{constructor(){this.status="checking",this.lastChecked=null,this.probe()}async probe(){try{await fetch(Io,{mode:"no-cors",cache:"no-store"}),this.status="online"}catch{this.status="offline"}return this.lastChecked=new Date().toISOString(),this.status}getSummary(){const t=Ss.pieces.slice(0,6).join(", ");return`Yes — I am linked to your live GeoV Museum at ${Io} (${this.status==="online"?"reachable live":"cached catalog"}). It hosts The Council's Planet with 4 bitmask galleries (1000, 0100, 0010, 0001) and ${Ss.pieces.length} cataloged works including ${t}, and more. Say "Open my GitHub museum" to walk through it inside the portal.`}}const bc="mook_museum_v01_life_v1",Xe=[{id:"warm-sage",name:"Studio Sage",hex:"#8fa888",stateCode:4},{id:"sunlit-ochre",name:"Sunlit Ochre",hex:"#d9ae5b",stateCode:3},{id:"terracotta",name:"Warm Terracotta",hex:"#c97e63",stateCode:5},{id:"periwinkle",name:"Gallery Cobalt",hex:"#6c8ec4",stateCode:2},{id:"sea-teal",name:"Mook Teal",hex:"#559eab",stateCode:0},{id:"dusty-rose",name:"Mush Rose",hex:"#cc7c90",stateCode:7},{id:"lavender",name:"Studio Lavender",hex:"#957eb8",stateCode:6},{id:"warm-sand",name:"Warm Clay Linen",hex:"#cbb694",stateCode:8}];function g_(s){const t=String(s||"").toLowerCase();return/\b(sage|green|mint|moss|olive)\b/.test(t)?Xe[0]:/\b(ochre|yellow|gold|butter|sun|cream|amber)\b/.test(t)?Xe[1]:/\b(terracotta|orange|peach|coral|clay|rust)\b/.test(t)?Xe[2]:/\b(blue|periwinkle|sky|cobalt|indigo)\b/.test(t)?Xe[3]:/\b(teal|cyan|aqua|turquoise)\b/.test(t)?Xe[4]:/\b(rose|pink|red|blush|magenta)\b/.test(t)?Xe[5]:/\b(lavender|purple|violet|lilac)\b/.test(t)?Xe[6]:/\b(linen|sand|beige|tan|warm)\b/.test(t)?Xe[7]:null}function wc(s){return s>=85?{label:"RADIANT",icon:"✦",stateCode:3}:s>=68?{label:"INSPIRED",icon:"☺",stateCode:4}:s>=48?{label:"CURIOUS",icon:"◉",stateCode:0}:s>=30?{label:"RESTLESS",icon:"◔",stateCode:5}:{label:"BORED",icon:"◌",stateCode:2}}function __(s){return/\b(good\s+job|great\s+job|nice\s+work|awesome|amazing|love\s+(it|this|you|your|that)|cool|beautiful|brilliant|fantastic|wonderful|proud|cute|adorable|sweet|thank\s*you|thanks|wow|incredible|talent|artist|genius|yay|bravo|well\s+done)\b/i.test(String(s||""))}class x_{constructor(){this.listeners=new Set,this.state=this._load(),this._boredomAccum=0}_load(){try{const t=localStorage.getItem(bc);if(t){const e=JSON.parse(t);if(typeof e.mookMood=="number")return{mookMood:Math.max(15,Math.min(100,e.mookMood)),mushMood:Math.max(15,Math.min(100,e.mushMood??76)),mookActivity:e.mookActivity||"Exploring gallery",mushActivity:e.mushActivity||"Hopping around",wallColorId:e.wallColorId||"warm-sage",haloWinsMook:e.haloWinsMook||0,haloWinsMush:e.haloWinsMush||0}}}catch{}return{mookMood:76,mushMood:78,mookActivity:"Ready in studio",mushActivity:"Exploring gallery",wallColorId:"warm-sage",haloWinsMook:0,haloWinsMush:0}}_save(){try{localStorage.setItem(bc,JSON.stringify(this.state))}catch{}}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}_emit(){const t=this.getState();for(const e of this.listeners)e(t)}getState(){const t=Xe.find(e=>e.id===this.state.wallColorId)||Xe[0];return{...this.state,wallColor:t,mookMoodMeta:wc(this.state.mookMood),mushMoodMeta:wc(this.state.mushMood)}}adjustMood(t,e,n=null){(t==="mook"||t==="both")&&(this.state.mookMood=Math.max(15,Math.min(100,Math.round(this.state.mookMood+e))),n&&(this.state.mookActivity=n)),(t==="mush"||t==="both")&&(this.state.mushMood=Math.max(15,Math.min(100,Math.round(this.state.mushMood+e))),n&&(this.state.mushActivity=n)),this._save(),this._emit()}setActivity(t,e){(t==="mook"||t==="both")&&(this.state.mookActivity=e),(t==="mush"||t==="both")&&(this.state.mushActivity=e),this._emit()}setWallColor(t){t&&(this.state.wallColorId=t.id,this._save(),this._emit())}pickNextWallColor(){const e=(Xe.findIndex(i=>i.id===this.state.wallColorId)+1+Math.floor(Math.random()*(Xe.length-1)))%Xe.length,n=Xe[e];return this.setWallColor(n),n}recordHaloWin(t){t==="mook"&&(this.state.haloWinsMook+=1),t==="mush"&&(this.state.haloWinsMush+=1),this._save(),this._emit()}tick(t){if(this._boredomAccum+=t,this._boredomAccum>=12){this._boredomAccum=0;let e=!1;this.state.mookMood>18&&(this.state.mookMood=Math.max(18,this.state.mookMood-1),e=!0),this.state.mushMood>20&&(this.state.mushMood=Math.max(20,this.state.mushMood-1),e=!0),e&&(this._save(),this._emit())}}}const Ec="mook_museum_v01_brain";class v_{constructor({curator:t,matrix:e,museum:n,mook:i,mush:o,workshop:a,life:r,haloGallery:l,githubMuseum:c,onOpenPortal:h,onVisitEpisode:d,onWatchEpisode:f}){this.curator=t,this.matrix=e,this.museum=n,this.mook=i,this.mush=o||null,this.workshop=a||(n==null?void 0:n.workshop)||null,this.life=r||null,this.haloGallery=l||null,this.githubMuseum=c||null,this.onOpenPortal=h||(()=>{}),this.onVisitEpisode=d||(()=>{}),this.onWatchEpisode=f||(()=>{}),this.config=this._loadConfig(),this.history=[]}_loadConfig(){try{const t=localStorage.getItem(Ec);if(t)return{provider:"offline",endpoint:"http://localhost:11434/api/chat",apiKey:"",model:"llama3.2",...JSON.parse(t)}}catch{}return{provider:"offline",endpoint:"http://localhost:11434/api/chat",apiKey:"",model:"llama3.2"}}saveConfig(t){this.config={...this.config,...t};try{localStorage.setItem(Ec,JSON.stringify(this.config))}catch{}}getConfig(){return{...this.config}}async processMessage(t){const e=String(t||"").trim();if(!e)return{reply:"",actionSummary:null,stateCode:0};const n=this._parseAndExecute(e);if(this.config.provider==="offline")return n;try{const i=await this._queryLLM(e,n);if(i&&i.reply)return i}catch(i){const o=`(LLM bridge unavailable: ${i.message} — using deterministic parser)`;return{...n,actionSummary:n.actionSummary?`${n.actionSummary} · ${o}`:o}}return n}_executeAction(t){var e,n,i;if(!t||!t.type)return null;switch(t.type){case"move":{const o=this.curator.moveExhibit(t.exhibit,t.gallery,t.pedestalIndex);if(o.ok&&o.exhibit){this.museum.syncExhibits(this.curator.getExhibits());const a=this.museum.getExhibitInspectPositions(o.exhibit);this.mook.setState(2),this.mook.moveTo(a.mookPos,a.lookAt),this.matrix.coupleNodeToGallery(o.exhibit.id,o.exhibit.galleryId,.5),this.matrix.pulseNode(o.exhibit.id,.45,2)}else if(o.locked&&o.exhibit){const a=this.museum.getExhibitInspectPositions(o.exhibit);this.mook.setState(8),this.mook.moveTo(a.mookPos,a.lookAt)}return{reply:o.message,actionSummary:o.ok?`MOVE → ${o.exhibit.name} to ${o.targetGallery.shortName}`:"BOUNDARY / MOVE BLOCKED",stateCode:o.ok?2:o.locked?8:1,matched:!0}}case"lock":case"unlock":{const o=t.type==="lock",a=this.curator.setLock(t.exhibit,o);if(a.ok&&a.exhibit){this.museum.syncExhibits(this.curator.getExhibits());const r=this.museum.getExhibitInspectPositions(a.exhibit);this.mook.setState(o?8:4),this.mook.moveTo(r.mookPos,r.lookAt),this.matrix.pulseNode(a.exhibit.id,.3,o?8:4)}return{reply:a.message,actionSummary:a.ok?`${o?"CANON LOCK 🎬":"UNLOCK"} → ${a.exhibit.name}`:"EXHIBIT NOT FOUND",stateCode:o?8:4,matched:!0}}case"inspect_exhibit":{const o=this.curator.findExhibit(t.exhibit);if(!o)return{reply:`I could not locate "${t.exhibit}" in the museum manifest.`,actionSummary:null,stateCode:1,matched:!0};this.curator.selectExhibit(o.id);const a=this.museum.getExhibitInspectPositions(o);this.curator.setMookState(3),this.mook.setState(3),this.mook.moveTo(a.mookPos,a.lookAt),this.matrix.pulseNode(o.id,.35,o.stateCode);const r=this.curator.getGallery(o.galleryId),l=xe(o.stateCode),c=o.locked?"Canon-Locked 🎬":"Unlocked";return{reply:`Gliding to ${o.name} in ${(r==null?void 0:r.shortName)||o.galleryId} (Pedestal ${o.pedestalIndex+1}). Status: [${o.stateCode}] ${l.name} (${l.role}), ${c}. ${o.notes}`,actionSummary:`INSPECT → ${o.name}`,stateCode:3,matched:!0}}case"inspect_gallery":{const o=this.curator.getGallery(t.gallery);if(!o)return{reply:"Specify Gallery 1, Gallery 2, or Gallery 3.",actionSummary:null,stateCode:1,matched:!0};const a=this.museum.getGalleryCenterPosition(o.id);this.curator.setMookState(2),this.mook.setState(2),this.mook.moveTo(a.mookPos,a.lookAt),this.museum.setCameraPreset(o.id),this.matrix.pulseNode(o.id,.4);const r=this.curator.getExhibits().filter(c=>c.galleryId===o.id),l=r.length?r.map(c=>`${c.locked?"🎬 ":""}${c.name}`).join(", "):"no exhibits currently placed";return{reply:`Entering ${o.title}. ${o.description} Currently housing: ${l}.`,actionSummary:`NAVIGATE → ${o.shortName}`,stateCode:2,matched:!0}}case"stewardship":{const o=this.curator.runStewardshipPass(this.matrix);if(this.museum.syncExhibits(this.curator.getExhibits()),o.targetExhibit){const a=this.museum.getExhibitInspectPositions(o.targetExhibit);this.mook.setState(5),this.mook.moveTo(a.mookPos,a.lookAt)}return{reply:o.message,actionSummary:`STEWARDSHIP CYCLE #${this.curator.getState().stewardshipCycle}`,stateCode:5,matched:!0}}case"pulse_matrix":{const o=t.exhibit?this.curator.findExhibit(t.exhibit):null,a=o?o.id:"gallery-3",r=new Set(this.curator.getExhibits().filter(c=>c.locked).map(c=>c.id));this.matrix.pulseNode(a,.65,6,r),this.curator.setMookState(6),this.mook.setState(6);const l=o?this.museum.getExhibitInspectPositions(o):this.museum.getGalleryCenterPosition("gallery-3");return this.mook.moveTo(l.mookPos,l.lookAt),this.curator.log(`Propagated bounded weight pulse from ${o?o.name:"Gallery 3 Matrix"}.`,6),{reply:`Propagated a bounded temporal weight pulse across the N×N matrix from ${o?o.name:"Gallery 3"}. Canon-locked nodes resisted drift.`,actionSummary:`MATRIX PULSE → ${a}`,stateCode:6,matched:!0}}case"build":{if(this.workshop){const h=this.workshop.spendPoints(_s);if(!h.ok)return{reply:`I need ${_s} Studio Points to sculpt a statue (I have ${h.points} pts — ${h.needed} more needed). Send me a message or click + Gift Points to fuel my workshop!`,actionSummary:`NEED ${h.needed} MORE PTS`,stateCode:3,matched:!0}}let o;if(t.handle&&(Array.isArray(t.handle.solids)||Array.isArray(t.handle.limbs))){const h=br(t.prompt||t.name||"Custom Geo Statue",{galleryId:((e=this.curator.getGallery(t.gallery))==null?void 0:e.id)||null});h.geoHandle=f_(t.handle,h.id),h.notes=`Sculpted live in Mook's Workshop (${h.geoHandle.solids.length} solids + ${h.geoHandle.limbs.length} limbs → GEO_SPLAT).`,o=h}else if(t.autonomous){const h=this.curator.getState().stewardshipCycle+1;o=p_(this.matrix,h)}else{const h=((n=this.curator.getGallery(t.gallery))==null?void 0:n.id)||null;o=br(t.prompt||"Sculpted Statue Study",{galleryId:h})}const a=this.curator.addExhibit(o,this.matrix);if(a.ok&&a.exhibit)if(this.museum.syncExhibits(this.curator.getExhibits()),this.mook.setState(6),this.life&&this.life.adjustMood("mook",14,`Sculpting ${a.exhibit.name}`),this.workshop&&a.exhibit.geoHandle){this.workshop.showSculptureOnTurntable(a.exhibit.geoHandle,this.museum.splatParams);const h=this.workshop.getMookWorkPositions();this.mook.moveTo(h.sculptStand,h.sculptLook)}else{const h=this.museum.getExhibitInspectPositions(a.exhibit);this.mook.moveTo(h.mookPos,h.lookAt)}const r=(i=a.exhibit)==null?void 0:i.geoHandle,l=r?` (${r.solids.length} solids + ${r.limbs.length} limbs → GEO_SPLAT)`:"",c=this.workshop?` · ${this.workshop.getState().points} pts left`:"";return{reply:a.ok?`Sculpted "${a.exhibit.name}" on my Workshop turntable and placed it in the gallery!${l}. Lock it with 🎬 if you want to make it canon.`:a.message,actionSummary:a.ok?`🗿 SCULPTED (-${_s} PTS${c}) → ${a.exhibit.name}`:"SCULPT BLOCKED",stateCode:a.ok?6:1,matched:!0}}case"paint":{if(!this.workshop)return{reply:"My painting easel is warming up.",actionSummary:null,stateCode:3,matched:!0};const o=this.workshop.spendPoints(xs);if(!o.ok)return{reply:`I need ${xs} Studio Points to paint a new canvas (I have ${o.points} pts — ${o.needed} more needed). Send me a message or click + Gift Points!`,actionSummary:`NEED ${o.needed} MORE PTS`,stateCode:3,matched:!0};const a=(t.prompt||"Sunlit Rainbowbrain Study").replace(/^(a|an|the|me|us|some)\s+/i,"").trim().replace(/\b\w/g,h=>h.toUpperCase())||"Rainbowbrain Study",r=this.curator.getState().mookStateCode||3,l=this.workshop.paintOnEasel(a,t.prompt||a,r);this.museum.hangMookPainting(l);const c=this.workshop.getMookWorkPositions();return this.curator.setMookState(5),this.mook.setState(5),this.mook.moveTo(c.easelStand,c.easelLook),this.life&&this.life.adjustMood("mook",12,`Painting ${a}`),this.curator.log(`Painted "${a}" on the Workshop easel and hung it in Gallery 2.`,5),{reply:`Painted "${a}" on my Workshop easel in marker-on-paper style and hung a framed copy on the Gallery 2 wall! (${this.workshop.getState().points} Studio Points left.)`,actionSummary:`🎨 PAINTED (-${xs} PTS) → ${a}`,stateCode:5,matched:!0}}case"paint_walls":{const o=t.color||(this.life?this.life.pickNextWallColor():{name:"Studio Sage",hex:"#8fa888",stateCode:4});this.life&&(this.life.setWallColor(o),this.life.adjustMood("mook",10,`Painting walls ${o.name}`));const a=Math.max(-24,Math.min(this.museum.eastBoundX-3,this.mook.group.position.x)),r=new C(a,.04,-5.8),l=new C(a,2.2,-7.5);return this.curator.setMookState(o.stateCode??4),this.mook.setState(o.stateCode??4),this.mook.moveTo(r,l,()=>{this.mook.startWallPainting(o.hex,2.8),this.museum.setWallColor(o.hex)}),this.mook.group.position.distanceTo(r)<2.2&&(this.mook.startWallPainting(o.hex,2.8),this.museum.setWallColor(o.hex)),this.curator.log(`Mook rolled a fresh coat of ${o.name} (${o.hex}) onto the museum walls.`,o.stateCode??4),{reply:`Grabbing my paint roller! Rolling a fresh coat of ${o.name} (${o.hex}) across the gallery walls — much warmer than plain white (+10 mood).`,actionSummary:`🖌 WALLS → ${o.name.toUpperCase()}`,stateCode:o.stateCode??4,matched:!0}}case"expand_museum":{if(!this.workshop)return{reply:"Workshop is not ready yet.",actionSummary:null,stateCode:1,matched:!0};const o=this.workshop.getNextExpansionSpec();if(!o)return{reply:"All 4 East Expansion Wings are already built! Plenty of sunlit walls and pedestals for sculptures and paintings.",actionSummary:"ALL WINGS BUILT",stateCode:4,matched:!0};const a=this.workshop.spendPoints(vs);if(!a.ok)return{reply:`I need ${vs} Studio Points to build ${o.title} (I have ${a.points} pts — ${a.needed} more needed). Keep messaging me or click +GIFT to help expand the museum!`,actionSummary:`NEED ${a.needed} MORE PTS TO EXPAND`,stateCode:3,matched:!0};this.curator.registerGallery(o),this.museum.buildExpansionWing(o),this.workshop.recordExpansionBuilt(),this.museum.setCameraPreset(o.id),this.mook.setState(5);const r=o.centerZ||0;return this.mook.moveTo(new C(o.centerX,.04,r+1.2),new C(o.centerX,2,r-4)),this.mush&&this.mush.goTo(new C(o.centerX-1.5,.02,r+1.8),new C(o.centerX,2,r-4),"activity"),this.life&&this.life.adjustMood("both",18,`Built ${o.shortName}!`),this.curator.log(`Mook expanded the museum with ${o.title} (+4 pedestals, +6 painting bays)!`,5),{reply:`We did it! I spent ${vs} Studio Points to build ${o.title} — a brand-new sunlit room with 4 empty sculpture pedestals and 6 dedicated painting bays! (+18 mood!)`,actionSummary:`🏗 BUILT ${o.shortName.toUpperCase()} (-${vs} PTS)`,stateCode:5,matched:!0}}case"play_halo":{const o=this.museum.haloStation;if(!o)return{reply:"The HALO Game Station is getting set up.",actionSummary:null,stateCode:2,matched:!0};const a=o.getPlayerPositions();this.mook.setState(3),this.mook.moveTo(a.mookStand,a.tableCenter),this.mush&&this.mush.goTo(a.mushStand,a.tableCenter,"activity");const r=o.playRound(this.haloGallery,this.life),l=r.winner==="mook"?"Mook":"Mush";return this.curator.log(`HALO match: Mook (${r.mookCardName}) vs Mush (${r.mushCardName}) — ${l} wins!`,3),{reply:`HALO round at the Game Station! I played "${r.mookCardName}" (${r.mookPower}) vs Mush's "${r.mushCardName}" (${r.mushPower}) — ${l} takes the round! Both our moods jumped +16.`,actionSummary:`🃏 HALO → ${l.toUpperCase()} WINS (+16 MOOD)`,stateCode:3,matched:!0}}case"visit_cabin":{const o=this.museum.cabin;if(!o)return{reply:"Our cabin is right behind Gallery 1.",actionSummary:null,stateCode:4,matched:!0};const a=o.getCabinSpots();return this.mook.setState(4),this.mook.moveTo(a.mookHome,a.hearthLook),this.mush&&this.mush.goTo(a.mushHome,a.hearthLook,"activity"),this.life&&this.life.adjustMood("both",10,"Relaxing in Cabin"),this.museum.setCameraPreset("cabin"),{reply:"Heading out the Gallery 1 garden door to our Cozy Cabin behind the museum! The hearth is warm, tea is on, and Mush is claiming his mushroom nook (+10 mood).",actionSummary:"🏡 CABIN HOME (+10 MOOD)",stateCode:4,matched:!0}}case"set_state":{const o=this.curator.setExhibitState(t.exhibit,t.stateCode);return o.ok&&o.exhibit&&(this.museum.syncExhibits(this.curator.getExhibits()),this.matrix.pulseNode(o.exhibit.id,.35,o.exhibit.stateCode),this.mook.setState(o.exhibit.stateCode)),{reply:o.message,actionSummary:o.ok?`STATE [${t.stateCode}] → ${o.exhibit.name}`:"STATE BLOCKED",stateCode:o.ok?t.stateCode:8,matched:!0}}default:return null}}_parseAndExecute(t){var y,v;const e=t.toLowerCase(),n=t.match(/(?:move|relocate|put|place|transfer)\s+(.+?)\s+(?:to|into|in)\s+(?:gallery\s*)?([123]|geometry|tokens?|character|matrix)(?:\s+(?:pedestal|slot)\s*([123]))?/i);if(n){const _=n[1].trim(),P=n[2].trim(),E=n[3]?Number(n[3])-1:null;return this._executeAction({type:"move",exhibit:_,gallery:P,pedestalIndex:E})}const i=t.match(/(?:unlock|release|unfreeze)\s+(?:canon\s+(?:lock\s+(?:on\s+)?)?)?(.+)/i);if(i)return this._executeAction({type:"unlock",exhibit:i[1].trim()});const o=t.match(/(?:canon\s+lock|lock|protect|freeze)\s+(?:canon\s+(?:on\s+)?)?(.+)/i);if(o)return this._executeAction({type:"lock",exhibit:o[1].trim()});const a=t.match(/set\s+(.+?)\s+(?:to\s+)?(?:state|color)\s+([0-9])/i);if(a)return this._executeAction({type:"set_state",exhibit:a[1].trim(),stateCode:Number(a[2])});const r=e.match(/\b(?:show|view|mode)\s+(handles|splats|hybrid)\b/);if(r){const _=r[1];this.museum.setSplatParams({renderMode:_},this.mook);const P=this.museum.getSplatStats(this.mook);return this.curator.setMookState(2),this.mook.setState(2),{reply:`GEO_SPLAT render mode set to "${_}" (${P.totalHandles} .geo handle nodes → ${P.totalSplats.toLocaleString()} splat points).`,actionSummary:`GEO_SPLAT → ${_.toUpperCase()}`,stateCode:2,matched:!0}}const l=e.match(/(?:ink\s*edge|ink)\s+(?:to\s+)?([0-9]*\.?[0-9]+)/);if(l){const _=Math.max(0,Math.min(.65,Number(l[1])));return this.museum.setSplatParams({inkEdge:_},this.mook),this.curator.setMookState(6),this.mook.setState(6),{reply:`Updated GEO_SPLAT camera-facing Ink Edge threshold to ${_.toFixed(2)}.`,actionSummary:`INK EDGE → ${_.toFixed(2)}`,stateCode:6,matched:!0}}const c=__(t);if(c&&this.life&&this.life.adjustMood("both",14),/\b(expand|new\s+room|build\s+a?\s*room|new\s+wing|add\s+a?\s*wing|add\s+a?\s*room)\b/i.test(e))return this._executeAction({type:"expand_museum"});if(/\b(wall|walls)\b/i.test(e)&&/\b(paint|color|colour|repaint|change|pick|choose|make)\b/i.test(e)){const _=g_(t);return this._executeAction({type:"paint_walls",color:_})}if(/\b(play\s+halo|play\s+a?\s*game|play\s+cards|halo\s+station|halo\s+table)\b/i.test(e))return this._executeAction({type:"play_halo"});if(/\b(cabin|go\s+home|living\s+room|bedroom|take\s+a\s+break|relax|nap|hearth)\b/i.test(e))return this._executeAction({type:"visit_cabin"});const h=t.match(/(?:paint|draw|sketch)\s+(.+)/i);if(h||/\b(paint|painting|easel)\b/i.test(e)){const _=h?h[1].trim():"Sunlit Rainbowbrain Study";return this._executeAction({type:"paint",prompt:_})}if(/\b(workshop|studio|turntable|workbench)\b/i.test(e)&&!/\b(build|sculpt|create|make)\b/i.test(e)&&this.workshop){const _=this.workshop.getMookWorkPositions();this.mook.setState(5),this.mook.moveTo(_.sculptStand,_.sculptLook),this.museum.setCameraPreset("workshop");const P=this.workshop.getState();return{reply:`Welcome to my Workshop! I have ${P.points} Studio Points ready (${_s} pts to sculpt a statue, ${xs} pts to paint a canvas). Every message you send me gifts more points!`,actionSummary:`WORKSHOP · ${P.points} PTS`,stateCode:5,matched:!0}}if(/\b(build\s+on\s+your\s+own|auto[\s-]?build\s+now|invent\s+something|create\s+something\s+on\s+your\s+own|surprise\s+me|sculpt\s+something)\b/i.test(e))return this._executeAction({type:"build",autonomous:!0});const d=t.match(/(?:build|create|construct|make|sculpt|carve|spawn|generate)\s+(.+?)(?:\s+(?:in|for|at)\s+(?:gallery\s*)?([123]|geometry|tokens?|character|matrix))?$/i);if(d&&!/\b(stewardship|pass|matrix\s+pulse)\b/i.test(d[1])){const _=d[1].trim(),P=((y=d[2])==null?void 0:y.trim())||null;return this._executeAction({type:"build",prompt:_,gallery:P,autonomous:!1})}if(/\b(open|enter|launch|visit|load)\b.*\b(github|geov|council|live)\b.*\b(museum|site|portal)\b/i.test(e)||/\bopen\s+my\s+museum\b/i.test(e))return this.onOpenPortal(),this.curator.setMookState(6),this.mook.setState(6),{reply:`Opening your live GeoV Museum (${Ss.url}) in the portal window now.`,actionSummary:"PORTAL → GEOV MUSEUM",stateCode:6,matched:!0};if(/\b(github|geov|council|sfdimarco|my\s+museum|my\s+site)\b/i.test(e))return this.curator.setMookState(4),this.mook.setState(4),{reply:this.githubMuseum?this.githubMuseum.getSummary():`Linked to ${Ss.url} (${Ss.pieces.length} GeoV paintings across 4 galleries).`,actionSummary:"GITHUB MUSEUM LINK",stateCode:4,matched:!0};if(/\b(stewardship|maintain|maintenance|patrol|audit|check\s+exhibits)\b/i.test(e))return this._executeAction({type:"stewardship"});const f=t.match(/\b(?:pulse|boost|couple|excite|resonance|matrix)\b(?:\s+(.+))?/i);if(/\b(pulse|boost|couple|excite|resonance)\b/i.test(e)){const _=(v=f==null?void 0:f[1])==null?void 0:v.replace(/\b(the|matrix|weight|weights|node)\b/gi,"").trim();return this._executeAction({type:"pulse_matrix",exhibit:_||null})}const u=e.match(/\b(?:watch|play|screen)\s+(?:episode|ep\.?)\s*(\d{1,2})\b/);if(u){const _=Mr(Number(u[1]));if(_)return this.onWatchEpisode(_.ep),this.curator.setMookState(_.stateCode),this.mook.setState(_.stateCode),{reply:`Opening screening for Episode ${_.ep}: "${_.title}" (${_.subtitle}). ${_.mookQuote}`,actionSummary:`WATCH EP. ${_.ep}`,stateCode:_.stateCode,matched:!0}}const g=e.match(/\b(?:episode|ep\.?)\s*(\d{1,2})\b/);if(g){const _=Mr(Number(g[1]));if(_)return this.onVisitEpisode(_.ep),this.curator.setMookState(_.stateCode),this.mook.setState(_.stateCode),{reply:`Welcome to Exhibition Bay ${_.ep}: "${_.title}" (${_.subtitle}). ${_.mookQuote}`,actionSummary:`EP. ${_.ep} · ${_.title}`,stateCode:_.stateCode,matched:!0}}const x=As.find(_=>e.includes(_.title.toLowerCase())||_.title.length>5&&e.includes(_.title.toLowerCase().replace(/^the\s+/,"")));if(x&&!/\b(build|create|sculpt|move|lock|unlock)\b/.test(e))return/\b(watch|play|screen)\b/.test(e)?this.onWatchEpisode(x.ep):this.onVisitEpisode(x.ep),this.curator.setMookState(x.stateCode),this.mook.setState(x.stateCode),{reply:`Episode ${x.ep}: "${x.title}" — ${x.mookQuote}`,actionSummary:`EP. ${x.ep} · ${x.title}`,stateCode:x.stateCode,matched:!0};if(/\b(episodes?|season\s*1|north\s+wing|episode\s+wing|exhibition\s+wing)\b/i.test(e))return this.museum.setCameraPreset("episodes"),this.curator.setMookState(6),this.mook.setState(6),{reply:'Entering the Season 1 Episode Pavilion! All 17 episodes (Downhill through The Cloud Sheep) have bespoke GEO_SPLAT artifacts, HD frames, and screening plaques. Say "Episode 11" or click any bay!',actionSummary:"SEASON 1 WING (EP. 1–17)",stateCode:6,matched:!0};const m=t.match(/(?:go\s+to|visit|show|inspect|enter|explain|view)\s+(?:the\s+)?gallery\s*([123])/i);if(m)return this._executeAction({type:"inspect_gallery",gallery:m[1]});const p=this.curator.getExhibits().find(_=>e.includes(_.name.toLowerCase())||e.includes(_.id));if(p)return this._executeAction({type:"inspect_exhibit",exhibit:p.id});if(/\b(status|list|manifest|inventory|exhibits|galleries|overview)\b/i.test(e)){const _=this.curator.getExhibits(),P=_.filter(A=>A.locked).length,E=_.map(A=>{var T;return`${A.locked?"🎬 ":""}${A.name} (${(T=this.curator.getGallery(A.galleryId))==null?void 0:T.shortName}, [${A.stateCode}])`}).join("; ");return this.curator.setMookState(4),this.mook.setState(4),{reply:`Museum status nominal. ${_.length} exhibits across 3 galleries (${P} Canon-Locked 🎬): ${E}.`,actionSummary:"STATUS REPORT",stateCode:4,matched:!0}}if(/\b(help|commands|what can you do)\b/i.test(e))return this.curator.setMookState(0),this.mook.setState(0),{reply:'I am Mook, curator of this three-gallery museum. Try: "Move Mush to Gallery 1", "Lock Otis Red Whiskers", "Inspect TV Girl", "Go to Gallery 3", "Run stewardship", "Pulse matrix", or "Status".',actionSummary:"HELP",stateCode:0,matched:!0};if(c){const _=this.life?this.life.getState():{mookMood:85,mushMood:85};return this.curator.setMookState(3),this.mook.setState(3),{reply:`Aww, thank you! That really brightened both of our days — Mook mood ${_.mookMood}%, Mush mood ${_.mushMood}%. Plus your message gifted Studio Points so I can sculpt or paint even more!`,actionSummary:"♥ PRAISED (+14 MOOD)",stateCode:3,matched:!0}}return this.curator.setMookState(0),this.mook.setState(0),{reply:`Got your note: "${t}" — thanks for the Studio Points! Tell me to "Sculpt a statue", "Paint a sunset", "Paint the walls sage", "Play HALO", or "Go to the Cabin".`,actionSummary:null,stateCode:0,matched:!1}}runAutonomousLifeBeat(){if(!this.life||!this.workshop)return null;const t=this.life.getState(),e=this.workshop.getState().points,n=Math.random();if(e>=vs&&this.workshop.getNextExpansionSpec()&&n<.35)return this._executeAction({type:"expand_museum"});if(t.mookMood<62||t.mushMood<62||n<.28)return this._executeAction({type:"play_halo"});if(e>=_s&&n<.52)return this._executeAction({type:"build",autonomous:!0});if(e>=xs&&n<.72){const i=["Sunlit Meadow Study","Mushroom Hills","Rainbowbrain Portrait","Warm Sunset Horizon","Starry Night Garden"];return this._executeAction({type:"paint",prompt:i[Math.floor(Math.random()*i.length)]})}if(n<.84)return this._executeAction({type:"paint_walls",color:null});if(this.museum.cabin){const i=this.museum.cabin.getCabinSpots();return this.mook.setState(4),this.mook.moveTo(i.mookHome,i.hearthLook),this.mush&&this.mush.goTo(i.mushHome,i.hearthLook,"activity"),this.life.adjustMood("both",10,"Relaxing in Cabin"),{reply:"Mook & Mush wandered out to their Cozy Cabin behind Gallery 1 to warm up by the hearth (+10 mood).",actionSummary:"🏡 CABIN BREAK (+10 MOOD)",stateCode:4}}return null}_buildSystemPrompt(t){const e=this.curator.getState(),n={mookStateCode:e.mookStateCode,stewardshipCycle:e.stewardshipCycle,exhibits:e.exhibits.map(o=>({id:o.id,name:o.name,galleryId:o.galleryId,pedestalIndex:o.pedestalIndex,stateCode:o.stateCode,locked:o.locked,notes:o.notes}))};return["You are Mook, an autonomous geometric museum curator inhabiting a 3-gallery 3D museum.","Speak concisely (1–3 sentences), calm, curious, and protective of Canon-Locked (🎬) exhibits.",`Alien Color State Protocol: ${Object.values(_i).map(o=>`${o.code}=${o.name} (${o.role})`).join(", ")}.`,`Live Museum JSON State: ${JSON.stringify(n)}`,t.matched?`An action was ALREADY executed by the curatorial engine: "${t.reply}". Acknowledge this outcome naturally in Mook's voice.`:'If the user wants to mutate or build in the museum, you may end your reply with a single JSON block: ```json {"type":"move|lock|unlock|inspect_exhibit|inspect_gallery|stewardship|pulse_matrix|build","exhibit":"...","gallery":"1|2|3","prompt":"...","handle":{"solids":[{"pos":[0,0.7,0],"size":[0.3,0.3,0.3],"shape":0,"col":"#00FFFF","col2":"#8000FF"}],"limbs":[]}} ```.'].join(`
`)}async _queryLLM(t,e){var c,h,d,f,u,g,x,m,p;const n=this._buildSystemPrompt(e);let i="";if(this.config.provider==="ollama"){const y=this.config.endpoint||"http://localhost:11434/api/chat",v=await fetch(y,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:this.config.model||"llama3.2",stream:!1,messages:[{role:"system",content:n},...this.history.slice(-6),{role:"user",content:t}]})});if(!v.ok)throw new Error(`Ollama HTTP ${v.status}`);const _=await v.json();i=((c=_==null?void 0:_.message)==null?void 0:c.content)||(_==null?void 0:_.response)||""}else if(this.config.provider==="gemini"){if(!this.config.apiKey)throw new Error("Missing Gemini API key");const y=this.config.model||"gemini-2.5-flash",v=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(y)}:generateContent?key=${encodeURIComponent(this.config.apiKey)}`,_=await fetch(v,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({systemInstruction:{parts:[{text:n}]},contents:[{role:"user",parts:[{text:t}]}]})});if(!_.ok)throw new Error(`Gemini HTTP ${_.status}`);const P=await _.json();i=((g=(u=(f=(d=(h=P==null?void 0:P.candidates)==null?void 0:h[0])==null?void 0:d.content)==null?void 0:f.parts)==null?void 0:u[0])==null?void 0:g.text)||""}else if(this.config.provider==="openai"){if(!this.config.apiKey)throw new Error("Missing OpenAI API key");const y=this.config.endpoint||"https://api.openai.com/v1/chat/completions",v=await fetch(y,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${this.config.apiKey}`},body:JSON.stringify({model:this.config.model||"gpt-4o-mini",messages:[{role:"system",content:n},...this.history.slice(-6),{role:"user",content:t}]})});if(!v.ok)throw new Error(`OpenAI HTTP ${v.status}`);const _=await v.json();i=((p=(m=(x=_==null?void 0:_.choices)==null?void 0:x[0])==null?void 0:m.message)==null?void 0:p.content)||""}let o=e.actionSummary,a=e.stateCode,r=i;const l=i.match(/```json\s*([\s\S]*?)```/i);if(l&&(r=i.replace(l[0],"").trim(),!e.matched))try{const y=JSON.parse(l[1]),v=this._executeAction(y);v&&(o=v.actionSummary,a=v.stateCode)}catch{}return this.history.push({role:"user",content:t}),this.history.push({role:"assistant",content:r}),this.history.length>12&&(this.history=this.history.slice(-12)),{reply:r||e.reply,actionSummary:o,stateCode:a}}}function y_(){typeof window>"u"||(window.__B10=!0,window.__W10TEXT=!0,window.__S9NODESK=!0,window.__E10N=!0,window.__s7Sol=null,window.__s7cSol=null,window.__E8N=!0,window.__S9TF={},window.__G9ONLY=null,window.__G9NOPL=!1,window.A4=window.A4||{T0:0,L:[]},window.__A4W=window.__A4W||{})}function M_(s){return new Promise((t,e)=>{if(window.MuseumRig)return t(window.MuseumRig);const n=document.createElement("script");n.src=s,n.async=!0,n.onload=()=>t(window.MuseumRig),n.onerror=()=>e(new Error(`Failed to load ${s}`)),document.head.appendChild(n)})}async function S_({maxCount:s=18,texLong:t=512,onPainted:e,onStatus:n}={}){y_(),n==null||n("Loading GeoV live painters (museum-rig.js)…");let i;try{i=await M_("./museum-rig.js")}catch(c){return n==null||n(`GeoV rig offline (${c.message})`),0}if(!i||!i.MW)return n==null||n("GeoV rig unavailable"),0;const o=i.MW,r=(o.hangList?o.hangList():[]).slice(0,s);let l=0;return new Promise(c=>{const h=()=>{if(l>=r.length){n==null||n(`Hung ${r.length} live-painted GeoV works from The Council's Collection`),c(r.length);return}const d=r[l],f=l;l+=1;try{const u=o.label?o.label(d):{title:d,by:"THE COUNCIL",kind:"painting"},g=i.run(null,0,`mmaTex(${JSON.stringify(d)}, ${t})`);if(g&&g.width>0&&g.height>0){const x=new Ge(g);x.colorSpace=fe,x.minFilter=nn,x.needsUpdate=!0,e==null||e({id:d,title:u.title||d,by:u.by||"",kind:u.kind||"",texture:x,aspect:g.width/Math.max(1,g.height),index:f,total:r.length})}}catch(u){console.warn("GeoV paint skipped:",d,u)}requestAnimationFrame(h)};requestAnimationFrame(h)})}function Tc(s,t){return new Promise((e,n)=>{if(t())return e(!0);const i=document.createElement("script");i.src=s,i.async=!0,i.onload=()=>e(!0),i.onerror=()=>n(new Error(`Failed to load ${s}`)),document.head.appendChild(i)})}class b_{constructor(){this.ready=!1,this.data=null,this.renderer=null,this.cards=[]}async init(){var t;try{return await Tc("./halo-cards/halo-card-data.js",()=>!!window.HALO_CARD_DATA),await Tc("./halo-cards/halo-cards.js",()=>!!window.HaloCards),this.data=window.HALO_CARD_DATA,this.renderer=window.HaloCards,this.cards=Array.isArray((t=this.data)==null?void 0:t.cards)?this.data.cards:[],this.ready=!!(this.data&&this.renderer&&this.cards.length>0),this.ready}catch(e){return console.warn("HALO cards unavailable:",e),!1}}getDeckOptions(){return this.data?(this.data.deckOrder||Object.keys(this.data.deckNames||{})).map(e=>{var n;return{id:e,name:((n=this.data.deckNames)==null?void 0:n[e])||e,count:this.cards.filter(i=>i.deck===e).length}}):[]}filterCards(t="all",e=""){const n=String(e||"").trim().toLowerCase();return this.cards.filter(i=>t&&t!=="all"&&i.deck!==t?!1:n?(i.name||"").toLowerCase().includes(n)||(i.type||"").toLowerCase().includes(n)||(i.flavor||"").toLowerCase().includes(n)||(i.deck||"").toLowerCase().includes(n):!0)}renderCardCanvas(t,e=220,n="laminate"){if(!this.renderer||!t)return null;try{const i=Math.round(e*1.4),o=document.createElement("canvas");o.width=e,o.height=i;const a=o.getContext("2d");return this.renderer.draw(a,t,0,0,e,{finish:n,t:0}),o}catch(i){return console.warn("HaloCards.draw failed:",t.id,i),null}}renderCardTexture(t,e=260){const n=this.renderCardCanvas(t,e,"laminate");if(!n)return null;const i=new Ge(n);return i.colorSpace=fe,i.minFilter=nn,i.needsUpdate=!0,i}getFeaturedCards(t="all",e=8){if(t&&t!=="all")return this.filterCards(t).slice(0,e);const n=["mook","mush","ftKip","ftLo","finley","bronconius","rose","tortimer"],i=[];for(const o of n){const a=this.cards.find(r=>r.deck===o&&!i.includes(r));if(a&&i.push(a),i.length>=e)break}for(const o of this.cards){if(i.length>=e)break;i.includes(o)||i.push(o)}return i}}const w_=document.getElementById("canvas-container"),ve=new bg,Un=new x_,Us=new wg(ve.getGalleries(),ve.getExhibits()),Vt=new s_(w_,Us);Vt.setWallColor(Un.getState().wallColor.hex,!0);const E_=Vt.workshop.getState().expansionCount||0;for(let s=0;s<E_;s++){const t=Oi[s];t&&(ve.registerGallery(t),Vt.buildExpansionWing(t))}const Ce=new o_,Jn=new a_;Vt.scene.add(Ce.group);Vt.scene.add(Jn.group);const Ye=new b_,Se=new r_({onPulse:(s,t)=>Ce.setSpeechPulse(s,t)}),T_=new m_,Ch=document.getElementById("geov-portal-modal"),Ac=document.getElementById("geov-portal-frame");function Ph(){Ac.src||(Ac.src=Io),Ch.classList.remove("hidden")}function A_(){Ch.classList.add("hidden")}document.getElementById("btn-open-portal").addEventListener("click",Ph);document.getElementById("btn-close-portal").addEventListener("click",A_);const Ke=new v_({curator:ve,matrix:Us,museum:Vt,mook:Ce,mush:Jn,workshop:Vt.workshop,life:Un,haloGallery:Ye,githubMuseum:T_,onOpenPortal:Ph,onVisitEpisode:s=>Bo(s,{speak:!1}),onWatchEpisode:s=>ks(s)});Vt.syncExhibits(ve.getExhibits());Ce.setState(ve.getState().mookStateCode);const Cc=document.getElementById("mook-state-dot"),C_=document.getElementById("mook-state-label"),Kn=Array.from(document.querySelectorAll(".camera-presets .hud-btn")),Ca=document.getElementById("chat-log"),P_=document.getElementById("chat-form"),Pc=document.getElementById("chat-input"),Rh=document.getElementById("exhibit-list"),R_=document.getElementById("palette-legend"),L_=document.getElementById("telemetry-list"),I_={episodes:document.getElementById("panel-episodes"),halo:document.getElementById("panel-halo"),geosplat:document.getElementById("panel-geosplat"),inspector:document.getElementById("panel-inspector"),telemetry:document.getElementById("panel-telemetry"),settings:document.getElementById("panel-settings")};function as(s){for(const[t,e]of Object.entries(I_))t===s?e.classList.toggle("hidden"):e.classList.add("hidden")}function Lh(s){const t=xe(s);Cc.style.backgroundColor=t.hex,Cc.style.boxShadow=`0 0 10px ${t.hex}`,C_.textContent=`[${t.code}] ${t.role.toUpperCase()}`}function F_(){R_.innerHTML=Object.values(_i).map(s=>`<span class="palette-chip" title="[${s.code}] ${s.name} — ${s.role}">
          <i style="background:${s.hex};${s.code===9?"border:1px solid #475569;":""}"></i>${s.code}
        </span>`).join("")}function Ih(){const s=ve.getExhibits(),t=ve.getGalleries();Rh.innerHTML=t.map(e=>{const n=s.filter(o=>o.galleryId===e.id),i=n.length?n.map(o=>{const a=xe(o.stateCode);return`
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
              </div>`}).join(""):'<div class="empty-slot">No exhibits currently placed.</div>';return`<div class="gallery-group"><h3>${e.shortName}</h3>${i}</div>`}).join("")}function Fh(){const s=[...ve.getState().telemetry].reverse();L_.innerHTML=s.map(t=>{const e=xe(t.stateCode),n=new Date(t.timestamp).toLocaleTimeString([],{hour12:!1});return`
      <div class="telemetry-item">
        <span class="telemetry-meta">
          <i class="state-pill" style="background:${e.hex}"></i>
          <strong>[${e.code}]</strong> ${n}
        </span>
        <div class="telemetry-msg">${t.message}</div>
      </div>`}).join("")}function Le(s,t,e=null,n=null){const i=document.createElement("div");i.className=`chat-msg ${s}`;const o=s==="user"?"YOU":"MOOK",a=s==="mook"&&n!==null?`<i class="state-pill" style="background:${xe(n).hex}"></i>`:"",r=e?`<span class="action-badge">${e}</span>`:"";i.innerHTML=`
    <div class="chat-msg-head">${a}<span>${o}</span>${r}</div>
    <div class="chat-msg-body"></div>
  `,i.querySelector(".chat-msg-body").textContent=t,Ca.appendChild(i),Ca.scrollTop=Ca.scrollHeight}ve.subscribe((s,t)=>{Lh(s.mookStateCode),Ih(),Fh(),t!=="telemetry"&&Vt.syncExhibits(s.exhibits)});F_();Lh(ve.getState().mookStateCode);Ih();Fh();Le("mook","Welcome to my sunlit Museum & Creative Workshop! Every message you send gifts me Studio Points I use to sculpt 3D GEO_SPLAT statues (25 pts) and paint new canvases on my easel (15 pts). Click WORKSHOP, SCULPT, or PAINT — or tell me what to create!","WORKSHOP READY · 60 PTS",5);const $i=document.getElementById("btn-mood-meter"),bs=document.getElementById("btn-studio-points"),Yi=document.getElementById("btn-sculpt-now"),ji=document.getElementById("btn-paint-now"),Pa=document.getElementById("btn-paint-walls"),ws=document.getElementById("btn-expand-room"),qi=document.getElementById("btn-play-halo");function Dh(s=Un.getState()){$i&&($i.textContent=`${s.mookMoodMeta.icon} MOOK ${s.mookMood}% · 🍄 MUSH ${s.mushMood}%`,$i.title=`Mook (${s.mookMoodMeta.label}: ${s.mookActivity}) · Mush (${s.mushMoodMeta.label}: ${s.mushActivity}) · Walls: ${s.wallColor.name} — Click to cheer them on!`)}Un.subscribe(Dh);Dh();$i==null||$i.addEventListener("click",()=>{Un.adjustMood("both",10,"Feeling appreciated!");const s=Un.getState();Le("mook",`Thanks for cheering us on! Mood boosted — Mook ${s.mookMood}% (${s.mookMoodMeta.label}), Mush ${s.mushMood}% (${s.mushMoodMeta.label}).`,"♥ CHEERED (+10 MOOD)",3),Se.speak("Thank you! Both Mush and I feel super inspired!")});function Nh(s=Vt.workshop.getState()){if(bs&&(bs.textContent=`★ ${s.points} PTS · +GIFT`),ws){const t=Vt.workshop.getNextExpansionSpec();ws.textContent=t?"🏗 EXPAND (80)":`🏗 ${s.expansionCount} WINGS`}}Vt.workshop.subscribe(Nh);Nh();bs==null||bs.addEventListener("click",()=>{const s=Vt.workshop.awardPoints(20,"visitor gift");Un.adjustMood("both",8,"Inspired by gift!"),Le("mook",`Thank you for the +20 Studio Points (+8 mood)! I now have ${s.points} pts ready for sculpting statues and painting in my Workshop.`,`+20 STUDIO PTS (${s.points})`,3),Se.speak("Thank you for the studio points! Ready to sculpt or paint.")});Pa==null||Pa.addEventListener("click",async()=>{const s=await Ke.processMessage("Paint the walls a new color");s.reply&&(Le("mook",s.reply,s.actionSummary,s.stateCode),Se.speak(s.reply))});ws==null||ws.addEventListener("click",async()=>{const s=await Ke.processMessage("Expand museum with a new room");s.reply&&(Le("mook",s.reply,s.actionSummary,s.stateCode),Se.speak(s.reply))});qi==null||qi.addEventListener("click",async()=>{Qn(!1),Kn.forEach(t=>t.classList.toggle("active",t.dataset.preset==="halo")),Vt.setCameraPreset("halo");const s=await Ke.processMessage("Play HALO");s.reply&&(Le("mook",s.reply,s.actionSummary,s.stateCode),Se.speak(s.reply))});const Rc=["Sculpt a golden owl statue","Sculpt a guardian statue with a brass halo","Sculpt a denim robot statue","Sculpt a red and teal dancer statue","Sculpt a cosmic lantern statue","Sculpt a forest spirit creature statue"];let Lc=0;Yi==null||Yi.addEventListener("click",async()=>{const s=Rc[Lc%Rc.length];Lc+=1,Qn(!1),Kn.forEach(e=>e.classList.toggle("active",e.dataset.preset==="workshop")),Vt.setCameraPreset("workshop");const t=await Ke.processMessage(s);t.reply&&(Le("mook",t.reply,t.actionSummary,t.stateCode),Se.speak(t.reply),ti())});const Ic=["Paint a sunlit mushroom garden","Paint a Rainbowbrain self portrait","Paint a warm sunset over the council hills","Paint a starry cosmic night sky","Paint a colorful geometric synesthesia study"];let Fc=0;ji==null||ji.addEventListener("click",async()=>{const s=Ic[Fc%Ic.length];Fc+=1,Qn(!1),Kn.forEach(e=>e.classList.toggle("active",e.dataset.preset==="workshop")),Vt.setCameraPreset("workshop");const t=await Ke.processMessage(s);t.reply&&(Le("mook",t.reply,t.actionSummary,t.stateCode),Se.speak(t.reply))});const Fo=document.getElementById("btn-first-person");function Qn(s){Vt.setFirstPerson(s,Ce),Fo.classList.toggle("fp",s),Fo.textContent=s?"👁 EXIT":"👁 V-EYE",s&&Kn.forEach(t=>t.classList.remove("active"))}Fo.addEventListener("click",()=>{Qn(!Vt.firstPerson),Fo.blur()});window.addEventListener("keydown",s=>{var e;const t=(e=document.activeElement)==null?void 0:e.tagName;t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||s.code==="KeyV"&&!s.repeat&&Qn(!Vt.firstPerson)});Kn.forEach(s=>{s.addEventListener("click",()=>{s.dataset.preset&&(Qn(!1),Kn.forEach(t=>t.classList.remove("active")),s.classList.add("active"),Vt.setCameraPreset(s.dataset.preset))})});document.getElementById("btn-toggle-episodes").addEventListener("click",()=>{as("episodes"),Yr()});document.getElementById("btn-enter-ep-wing").addEventListener("click",()=>{Qn(!1),Kn.forEach(s=>s.classList.toggle("active",s.dataset.preset==="episodes")),Vt.setCameraPreset("episodes")});document.getElementById("btn-toggle-halo").addEventListener("click",()=>{as("halo"),Zr()});document.getElementById("btn-toggle-geosplat").addEventListener("click",()=>{ti(),as("geosplat")});document.getElementById("btn-toggle-inspector").addEventListener("click",()=>as("inspector"));document.getElementById("btn-toggle-telemetry").addEventListener("click",()=>as("telemetry"));document.getElementById("btn-toggle-settings").addEventListener("click",()=>as("settings"));document.querySelectorAll(".close-panel").forEach(s=>{s.addEventListener("click",()=>{var t;(t=document.getElementById(s.dataset.close))==null||t.classList.add("hidden")})});document.getElementById("btn-stewardship").addEventListener("click",async()=>{const s=await Ke.processMessage("Run stewardship");Le("mook",s.reply,s.actionSummary,s.stateCode),Se.speak(s.reply)});let Bi=!0;const Ra=document.getElementById("btn-autobuild");async function D_(){const s=await Ke.processMessage("Build on your own");s.reply&&(Le("mook",s.reply,s.actionSummary,s.stateCode),Se.speak(s.reply),ti())}Ra.addEventListener("click",()=>{if(Bi=!Bi,Ra.textContent=Bi?"ALIVE: ON":"ALIVE: OFF",Ra.classList.toggle("active",Bi),Bi){const s=Ke.runAutonomousLifeBeat();s!=null&&s.reply&&Le("mook",s.reply,s.actionSummary,s.stateCode)}});document.getElementById("btn-build-now").addEventListener("click",()=>{D_()});document.getElementById("btn-export-state").addEventListener("click",()=>{const s=new Blob([ve.exportJSON()],{type:"application/json"}),t=URL.createObjectURL(s),e=document.createElement("a");e.href=t,e.download=`mook-museum-state-${Date.now()}.json`,e.click(),URL.revokeObjectURL(t)});document.getElementById("btn-reset-state").addEventListener("click",()=>{ve.reset(),Us.syncExhibits(ve.getExhibits()),Vt.syncExhibits(ve.getExhibits()),Ce.setState(0),Le("mook","Museum manifest reset to v0.1 canonical defaults.","STATE RESET",0)});Rh.addEventListener("click",async s=>{const t=s.target.closest("button[data-action]");if(!t)return;const e=ve.findExhibit(t.dataset.id);if(!e)return;let n="";if(t.dataset.action==="inspect"&&(n=`Inspect ${e.name}`),t.dataset.action==="toggle-lock"&&(n=`${e.locked?"Unlock":"Lock"} ${e.name}`),t.dataset.action==="pulse"&&(n=`Pulse ${e.name}`),n){const i=await Ke.processMessage(n);Le("mook",i.reply,i.actionSummary,i.stateCode),Se.speak(i.reply)}});Vt.renderer.domElement.addEventListener("click",async s=>{if(Vt.pickHaloStation(s.clientX,s.clientY)==="play-halo"){qi==null||qi.click();return}const e=Vt.pickWorkshopAction(s.clientX,s.clientY);if(e==="sculpt"){Yi==null||Yi.click();return}if(e==="paint"){ji==null||ji.click();return}const n=Vt.pickEpisodeBay(s.clientX,s.clientY);if(n){const{bay:r,action:l}=n;l==="watch"?ks(r.ep.ep):Bo(r.ep.ep,{speak:!0});return}const i=Vt.pickPedestal(s.clientX,s.clientY);if(!i||!i.exhibitId)return;const o=ve.findExhibit(i.exhibitId);if(!o)return;const a=await Ke.processMessage(`Inspect ${o.name}`);Le("mook",a.reply,a.actionSummary,a.stateCode),Se.speak(a.reply)});const Uh=document.getElementById("episode-search"),kh=document.getElementById("episode-guide-list"),N_=document.getElementById("episode-guide-stats"),Cs=document.getElementById("episode-modal"),Oh=document.getElementById("ep-modal-iframe"),U_=document.getElementById("ep-modal-dot"),k_=document.getElementById("ep-modal-tag"),O_=document.getElementById("ep-modal-title"),B_=document.getElementById("ep-modal-subtitle"),z_=document.getElementById("ep-modal-meta"),G_=document.getElementById("ep-modal-synopsis"),H_=document.getElementById("ep-modal-artifact-title"),V_=document.getElementById("ep-modal-artifact-note"),W_=document.getElementById("ep-modal-cast"),X_=document.getElementById("ep-modal-quote"),$_=document.getElementById("btn-ep-youtube");let ss=1;function Bo(s,{speak:t=!0}={}){const e=Vt.focusEpisode(s);if(e&&(Qn(!1),Kn.forEach(n=>n.classList.toggle("active",n.dataset.preset==="episodes")),Ce.setState(e.ep.stateCode),Ce.moveTo(e.mookPos,e.lookAt),t)){const n=`Bay ${e.ep.ep} · "${e.ep.title}" (${e.ep.subtitle}). ${e.ep.mookQuote}`;Le("mook",n,`EP. ${e.ep.ep} EXHIBITION`,e.ep.stateCode),Se.speak(n)}}function ks(s){const t=Mr(s);if(!t)return;ss=t.ep;const e=xe(t.stateCode);U_.style.backgroundColor=t.accentHex||e.hex,k_.textContent=`EPISODE ${String(t.ep).padStart(2,"0")}`,O_.textContent=t.title,B_.textContent=t.subtitle,z_.textContent=`${t.runtime} · ${t.location} · AIR DATE ${t.publishedAt}`,G_.textContent=t.synopsis,H_.textContent=t.artifactTitle,V_.textContent=t.artifactNote,W_.innerHTML=t.characters.map(n=>`<span class="cast-chip">${n}</span>`).join(""),X_.textContent=`Mook: "${t.mookQuote}"`,$_.href=`https://www.youtube.com/watch?v=${t.videoId}`,Oh.src=`https://www.youtube-nocookie.com/embed/${t.videoId}?rel=0`,Cs.classList.remove("hidden")}function zo(){Cs.classList.add("hidden"),Oh.src=""}document.getElementById("btn-close-episode-modal").addEventListener("click",zo);Cs.addEventListener("click",s=>{s.target===Cs&&zo()});document.getElementById("btn-ep-prev").addEventListener("click",()=>{ks(ss>1?ss-1:17)});document.getElementById("btn-ep-next").addEventListener("click",()=>{ks(ss<17?ss+1:1)});document.getElementById("btn-ep-visit-bay").addEventListener("click",()=>{const s=ss;zo(),Bo(s,{speak:!0})});window.addEventListener("keydown",s=>{s.key==="Escape"&&!Cs.classList.contains("hidden")&&zo()});function Yr(){const s=(Uh.value||"").trim().toLowerCase(),t=As.filter(e=>s?String(e.ep).includes(s)||e.title.toLowerCase().includes(s)||e.subtitle.toLowerCase().includes(s)||e.location.toLowerCase().includes(s)||e.artifactTitle.toLowerCase().includes(s)||e.characters.some(n=>n.toLowerCase().includes(s))||e.synopsis.toLowerCase().includes(s):!0);N_.textContent=`Showing ${t.length} of ${As.length} Season 1 Exhibitions (North Wing)`,kh.innerHTML=t.map(e=>`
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
      </div>`).join("")}Uh.addEventListener("input",Yr);kh.addEventListener("click",s=>{const t=s.target.closest("[data-ep-visit]");if(t){Bo(Number(t.dataset.epVisit),{speak:!0});return}const e=s.target.closest("[data-ep-watch]");e&&ks(Number(e.dataset.epWatch))});Yr();P_.addEventListener("submit",async s=>{s.preventDefault();const t=Pc.value.trim();if(!t)return;Pc.value="";const e=15+Math.min(15,Math.floor(t.length/4)),n=Vt.workshop.awardPoints(e,"visitor message");Un.adjustMood("both",6),Le("user",t,`+${n.delta} PTS · +6 MOOD`);const i=await Ke.processMessage(t);i.reply&&(Le("mook",i.reply,i.actionSummary,i.stateCode),Se.speak(i.reply),wr.value=Vt.splatParams.renderMode,Er.value=Vt.splatParams.inkEdge,$h.textContent=Number(Vt.splatParams.inkEdge).toFixed(2),ti())});const jr=document.getElementById("voice-enabled"),qr=document.getElementById("voice-select"),Ps=document.getElementById("voice-pitch"),Bh=document.getElementById("voice-pitch-val"),Rs=document.getElementById("voice-rate"),zh=document.getElementById("voice-rate-val"),Gh=document.getElementById("llm-provider"),Hh=document.getElementById("llm-endpoint"),Vh=document.getElementById("llm-apikey"),Wh=document.getElementById("llm-model"),Dc=document.getElementById("settings-status");function Xh(s){const t=Se.getConfig();qr.innerHTML='<option value="">System Default Voice</option>'+s.map(e=>`<option value="${e.voiceURI}" ${e.voiceURI===t.voiceURI?"selected":""}>${e.name} (${e.lang})</option>`).join("")}Se.onVoicesReady=Xh;Xh(Se.getVoices());function Y_(){const s=Se.getConfig();jr.checked=s.enabled,Ps.value=s.pitch,Bh.textContent=Number(s.pitch).toFixed(2),Rs.value=s.rate,zh.textContent=Number(s.rate).toFixed(2);const t=Ke.getConfig();Gh.value=t.provider,Hh.value=t.endpoint,Vh.value=t.apiKey,Wh.value=t.model}Y_();Ps.addEventListener("input",()=>{Bh.textContent=Number(Ps.value).toFixed(2)});Rs.addEventListener("input",()=>{zh.textContent=Number(Rs.value).toFixed(2)});document.getElementById("btn-test-voice").addEventListener("click",()=>{Se.saveConfig({enabled:jr.checked,voiceURI:qr.value,pitch:Number(Ps.value),rate:Number(Rs.value)}),Se.speak("Curatorial voice synthesis calibrated. Alien color matrix standing by.")});document.getElementById("btn-save-settings").addEventListener("click",()=>{Se.saveConfig({enabled:jr.checked,voiceURI:qr.value,pitch:Number(Ps.value),rate:Number(Rs.value)}),Ke.saveConfig({provider:Gh.value,endpoint:Hh.value.trim(),apiKey:Vh.value.trim(),model:Wh.value.trim()}),Dc.textContent="Saved to localStorage.",setTimeout(()=>{Dc.textContent=""},2500)});const wr=document.getElementById("splat-mode"),Er=document.getElementById("splat-ink"),$h=document.getElementById("splat-ink-val"),Nc=document.getElementById("splat-size"),j_=document.getElementById("splat-size-val"),Uc=document.getElementById("splat-fuzz"),q_=document.getElementById("splat-fuzz-val"),kc=document.getElementById("splat-density"),K_=document.getElementById("splat-density-val"),Z_=document.getElementById("geosplat-stats");function ti(){const s=Vt.getSplatStats(Ce);Z_.textContent=`${s.totalHandles} .geo handle nodes → ${s.totalSplats.toLocaleString()} live splat points (0 exhibit polygons)`}ti();wr.addEventListener("change",()=>{Vt.setSplatParams({renderMode:wr.value},Ce,Jn),ti()});Er.addEventListener("input",()=>{const s=Number(Er.value);$h.textContent=s.toFixed(2),Vt.setSplatParams({inkEdge:s},Ce,Jn)});Nc.addEventListener("input",()=>{const s=Number(Nc.value);j_.textContent=s.toFixed(3),Vt.setSplatParams({splatSize:s},Ce,Jn)});Uc.addEventListener("input",()=>{const s=Number(Uc.value);q_.textContent=s.toFixed(3),Vt.setSplatParams({fuzz:s},Ce,Jn)});kc.addEventListener("change",()=>{const s=Number(kc.value);K_.textContent=String(s),Vt.setSplatParams({density:s},Ce,Jn),Vt.syncExhibits(ve.getExhibits()),ti()});setInterval(()=>{if(Bi&&!Vt.firstPerson){const t=Ke.runAutonomousLifeBeat();t!=null&&t.reply&&(Le("mook",t.reply,t.actionSummary,t.stateCode),ti());return}const s=ve.runStewardshipPass(Us);if(Vt.syncExhibits(ve.getExhibits()),s.targetExhibit){const t=Vt.getExhibitInspectPositions(s.targetExhibit);Ce.setState(5),Ce.moveTo(t.mookPos,t.lookAt)}},26e3);S_({maxCount:18,texLong:512,onPainted:s=>{Vt.hangRealGeoVPainting(s)},onStatus:s=>{ve.log(s,4)}});const Do=document.getElementById("halo-deck-select"),Yh=document.getElementById("halo-search"),jh=document.getElementById("halo-stats"),Oc=document.getElementById("halo-grid");function Kr(s="all"){if(!Ye.ready)return;const e=Ye.getFeaturedCards(s,8).map(n=>({card:n,texture:Ye.renderCardTexture(n,260)}));Vt.mountHaloCardShowcase(e)}function Zr(){if(!Ye.ready)return;const s=Do.value||"all",t=Yh.value||"",e=Ye.filterCards(s,t);jh.textContent=`Showing ${e.length} of ${Ye.cards.length} HALO cards across ${Ye.getDeckOptions().length} decks (click any card to inspect)`,Oc.innerHTML="";const n=e.slice(0,60);for(const i of n){const o=document.createElement("button");o.type="button",o.className="halo-card-cell",o.title=`${i.name} — ${i.flavor||i.type}`;const a=Ye.renderCardCanvas(i,160,"laminate");a&&o.appendChild(a);const r=document.createElement("span");r.textContent=i.name,o.appendChild(r),o.addEventListener("click",()=>{var d,f;const l=((f=(d=Ye.data)==null?void 0:d.deckNames)==null?void 0:f[i.deck])||i.deck,c=[i.A!==null&&i.A!==void 0?`A:${i.A}`:null,i.D!==null&&i.D!==void 0?`D:${i.D}`:null,i.econ!==void 0?`ECON:${i.econ}`:null,i.dev!==void 0?`DEV:${i.dev}`:null].filter(Boolean).join(" · "),h=`HALO Card "${i.name}" (${l}${c?` · ${c}`:""}). ${i.flavor||""}`;Le("mook",h,"HALO CARD",3),Se.speak(h),Kr(i.deck)}),Oc.appendChild(o)}}Do.addEventListener("change",()=>{Zr(),Kr(Do.value)});Yh.addEventListener("input",Zr);Ye.init().then(s=>{if(!s){jh.textContent="HALO cards could not be loaded.";return}const t=Ye.getDeckOptions();Do.innerHTML=`<option value="all">All Decks (${Ye.cards.length} cards)</option>`+t.map(e=>`<option value="${e.id}">${e.name} (${e.count})</option>`).join(""),Kr("all"),ve.log(`Loaded ${Ye.cards.length} HALO cards across ${t.length} decks (incl. Kip & Lo).`,4)});window.addEventListener("resize",()=>Vt.handleResize());const Bc=new Uu;function qh(){requestAnimationFrame(qh);const s=Math.min(.05,Bc.getDelta()),t=Bc.elapsedTime,e=Us.step(s,ve.getExhibits());Un.tick(s),Ce.update(s,t,Vt.camera.position),Jn.update(s,t,Ce),Vt.update(s,t,Ce,e)}qh();
